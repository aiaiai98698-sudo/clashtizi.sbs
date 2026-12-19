<script setup lang="ts">
import { ref, computed } from 'vue'

const step1 = ref<string>('sub_failed')
const step2 = ref<string>('')

const tree: Record<string, { label: string; children: Record<string, { label: string; checks: string[]; restore: string; link: string }> }> = {
  sub_failed: {
    label: '订阅导入 / 更新失败',
    children: {
      empty: {
        label: '提示成功但节点列表为空',
        checks: ['确认当前套餐是否具备第三方订阅权限（例如快狸仅一次性套餐支持Clash）', '确认所选客户端内核是否支持订阅内的协议（如VLESS/AnyTLS需较新Mihomo/sing-box）', '检查是否在浏览器能打开订阅链接（切勿将链接发给他人或上传到公共站点）'],
        restore: '先保留旧配置文件副本，再重新尝试导入。',
        link: '/diagnostics/subscription-failed/',
      },
      http: {
        label: '报错 403 / 404 / 超时 / TLS 错误',
        checks: ['确认设备系统时间是否准确（误差大于1分钟会导致TLS校验失败）', '切换一次本地网络（如Wi-Fi切蜂窝）观察是否受本地ISP/DNS影响', '核对订阅是否因流量耗尽、套餐到期或链接重置而失效'],
        restore: '只更换网络环境验证，不建议关闭系统证书验证或防火墙。',
        link: '/diagnostics/subscription-failed/',
      },
    },
  },
  timeout: {
    label: '节点全部超时',
    children: {
      all: {
        label: '所有地区节点均红字/超时',
        checks: ['核对本机日期与时区（自动校准时间）', '检查套餐是否过期或总流量已耗尽（留意是否为一次性总额包）', '重启客户端并仅修改一个变量：先切换系统代理模式再测一次'],
        restore: '如开启了TUN，先切回普通系统代理模式观察是否恢复直连。',
        link: '/diagnostics/timeout/',
      },
      partial: {
        label: '仅部分节点超时或延迟异常',
        checks: ['单节点维护或地区出口波动属常见现象，先尝试同地区其他节点', '若仅 Hysteria 2 节点超时，检查当前网络是否限制 UDP 流量', '对比历史测速截图可见个别节点本就可能出现 0B 或高延迟'],
        restore: '保留可用分组规则，避免盲目重置全部订阅。',
        link: '/diagnostics/timeout/',
      },
    },
  },
  startup: {
    label: '客户端无法启动',
    children: {
      perm: {
        label: '提示缺少依赖或权限不足',
        checks: ['确认安装包CPU架构与系统匹配（x64 / arm64 / Universal）', '确认来源于官方发布页或合法应用商店，避免第三方修改包', 'Windows 核对 WebView2 / VC++ 运行库；macOS 检查首次打开安全提示'],
        restore: '卸载前先导出本地 profiles 配置目录备份。',
        link: '/diagnostics/startup/',
      },
    },
  },
  apps: {
    label: '部分应用正常、其他异常',
    children: {
      proxy_tun: {
        label: '浏览器可用，终端/桌面应用不通',
        checks: ['系统代理仅对遵循代理环境变量的应用生效', '如需接管全部应用，先评估是否确有必要使用 TUN 模式', '检查本地 DNS 是否出现污染或泄露（可对比域名解析结果）'],
        restore: '关闭 TUN 前确认已恢复系统默认代理与 DNS 设置。',
        link: '/diagnostics/network/',
      },
    },
  },
  format: {
    label: '配置解析报错',
    children: {
      yaml: {
        label: '提示 YAML / 字段未知错误',
        checks: ['确认是否将 Base64/sing-box JSON 误导入了仅支持 Clash YAML 的客户端', '客户端大版本升级后，部分旧字段可能弃用（参考官方迁移说明）', '查看报错行号对应的字段名，一次只修改一项'],
        restore: '回退至备份的旧版本配置或核对品牌提供的对应客户端格式。',
        link: '/diagnostics/config-import/',
      },
    },
  },
  device: {
    label: '设备限制 / 流量疑问',
    children: {
      limit: {
        label: '多设备同时在线后断开',
        checks: ['“不限设备”不等同于“无限同时在线或无限异地IP并发”', '核对套餐条款中的在线终端上限及流量倍率（如 ×1 与 ×2）', '检查是否在路由器与手机/电脑端重复挂入高消耗后台同步'],
        restore: '断开闲置设备的重复连接后重新测试。',
        link: '/diagnostics/device-limit/',
      },
    },
  },
}

const currentBranch = computed(() => tree[step1.value])
const currentSubKey = computed(() => {
  const keys = Object.keys(currentBranch.value.children)
  return keys.includes(step2.value) ? step2.value : keys[0]
})
const currentResult = computed(() => currentBranch.value.children[currentSubKey.value])
</script>

<template>
  <div class="ct-tool-box">
    <h3 style="margin-top:0;">三层分支式网络故障诊断助手</h3>
    <p style="font-size:14px; color:var(--ct-muted); margin-top:-6px;">
      安全原则：一次只修改一个条件 · 提前备份配置 · 不关闭系统安全防护 · 不上传日志或订阅地址。
    </p>

    <div style="margin-bottom:16px;">
      <div style="font-size:13px; font-weight:700; color:var(--ct-ink); margin-bottom:8px;">第一步：选择主要故障现象</div>
      <div class="ct-chip-group">
        <button
          v-for="(node, key) in tree"
          :key="key"
          type="button"
          class="ct-chip"
          :class="{ 'is-active': step1 === key }"
          @click="step1 = key; step2 = ''"
        >{{ node.label }}</button>
      </div>
    </div>

    <div style="margin-bottom:16px;">
      <div style="font-size:13px; font-weight:700; color:var(--ct-ink); margin-bottom:8px;">第二步：进一步定位具体表现</div>
      <div class="ct-chip-group">
        <button
          v-for="(sub, skey) in currentBranch.children"
          :key="skey"
          type="button"
          class="ct-chip"
          :class="{ 'is-active': currentSubKey === skey }"
          @click="step2 = skey"
        >{{ sub.label }}</button>
      </div>
    </div>

    <div class="ct-result-box">
      <strong style="display:block; font-size:16px; color:var(--ct-deep); margin-bottom:10px;">
        第三步：建议核查清单（{{ currentResult.label }}）
      </strong>
      <ol style="margin:0 0 14px; padding-left:20px; display:grid; gap:8px; color:var(--ct-ink);">
        <li v-for="(chk, i) in currentResult.checks" :key="i">{{ chk }}</li>
      </ol>
      <div style="padding:10px 12px; background:#FFF; border:1px solid var(--ct-border); border-radius:8px; font-size:13.5px; margin-bottom:14px;">
        <strong>恢复与回滚建议：</strong>{{ currentResult.restore }}
      </div>
      <div style="display:flex; flex-wrap:wrap; gap:10px;">
        <a :href="currentResult.link" class="ct-btn ct-btn-primary ct-btn-sm">查看详细图文排查步骤</a>
        <a href="/tools/compatibility-check/" class="ct-btn ct-btn-secondary ct-btn-sm">核对品牌与订阅权限</a>
      </div>
    </div>
  </div>
</template>
