<script setup lang="ts">
import { products } from '../data/products'

// Product-card interactions emit one parent-owned enquiry action.
const emit = defineEmits<{ enquire: [productCode: string] }>()
</script>

<template>
  <section id="products" class="products section-wrap">
    <div class="section-heading"><div><div class="section-kicker">PRODUCTS & SOLUTIONS <span>— 01</span></div><h2>Drive solutions<br><span>for every demand.</span></h2></div><p>Inovance-based drives integrated for process performance, motor control and demanding industrial applications.</p></div>
    <div class="product-grid">
      <article v-for="(product, index) in products" :key="product.code" class="product-card" :class="{ 'product-featured': index === 0 }">
        <div class="product-image"><img :src="product.image" :alt="product.code + ' industrial drive application'" loading="lazy" /><span class="product-number">0{{ index + 1 }}</span><span class="product-category">{{ product.category }}</span></div>
        <div class="product-info"><div class="product-title-row"><div><span class="product-code">{{ product.code }}</span><h3>{{ product.name }}</h3></div><span class="arrow-mark">↗</span></div><p>{{ product.summary }}</p><div class="application-tags"><span v-for="app in product.applications.slice(0, 4)" :key="app">{{ app }}</span></div><button class="product-link" @click="emit('enquire', product.code)">Enquire about {{ product.code }} <span>↗</span></button></div>
      </article>
    </div>
  </section>
</template>
