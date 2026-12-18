<script setup lang="ts">
import { ref } from 'vue'

// Header owns its mobile navigation state; section content remains in page components.
const menuOpen = ref(false)
</script>

<template>
  <header class="topbar">
    <a class="brand" href="#" aria-label="Aveeon Technology home"><span class="brand-symbol"><i></i><i></i><i></i></span><span class="brand-name">AVEEON<span>TECHNOLOGY</span></span></a>
    <button class="menu-toggle" @click="menuOpen = !menuOpen" :aria-expanded="menuOpen" aria-label="Toggle navigation"><span></span><span></span></button>
    <nav :class="{ 'nav-open': menuOpen }">
      <a href="#products" @click="menuOpen = false">Products</a>
      <a href="#applications" @click="menuOpen = false">Applications</a>
      <a href="#approach" @click="menuOpen = false">Project services</a>
      <a class="nav-cta" href="#enquire" @click="menuOpen = false">Discuss your project <span>↗</span></a>
    </nav>
  </header>
</template>
