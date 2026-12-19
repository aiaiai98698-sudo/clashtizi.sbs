<script setup lang="ts">
import { ref, computed } from 'vue'

const shots = ref(24)
const retriesPerShot = ref(3)
const unitCost = ref(1.5)
const audioCost = ref(20)
const editingLabor = ref(150)
const assetSizeMb = ref(180)
const cloudRoundTrips = ref(3)

const totalGenerations = computed(() => shots.value * retriesPerShot.value)
const genCost = computed(() => Math.round(totalGenerations.value * unitCost.value * 100) / 100)
const totalCost = computed(() => Math.round((genCost.value + audioCost.value + editingLabor.value) * 100) / 100)
const transferGb = computed(() => Math.round(((shots.value * retriesPerShot.value * assetSizeMb.value * cloudRoundTrips.value) / 1024) * 100) / 100)
</script>

<template>
  <div class="ct-tool-box">
    <h3 style="margin-top:0;">AI 短剧制作预算与素材传输估算</h3>
    <p style="font-size:13.5px; color:var(--ct-muted); margin-top:-6px;">
      所有单价由你按所选平台真实账单填写，本站不预设虚构平台报价。
    </p>
    <div class="ct-form-grid">
      <div class="ct-field"><label for="sd-shots">成片镜头数</label><input id="sd-shots" v-model.number="shots" type="number" min="1" /></div>
      <div class="ct-field"><label for="sd-ret">每镜头平均生成次数（含废片）</label><input id="sd-ret" v-model.number="retriesPerShot" type="number" min="1" step="0.5" /></div>
      <div class="ct-field"><label for="sd-unit">单次生成成本 (元，自填)</label><input id="sd-unit" v-model.number="unitCost" type="number" min="0" step="0.1" /></div>
      <div class="ct-field"><label for="sd-audio">配音/音效/音乐预算 (元)</label><input id="sd-audio" v-model.number="audioCost" type="number" min="0" /></div>
      <div class="ct-field"><label for="sd-labor">剪辑与人工校对分摊 (元)</label><input id="sd-labor" v-model.number="editingLabor" type="number" min="0" /></div>
      <div class="ct-field"><label for="sd-mb">单段素材平均体积 (MB)</label><input id="sd-mb" v-model.number="assetSizeMb" type="number" min="1" /></div>
    </div>

    <div class="ct-result-box ct-num">
      <div class="ct-grid-3">
        <div>
          <div style="font-size:12px; color:var(--ct-muted);">实际计费生成总次数</div>
          <strong style="font-size:22px; color:var(--ct-ink);">{{ totalGenerations }} 次</strong>
        </div>
        <div>
          <div style="font-size:12px; color:var(--ct-muted);">预估总制作预算</div>
          <strong style="font-size:22px; color:var(--ct-deep);">{{ totalCost }} 元</strong>
        </div>
        <div>
          <div style="font-size:12px; color:var(--ct-muted);">预估云端往返传输量</div>
          <strong style="font-size:22px; color:var(--ct-ink);">{{ transferGb }} GB</strong>
        </div>
      </div>
      <p style="margin:10px 0 0; font-size:12.5px; color:var(--ct-muted);">
        公式：<code>生成成本 = 镜头数 × 重试次数 × 单价</code>；<code>总预算 = 生成成本 + 配音 + 人工</code>。
        若生成失败，先核对提示词、额度、模型规则与平台服务状态，而非直接归咎于网络。
      </p>
    </div>
  </div>
</template>
