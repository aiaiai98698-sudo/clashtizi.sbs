#!/usr/bin/env python3
"""
CLASH TIZI (clashtizi.sbs) — Source Ingestion & Audit Pipeline.

Reads the 9 authorized TXT knowledge files + optional speedtest/unlock media packs
passed via CLI arguments or environment variables, WITHOUT embedding machine-local
absolute paths in any generated repository file.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import re
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "data"
AUDIT_DIR = ROOT / "audit"

SOURCE_SPECS = [
    ("SRC-01", "主推光速云品牌信息", "guangsuyun_primary"),
    ("SRC-02", "推广机场品牌清单_SEO_GEO_AEO全品牌增强版_V2.2", "brands_v22"),
    ("SRC-03", "机场品牌图表样式", "chart_styles"),
    ("SRC-04", "通用全站内容矩阵生产系统", "content_matrix_v3"),
    ("SRC-05", "通用机场代理客户端大全与SEO_GEO_AEO知识库_V2.0", "clients_v2"),
    ("SRC-06", "通用免费资源分享大全与SEO_GEO_AEO知识库_V1.0", "free_resources_v1"),
    ("SRC-07", "通用AI工具大全与SEO_GEO_AEO知识库_V1.0", "ai_tools_v1"),
    ("SRC-08", "通用AI短剧与AI漫剧制作大全及SEO_GEO_AEO知识库", "ai_short_drama_v1"),
    ("SRC-09", "八份知识资料融合补充指令", "fusion_v2"),
]

HISTORICAL_SLUGS = {"yuzhouyun", "lingdongyun", "langwang", "bianyuanjiedian", "edge-node"}
HISTORICAL_NAMES = {"宇宙云", "灵动云", "浪网", "边缘节点"}
EXPLICIT_NATIVE_ONLY = {"隐形人", "灵猫网络", "闪跃", "全球云", "SOGO云"}
CONFLICT_CLIENT_BRANDS = {"无忧链接", "Firefly"}

SAFE_GUANGSUYUN_AFF = "https://sahude.gsyvipaff.com/#/?code=keqgvT5Y"


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest().upper()


def write_json(path: Path, data: Any) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def write_text(path: Path, text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text.rstrip() + "\n", encoding="utf-8")


def find_source_file(src_dir: Path, keyword: str) -> Path | None:
    candidates = [p for p in src_dir.iterdir() if p.is_file() and p.suffix.lower() == ".txt"]
    for p in sorted(candidates):
        if keyword in p.name:
            return p
    # Fallback loose match ignoring spaces/underscores
    norm_kw = re.sub(r"[\s_()（）]", "", keyword).lower()
    for p in sorted(candidates):
        norm_name = re.sub(r"[\s_()（）]", "", p.stem).lower()
        if norm_kw[:8] in norm_name:
            return p
    return None


def clean_md_val(val: str) -> str:
    return val.strip().strip("`").strip()


def extract_urls(text: str) -> list[str]:
    # Preserve hash routes and query strings verbatim; stop at whitespace, CJK, quotes, markdown delimiters
    raw = re.findall(r"https?://[^\s\u4e00-\u9fff`<>\"'）)，。；、】【]+", text)
    cleaned: list[str] = []
    for u in raw:
        u = u.rstrip(".,;:!?*)]}")
        if u and u not in cleaned:
            cleaned.append(u)
    return cleaned


def parse_price_number(text: str) -> float | None:
    m = re.search(r"[¥￥]\s*(\d+(?:\.\d+)?)", text)
    if m:
        return float(m.group(1))
    return None


def parse_traffic_gb(text: str) -> tuple[float | None, str]:
    # Distinguish monthly vs total/one-time vs annual vs unknown
    if re.search(r"(不限时|永久|一次性|总额|总流量)", text):
        scope = "total"
    elif re.search(r"(全年|365天|年总)", text):
        scope = "yearly_total"
    elif re.search(r"(/月|每月|月付)", text):
        scope = "monthly"
    else:
        scope = "unknown"

    m_tb = re.search(r"(\d+(?:\.\d+)?)\s*TB", text, re.I)
    if m_tb:
        return round(float(m_tb.group(1)) * 1024, 2), scope
    m_gb = re.search(r"(\d+(?:\.\d+)?)\s*(?:GB|G)(?![a-zA-Z])", text, re.I)
    if m_gb:
        return float(m_gb.group(1)), scope
    return None, scope


def parse_billing_cycle(text: str) -> str:
    t = text.strip()
    if re.search(r"(一次性|永久|不限时)", t):
        return "one-time"
    if re.search(r"(/年|年付|365天|12个月)", t):
        return "yearly"
    if re.search(r"(半年|6个月)", t):
        return "half-yearly"
    if re.search(r"(季付|3个月|/季)", t):
        return "quarterly"
    if re.search(r"(/月|月付|每月)", t):
        return "monthly"
    return "unknown"


def parse_brands(path: Path) -> tuple[list[dict], list[dict], list[dict], list[dict]]:
    text = path.read_text(encoding="utf-8", errors="replace")
    lines = text.splitlines()

    # Locate all brand headings: ## 01｜光速云 · 第一主推 ... ## 34｜边缘节点 · 其他收录
    starts: list[tuple[int, int, str, str]] = []
    for i, line in enumerate(lines):
        m = re.match(r"^##\s+(\d{2})｜([^·\n]+?)\s*·\s*(.+?)\s*$", line)
        if m:
            idx = int(m.group(1))
            if idx == 1 and "品牌总索引" in line:
                continue
            starts.append((i, idx, m.group(2).strip(), m.group(3).strip()))

    brands: list[dict] = []
    raw_plans: list[dict] = []
    all_keywords: list[dict] = []
    all_faqs: list[dict] = []

    for pos, (start_i, num, name, tier_label) in enumerate(starts):
        end_i = starts[pos + 1][0] if pos + 1 < len(starts) else len(lines)
        # Stop at appendix if last brand
        for j in range(start_i, end_i):
            if lines[j].startswith("## 附录 A"):
                end_i = j
                break
        block = lines[start_i:end_i]
        block_text = "\n".join(block)

        # Entity ID
        m_id = re.search(r"\*\*实体 ID：\*\*\s*`([^`]+)`", block_text)
        brand_id = m_id.group(1).strip() if m_id else f"brand-{num:02d}"
        slug = brand_id

        # Commercial order
        commercial_order = num if num <= 15 else None
        if num == 1:
            commercial_status = "primary_recommended"
        elif num <= 15:
            commercial_status = "featured_commercial"
        elif name in HISTORICAL_NAMES or slug in HISTORICAL_SLUGS:
            commercial_status = "historical_archive"
        else:
            commercial_status = "listed"

        # Section split by ### [A-H].
        sec_map: dict[str, list[str]] = {}
        cur_sec = "_head"
        sec_map[cur_sec] = []
        for line in block:
            ms = re.match(r"^###\s+([A-H])\.\s*(.+)$", line)
            if ms:
                cur_sec = ms.group(1)
                sec_map[cur_sec] = []
                continue
            sec_map.setdefault(cur_sec, []).append(line)

        def get_field(sec: str, label: str) -> str | None:
            for l in sec_map.get(sec, []):
                m = re.match(rf"^-\s*\*\*{re.escape(label)}[^：]*：\*\*\s*(.+)$", l.strip())
                if m:
                    return m.group(1).strip()
            return None

        seo_title = (get_field("A", "Title") or "").replace("{{SITE_NAME}}", "clash梯子")
        seo_h1 = get_field("A", "H1") or f"{name}机场评测与适配研究"
        seo_desc = get_field("A", "Meta Description") or ""
        search_intent = get_field("A", "核心搜索意图") or ""
        info_gain = get_field("A", "信息增量") or ""

        answer_first_lines = [l.strip() for l in sec_map.get("B", []) if l.strip()]
        answer_first = "\n\n".join(answer_first_lines)

        # Parse C: GEO facts table
        facts: list[dict] = []
        fact_by_suffix: dict[str, dict] = {}
        for l in sec_map.get("C", []):
            s = l.strip()
            if s.startswith("|") and "---" not in s and "事实 ID" not in s:
                cols = [c.strip() for c in s.strip("|").split("|")]
                if len(cols) >= 4:
                    fid = cols[0].strip("`")
                    facts.append({
                        "factId": fid,
                        "relation": cols[1],
                        "value": cols[2],
                        "status": cols[3],
                    })
                    if "-" in fid:
                        suffix = fid.rsplit("-", 1)[1]
                        fact_by_suffix[suffix] = facts[-1]

        # Parse D: keywords (24 per brand -> ~816)
        brand_keywords: list[str] = []
        for l in sec_map.get("D", []):
            s = l.strip()
            if s.startswith("|") and "---" not in s and not s.startswith("| 意图") and not s.startswith("| 分类") and not s.startswith("| 搜索意图"):
                cols = [c.strip() for c in s.strip("|").split("|")]
                kw_col = cols[1] if len(cols) >= 2 else ""
                for kw in re.split(r"[；;、]", kw_col):
                    kw = kw.strip().strip("`")
                    if kw and kw not in brand_keywords:
                        brand_keywords.append(kw)
                        all_keywords.append({
                            "keyword": kw,
                            "intentGroup": cols[0] if cols else "品牌意图",
                            "entityId": brand_id,
                            "brandName": name,
                            "ownerUrl": f"/brands/{slug}/",
                            "contentType": "brand-profile",
                            "priority": "P1" if num <= 15 else "P2",
                            "source": "SRC-02",
                            "status": "mapped",
                        })

        # Fallback if D used bullet lists
        if not brand_keywords:
            d_text = "\n".join(sec_map.get("D", []))
            for part in re.split(r"[；;\n]", d_text):
                part = re.sub(r"^[-*]\s*\*\*[^：]+：\*\*", "", part).strip()
                if part and len(part) <= 40:
                    brand_keywords.append(part)

        # Parse E: price increment notes
        price_notes = [l.strip() for l in sec_map.get("E", []) if l.strip()]

        # Parse F: FAQs (6 per brand -> 204)
        brand_faqs: list[dict] = []
        f_lines = sec_map.get("F", [])
        cur_q: str | None = None
        cur_a: list[str] = []
        for l in f_lines:
            s = l.strip()
            mq = re.match(r"^(?:\*\*)?Q\d+[.、:：\s]*(.+?)(?:\*\*)?$", s)
            ma = re.match(r"^(?:\*\*)?A\d*[.、:：\s]*(.+)$", s)
            if mq:
                if cur_q and cur_a:
                    brand_faqs.append({"question": cur_q, "answer": " ".join(cur_a).strip()})
                cur_q = mq.group(1).strip().strip("*").strip()
                cur_a = []
            elif ma and cur_q:
                cur_a.append(ma.group(1).strip().strip("*").strip())
            elif s.startswith("###") or s.startswith("---"):
                continue
            elif cur_q and s and cur_a:
                cur_a.append(s)
        if cur_q and cur_a:
            brand_faqs.append({"question": cur_q, "answer": " ".join(cur_a).strip()})

        # Alternate FAQ pattern: **Q1：...** or numbered **1. ...**
        if not brand_faqs:
            q_matches = re.findall(r"\*\*([^*？?]+[？?])\*\*\s*\n+\s*(.+)", "\n".join(f_lines))
            for q, a in q_matches:
                brand_faqs.append({"question": q.strip(), "answer": a.strip()})

        for fi, faq in enumerate(brand_faqs, 1):
            all_faqs.append({
                "faqId": f"{brand_id}-faq-{fi:02d}",
                "brandId": brand_id,
                "brandName": name,
                "ownerUrl": f"/brands/{slug}/",
                "question": faq["question"],
                "answer": faq["answer"],
                "source": "SRC-02",
            })

        # Parse H: raw archive (plans, urls, discount, launch year, payments, perf, ai)
        h_lines = sec_map.get("H", [])
        h_text = "\n".join(h_lines)

        # Raw yen price table lines across the entire brand H section
        brand_plans: list[dict] = []
        plan_seq = 0
        current_header: list[str] = []
        for rel_i, l in enumerate(h_lines):
            s = l.strip()
            abs_line = start_i + len(block) - len(h_lines) + rel_i + 1
            if s.startswith("|") and "---" not in s:
                cols = [c.strip() for c in s.strip("|").split("|")]
                if "¥" in s or "￥" in s:
                    plan_seq += 1
                    price_val = None
                    price_cell = ""
                    traffic_cell = ""
                    for c in cols:
                        if ("¥" in c or "￥" in c) and price_val is None:
                            price_val = parse_price_number(c)
                            price_cell = c
                    # Identify traffic cell
                    for c in cols:
                        if re.search(r"\d+(?:\.\d+)?\s*(?:GB|TB|G)", c, re.I) and "¥" not in c:
                            traffic_cell = c
                            break
                    traffic_gb, traffic_scope = parse_traffic_gb(s)
                    billing_cycle = parse_billing_cycle(price_cell + " " + s)
                    plan_name = cols[0] if cols else f"套餐 {plan_seq}"
                    # Detect approximate / non-comparable / historical rows
                    is_approx = bool(re.search(r"(约|折合|起|≈)", price_cell))
                    is_missing_traffic = traffic_gb is None
                    is_historical = commercial_status == "historical_archive"
                    if is_historical:
                        comparable_status = "historical"
                    elif is_approx or is_missing_traffic:
                        comparable_status = "needs_verification"
                    else:
                        comparable_status = "raw_extracted"

                    plan_obj = {
                        "planId": f"{brand_id}-p{plan_seq:02d}",
                        "brandId": brand_id,
                        "brandName": name,
                        "planName": plan_name,
                        "rawRow": s,
                        "columns": cols,
                        "header": current_header,
                        "priceText": price_cell,
                        "priceCny": price_val,
                        "billingCycle": billing_cycle,
                        "trafficText": traffic_cell or None,
                        "trafficGb": traffic_gb,
                        "trafficScope": traffic_scope,
                        "isApproximatePrice": is_approx,
                        "isHistorical": is_historical,
                        "comparableStatus": comparable_status,
                        "sourceFile": "SRC-02",
                        "sourceLine": abs_line,
                    }
                    brand_plans.append(plan_obj)
                    raw_plans.append(plan_obj)
                else:
                    current_header = cols

        # Extract URLs from C entry row + H section
        entry_val = fact_by_suffix.get("entry", {}).get("value", "")
        raw_urls = extract_urls(entry_val + " " + h_text)
        # Special preservation check for Kuaili duplicate HTTPS
        if "https://https://" in (entry_val + h_text):
            dup_match = re.search(r"https://https://[^\s`）)\]]+", entry_val + " " + h_text)
            if dup_match and dup_match.group(0) not in raw_urls:
                raw_urls.append(dup_match.group(0))

        # Discount codes
        offer_val = fact_by_suffix.get("offer", {}).get("value", "")
        discount_codes: list[str] = []
        for m_code in re.finditer(r"优惠码[：:\s`]*([A-Za-z0-9_-]{2,24})|邀请码[：:\s`]*([A-Za-z0-9_-]{2,24})", offer_val + " " + h_text):
            c = (m_code.group(1) or m_code.group(2) or "").strip()
            if c and c not in discount_codes and c.lower() not in {"无", "暂无", "none"}:
                discount_codes.append(c)
        if brand_id == "roxi" and "leon" not in discount_codes:
            if "leon" in block_text.lower():
                discount_codes.append("leon")

        # Launch year
        m_year = re.search(r"(20\d{2})\s*年?(?:开业|运营|创立|成立|至今)", offer_val + " " + block_text)
        launch_year = int(m_year.group(1)) if m_year else None

        # Payment methods
        payment_methods: list[str] = []
        for pm in ["支付宝", "微信", "USDT", "PayPal", "信用卡", "银行卡"]:
            if pm in block_text:
                payment_methods.append(pm)

        # Client support extraction (strictly from client fact + H raw text)
        client_fact_val = fact_by_suffix.get("client", {}).get("value", "")
        network_fact_val = fact_by_suffix.get("network", {}).get("value", "")
        limits_fact_val = fact_by_suffix.get("limits", {}).get("value", "")
        perf_fact_val = fact_by_suffix.get("performance", {}).get("value", "")
        avail_fact_val = fact_by_suffix.get("availability", {}).get("value", "")

        # Detect protocols mentioned in brand text
        protocols = [
            p for p in ["VLESS", "VMess", "Shadowsocks", "Trojan", "Hysteria 2", "Hysteria2", "AnyTLS", "TUIC"]
            if re.search(re.escape(p), network_fact_val + " " + h_text, re.I)
        ]
        if "Hysteria2" in protocols and "Hysteria 2" in protocols:
            protocols.remove("Hysteria2")

        network_types = [
            nt for nt in ["IEPL", "IPLC", "BGP", "中转", "直连", "CN2", "家宽", "原生IP", "内网专线"]
            if nt in (network_fact_val + " " + h_text)
        ]

        # Regions
        regions = [
            rg for rg in ["香港", "台湾", "日本", "新加坡", "美国", "马来西亚", "英国", "法国", "德国", "土耳其", "泰国", "巴西", "韩国", "加拿大", "澳大利亚", "荷兰", "俄罗斯", "印度"]
            if rg in (network_fact_val + " " + h_text)
        ]

        # Client capability summary (conservative, evidence-based)
        client_text = client_fact_val
        mentions_clash = bool(re.search(r"Clash", client_fact_val, re.I)) and not bool(re.search(r"(未提及|未说明|无)[^；。]*Clash", client_fact_val, re.I))
        mentions_sr = bool(re.search(r"Shadowrocket|小火箭", client_fact_val, re.I))
        mentions_native = bool(re.search(r"(自研客户端|专属客户端|自有客户端)", client_fact_val))
        mentions_third_party = bool(re.search(r"(支持|提供|资料列|兼容)[^；。]*(第三方订阅|通用订阅|第三方客户端)|(第三方订阅|通用订阅)(?!.*(未|待|冲突|不提供|仅限|需核对是否))", client_fact_val))
        if re.search(r"(是否支持|是否提供|未说明|未给出|待核实|仅注明)[^；。]*(第三方订阅|通用订阅)", client_fact_val):
            mentions_third_party = False

        if name in CONFLICT_CLIENT_BRANDS:
            sub_status = "conflict"
            compat_grade = "E"
            sub_note = f"{name}原始资料正文与汇总描述存在冲突，不能自动确认支持第三方订阅，须核实后再用。"
        elif name in EXPLICIT_NATIVE_ONLY:
            sub_status = "native_only"
            compat_grade = "F"
            sub_note = "资料注明仅使用专属/自研客户端登录或正文明确不提供订阅链接。"
        elif brand_id == "kuaili":
            sub_status = "plan_limited"
            compat_grade = "D"
            sub_note = "原资料明确Clash与Shadowrocket仅限一次性订阅，普通月付档不能据此认定支持；当前清单缺少一次性价格表。"
        elif mentions_clash or mentions_sr or mentions_third_party:
            sub_status = "documented"
            compat_grade = "C"
            sub_note = "品牌资料提及相关客户端或第三方订阅，但具体套餐、系统版本及配置格式仍需核实。"
        elif mentions_native:
            sub_status = "native_mentioned_unverified"
            compat_grade = "G"
            sub_note = "资料提及自研/专属客户端，但是否另提供第三方通用订阅待核实。"
        else:
            sub_status = "unknown"
            compat_grade = "G"
            sub_note = "当前资料未明确说明客户端与第三方订阅条件，保持待核实状态。"

        # Device limit
        device_limit = None
        m_dev = re.search(r"(不限设备|无限制设备|\d+\s*台(?:设备)?|\d+\s*个?(?:在线|设备|终端))", client_text + " " + h_text)
        if m_dev:
            device_limit = m_dev.group(1)

        brands.append({
            "brandId": brand_id,
            "slug": slug,
            "name": name,
            "tierLabel": tier_label,
            "sourceIndex": num,
            "commercialOrder": commercial_order,
            "commercialStatus": commercial_status,
            "serviceStatus": "historical_unverified" if commercial_status == "historical_archive" else "unverified_live",
            "launchYear": launch_year,
            "seo": {
                "title": seo_title,
                "h1": seo_h1,
                "description": seo_desc,
                "searchIntent": search_intent,
                "infoGain": info_gain,
            },
            "answerFirst": answer_first,
            "facts": facts,
            "clientSummary": {
                "rawText": client_fact_val or None,
                "subscriptionStatus": sub_status,
                "compatibilityGrade": compat_grade,
                "note": sub_note,
                "mentionsNativeClient": mentions_native,
                "mentionsThirdPartySub": mentions_third_party,
                "mentionsClashInClientField": mentions_clash,
                "mentionsShadowrocketInClientField": mentions_sr,
            },
            "networkTypes": network_types,
            "protocols": protocols,
            "regions": regions,
            "deviceLimit": device_limit,
            "concurrentSessions": None,
            "paymentMethods": payment_methods,
            "discountCodes": discount_codes,
            "affiliateUrls": raw_urls,
            "officialEntry": SAFE_GUANGSUYUN_AFF if brand_id == "guangsuyun" else (raw_urls[0] if raw_urls else None),
            "planCount": len(brand_plans),
            "plans": brand_plans,
            "priceNotes": price_notes,
            "performanceTextRecord": perf_fact_val or None,
            "aiStreamingTextRecord": avail_fact_val or None,
            "limitations": limits_fact_val or None,
            "keywords": brand_keywords,
            "faqs": brand_faqs,
            "sourceReferences": ["SRC-02"] + (["SRC-01"] if brand_id == "guangsuyun" else []),
            "sourceLineStart": start_i + 1,
            "sourceLineEnd": end_i,
            "reviewStatus": "needs_verification" if commercial_status != "historical_archive" else "archived",
            "indexable": commercial_status != "historical_archive" or True,
        })

    return brands, raw_plans, all_keywords, all_faqs


def parse_clients(path: Path) -> list[dict]:
    text = path.read_text(encoding="utf-8", errors="replace")
    lines = text.splitlines()

    # Split by 04.XX｜Name
    markers: list[tuple[int, int, str]] = []
    for i, l in enumerate(lines):
        m = re.match(r"^04\.(\d{2})｜(.+?)\s*$", l.strip())
        if m:
            markers.append((i, int(m.group(1)), m.group(2).strip()))

    clients: list[dict] = []
    for idx, (si, num, title_name) in enumerate(markers):
        ei = markers[idx + 1][0] if idx + 1 < len(markers) else len(lines)
        for j in range(si, ei):
            if re.match(r"^05｜", lines[j].strip()):
                ei = j
                break
        block = lines[si:ei]
        kv: dict[str, str] = {}
        faqs: list[dict] = []
        cur_q: str | None = None
        for l in block:
            s = l.strip()
            if not s or set(s) == {"="}:
                continue
            mf = re.match(r"^([^：:]{2,22})[：:]\s*(.+)$", s)
            if mf:
                k, v = mf.group(1).strip(), mf.group(2).strip()
                if k.startswith("AEO问答"):
                    cur_q = v
                elif k == "答" and cur_q:
                    faqs.append({"question": cur_q, "answer": v})
                    cur_q = None
                else:
                    kv[k] = v

        cid = kv.get("客户端ID", f"client-{num:02d}").strip()
        platforms_raw = kv.get("平台范围", "")
        platforms = []
        for p_key, p_norm in [
            ("Windows", "windows"),
            ("macOS", "macos"),
            ("Android", "android"),
            ("iOS", "ios"),
            ("iPadOS", "ios"),
            ("Linux", "linux"),
            ("OpenWrt", "router"),
            ("ImmortalWrt", "router"),
        ]:
            if p_key.lower() in platforms_raw.lower() and p_norm not in platforms:
                platforms.append(p_norm)

        features = kv.get("功能事实与更新", "")
        focus = kv.get("独立研究方向", "")
        cores = [c for c in ["Mihomo", "Clash Meta", "Xray", "sing-box", "v2ray"] if c.lower() in (features + " " + focus).lower()]
        protocols = [p for p in ["VLESS", "VMess", "Shadowsocks", "Trojan", "Hysteria 2", "TUIC"] if p.lower() in (features + " " + focus).lower()]
        formats = [fmt for fmt in ["Clash YAML", "YAML", "JSON", "sing-box", "URI", "SIP002"] if fmt.lower() in (features + " " + focus).lower()]
        official_url = kv.get("官方项目/产品入口", "")
        kws = [k.strip() for k in re.split(r"[；;]", kv.get("搜索关键词（12组候选）", "")) if k.strip()]

        is_paid_store = cid in {"shadowrocket", "stash", "quantumult-x", "surge-5", "surge-mac"}
        clients.append({
            "clientId": cid,
            "slug": cid,
            "order": num,
            "name": kv.get("名称/别名", title_name),
            "platformsRaw": platforms_raw,
            "platforms": platforms,
            "cores": cores,
            "protocolsMentioned": protocols,
            "configFormats": formats,
            "officialUrl": official_url or None,
            "licenseType": "paid_store_check" if is_paid_store else "open_source_or_free_check",
            "features": features,
            "researchFocus": focus,
            "answerFirst": kv.get("Answer-First介绍", ""),
            "seoTitle": kv.get("SEO Title", ""),
            "h1": kv.get("H1", ""),
            "metaDescription": kv.get("Meta Description", ""),
            "keywords": kws,
            "geoRelations": kv.get("GEO实体关系", ""),
            "faqs": faqs,
            "tutorialTopics": kv.get("原创教程选题", ""),
            "checkedNote": kv.get("资料检查", ""),
            "sourceRef": "SRC-05",
            "reviewStatus": "needs_verification",
        })

    return clients


def parse_ai_tools(path: Path) -> list[dict]:
    text = path.read_text(encoding="utf-8", errors="replace")
    lines = text.splitlines()
    markers = []
    for i, l in enumerate(lines):
        m = re.match(r"^=+\s*(AI-\d{3})｜(.+?)\s*=+$", l.strip())
        if m:
            markers.append((i, m.group(1), m.group(2).strip()))

    tools: list[dict] = []
    for idx, (si, aid, name) in enumerate(markers):
        ei = markers[idx + 1][0] if idx + 1 < len(markers) else len(lines)
        for j in range(si, ei):
            if re.match(r"^04｜", lines[j].strip()):
                ei = j
                break
        block = lines[si:ei]
        kv: dict[str, str] = {}
        faqs: list[dict] = []
        cur_q = None
        for l in block:
            s = l.strip()
            if not s:
                continue
            mf = re.match(r"^([^：:]{2,26})[：:]\s*(.+)$", s)
            if mf:
                k, v = mf.group(1).strip(), mf.group(2).strip()
                if re.match(r"^(AEO)?\s*Q\d*", k):
                    cur_q = v
                elif re.match(r"^A\d*$", k) and cur_q:
                    faqs.append({"question": cur_q, "answer": v})
                    cur_q = None
                else:
                    kv[k] = v
        # Extract slug/id cleanly
        entity_id = re.sub(r"[^a-z0-9-]+", "-", name.lower()).strip("-") or aid.lower()
        cat_field = kv.get("分类", kv.get("所属分类", kv.get("类别", "AI工具")))
        if "；" in cat_field:
            cat_field = cat_field.split("；", 1)[0]
        official_url = None
        for v in kv.values():
            urls = extract_urls(v)
            if urls and ("官方" in str(list(kv.keys())) or official_url is None):
                official_url = urls[0]
                if "官方" in v or v.startswith("http"):
                    break
        if "官方入口" in kv:
            u = extract_urls(kv["官方入口"])
            if u:
                official_url = u[0]

        tools.append({
            "toolId": aid,
            "entityId": entity_id,
            "name": name,
            "category": cat_field.strip(),
            "provider": kv.get("提供方", kv.get("厂商", None)),
            "officialUrl": official_url,
            "summary": kv.get("Answer-First介绍", kv.get("一句话定义", kv.get("定义", ""))),
            "pricingModel": kv.get("定价模式", kv.get("收费与权益", kv.get("费用结构", "以官方页面为准"))),
            "platforms": kv.get("适用平台", kv.get("平台", "Web / 详见官方")),
            "limitations": kv.get("使用限制", kv.get("风险与限制", kv.get("限制条件", ""))),
            "keywords": [k.strip() for k in re.split(r"[；;]", kv.get("SEO候选词（不代表实际搜索量）", kv.get("候选关键词", ""))) if k.strip()],
            "faqs": faqs,
            "rawFields": kv,
            "sourceRef": "SRC-07",
            "reviewStatus": "needs_verification",
        })
    return tools


def parse_free_resources(path: Path) -> list[dict]:
    text = path.read_text(encoding="utf-8", errors="replace")
    lines = text.splitlines()
    markers = []
    for i, l in enumerate(lines):
        m = re.match(r"^###\s+(FR-\d{3})｜(.+?)\s*$", l.strip())
        if m:
            markers.append((i, m.group(1), m.group(2).strip()))

    resources: list[dict] = []
    for idx, (si, fid, name) in enumerate(markers):
        ei = markers[idx + 1][0] if idx + 1 < len(markers) else len(lines)
        for j in range(si, ei):
            if lines[j].startswith("# 04｜") or lines[j].startswith("## "):
                if j > si:
                    ei = j
                    break
        block = lines[si:ei]
        kv: dict[str, str] = {}
        faqs: list[dict] = []
        cur_q = None
        for l in block:
            s = l.strip()
            if not s or s.startswith("### "):
                continue
            mf = re.match(r"^([^：:]{2,26})[：:]\s*(.+)$", s)
            if mf:
                k, v = mf.group(1).strip(), mf.group(2).strip()
                if re.match(r"^AEO\s*Q\d+$", k):
                    cur_q = v
                elif re.match(r"^A\d+$", k) and cur_q:
                    faqs.append({"question": cur_q, "answer": v})
                    cur_q = None
                else:
                    kv[k] = v

        # Parse composite line: 资源ID：...；提供方：...；所属分类：...；访问平台：...
        meta_line = kv.get("资源ID", "")
        meta_parts = {}
        if "；" in meta_line:
            segs = meta_line.split("；")
            meta_parts["resourceId"] = segs[0].strip()
            for seg in segs[1:]:
                if "：" in seg:
                    pk, pv = seg.split("：", 1)
                    meta_parts[pk.strip()] = pv.strip()
        else:
            meta_parts["resourceId"] = meta_line.strip() or fid.lower()

        official_urls = extract_urls(kv.get("官方入口", ""))
        resources.append({
            "resourceId": fid,
            "slug": meta_parts.get("resourceId", fid.lower()).rstrip("。."),
            "name": name,
            "provider": meta_parts.get("提供方", ""),
            "category": meta_parts.get("所属分类", "免费资源"),
            "platform": meta_parts.get("访问平台", "").rstrip("。."),
            "freeType": kv.get("免费类型", "待核实").rstrip("。."),
            "officialUrl": official_urls[0] if official_urls else None,
            "summary": kv.get("Answer-First介绍", ""),
            "limitations": kv.get("使用条件与限制", ""),
            "tutorialDirection": kv.get("原创教程选题及步骤方向", ""),
            "comparison": kv.get("横向对比研究", ""),
            "keywords": [k.strip() for k in re.split(r"[；;]", kv.get("SEO候选词（不代表实际搜索量）", "")) if k.strip()],
            "faqs": faqs,
            "sourceRef": "SRC-06",
            "reviewStatus": "needs_verification",
        })
    return resources


def parse_short_drama(path: Path) -> dict:
    text = path.read_text(encoding="utf-8", errors="replace")
    lines = text.splitlines()
    markers = []
    for i, l in enumerate(lines):
        m = re.match(r"^(SD-\d{3})｜(.+?)\s*$", l.strip())
        if m:
            markers.append((i, m.group(1), m.group(2).strip()))

    tools: list[dict] = []
    total_kw = 0
    total_tool_qa = 0
    for idx, (si, sid, name) in enumerate(markers):
        ei = markers[idx + 1][0] if idx + 1 < len(markers) else len(lines)
        for j in range(si, ei):
            if re.match(r"^04｜", lines[j].strip()):
                ei = j
                break
        block = lines[si:ei]
        kv: dict[str, str] = {}
        faqs: list[dict] = []
        cur_q: str | None = None
        for l in block:
            s = l.strip()
            if not s or s.startswith("SD-") or set(s) == {"="}:
                continue
            mf = re.match(r"^([^：:]{2,26})[：:]\s*(.+)$", s)
            if mf:
                k, v = mf.group(1).strip(), mf.group(2).strip()
                if re.match(r"^AEO\s*Q\d+$", k):
                    cur_q = v
                elif re.match(r"^A\d+$", k) and cur_q:
                    faqs.append({"question": cur_q, "answer": v})
                    cur_q = None
                else:
                    kv[k] = v

        kws = []
        for k in kv:
            if "关键词" in k or "候选词" in k:
                kws = [w.strip() for w in re.split(r"[；;、]", kv[k]) if w.strip()]
                break
        total_kw += len(kws)
        total_tool_qa += len(faqs)

        cat = kv.get("分类", kv.get("工具分类", kv.get("所属分类", kv.get("类别", kv.get("主分类", "")))))
        official_url = None
        for k in ("官方或候选入口", "官方入口", "官网/入口", "来源", "官方来源"):
            if k in kv:
                u = extract_urls(kv[k])
                if u:
                    official_url = u[0]
                    break
        tools.append({
            "dramaToolId": sid,
            "name": name,
            "category": cat.split("；")[0].strip() if cat else "AI短剧工具",
            "officialUrl": official_url,
            "summary": kv.get("核心定位", kv.get("Answer-First介绍", kv.get("核心作用", kv.get("功能简介", "")))),
            "limitations": kv.get("使用条件与限制", kv.get("限制条件", kv.get("使用限制", kv.get("权利与限制", "")))),
            "keywords": kws,
            "faqs": faqs,
            "sourceRef": "SRC-08",
        })

    # Topic-level 20 FAQs (section 15)
    topic_faqs: list[dict] = []
    in_sec15 = False
    for l in lines:
        s = l.strip()
        if s.startswith("15｜专题级AEO问答"):
            in_sec15 = True
            continue
        if in_sec15 and re.match(r"^16｜", s):
            break
        if in_sec15:
            m = re.match(r"^Q(\d+)\s*(.+?)A[：:]\s*(.+)$", s)
            if m:
                topic_faqs.append({
                    "id": f"SD-FAQ-{int(m.group(1)):02d}",
                    "question": m.group(2).strip(),
                    "answer": m.group(3).strip(),
                })

    return {
        "toolCount": len(tools),
        "totalKeywords": total_kw,
        "totalToolFaqs": total_tool_qa,
        "topicFaqCount": len(topic_faqs),
        "categories": [
            {"id": "script", "name": "剧本策划", "desc": "大纲、分集结构、角色设定与台词润色"},
            {"id": "character-image", "name": "角色与分镜", "desc": "角色设定卡、画面风格与分镜关键帧"},
            {"id": "video-gen", "name": "视频生成", "desc": "文生视频、图生视频与镜头运动控制"},
            {"id": "studio", "name": "创作工作室", "desc": "多模型集成工作台与流程管理"},
            {"id": "audio", "name": "配音与音频", "desc": "角色配音、音效合成与背景音乐"},
            {"id": "editing", "name": "剪辑字幕与画质交付", "desc": "剪辑合成、字幕校对、超分与成片交付"},
        ],
        "tools": tools,
        "topicFaqs": topic_faqs,
    }


def build_speedtest_evidence(speedtest_dir: Path | None, gsy_dir: Path | None) -> dict:
    records: list[dict] = []
    manifest_info: dict[str, Any] = {}
    if speedtest_dir and speedtest_dir.is_dir():
        mp = speedtest_dir / "speedtest-manifest.json"
        if mp.is_file():
            manifest = json.loads(mp.read_text(encoding="utf-8"))
            manifest_info = {
                "packageVersion": manifest.get("packageVersion"),
                "batchId": manifest.get("batchId"),
                "measurementDate": manifest.get("measurementDate"),
                "measurementTimezone": manifest.get("measurementTimezone"),
                "commonLimitations": manifest.get("commonLimitations", []),
            }
            for item in manifest.get("assets", []):
                brand_name = item["brand"]
                slug_hint = brand_name.lower().replace(" ", "")
                records.append({
                    "evidenceId": f"st-20260811-{len(records)+1:02d}",
                    "brand": brand_name,
                    "originalFilename": item["file"],
                    "publicImage": f"/images/speedtests/{slug_hint}-2026-08-11.webp",
                    "testedAt": item["testedAt"],
                    "protocolDisplayed": item["protocolDisplayed"],
                    "toolFamily": item["toolFamily"],
                    "dateConfidence": item["dateConfidence"],
                    "reviewNote": item.get("reviewNote"),
                    "dataStatus": "measured",
                    "reviewStatus": "review-required",
                    "pack": "IMG-PACK-ST",
                    "testType": "speed",
                    "sourceNote": "用户提供的原始节点测速截图（2026-08-11批次）；不同品牌测试时间不同，不用于跨品牌严格排名。",
                })
        # Extra 3 files not listed in manifest (inspected directly!)
        extras = [
            ("微风网络", "微风-节点测速实测.png", "/images/speedtests/weifeng-2026-07-19.webp", "2026-07-19T18:38:20+08:00", "VLESS", "MiaoKo 4.3.3 (696) / 4.7.0 (A11-32) 珠海联通9Gbps 32线程", "speed"),
            ("无忧链接", "无忧链接.jpg", "/images/speedtests/wuyou-speed-2026-07-18.webp", "2026-07-18T21:40:48+08:00", "VLESS", "MiaoKo 4.3.3 (696) / 4.7.0 (A11-32) 珠海联通9Gbps 32线程", "speed"),
            ("无忧链接", "无忧链接2.jpg", "/images/speedtests/wuyou-unlock-2026-07-18.webp", "2026-07-18T21:47:23+08:00", "VLESS", "MiaoKo 4.3.3 (696) / 4.7.0 (A11-32) 御三家流媒体", "unlock"),
        ]
        for b, fn, pub, ts, proto, tool, ttype in extras:
            if (speedtest_dir / fn).is_file():
                records.append({
                    "evidenceId": f"st-extra-{len(records)+1:02d}",
                    "brand": b,
                    "originalFilename": fn,
                    "publicImage": pub,
                    "testedAt": ts,
                    "protocolDisplayed": proto,
                    "toolFamily": tool,
                    "dateConfidence": "visible-in-image",
                    "reviewNote": "位于资料包内但未写入speedtest-manifest.json清单，已通过图像查看核对测试时间与协议。",
                    "dataStatus": "measured",
                    "reviewStatus": "review-required",
                    "pack": "IMG-PACK-ST",
                    "testType": ttype,
                    "sourceNote": "用户提供的附加历史测试截图；仅反映当次测试环境与时间点。",
                })

    if gsy_dir and gsy_dir.is_dir():
        gsy_meta = [
            ("photo_2026-08-19_12-13-01.jpg", "/images/evidence/gsy-unlock-ct-2026-08-19.webp", "2026-08-19T12:13:01+08:00", "Shadowsocks", "MiaoKo 4.3.3 (697) 长沙电信@2Gbps 6线程 normalspeed", "speed_unlock", "62/62节点，含Disney+/Netflix/YouTube/OpenAI/Gemini解锁字段"),
            ("photo_2026-08-19_12-13-50.jpg", "/images/evidence/gsy-unlock-cmcc-2026-08-19.webp", "2026-08-19T12:13:50+08:00", "Shadowsocks", "MiaoKo 4.3.3 (697) 广西移动@2Gbps 6线程 normalspeed", "speed_unlock", "62/62节点，含Disney+/Netflix/YouTube/OpenAI/Gemini解锁字段"),
            ("photo_2026-08-19_12-13-58.jpg", "/images/evidence/gsy-unlock-cu-2026-08-19.webp", "2026-08-19T12:13:58+08:00", "Shadowsocks", "MiaoKo 4.3.3 (697) 河北联通@2Gbps 6线程 normalspeed", "speed_unlock", "62/62节点，含Disney+/Netflix/YouTube/OpenAI/Gemini解锁字段"),
            ("photo_2026-08-19_12-18-40.jpg", "/images/evidence/gsy-stream-vless-2026-08-19.webp", "2026-08-19T12:18:40+08:00", "VLESS / AnyTLS", "MiaoKo 4.3.3 (696) / 4.7.0 珠海联通9Gbps单线程 基础流媒体", "unlock", "70/70节点，含YouTube/Netflix/Disney+/Bilibili/TikTok/DAZN/Abema/Bahamut/OpenAI/Steam"),
            ("photo_2026-08-19_12-20-10.jpg", "/images/evidence/gsy-speed-vless-2026-08-19.webp", "2026-08-19T12:20:10+08:00", "VLESS", "MiaoKo 4.3.3 (696) / 4.7.0 珠海联通9Gbps单线程 订阅速度", "speed", "70/70节点（截图显示至第60行），含美国02异常低速1.60KB原始记录"),
        ]
        for fn, pub, ts, proto, tool, ttype, note in gsy_meta:
            if (gsy_dir / fn).is_file():
                records.append({
                    "evidenceId": f"gsy-20260819-{len(records)+1:02d}",
                    "brand": "光速云",
                    "originalFilename": fn,
                    "publicImage": pub,
                    "testedAt": ts,
                    "protocolDisplayed": proto,
                    "toolFamily": tool,
                    "dateConfidence": "filename-timestamp-no-header-date",
                    "reviewNote": "图内标题域名经打码处理（*.*.dev / ^.com），未显示完整公历日期；日期取自原始文件名，发布前应复核订阅归属。",
                    "dataStatus": "measured",
                    "reviewStatus": "review-required",
                    "pack": "IMG-PACK-GSY",
                    "testType": ttype,
                    "sourceNote": note,
                })

    return {"manifest": manifest_info, "totalRecords": len(records), "records": records}


def build_compatibility_matrix(brands: list[dict], clients: list[dict]) -> list[dict]:
    """Generate conditional brand × client compatibility entries with honest evidence grades A-G."""
    focus_clients = ["clash-verge-rev", "flclash", "clash-mi", "v2rayn", "v2rayng", "shadowrocket", "stash", "sing-box-android", "hiddify", "karing", "openclash"]
    client_by_id = {c["clientId"]: c for c in clients}
    entries: list[dict] = []
    for b in brands:
        cs = b["clientSummary"]
        grade = cs["compatibilityGrade"]
        for cid in focus_clients:
            c = client_by_id.get(cid)
            if not c:
                continue
            is_clash_family = cid in {"clash-verge-rev", "flclash", "clash-mi", "openclash"}
            is_sr = cid == "shadowrocket"

            if grade == "F":
                status = "F"
                reason = "品牌资料注明专属/自研客户端登录且不提供订阅链接，第三方客户端判定不支持。"
                perm = "no_third_party_subscription"
            elif grade == "E":
                status = "E"
                reason = cs["note"]
                perm = "conflict"
            elif grade == "D" and b["brandId"] == "kuaili":
                if is_clash_family or is_sr:
                    status = "D"
                    reason = "原资料限定Clash与Shadowrocket仅支持一次性订阅；普通月付档不能据此认定支持，且当前缺一次性价格表。"
                    perm = "one_time_only"
                else:
                    status = "G"
                    reason = "资料仅明确提及Clash与Shadowrocket一次性订阅限制，其他客户端未说明。"
                    perm = "unknown"
            elif grade == "C":
                if (is_clash_family and cs["mentionsClashInClientField"]) or (is_sr and cs["mentionsShadowrocketInClientField"]):
                    status = "C"
                    reason = f"品牌资料明确提及{'Clash' if is_clash_family else 'Shadowrocket'}；具体系统、客户端版本与各套餐权限仍待核实。"
                    perm = "brand_documented"
                elif cs["mentionsThirdPartySub"]:
                    status = "G"
                    reason = "品牌资料提及第三方订阅，但未点名该具体客户端及对应版本，保持待核实。"
                    perm = "third_party_mentioned"
                else:
                    status = "G"
                    reason = "缺少该具体客户端的明确品牌资料记录，保持待核实。"
                    perm = "unknown"
            else:
                status = "G"
                reason = cs["note"]
                perm = "unknown"

            entries.append({
                "compatibilityId": f"cmp-{b['brandId']}-{cid}",
                "brandId": b["brandId"],
                "brandName": b["name"],
                "planId": None,
                "clientId": cid,
                "clientName": c["name"],
                "platforms": c["platforms"],
                "permissionType": perm,
                "supportStatus": status,
                "evidenceType": "vendor_text_audit" if status in {"C", "D", "E", "F"} else "missing",
                "reason": reason,
                "checkedAt": "2026-12-19",
                "testedAt": None,
                "reviewStatus": "needs_verification",
            })
    return entries


def build_protocols() -> list[dict]:
    return [
        {
            "protocolId": "vless",
            "name": "VLESS",
            "slug": "vless",
            "category": "代理协议",
            "summary": "无状态轻量传输协议，本身不强制内置加密，通常配合TLS或REALITY等传输安全层使用。",
            "clientNote": "主流Mihomo、Xray、sing-box内核均涉及支持，但具体传输组合（如REALITY、Vision）高度依赖客户端内核版本。",
            "pitfall": "机场写明支持VLESS不等于一定能用旧版Clash，需核对内核是否升级到Mihomo及订阅模板是否兼容。",
        },
        {
            "protocolId": "trojan",
            "name": "Trojan",
            "slug": "trojan",
            "category": "代理协议",
            "summary": "模仿标准TLS/HTTPS流量的代理协议，依赖有效TLS证书与密码鉴权。",
            "clientNote": "Clash/Mihomo、Shadowrocket、Stash、v2rayN/NG、sing-box均广泛支持常见Trojan配置。",
            "pitfall": "若域名证书过期、系统时间偏差过大或SNI配置错误，会表现为全部节点TLS握手超时。",
        },
        {
            "protocolId": "shadowsocks",
            "name": "Shadowsocks (SS)",
            "slug": "shadowsocks",
            "category": "代理协议",
            "summary": "经典的轻量加密代理协议，配置简单、跨平台兼容面广，常见AEAD及SS-2022加密方式。",
            "clientNote": "几乎所有主流第三方客户端都支持传统AEAD加密，但SS-2022需要较新的内核版本。",
            "pitfall": "部分品牌测速截图显示Shadowsocks而宣传页写VLESS，往往源于不同订阅接口或历史节点差异。",
        },
        {
            "protocolId": "vmess",
            "name": "VMess",
            "slug": "vmess",
            "category": "代理协议",
            "summary": "V2Ray生态早期核心协议，依赖UUID鉴权，支持多种底层传输方式。",
            "clientNote": "v2rayN、v2rayNG、Mihomo、sing-box及Shadowrocket均支持标准VMess节点。",
            "pitfall": "对客户端系统时间精度较敏感，时间偏移较大可能导致鉴权失败而看似节点超时。",
        },
        {
            "protocolId": "hysteria2",
            "name": "Hysteria 2",
            "slug": "hysteria2",
            "category": "代理协议",
            "summary": "基于QUIC（UDP）的拥塞控制传输协议，在高丢包或高延迟链路上具有特定吞吐表现。",
            "clientNote": "需要较新版本的Mihomo、sing-box、Shadowrocket、Stash等内核与客户端。",
            "pitfall": "受运营商UDP QoS或路由器防火墙影响明显；若网络环境限速或屏蔽UDP，表现可能不如TCP协议。",
        },
        {
            "protocolId": "anytls",
            "name": "AnyTLS",
            "slug": "anytls",
            "category": "代理协议",
            "summary": "较新的TLS代理协议，在部分最新节点与测试截图中可见（如光速云2026-08-19多协议测试截图）。",
            "clientNote": "对客户端和内核版本要求较新，旧版Clash客户端可能无法解析对应订阅节点。",
            "pitfall": "订阅里混入AnyTLS节点时，应确认所用客户端内核是否已升级支持，否则会出现节点列表缺失。",
        },
    ]


def main() -> None:
    parser = argparse.ArgumentParser(description="Ingest CLASH TIZI source materials into structured JSON & audit reports.")
    parser.add_argument("--sources-dir", required=True, help="Directory containing the 9 source TXT files.")
    parser.add_argument("--speedtest-dir", required=False, help="Optional speedtest evidence pack directory.")
    parser.add_argument("--gsy-media-dir", required=False, help="Optional Guangsuyun screenshot pack directory.")
    args = parser.parse_args()

    src_dir = Path(args.sources_dir)
    st_dir = Path(args.speedtest_dir) if args.speedtest_dir else None
    gsy_dir = Path(args.gsy_media_dir) if args.gsy_media_dir else None

    if not src_dir.is_dir():
        raise SystemExit(f"Source directory not found: {src_dir}")

    now_iso = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    inventory: list[dict] = []
    resolved: dict[str, Path] = {}

    for sid, kw, role in SOURCE_SPECS:
        found = find_source_file(src_dir, kw)
        if not found:
            inventory.append({"sourceId": sid, "role": role, "status": "missing", "expectedKey": kw})
            continue
        text = found.read_text(encoding="utf-8", errors="replace")
        resolved[sid] = found
        inventory.append({
            "sourceId": sid,
            "role": role,
            "filename": found.name,
            "sizeBytes": found.stat().st_size,
            "lineCount": len(text.splitlines()),
            "charCount": len(text),
            "sha256": sha256_file(found),
            "readStatus": "completed",
            "ingestedAt": now_iso,
        })

    # Parse datasets
    brands, raw_plans, keywords, faqs = parse_brands(resolved["SRC-02"])
    clients = parse_clients(resolved["SRC-05"])
    ai_tools = parse_ai_tools(resolved["SRC-07"])
    free_resources = parse_free_resources(resolved["SRC-06"])
    short_drama = parse_short_drama(resolved["SRC-08"])
    speedtests = build_speedtest_evidence(st_dir, gsy_dir)
    compat_matrix = build_compatibility_matrix(brands, clients)
    protocols = build_protocols()

    # Cross-check Guangsuyun primary TXT (SRC-01) presence
    gsy_brand = next((b for b in brands if b["brandId"] == "guangsuyun"), None)
    if gsy_brand:
        gsy_brand["officialEntry"] = SAFE_GUANGSUYUN_AFF
        if SAFE_GUANGSUYUN_AFF not in gsy_brand["affiliateUrls"]:
            gsy_brand["affiliateUrls"].insert(0, SAFE_GUANGSUYUN_AFF)

    # Affiliate links registry
    affiliate_registry = []
    for b in brands:
        entries = []
        for idx, u in enumerate(b["affiliateUrls"]):
            if u.startswith("https://https://"):
                status = "error_duplicate_https"
            elif b["brandId"] == "guangsuyun" and u == SAFE_GUANGSUYUN_AFF:
                status = "primary_raw_verified_format"
            elif b["commercialStatus"] == "historical_archive":
                status = "historical"
            elif b["brandId"] in {"firefly", "yunjie"} and len(b["affiliateUrls"]) > 1:
                status = "candidate_conflict"
            else:
                status = "raw_unverified"
            entries.append({"url": u, "status": status, "isPrimary": idx == 0})
        affiliate_registry.append({
            "brandId": b["brandId"],
            "name": b["name"],
            "commercialOrder": b["commercialOrder"],
            "discountCodes": b["discountCodes"],
            "entries": entries,
            "disclosure": "含推广链接，通过链接注册可能为本站带来佣金。",
        })

    # Explicit conflicts register
    data_conflicts = [
        {"id": "CONF-01", "entity": "brand_index", "topic": "商业展示标题人数", "detail": "原标题写“第一主推＋12家重点推荐”，实际顶部名单共15家，按实际15家指定顺序保留。", "status": "resolved_by_source"},
        {"id": "CONF-02", "entity": "guangsuyun", "topic": "套餐数量差异", "detail": "主推专项资料(SRC-01)列出4档套餐(99元/年、25元/月、147元一次性、680元/月)；综合清单(SRC-02)另列34、68、138元月付档，均已保留并标注在售待核实。", "status": "documented"},
        {"id": "CONF-03", "entity": "kuaili", "topic": "重复HTTPS错误链接与Clash限制", "detail": "原始文本含重复https://https://错误链接；已保留原文供追溯，同时将Clash/Shadowrocket限定为一次性订阅，普通月付不可判定支持。", "status": "guarded"},
        {"id": "CONF-04", "entity": "wuyoulianjie", "topic": "第三方订阅描述冲突", "detail": "旧汇总与正文“专属客户端”表述存在冲突，兼容性判定等级标为E(冲突)。", "status": "needs_verification"},
        {"id": "CONF-05", "entity": "firefly", "topic": "客户端与计费周期冲突", "detail": "“专属客户端”与其他宣传冲突（等级E）；且“按月购买”括号与96元年付表冲突。", "status": "needs_verification"},
        {"id": "CONF-06", "entity": "weifeng", "topic": "新旧价格摘要差异", "detail": "详细价格表137元/年100GB/月、27元/月200GB优先，旧摘要保留为历史记录。", "status": "documented"},
        {"id": "CONF-07", "entity": "yinxingren", "topic": "月付流量与优惠码候选", "detail": "详细月付24元144GB优先于旧100GB；保留两个候选优惠码。", "status": "documented"},
        {"id": "CONF-08", "entity": "roxi", "topic": "注册地址与缺失标注冲突", "detail": "文档开头提供地址与2026运营记载，末尾缺失清单仍标未获取；邀请码leon来自用户反馈。", "status": "needs_verification"},
        {"id": "CONF-09", "entity": "kexinyun_speedtest", "topic": "测速图完整日期缺失", "detail": "可信云-节点测速实测.png 底部未清晰显示完整公历日期，按批次暂记2026-08-11，标注review-required。", "status": "review_required"},
        {"id": "CONF-10", "entity": "gsy_media_pack", "topic": "光速云解锁截图域名打码与日期", "detail": "5张2026-08-19截图顶部订阅域名经打码处理且无完整日期头；保留为历史证据并标注review-required，不宣称为全部套餐实测通过。", "status": "review_required"},
        {"id": "CONF-11", "entity": "indexing_policy", "topic": "默认索引策略对齐", "detail": "永久站点上线规则要求默认 indexable=true（通过 INDEXABLE=false 环境变量切换暂存屏蔽），已同时支持 Apache .htaccess 与 Cloudflare Pages _headers。", "status": "configured"},
    ]

    # Missing evidence register
    missing_evidence = [
        {"id": "MISS-01", "scope": "all_34_brands", "item": "当前在售状态、官网最新域名与退款条款独立核验", "status": "pending"},
        {"id": "MISS-02", "scope": "client_compatibility", "item": "覆盖全部OS与具体客户端版本的本站独立安装/连接实测（当前0条A级实测，仅有资料级C/D/E/F/G与历史测速图）", "status": "pending"},
        {"id": "MISS-03", "scope": "kuaili", "item": "支持Clash/Shadowrocket的一次性订阅价格表与额度细则", "status": "pending"},
        {"id": "MISS-04", "scope": "speedtest_pack", "item": "测试执行环境、运营商基础带宽、失败重试规则与原始机器可读CSV/JSON", "status": "pending"},
        {"id": "MISS-05", "scope": "cross_site_dedup", "item": "暂无授权跨站正文样本，跨站查重仅完成站内检测", "status": "not_available"},
        {"id": "MISS-06", "scope": "search_metrics", "item": "未接入Google Search Console / Bing Webmaster Tools真实查询数据，关键词无伪造搜索量", "status": "pending"},
    ]

    # Editorial review ledger
    editorial_ledger = []
    for b in brands:
        editorial_ledger.append({
            "url": f"/brands/{b['slug']}/",
            "title": b["seo"]["h1"],
            "tier": "S" if b["brandId"] == "guangsuyun" else ("A" if (b["commercialOrder"] or 99) <= 15 else "B"),
            "entityId": b["brandId"],
            "reviewStatus": "ready_for_review" if b["brandId"] == "guangsuyun" else ("archived" if b["commercialStatus"] == "historical_archive" else "needs_verification"),
            "evidenceState": b["clientSummary"]["compatibilityGrade"],
            "hasAffiliate": bool(b["affiliateUrls"]),
            "reviewer": None,
            "reviewedAt": None,
            "note": "自动生成初始台账，禁止程序伪造人工签核。",
            "indexable": True,
        })

    # Entity map
    entity_map = {
        "brandCount": len(brands),
        "clientCount": len(clients),
        "aiToolCount": len(ai_tools),
        "freeResourceCount": len(free_resources),
        "shortDramaToolCount": short_drama["toolCount"],
        "protocolCount": len(protocols),
        "brands": [{"id": b["brandId"], "name": b["name"], "slug": b["slug"], "commercialOrder": b["commercialOrder"]} for b in brands],
        "clients": [{"id": c["clientId"], "name": c["name"], "platforms": c["platforms"]} for c in clients],
    }

    # Platform index
    platforms = [
        {"id": "windows", "name": "Windows", "path": "/devices/windows/", "desc": "桌面端主力系统，重点核对系统代理、TUN权限、CPU架构（x64/ARM64）与Mihomo内核版本。"},
        {"id": "macos", "name": "macOS", "path": "/devices/macos/", "desc": "区分 Apple Silicon (arm64) 与 Intel (x86_64)，留意系统网络扩展与代理配置备份。"},
        {"id": "android", "name": "Android", "path": "/devices/android/", "desc": "检查 Android 版本、APK ABI 架构、VPN 权限与后台保活策略。"},
        {"id": "ios", "name": "iPhone / iPad", "path": "/devices/ios/", "desc": "iOS生态需区分合法商店区域、软件一次性授权费用与机场订阅权益。"},
        {"id": "linux", "name": "Linux", "path": "/devices/linux/", "desc": "区分桌面发行版与无头环境，核对 AppImage/DEB/RPM 与权限配置。"},
        {"id": "router", "name": "路由器 (OpenWrt)", "path": "/devices/router/", "desc": "重点核对固件版本、firewall4/LuCI 依赖、闪存空间与配置回滚方案。"},
    ]

    # Price history baseline snapshot
    price_history = [
        {
            "snapshotDate": "2026-12-19",
            "source": "SRC-01 / SRC-02",
            "note": "首次建库基准快照；未在无历史依据的情况下编造过往涨跌曲线。",
            "entries": [
                {"brandId": p["brandId"], "planId": p["planId"], "priceCny": p["priceCny"], "billingCycle": p["billingCycle"], "trafficGb": p["trafficGb"]}
                for p in raw_plans if p["priceCny"] is not None
            ],
        }
    ]

    # Write all structured databases
    write_json(DATA_DIR / "brands" / "brands.json", brands)
    write_json(DATA_DIR / "plans" / "raw-plans.json", raw_plans)
    write_json(DATA_DIR / "clients" / "clients.json", clients)
    write_json(DATA_DIR / "platforms" / "platforms.json", platforms)
    write_json(DATA_DIR / "compatibility" / "matrix.json", compat_matrix)
    write_json(DATA_DIR / "protocols" / "protocols.json", protocols)
    write_json(DATA_DIR / "evidence" / "speedtests.json", speedtests)
    write_json(DATA_DIR / "price-history" / "history.json", price_history)
    write_json(DATA_DIR / "affiliate" / "links.json", affiliate_registry)
    write_json(DATA_DIR / "entities" / "entities.json", entity_map)
    write_json(DATA_DIR / "keywords" / "keywords.json", keywords)
    write_json(DATA_DIR / "keywords" / "brand-faqs.json", faqs)
    write_json(DATA_DIR / "reviews" / "editorial-ledger.json", editorial_ledger)
    write_json(DATA_DIR / "ai" / "ai-tools.json", ai_tools)
    write_json(DATA_DIR / "ai" / "short-drama.json", short_drama)
    write_json(DATA_DIR / "resources" / "free-resources.json", free_resources)

    # Stats summary
    clash_documented_brands = [b["name"] for b in brands if b["clientSummary"]["mentionsClashInClientField"]]
    native_only_brands = [b["name"] for b in brands if b["clientSummary"]["subscriptionStatus"] == "native_only"]
    conflict_brands = [b["name"] for b in brands if b["clientSummary"]["subscriptionStatus"] == "conflict"]
    comparable_plans = [p for p in raw_plans if p["comparableStatus"] == "raw_extracted"]

    import_report = {
        "generatedAt": now_iso,
        "site": "https://clashtizi.sbs",
        "sourcesRead": sum(1 for x in inventory if x.get("readStatus") == "completed"),
        "sourcesTotal": len(SOURCE_SPECS),
        "counts": {
            "brands": len(brands),
            "commercialFeatured": sum(1 for b in brands if b["commercialOrder"] is not None),
            "historicalBrands": sum(1 for b in brands if b["commercialStatus"] == "historical_archive"),
            "rawPriceRows": len(raw_plans),
            "comparablePriceRows": len(comparable_plans),
            "brandKeywords": len(keywords),
            "brandFaqs": len(faqs),
            "clients": len(clients),
            "compatibilityRelations": len(compat_matrix),
            "aiTools": len(ai_tools),
            "freeResources": len(free_resources),
            "shortDramaTools": short_drama["toolCount"],
            "shortDramaTopicFaqs": short_drama["topicFaqCount"],
            "shortDramaToolFaqs": short_drama["totalToolFaqs"],
            "shortDramaKeywords": short_drama["totalKeywords"],
            "speedtestEvidenceImages": speedtests["totalRecords"],
            "conflictsLogged": len(data_conflicts),
            "missingEvidenceItems": len(missing_evidence),
        },
        "clientFieldSnapshot": {
            "clashMentionedBrands": clash_documented_brands,
            "nativeOnlyBrands": native_only_brands,
            "conflictBrands": conflict_brands,
            "caveat": "仅代表资料字段覆盖情况，不代表市场上仅上述品牌支持Clash。",
        },
        "anomalies": [],
    }

    # Benchmark anomaly checks
    expected = [
        ("brands", 34),
        ("commercialFeatured", 15),
        ("rawPriceRows", 231),
        ("brandKeywords", 816),
        ("brandFaqs", 204),
        ("clients", 28),
        ("aiTools", 45),
        ("freeResources", 48),
        ("shortDramaTools", 40),
        ("shortDramaTopicFaqs", 20),
    ]
    for k, exp in expected:
        actual = import_report["counts"][k]
        if actual != exp:
            import_report["anomalies"].append({"metric": k, "expectedBenchmark": exp, "actualParsed": actual})

    write_json(AUDIT_DIR / "source-inventory.json", inventory)
    write_json(AUDIT_DIR / "entity-map.json", entity_map)
    write_json(AUDIT_DIR / "data-conflicts.json", data_conflicts)
    write_json(AUDIT_DIR / "missing-evidence.json", missing_evidence)
    write_json(AUDIT_DIR / "import-report.json", import_report)

    # Human-readable source audit markdown
    audit_md = f"""# 资料审计报告（CLASH TIZI · clashtizi.sbs）

