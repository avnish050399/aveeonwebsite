<script setup lang="ts">
import { ref } from 'vue'
import { products } from '../data/products'

// This component owns form behavior; the parent can preselect a product through selectProduct.
const selectedProduct = ref('Not sure yet — help me choose')
const form = ref({ name: '', company: '', email: '', phone: '', message: '' })
const submitted = ref(false)

function selectProduct(productCode: string) {
  selectedProduct.value = productCode
  submitted.value = false
}

function submitEnquiry() {
  // UI-only: open the visitor's email app with a prefilled enquiry.
  const subject = encodeURIComponent(`Industrial automation enquiry - ${selectedProduct.value}`)
  const body = encodeURIComponent([
    `Name: ${form.value.name}`,
    `Company: ${form.value.company}`,
    `Email: ${form.value.email}`,
    `Phone: ${form.value.phone || 'Not provided'}`,
    `Product of interest: ${selectedProduct.value}`,
    '',
    'Application details:',
    form.value.message || 'Not provided'
  ].join('\n'))

  submitted.value = true
  window.location.href = `mailto:technical@aveeontech.com?subject=${subject}&body=${body}`
}

defineExpose({ selectProduct })
</script>

<template>
  <section id="enquire" class="enquiry section-wrap"><div class="enquiry-panel">
    <div class="enquiry-copy"><div class="section-kicker">CONTACT OUR TEAM <span>— 04</span></div><h2>Let's find the<br><em>right drive.</em></h2><p>Planning a new line, machine upgrade or drive replacement in North India? Share your process, equipment and production requirements with Aveeon Technology.</p><div class="contact-note"><span class="contact-icon">↗</span><span>Product questions. Application discussions.<br><b>Start with an enquiry.</b></span></div>
      <div class="team-contacts"><a href="tel:+919873492067"><b>Mukul Gahlot</b><span>9873492067</span></a><a href="tel:+919873187257"><b>Hemlata Singh</b><span>9873187257</span></a><a href="mailto:office@aveeontech.com"><b>General office</b><span>office@aveeontech.com</span></a><a href="mailto:technical@aveeontech.com"><b>Technical enquiries</b><span>technical@aveeontech.com</span></a></div>
    </div>
    <div class="form-wrap">
      <form v-if="!submitted" @submit.prevent="submitEnquiry">
        <label>Full name<input v-model.trim="form.name" required placeholder="Your name" /></label><label>Company<input v-model.trim="form.company" required placeholder="Company / organisation" /></label><label>Work email<input v-model.trim="form.email" type="email" required placeholder="name@company.com" /></label><label>Phone number <span class="optional">OPTIONAL</span><input v-model.trim="form.phone" type="tel" placeholder="Include country code" /></label>
        <label>Product of interest<select v-model="selectedProduct"><option>Not sure yet — help me choose</option><option v-for="product in products" :key="product.code">{{ product.code }}</option></select></label><label>Tell us about your application<textarea v-model.trim="form.message" rows="3" placeholder="Motor rating, application, industry, project requirements..."></textarea></label>
        <button class="button button-primary submit-button" type="submit">Prepare enquiry <span>↗</span></button><small>Opens your email app with the enquiry details prefilled. Nothing is stored or sent by this website.</small>
      </form>
      <div v-else class="success-state"><div class="success-check">✓</div><h3>Your email is ready.</h3><p>Review and send the prefilled message in your email app. This website does not store or transmit the form details.</p><button class="text-link" @click="submitted = false">Edit enquiry ↗</button></div>
    </div>
  </div></section>
</template>
