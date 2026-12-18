<script setup lang="ts">
import type { ThemeName } from '../types/content'

// UI state is emitted as props/events so this control surface stays presentation-focused.
const props = defineProps<{ open: boolean; theme: ThemeName; compact: boolean; reduceMotion: boolean }>()
const emit = defineEmits<{
  'update:open': [value: boolean]
  'update:theme': [value: ThemeName]
  'update:compact': [value: boolean]
  'update:reduceMotion': [value: boolean]
  reset: []
}>()
</script>

<template>
  <button class="control-trigger" type="button" @click="emit('update:open', !props.open)" :aria-expanded="props.open" aria-label="Open appearance controls">
    <span class="control-trigger-mark">◫</span><span>Controls</span>
  </button>
  <aside class="control-panel" :class="{ 'control-panel-open': props.open }" aria-label="Appearance controls">
    <div class="control-panel-head"><div><span>VIEW SETTINGS</span><h2>Display controls</h2></div><button type="button" @click="emit('update:open', false)" aria-label="Close appearance controls">×</button></div>
    <fieldset class="control-section">
      <legend>Theme</legend>
      <button type="button" class="theme-option theme-night" :class="{ active: props.theme === 'night' }" @click="emit('update:theme', 'night')"><span class="theme-preview"><i></i><i></i><i></i></span><span><b>Night lime</b><small>Dark / technical</small></span><span class="theme-check">✓</span></button>
      <button type="button" class="theme-option theme-paper" :class="{ active: props.theme === 'paper' }" @click="emit('update:theme', 'paper')"><span class="theme-preview"><i></i><i></i><i></i></span><span><b>Safety paper</b><small>Light / high contrast</small></span><span class="theme-check">✓</span></button>
      <button type="button" class="theme-option theme-steel" :class="{ active: props.theme === 'steel' }" @click="emit('update:theme', 'steel')"><span class="theme-preview"><i></i><i></i><i></i></span><span><b>Blue steel</b><small>Cool / industrial</small></span><span class="theme-check">✓</span></button>
    </fieldset>
    <fieldset class="control-section control-toggles">
      <legend>Layout</legend>
      <label><span><b>Compact spacing</b><small>Denser section rhythm</small></span><input :checked="props.compact" type="checkbox" @change="emit('update:compact', ($event.target as HTMLInputElement).checked)" /><i></i></label>
      <label><span><b>Reduce motion</b><small>Limit interface animation</small></span><input :checked="props.reduceMotion" type="checkbox" @change="emit('update:reduceMotion', ($event.target as HTMLInputElement).checked)" /><i></i></label>
    </fieldset>
    <button class="reset-controls" type="button" @click="emit('reset')">Reset to default</button>
  </aside>
  <div v-if="props.open" class="control-backdrop" @click="emit('update:open', false)"></div>
</template>
