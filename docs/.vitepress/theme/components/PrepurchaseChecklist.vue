<script setup lang="ts">
import { ref, computed } from 'vue'

const items = ref([
  { id: 'os', text: '已确认全部使用设备的操作系统与 CPU 架构（x64 / arm64）', done: false },
  { id: 'client', text: '已选定来自官方仓库或合法应用商店的客户端版本', done: false },
  { id: 'sub', text: '已确认机场品牌支持第三方订阅（而非仅限专属客户端登录）', done: false },
  { id: 'plan', text: '已确认打算购买的具体套餐包含订阅权限（留意一次性限定条款）', done: false },
  { id: 'limit', text: '已核对“不限设备”与“同时在线数量/异地IP限制”的区别', done: false },
  { id: 'license', text: '已区分机场订阅费用与独立商店客户端软件授权费用', done: false },
  { id: 'cycle', text: '已理解付款周期风险，优先从月付或小额测试开始核验', done: false },
  { id: 'traffic', text: '已区分“每月重置额度”与“一次性/全年总流量”及倍率规则', done: false },
  { id: 'refund', text: '已查阅退款、售后与官网失联备选入口说明', done: false },
  { id: 'backup', text: '升级或导入前已做好原配置备份，绝不向陌生站点泄露订阅URL', done: false },
])

const checkedCount = computed(() => items.value.filter((i) => i.done).length)

function exportTxt() {
  const lines = [
    'CLASH TIZI (clashtizi.sbs) — 购买前适配核对清单（不含任何敏感订阅信息）',
    `导出日期：${new Date().toISOString().slice(0, 10)}`,
    `完成进度：${checkedCount.value} / ${items.value.length}`,
    '',
    ...items.value.map((i) => `[${i.done ? 'x' : ' '}] ${i.text}`),
  ]
  const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'clashtizi-prepurchase-checklist.txt'
  a.click()
  URL.revokeObjectURL(url)
}

function printPage() {
  window.print()
}
</script>

<template>
  <div class="ct-tool-box">
    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; margin-bottom:16px;">
      <div>
        <h3 style="margin:0;">购买前适配核对清单</h3>
        <span style="font-size:13px; color:var(--ct-muted);" class="ct-num">已完成 {{ checkedCount }} / {{ items.length }} 项（纯本地状态）</span>
      </div>
      <div style="display:flex; gap:8px;">
        <button type="button" class="ct-btn ct-btn-primary ct-btn-sm" @click="exportTxt">导出 TXT 清单</button>
        <button type="button" class="ct-btn ct-btn-secondary ct-btn-sm" @click="printPage">打印本页</button>
      </div>
    </div>

    <div style="display:grid; gap:8px;">
      <label
        v-for="item in items"
        :key="item.id"
        style="display:flex; align-items:flex-start; gap:10px; padding:12px 14px; border:1px solid var(--ct-border); border-radius:10px; background:var(--ct-cloud); cursor:pointer;"
      >
        <input v-model="item.done" type="checkbox" style="margin-top:4px; width:17px; height:17px;" />
        <span :style="{ textDecoration: item.done ? 'line-through' : 'none', color: item.done ? 'var(--ct-muted)' : 'var(--ct-ink)' }">
          {{ item.text }}
        </span>
      </label>
    </div>
  </div>
</template>
