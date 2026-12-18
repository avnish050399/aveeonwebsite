<script setup lang="ts">
import { ref } from 'vue'
import type { ThemeName } from './types/content'
import SiteHeader from './components/SiteHeader.vue'
import DisplayControls from './components/DisplayControls.vue'
import HeroSection from './components/HeroSection.vue'
import ProductPortfolio from './components/ProductPortfolio.vue'
import ApplicationsSection from './components/ApplicationsSection.vue'
import ApproachSection from './components/ApproachSection.vue'
import LeadershipAndIndustry from './components/LeadershipAndIndustry.vue'
import ProjectServices from './components/ProjectServices.vue'
import EnquirySection from './components/EnquirySection.vue'
import LocationsFooter from './components/LocationsFooter.vue'

// App.vue is the composition root: it coordinates page-level state only.
const controlsOpen = ref(false)
const theme = ref<ThemeName>('steel')
const compact = ref(false)
const reduceMotion = ref(false)
const enquirySection = ref<{ selectProduct: (productCode: string) => void } | null>(null)

function resetControls() {
  theme.value = 'steel'
  compact.value = false
  reduceMotion.value = false
}

function enquireFor(productCode: string) {
  enquirySection.value?.selectProduct(productCode)
  document.querySelector('#enquire')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="site-shell" :class="[`theme-${theme}`, { 'is-compact': compact, 'reduce-motion': reduceMotion }]">
    <DisplayControls v-model:open="controlsOpen" v-model:theme="theme" v-model:compact="compact" v-model:reduceMotion="reduceMotion" @reset="resetControls" />
    <SiteHeader />

    <main>
      <!-- Page sections are isolated by component so content owners can update one area at a time. -->
      <HeroSection />

      <ProductPortfolio @enquire="enquireFor" />
      <ApplicationsSection />
      <ApproachSection />
      <LeadershipAndIndustry />
      <ProjectServices />
      <EnquirySection ref="enquirySection" />
    </main>

    <LocationsFooter />
  </div>
</template>