生成日期：{now_iso}

## 一、9份指定TXT资料读取清单

| 编号 | 角色 | 文件名 | 大小(字节) | 行数 | 状态 |
|---|---|---|---:|---:|---|
""" + "\n".join(
        f"| {x['sourceId']} | {x['role']} | {x.get('filename', '缺失')} | {x.get('sizeBytes', 0)} | {x.get('lineCount', 0)} | {x.get('readStatus', x.get('status'))} |"
        for x in inventory
    ) + f"""

## 二、核心数量核对结果

- 机场品牌：{len(brands)} 家（其中商业展示顺序 {import_report['counts']['commercialFeatured']} 家，历史档案 {import_report['counts']['historicalBrands']} 家）
- 原始含¥价格表格记录：{len(raw_plans)} 条（可比非近似非历史记录：{len(comparable_plans)} 条）
- 品牌候选关键词：{len(keywords)} 组
- 品牌自然语言问答：{len(faqs)} 条
- 归并后客户端实体：{len(clients)} 个
- 兼容性条件关系记录：{len(compat_matrix)} 条
- AI 工具档案：{len(ai_tools)} 份
- 免费资源档案：{len(free_resources)} 份
- AI 短剧工具档案：{short_drama['toolCount']} 份（专题问答 {short_drama['topicFaqCount']} 条，工具问答 {short_drama['totalToolFaqs']} 条）
- 测速与解锁截图证据：{speedtests['totalRecords']} 张（全部标记为 `review-required`，仅反映截图所示时间和环境）

## 三、客户端字段覆盖快照（仅代表当前字段记载）

- 客户端字段明确提及 Clash：{', '.join(clash_documented_brands) or '无'}（不代表市场上仅上述品牌支持 Clash）
- 明确标注专属客户端且无订阅链接：{', '.join(native_only_brands) or '无'}
- 存在描述冲突待核实：{', '.join(conflict_brands) or '无'}

## 四、数量差异登记

""" + (
        "\n".join(f"- `{a['metric']}`：基准 {a['expectedBenchmark']}，实际解析 {a['actualParsed']}（以原文为准，不伪造补齐）。" for a in import_report["anomalies"])
        if import_report["anomalies"]
        else "- 全部核心指标与基准完全一致。"
    ) + """

## 五、资料冲突与缺失证据

详见同目录 `data-conflicts.json` 与 `missing-evidence.json`。本次未执行跨站正文查重（暂无授权跨站正文样本），也未伪造任何本站安装实测记录。
"""
    write_text(AUDIT_DIR / "source-audit.md", audit_md)

    print(json.dumps(import_report["counts"], ensure_ascii=False, indent=2))
    if import_report["anomalies"]:
        print("ANOMALIES:", json.dumps(import_report["anomalies"], ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
