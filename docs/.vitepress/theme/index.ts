import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import './styles/emerald.css'

import CompatibilityChecker from './components/CompatibilityChecker.vue'
import DiagnosticsWizard from './components/DiagnosticsWizard.vue'
import BrandCompare from './components/BrandCompare.vue'
import PlanMatcher from './components/PlanMatcher.vue'
import TrafficPriceCalc from './components/TrafficPriceCalc.vue'
import MultiDevicePlanner from './components/MultiDevicePlanner.vue'
import ClientSelector from './components/ClientSelector.vue'
import PrepurchaseChecklist from './components/PrepurchaseChecklist.vue'
import SpeedtestAnalyzer from './components/SpeedtestAnalyzer.vue'
import ShortDramaCostCalc from './components/ShortDramaCostCalc.vue'
import BrandMatrixTable from './components/BrandMatrixTable.vue'
import EvidenceGallery from './components/EvidenceGallery.vue'

export default {
  Layout,
  enhanceApp({ app }) {
    app.component('CompatibilityChecker', CompatibilityChecker)
    app.component('DiagnosticsWizard', DiagnosticsWizard)
    app.component('BrandCompare', BrandCompare)
    app.component('PlanMatcher', PlanMatcher)
    app.component('TrafficPriceCalc', TrafficPriceCalc)
    app.component('MultiDevicePlanner', MultiDevicePlanner)
    app.component('ClientSelector', ClientSelector)
    app.component('PrepurchaseChecklist', PrepurchaseChecklist)
    app.component('SpeedtestAnalyzer', SpeedtestAnalyzer)
    app.component('ShortDramaCostCalc', ShortDramaCostCalc)
    app.component('BrandMatrixTable', BrandMatrixTable)
    app.component('EvidenceGallery', EvidenceGallery)
  },
} satisfies Theme
