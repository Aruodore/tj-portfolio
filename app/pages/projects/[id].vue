<script setup>
const route = useRoute()
const { data: project, pending, error } = await useFetch(`/api/projects/${route.params.id}`)

if (error.value) {
  throw createError({ statusCode: 404, statusMessage: 'Project not found' })
}

const currentTimestamp = useTimestamp({ offset: 0 })
const formattedTime = computed(() => new Date(currentTimestamp.value).toISOString())
</script>

<template>
  <div v-if="project" class="min-h-screen border-x border-surface-grid max-w-[1920px] mx-auto relative overflow-x-hidden font-mono selection:bg-brand-accent selection:text-neutral-ink bg-neutral-ink">
    <!-- Terminal Easter Egg -->
    <TacticalTerminal />

    <!-- Header / Navigation -->
    <header class="border-b border-surface-grid sticky top-0 bg-neutral-ink/95 backdrop-blur-sm z-50">
      <div class="grid grid-cols-4 md:grid-cols-12 items-stretch">
        <div class="col-span-4 md:col-span-8 border-r-0 md:border-r border-surface-grid p-4 md:p-6 flex items-center justify-between">
          <NuxtLink to="/" class="group flex items-center gap-3 md:gap-4 overflow-hidden">
            <div class="shrink-0 w-3 h-3 bg-brand-accent"></div>
            <span class="text-[10px] md:text-xs font-bold tracking-[0.2em] md:tracking-[0.3em] uppercase group-hover:underline truncate">
              ← Abort_Project_Review // Unit_{{ project.id.substring(0,4).toUpperCase() }}
            </span>
          </NuxtLink>
        </div>
        <div class="hidden md:flex md:col-span-4 items-center justify-end p-6">
          <div class="text-[10px] text-muted font-bold">{{ formattedTime }}</div>
        </div>
      </div>
    </header>

    <main>
      <!-- Project Header -->
      <section class="grid grid-cols-4 md:grid-cols-12 border-b border-surface-grid">
        <div class="col-span-4 md:col-span-8 p-6 md:p-12 lg:p-20 border-r-0 md:border-r border-surface-grid">
          <div class="flex flex-wrap gap-2 md:gap-3 mb-8 md:mb-10">
            <span v-for="tool in project.tools" :key="tool" class="text-[8px] md:text-[10px] bg-brand-accent text-neutral-ink px-2 md:px-3 py-1 font-bold uppercase tracking-widest">
              {{ tool }}
            </span>
          </div>
          <h1 class="text-[clamp(2rem,7vw,8rem)] font-display font-black leading-[0.9] md:leading-[0.85] tracking-tighter uppercase mb-8 md:mb-12">
            {{ project.title }}
          </h1>
          <p class="text-lg md:text-2xl lg:text-3xl text-white/80 leading-relaxed font-bold border-l-4 border-brand-accent pl-6 md:pl-10 max-w-3xl">
            {{ project.summary }}
          </p>
        </div>
        <div class="col-span-4 md:col-span-4 p-6 md:p-8 flex flex-col justify-between bg-surface-grid/20 border-t md:border-t-0 border-surface-grid relative">
          <div v-if="!project.imageUrl" class="absolute inset-0 opacity-10">
             <TechnicalBlueprint :title="project.title" />
          </div>
          <div class="space-y-8 md:space-y-12 relative z-10">
            <div>
              <h4 class="text-[8px] md:text-[10px] text-muted font-bold uppercase tracking-[0.3em] mb-3 md:mb-4">Time_Stamp</h4>
              <p class="text-base md:text-lg font-bold">{{ new Date(project.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }).toUpperCase() }}</p>
            </div>
            <div v-if="project.externalLink">
              <h4 class="text-[8px] md:text-[10px] text-muted font-bold uppercase tracking-[0.3em] mb-3 md:mb-4">Source_Code</h4>
              <a :href="project.externalLink" target="_blank" class="inline-flex items-center gap-3 text-brand-accent font-bold hover:underline group text-base md:text-lg break-all">
                DECRYPT_REPOSITORY.SH
                <svg xmlns="http://www.w3.org/2000/svg" class="shrink-0 h-4 w-4 md:h-5 md:w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
          <div class="hidden md:block text-[8px] opacity-10 font-bold break-all leading-none mt-12 relative z-10">
            {{ project.id.repeat(10) }}
          </div>
        </div>
      </section>

      <!-- Asset Preview (Hero Image) -->
      <section v-if="project.imageUrl" class="border-b border-surface-grid bg-surface-grid/5">
        <div class="max-w-[1400px] mx-auto p-6 md:p-20">
          <div class="aspect-video border border-surface-grid overflow-hidden group">
            <img :src="project.imageUrl" :alt="project.title" class="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
          </div>
        </div>
      </section>

      <!-- STAR Content -->
      <section class="grid grid-cols-4 md:grid-cols-12 border-b border-surface-grid">
        <!-- 01 Situation -->
        <div class="col-span-4 md:col-span-6 p-6 md:p-12 lg:p-20 border-r-0 md:border-r border-b md:border-b-0 border-surface-grid">
          <div class="flex items-center gap-4 md:gap-6 mb-6 md:mb-8">
            <span class="text-3xl md:text-4xl font-display font-black text-white/20">01</span>
            <h3 class="text-[10px] md:text-xs text-brand-accent font-bold uppercase tracking-[0.3em] md:tracking-[0.5em]">Input_State // Context</h3>
          </div>
          <p class="text-base md:text-lg lg:text-xl text-white/70 leading-relaxed font-medium">
            {{ project.situation }}
          </p>
        </div>
        <!-- 02 Task -->
        <div class="col-span-4 md:col-span-6 p-6 md:p-12 lg:p-20">
          <div class="flex items-center gap-4 md:gap-6 mb-6 md:mb-8">
            <span class="text-3xl md:text-4xl font-display font-black text-white/20">02</span>
            <h3 class="text-[10px] md:text-xs text-brand-accent font-bold uppercase tracking-[0.3em] md:tracking-[0.5em]">Required_Output // Objective</h3>
          </div>
          <p class="text-base md:text-lg lg:text-xl text-white/70 leading-relaxed font-medium">
            {{ project.task }}
          </p>
        </div>
      </section>

      <section class="grid grid-cols-4 md:grid-cols-12 border-b border-surface-grid bg-white/5">
        <!-- 03 Action -->
        <div class="col-span-4 md:col-span-12 p-6 md:p-12 lg:p-20">
          <div class="flex items-center gap-4 md:gap-6 mb-8 md:mb-12">
            <span class="text-3xl md:text-4xl font-display font-black text-white/20">03</span>
            <h3 class="text-[10px] md:text-xs text-brand-accent font-bold uppercase tracking-[0.3em] md:tracking-[0.5em]">Process_Execution // Method</h3>
          </div>
          <div class="max-w-4xl">
             <p class="text-lg md:text-xl lg:text-2xl text-white leading-relaxed font-medium whitespace-pre-line">
              {{ project.action }}
            </p>
          </div>
        </div>
      </section>

      <!-- 04 Result -->
      <section class="bg-brand-accent p-6 md:p-12 lg:p-20 text-neutral-ink">
        <div class="grid grid-cols-4 md:grid-cols-12 gap-8 md:gap-12 items-center">
          <div class="col-span-4 md:col-span-3">
            <div class="flex items-center gap-4 md:gap-6">
              <span class="text-4xl md:text-6xl font-display font-black text-neutral-ink/20">04</span>
              <h3 class="text-[10px] md:text-xs font-black uppercase tracking-[0.3em] md:tracking-[0.5em]">Final_State // Verified_Impact</h3>
            </div>
          </div>
          <div class="col-span-4 md:col-span-9">
            <p class="text-2xl md:text-4xl lg:text-6xl font-display font-black uppercase leading-[1] md:leading-[0.9] tracking-tighter text-balance">
              {{ project.result }}
            </p>
          </div>
        </div>
      </section>
    </main>

    <!-- Footer Redirect -->
    <footer class="p-8 md:p-12 border-t border-surface-grid text-center bg-neutral-ink">
      <NuxtLink to="/#projects" class="w-full sm:w-auto text-base md:text-xl font-bold border border-white/20 px-8 md:px-12 py-4 md:py-6 hover:bg-white hover:text-neutral-ink transition-all inline-block uppercase tracking-widest">
        Return_to_Archive
      </NuxtLink>
    </footer>
  </div>
</template>

<style scoped>
.font-display {
  font-family: 'Syne', sans-serif;
}
</style>
