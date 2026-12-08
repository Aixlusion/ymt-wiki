<script setup lang="ts">
import { withBase } from 'vitepress'

withDefaults(defineProps<{
  src: string
  alt?: string
  size?: number
  label?: string
}>(), {
  alt: '',
  size: 20,
  label: ''
})
</script>

<template>
  <span class="ymt-inline-icon">
    <img
      class="pixel-art"
      :src="withBase(src)"
      :alt="alt || label"
      :width="size"
      :height="size"
    />
    <span v-if="label">{{ label }}</span>
  </span>
</template>
