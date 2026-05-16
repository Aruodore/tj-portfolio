<script setup>
const projectStore = useProjectStore()

onMounted(() => {
  projectStore.fetchProjects()
})

const filteredProjects = computed(() => projectStore.projects)

const currentTimestamp = useTimestamp({ offset: 0 })
const formattedTime = computed(() => new Date(currentTimestamp.value).toISOString())

const isMenuOpen = ref(false)
const toggleMenu = () => isMenuOpen.value = !isMenuOpen.value
</script>

<template>
  <div class="min-h-screen border-x border-surface-grid max-w-[1920px] mx-auto relative overflow-x-hidden bg-neutral-ink">
    <!-- Terminal Easter Egg -->
    <TacticalTerminal />

    <!-- Header / Navigation -->
    <header class="border-b border-surface-grid sticky top-0 bg-neutral-ink/95 backdrop-blur-sm z-[100]">
      <div class="grid grid-cols-4 md:grid-cols-12 items-stretch">
        <!-- Logo / Version -->
        <div class="col-span-3 md:col-span-6 border-r border-surface-grid p-4 md:p-6 flex items-center justify-between">
          <NuxtLink to="/" class="flex items-center gap-3 md:gap-4 overflow-hidden">
            <div class="shrink-0 w-3 h-3 bg-brand-accent animate-pulse"></div>
            <span class="text-[10px] md:text-xs font-bold tracking-[0.2em] md:tracking-[0.3em] uppercase truncate">
              O. Ejevuvor // ANALYTICAL_UNIT_01
            </span>
          </NuxtLink>
          <div class="hidden lg:block text-[10px] text-muted font-bold">{{ formattedTime }}</div>
        </div>
        
        <!-- Mobile Menu Toggle -->
        <button 
          @click="toggleMenu"
          class="col-span-1 md:hidden flex items-center justify-center p-4 hover:bg-surface-grid/50 transition-colors"
          aria-label="Toggle Menu"
        >
          <div class="flex flex-col gap-1 w-5">
            <span class="h-0.5 bg-white transition-all" :class="isMenuOpen ? 'rotate-45 translate-y-1.5' : ''"></span>
            <span class="h-0.5 bg-white transition-all" :class="isMenuOpen ? 'opacity-0' : ''"></span>
            <span class="h-0.5 bg-white transition-all" :class="isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''"></span>
          </div>
        </button>

        <!-- Desktop Nav -->
        <nav class="hidden md:flex md:col-span-6 items-center justify-end p-6 gap-6 lg:gap-8">
          <a href="#projects" class="text-[10px] lg:text-xs font-bold uppercase tracking-widest hover:text-brand-accent transition-colors underline-offset-4 hover:underline">01. Archive</a>
          <a href="#about" class="text-[10px] lg:text-xs font-bold uppercase tracking-widest hover:text-brand-accent transition-colors underline-offset-4 hover:underline">02. Logic</a>
          <NuxtLink to="/admin" class="text-[10px] lg:text-xs font-bold uppercase tracking-widest border border-white px-4 py-2 hover:bg-white hover:text-neutral-ink transition-all">03. Secure_Login</NuxtLink>
        </nav>
      </div>

      <!-- Mobile Nav Overlay -->
      <Transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="opacity-0 -translate-y-4"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-4"
      >
        <nav v-if="isMenuOpen" class="md:hidden border-b border-surface-grid bg-neutral-ink p-6 flex flex-col gap-6">
          <a href="#projects" @click="isMenuOpen = false" class="text-lg font-bold uppercase tracking-widest text-brand-accent">01. Archive</a>
          <a href="#about" @click="isMenuOpen = false" class="text-lg font-bold uppercase tracking-widest">02. Logic</a>
          <NuxtLink to="/admin" @click="isMenuOpen = false" class="text-lg font-bold uppercase tracking-widest border border-white p-4 text-center">03. Secure_Login</NuxtLink>
        </nav>
      </Transition>
    </header>

    <!-- Hero Section -->
    <section class="grid grid-cols-4 md:grid-cols-12 border-b border-surface-grid relative min-h-[60vh] md:min-h-0">
      <div class="col-span-4 md:col-span-8 p-6 md:p-12 lg:p-20 border-r-0 md:border-r border-surface-grid flex flex-col justify-center">
        <div class="mb-8 md:mb-12 flex flex-col gap-2">
          <span class="text-[8px] md:text-[10px] text-brand-accent font-bold uppercase tracking-[0.3em] md:tracking-[0.5em]">System status // Ready</span>
          <h1 class="text-[clamp(2.5rem,10vw,12rem)] font-display font-black leading-[0.85] md:leading-[0.8] tracking-tighter uppercase break-words">
            Logic <br/> Is <span class="text-brand-accent">Absolute.</span>
          </h1>
        </div>
        <p class="text-base md:text-xl lg:text-2xl text-white/70 max-w-2xl leading-relaxed mb-8 md:mb-12 border-l-2 border-brand-accent pl-6 md:pl-8">
          Oghenetejiri Ejevuvor: Mathematically-rigorous Data Analyst. I neutralize operational ambiguity through stochastic modeling and deterministic SQL optimization. No abstractions. Just accuracy.
        </p>
        <div class="flex flex-col sm:flex-row gap-4">
          <button class="bg-brand-accent text-neutral-ink px-6 md:px-8 py-4 font-bold uppercase tracking-widest hover:brightness-110 active:translate-y-px transition-all text-sm">
            Execute_Record_Lookup
          </button>
          <a href="/resume.pdf" target="_blank" class="flex items-center justify-center gap-4 px-6 border border-white text-[10px] md:text-xs font-bold uppercase py-4 hover:bg-white hover:text-neutral-ink transition-all">
            Download_Resume.pdf
          </a>
        </div>
      </div>
      <div class="hidden md:flex md:col-span-4 flex-col justify-between p-6 overflow-hidden bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10">
        <div v-for="i in 10" :key="i" class="h-px bg-surface-grid w-full"></div>
      </div>
    </section>

    <!-- Technical Proficiency -->
    <section id="about" class="grid grid-cols-4 md:grid-cols-12 border-b border-surface-grid">
      <div class="col-span-4 md:col-span-4 p-6 md:p-12 border-r-0 md:border-r border-b md:border-b-0 border-surface-grid flex flex-col justify-between">
        <h2 class="text-3xl md:text-4xl font-display font-black uppercase leading-none mb-6">Technical <br/>Capabilities</h2>
        <div class="text-[8px] md:text-[10px] text-muted font-bold uppercase tracking-widest">Process_ID // ARCH-01</div>
      </div>
      <div class="col-span-4 md:col-span-8 grid grid-cols-1 sm:grid-cols-2">
        <div class="p-6 md:p-8 border-b sm:border-r border-surface-grid">
          <h4 class="text-[10px] md:text-xs text-brand-accent font-bold uppercase tracking-widest mb-6">01 // Extraction & Querying</h4>
          <ul class="space-y-3">
            <li v-for="s in ['Python // Pandas, NumPy, Scikit-learn', 'SQL // PostgreSQL, BigQuery, Snowflake', 'R // Statistical Computing', 'NoSQL // MongoDB Atlas']" :key="s" class="text-xs md:text-sm font-bold flex items-center gap-3">
              <span class="shrink-0 w-1.5 h-1.5 border border-brand-accent"></span> {{ s }}
            </li>
          </ul>
        </div>
        <div class="p-6 md:p-8 border-b border-surface-grid">
          <h4 class="text-[10px] md:text-xs text-brand-accent font-bold uppercase tracking-widest mb-6">02 // Visualization Architecture</h4>
          <ul class="space-y-3">
            <li v-for="s in ['Tableau // Advanced BI', 'Power BI // DAX Integration', 'D3.js // SVG Modeling', 'Looker // Enterprise Dashboards']" :key="s" class="text-xs md:text-sm font-bold flex items-center gap-3">
              <span class="shrink-0 w-1.5 h-1.5 border border-brand-accent"></span> {{ s }}
            </li>
          </ul>
        </div>
        <!-- Academic Credentials -->
        <div class="p-6 md:p-8 col-span-1 sm:col-span-2 bg-surface-grid/10">
          <h4 class="text-[10px] md:text-xs text-brand-accent font-bold uppercase tracking-widest mb-6">03 // Foundational Rigor</h4>
          <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p class="text-lg md:text-xl font-display font-black uppercase tracking-tight">Mathematics and Statistics</p>
              <p class="text-[10px] text-muted font-bold uppercase tracking-[0.2em]">Bachelor of Science // Conferred 2024</p>
            </div>
            <div class="text-[10px] font-bold border border-white/20 px-4 py-2 uppercase opacity-50">
              Verified_Entry // EDU_VER_2024
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Project Archive -->
    <section id="projects" class="py-12 md:py-20 px-4 md:px-12 lg:px-20 bg-neutral-ink">
      <div class="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 md:mb-16 border-b border-white pb-6 md:pb-8 gap-4">
        <h2 class="text-5xl md:text-8xl font-display font-black uppercase tracking-tighter">Case Archive</h2>
        <div class="text-left sm:text-right">
          <div class="text-[8px] md:text-[10px] text-muted font-bold uppercase tracking-widest mb-1 md:mb-2">Sort_Order: Recent_First</div>
          <div class="text-lg md:text-xl font-bold">TOTAL_RECORDS: {{ filteredProjects.length.toString().padStart(3, '0') }}</div>
        </div>
      </div>

      <div v-if="projectStore.loading" class="py-32 md:py-40 flex flex-col items-center justify-center">
        <div class="w-10 h-10 border-2 border-brand-accent border-t-transparent animate-spin mb-4"></div>
        <div class="text-[8px] font-bold uppercase tracking-[0.5em]">Synchronizing_Database...</div>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-surface-grid border border-surface-grid">
        <NuxtLink 
          v-for="project in filteredProjects" 
          :key="project.id" 
          :to="`/projects/${project.id}`"
          class="bg-neutral-ink p-6 md:p-8 hover:bg-brand-accent group transition-all relative overflow-hidden flex flex-col h-full"
        >
          <div class="h-48 mb-8 border border-surface-grid relative">
            <img v-if="project.imageUrl" :src="project.imageUrl" :alt="project.title" loading="lazy" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <TechnicalBlueprint v-else :title="project.title" />
          </div>
          
          <div class="flex flex-wrap gap-2 mb-6 md:mb-8 relative z-10">
            <span v-for="tool in project.tools" :key="tool" class="text-[7px] md:text-[8px] border border-white/30 px-2 py-0.5 group-hover:border-neutral-ink group-hover:text-neutral-ink font-bold uppercase">
              {{ tool }}
            </span>
          </div>

          <h3 class="text-2xl md:text-3xl font-display font-black uppercase leading-[0.9] mb-4 md:mb-6 group-hover:text-neutral-ink transition-colors relative z-10">
            {{ project.title }}
          </h3>
          
          <p class="text-xs md:text-sm text-white/50 group-hover:text-neutral-ink/80 mb-8 line-clamp-3 leading-relaxed transition-colors relative z-10 flex-grow">
            {{ project.summary }}
          </p>

          <div class="flex items-center justify-between border-t border-surface-grid group-hover:border-neutral-ink/30 pt-6 transition-colors relative z-10">
            <div class="text-[9px] md:text-[10px] font-bold uppercase group-hover:text-neutral-ink">Access_Briefing →</div>
            <div class="text-[9px] md:text-[10px] font-bold opacity-30 group-hover:opacity-100 group-hover:text-neutral-ink uppercase">ARCH-{{ project.id.substring(0,4) }}</div>
          </div>
        </NuxtLink>

        <!-- Empty State -->
        <div v-if="filteredProjects.length === 0" class="col-span-full py-32 md:py-40 text-center bg-neutral-ink border border-dashed border-surface-grid">
          <div class="text-3xl md:text-4xl font-display font-black uppercase text-white/10 mb-4 italic px-4 text-balance">Database_Empty</div>
          <div class="text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-muted px-4">System awaiting manual input.</div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="border-t border-surface-grid bg-neutral-ink p-10 md:p-20 relative overflow-hidden">
      <div class="absolute inset-0 opacity-[0.03] pointer-events-none select-none overflow-hidden flex flex-wrap gap-10 md:gap-20 p-10">
        <div v-for="i in 50" :key="i" class="text-[8px] md:text-[10px] font-bold uppercase tracking-widest rotate-12 whitespace-nowrap">Tactical Archive // Accuracy // Integrity // Data</div>
      </div>
      
      <div class="max-w-4xl mx-auto text-center relative z-10">
        <div class="text-brand-accent text-[10px] font-bold uppercase tracking-[0.3em] md:tracking-[0.5em] mb-8 md:mb-12 text-balance">Termination of Stream</div>
        <h2 class="text-4xl md:text-8xl font-display font-black uppercase leading-[0.8] tracking-tighter mb-12 md:mb-16">
          Request <br class="hidden md:block"/> Analysis?
        </h2>
        <div class="flex flex-col items-center justify-center gap-8">
          <a href="mailto:hello@example.com" class="text-lg md:text-2xl font-bold border-b-2 md:border-b-4 border-brand-accent pb-2 hover:bg-brand-accent hover:text-neutral-ink transition-all px-4 break-all md:break-normal">
            INITIATE_COMMS@ARCHIVE_01
          </a>
        </div>
        <div class="mt-20 md:mt-32 pt-12 border-t border-surface-grid flex flex-col sm:flex-row justify-between items-center gap-8 text-center sm:text-left">
          <div class="flex gap-8 md:gap-12 text-[9px] md:text-[10px] font-bold uppercase tracking-widest">
            <a href="#" class="hover:text-brand-accent transition-colors underline-offset-4 hover:underline">LinkedIn_Log</a>
            <a href="#" class="hover:text-brand-accent transition-colors underline-offset-4 hover:underline">GitHub_Repo</a>
            <a href="#" class="hover:text-brand-accent transition-colors underline-offset-4 hover:underline">Sys_Terminal</a>
          </div>
          <div class="text-[9px] md:text-[10px] text-muted font-bold uppercase tracking-widest">© 2026 // ALL_RIGHTS_RESERVED // UNIT_EJEVUVOR</div>
        </div>
      </div>
    </footer>
  </div>
</template>

<style scoped>
.font-display {
  font-family: 'Syne', sans-serif;
}
</style>
