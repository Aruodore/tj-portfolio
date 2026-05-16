<script setup>
const props = defineProps({
  project: Object
})

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Oghenetejiri Ejevuvor",
  "jobTitle": "Data Analyst",
  "description": "Specialized Data Analyst with a background in Mathematics and Statistics (Class of 2024).",
  "url": "https://your-portfolio-domain.com",
  "knowsAbout": ["Mathematics", "Statistics", "SQL", "Python", "Data Analysis", "Stochastic Modeling"]
}
</script>

<template>
  <component :is="'script'" type="application/ld+json" v-html="JSON.stringify(jsonLd)"></component>
</template>
