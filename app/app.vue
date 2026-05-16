<script setup>
import '@fontsource/syne/800.css'
import '@fontsource/syne/700.css'
import '@fontsource/jetbrains-mono/400.css'
import '@fontsource/jetbrains-mono/700.css'

useHead({
  title: 'OGHENETEJIRI EJEVUVOR // TACTICAL ARCHIVE',
  bodyAttrs: {
    class: 'bg-neutral-ink text-white font-mono antialiased selection:bg-brand-accent selection:text-neutral-ink'
  }
})
</script>

<template>
  <div class="min-h-screen">
    <SchemaOrg />
    <NuxtRouteAnnouncer />
    <NuxtPage />
  </div>
</template>

<style>
:root {
  --brand-accent: #00ff41;
  --neutral-ink: #05070a;
}

/* Scrollbar Customization for Tactical Feel */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  background: var(--neutral-ink);
}
::-webkit-scrollbar-thumb {
  background: #1a1c23;
  border: 1px solid #2a2c35;
}
::-webkit-scrollbar-thumb:hover {
  background: var(--brand-accent);
}
</style>
