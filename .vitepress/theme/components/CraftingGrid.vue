<script setup lang="ts">
import { withBase } from 'vitepress'

export interface SlotItem {
  icon?: string
  label: string
  short?: string
  count?: number
}

withDefaults(defineProps<{
  title?: string
  type?: 'crafting' | 'smelting'
  grid?: Array<SlotItem | null>
  input?: SlotItem | null
  fuel?: SlotItem | null
  result: SlotItem
}>(), {
  title: '',
  type: 'crafting',
  grid: () => [null, null, null, null, null, null, null, null, null],
  input: null,
  fuel: null
})
</script>

<template>
  <div class="ymt-recipe-card">
    <div v-if="title" class="ymt-recipe-title">{{ title }}</div>
    <div class="ymt-recipe-body">
      <div v-if="type === 'crafting'" class="ymt-grid-3x3">
        <div v-for="(cell, i) in grid" :key="i" class="ymt-slot">
          <template v-if="cell">
            <img
              v-if="cell.icon"
              class="pixel-art"
              :src="withBase(cell.icon)"
              :alt="cell.label"
            />
            <span v-else class="ymt-slot-fallback">{{ cell.short || cell.label }}</span>
            <span v-if="cell.count && cell.count > 1" class="ymt-slot-count">{{ cell.count }}</span>
            <span class="ymt-slot-tooltip">{{ cell.label }}</span>
          </template>
        </div>
      </div>

      <div v-else class="ymt-smelt-col">
        <div class="ymt-slot">
          <template v-if="input">
            <img
              v-if="input.icon"
              class="pixel-art"
              :src="withBase(input.icon)"
              :alt="input.label"
            />
            <span v-else class="ymt-slot-fallback">{{ input.short || input.label }}</span>
            <span class="ymt-slot-tooltip">{{ input.label }}</span>
          </template>
        </div>
        <div class="ymt-smelt-flame">▲</div>
        <div class="ymt-slot">
          <template v-if="fuel">
            <img
              v-if="fuel.icon"
              class="pixel-art"
              :src="withBase(fuel.icon)"
              :alt="fuel.label"
            />
            <span v-else class="ymt-slot-fallback">{{ fuel.short || fuel.label }}</span>
            <span class="ymt-slot-tooltip">{{ fuel.label }}</span>
          </template>
          <span v-else class="ymt-slot-fallback">Than</span>
        </div>
      </div>

      <span class="ymt-recipe-arrow">→</span>

      <div class="ymt-slot output">
        <img
          v-if="result.icon"
          class="pixel-art"
          :src="withBase(result.icon)"
          :alt="result.label"
        />
        <span v-else class="ymt-slot-fallback">{{ result.short || result.label }}</span>
        <span v-if="result.count && result.count > 1" class="ymt-slot-count">{{ result.count }}</span>
        <span class="ymt-slot-tooltip">{{ result.label }}</span>
      </div>
    </div>
  </div>
</template>
