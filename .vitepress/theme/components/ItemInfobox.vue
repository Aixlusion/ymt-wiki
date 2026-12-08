<script setup lang="ts">
import { withBase } from 'vitepress'

export interface InfoboxRow {
  label: string
  value: string
}

withDefaults(defineProps<{
  title: string
  icon: string
  rarity?: 'common' | 'rare' | 'epic' | 'legendary' | 'mythic'
  rarityText?: string
  subtitle?: string
  rows?: InfoboxRow[]
  floatRight?: boolean
}>(), {
  rarity: 'rare',
  rarityText: '',
  subtitle: '',
  rows: () => [],
  floatRight: true
})

const defaultRarityLabels: Record<string, string> = {
  common: 'Phổ thông',
  rare: 'Hiếm',
  epic: 'Sử thi',
  legendary: 'Huyền thoại',
  mythic: 'Thần thoại'
}
</script>

<template>
  <aside class="ymt-infobox" :class="{ 'float-right': floatRight }">
    <div class="ymt-infobox-header">
      <span class="ymt-infobox-title">{{ title }}</span>
      <span class="ymt-rarity-badge" :class="`ymt-rarity-${rarity}`">
        {{ rarityText || defaultRarityLabels[rarity] }}
      </span>
    </div>
    <div class="ymt-infobox-preview">
      <div class="ymt-infobox-slot">
        <img
          class="pixel-art"
          :src="withBase(icon)"
          :alt="title"
          width="64"
          height="64"
        />
      </div>
      <div v-if="subtitle" class="ymt-infobox-subtitle">{{ subtitle }}</div>
    </div>
    <div v-if="rows.length" class="ymt-infobox-rows">
      <div v-for="(row, idx) in rows" :key="idx" class="ymt-infobox-row">
        <span class="ymt-infobox-label">{{ row.label }}</span>
        <span class="ymt-infobox-value">{{ row.value }}</span>
      </div>
    </div>
  </aside>
</template>
