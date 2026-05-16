<script setup>
const props = defineProps({
  title: String
})

// Generate a random-ish geometric pattern based on title string
const patternId = computed(() => `pattern-${props.title?.replace(/\s+/g, '-').toLowerCase()}`)
const seed = computed(() => props.title?.length || 0)
</script>

<template>
  <div class="w-full h-full bg-surface-grid/50 relative overflow-hidden group-hover:bg-brand-accent/20 transition-colors duration-500">
    <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" class="opacity-20 group-hover:opacity-40 transition-opacity duration-500">
      <defs>
        <pattern :id="patternId" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" stroke-width="0.5" />
          <circle v-if="seed % 2 === 0" cx="20" cy="20" r="2" fill="currentColor" />
          <rect v-else x="18" y="18" width="4" height="4" fill="currentColor" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" :fill="`url(#${patternId})`" />
      
      <!-- Random technical-looking lines -->
      <line x1="10%" y1="0" x2="10%" y2="100%" stroke="currentColor" stroke-width="0.5" stroke-dasharray="4 4" />
      <line x1="0" y1="30%" x2="100%" y2="30%" stroke="currentColor" stroke-width="0.5" stroke-dasharray="4 4" />
      <text x="12%" y="28%" font-family="monospace" font-size="10" fill="currentColor" class="uppercase font-bold">Coord_Ref_{{ seed }}</text>
    </svg>
    
    <div class="absolute inset-0 flex items-center justify-center">
      <div class="text-[10px] font-bold uppercase tracking-[0.5em] border border-white/20 px-4 py-2 bg-neutral-ink/80 backdrop-blur-sm group-hover:border-brand-accent transition-colors">
        Tactical_Asset_Preview
      </div>
    </div>
  </div>
</template>
