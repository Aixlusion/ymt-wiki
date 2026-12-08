import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import ItemIcon from './components/ItemIcon.vue'
import ItemInfobox from './components/ItemInfobox.vue'
import CraftingGrid from './components/CraftingGrid.vue'
import './custom.css'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ItemIcon', ItemIcon)
    app.component('ItemInfobox', ItemInfobox)
    app.component('CraftingGrid', CraftingGrid)
  }
} satisfies Theme
