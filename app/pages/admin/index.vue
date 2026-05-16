<script setup>
const { loggedIn, clear } = useUserSession()
const projectStore = useProjectStore()

definePageMeta({
  middleware: 'auth'
})

onMounted(() => {
  projectStore.fetchProjects()
})

const handleLogout = async () => {
  await clear()
  navigateTo('/login')
}

const showAddModal = ref(false)
const editingProject = ref(null)

const projectForm = ref({
  title: '',
  summary: '',
  tools: '',
  situation: '',
  task: '',
  action: '',
  result: '',
  imageUrl: '',
  externalLink: ''
})

const resetForm = () => {
  projectForm.value = {
    title: '',
    summary: '',
    tools: '',
    situation: '',
    task: '',
    action: '',
    result: '',
    imageUrl: '',
    externalLink: ''
  }
  editingProject.value = null
  showAddModal.value = false
}

const handleEdit = (project) => {
  editingProject.value = project
  projectForm.value = { 
    ...project, 
    tools: project.tools.join(', ') 
  }
  showAddModal.value = true
}

const config = useRuntimeConfig()
const isUploading = ref(false)

const handleFileUpload = async (e) => {
  const file = e.target.files[0]
  if (!file) return

  isUploading.value = true
  const formData = new FormData()
  formData.append('file', file)
  formData.append('upload_preset', config.public.cloudinaryUploadPreset)

  try {
    const res = await fetch(`https://api.cloudinary.com/v1_1/${config.public.cloudinaryCloudName}/image/upload`, {
      method: 'POST',
      body: formData
    })
    const data = await res.json()
    projectForm.value.imageUrl = data.secure_url
  } catch (err) {
    console.error('Upload failed', err)
    alert('IMAGE_UPLOAD_FAILURE: Check system logs.')
  } finally {
    isUploading.value = false
  }
}

const handleSubmit = async () => {
  const payload = {
    ...projectForm.value,
    tools: projectForm.value.tools.split(',').map(t => t.trim()).filter(t => t !== '')
  }

  let success
  if (editingProject.value) {
    success = await projectStore.updateProject(editingProject.value.id, payload)
  } else {
    success = await projectStore.addProject(payload)
  }

  if (success) {
    resetForm()
  }
}

const handleDelete = async (id) => {
  if (confirm('CRITICAL: Permanent record deletion. Proceed?')) {
    await projectStore.deleteProject(id)
  }
}
</script>

<template>
  <div class="min-h-screen bg-neutral-ink text-white font-mono border-x border-surface-grid max-w-[1920px] mx-auto relative overflow-x-hidden">
    <!-- Admin Header -->
    <header class="border-b border-surface-grid sticky top-0 bg-neutral-ink/95 backdrop-blur-sm z-40">
      <div class="grid grid-cols-4 md:grid-cols-12 items-stretch">
        <div class="col-span-3 md:col-span-6 border-r border-surface-grid p-4 md:p-6 flex items-center gap-3 md:gap-6">
          <div class="shrink-0 w-3 h-3 bg-brand-accent"></div>
          <h1 class="text-[10px] md:text-xs font-bold tracking-[0.2em] md:tracking-[0.3em] uppercase truncate">Archive_Manager // Root</h1>
        </div>
        <div class="col-span-1 md:col-span-6 flex items-center justify-end p-4 md:p-6 gap-4 md:gap-8">
          <NuxtLink to="/" class="text-[8px] md:text-[10px] font-bold uppercase tracking-widest hover:text-brand-accent transition-colors hidden sm:block">← Public_View</NuxtLink>
          <button @click="handleLogout" class="text-[8px] md:text-[10px] font-bold bg-brand-accent text-neutral-ink px-3 md:px-4 py-1.5 uppercase tracking-widest hover:brightness-110">Deauthorize</button>
        </div>
      </div>
    </header>

    <main class="p-4 md:p-12 lg:p-20">
      <div class="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-12 md:mb-16 gap-6 md:gap-8 border-b border-white pb-6 md:pb-8">
        <div>
          <h2 class="text-4xl md:text-8xl font-display font-black uppercase tracking-tighter leading-none">Records</h2>
          <div class="text-[8px] md:text-[10px] text-muted font-bold uppercase tracking-[0.3em] md:tracking-[0.5em] mt-3 md:mt-4">Database_Integrity: OK</div>
        </div>
        <button 
          @click="showAddModal = true" 
          class="w-full sm:w-auto bg-white text-neutral-ink px-8 md:px-10 py-4 md:py-5 font-bold uppercase tracking-widest hover:bg-brand-accent transition-all text-sm"
        >
          [+] New_Entry
        </button>
      </div>

      <!-- Admin Project Grid -->
      <div v-if="projectStore.loading" class="py-32 md:py-40 flex flex-col items-center justify-center">
        <div class="w-10 md:w-12 h-10 md:h-12 border-2 border-brand-accent border-t-transparent animate-spin mb-4"></div>
        <div class="text-[8px] md:text-[10px] font-bold uppercase tracking-[0.5em]">Synchronizing...</div>
      </div>
      
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-surface-grid border border-surface-grid">
        <div v-for="project in projectStore.projects" :key="project.id" class="bg-neutral-ink p-6 md:p-8 relative group border-surface-grid flex flex-col h-full">
          <div class="flex justify-between items-start mb-6 md:mb-8">
             <div class="text-[7px] md:text-[8px] border border-white/20 px-2 py-0.5 font-bold text-muted uppercase">ID: {{ project.id.substring(0,8) }}</div>
             <div class="flex gap-4">
               <button @click="handleEdit(project)" class="text-muted hover:text-white transition-colors uppercase text-[9px] md:text-[10px] font-bold underline">Edit</button>
               <button @click="handleDelete(project.id)" class="text-brand-accent hover:brightness-125 transition-colors uppercase text-[9px] md:text-[10px] font-bold underline">Delete</button>
             </div>
          </div>

          <h3 class="text-xl md:text-2xl font-display font-black uppercase leading-tight mb-4">{{ project.title }}</h3>
          <p class="text-[10px] md:text-xs text-white/50 mb-8 line-clamp-2 leading-relaxed flex-grow">{{ project.summary }}</p>
          
          <div class="flex flex-wrap gap-2 pt-4 md:pt-6 border-t border-surface-grid mt-auto">
            <span v-for="tool in project.tools" :key="tool" class="text-[7px] md:text-[8px] font-bold uppercase text-brand-accent">
              // {{ tool }}
            </span>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-if="!projectStore.loading && projectStore.projects.length === 0" class="text-center py-32 md:py-40 bg-surface-grid/10 border border-dashed border-surface-grid px-4">
        <div class="text-xl md:text-2xl font-display font-black uppercase text-white/20 mb-4 italic">No Active Records</div>
        <button @click="showAddModal = true" class="text-brand-accent font-bold uppercase text-[9px] md:text-[10px] hover:underline tracking-widest underline-offset-8">Generate_First_Manual_Entry</button>
      </div>
    </main>

    <!-- Modal Form -->
    <div v-if="showAddModal" class="fixed inset-0 bg-neutral-ink/95 backdrop-blur-md flex items-start justify-center p-0 sm:p-4 z-50 overflow-y-auto">
      <div class="bg-neutral-ink border-0 sm:border border-surface-grid w-full max-w-6xl relative min-h-screen sm:min-h-0 sm:my-auto">
        <!-- Close button -->
        <div class="absolute top-0 right-0 p-4 sm:p-6 z-10 bg-neutral-ink sm:bg-transparent">
          <button @click="resetForm" class="text-muted hover:text-white transition-colors">
            <span class="text-[10px] font-bold uppercase tracking-widest">[ CLOSE_X ]</span>
          </button>
        </div>

        <div class="p-6 md:p-16 pt-16 sm:pt-16">
          <div class="mb-10 md:mb-12">
            <h2 class="text-3xl md:text-5xl font-display font-black uppercase tracking-tighter">
              {{ editingProject ? 'Update_Record' : 'New_Archive_Entry' }}
            </h2>
            <div class="h-1 w-16 md:w-20 bg-brand-accent mt-4"></div>
          </div>
          
          <form @submit.prevent="handleSubmit" class="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
            <!-- Left Column -->
            <div class="space-y-6 md:space-y-8">
              <div>
                <label class="block text-[9px] md:text-[10px] font-bold text-muted uppercase tracking-[0.2em] md:tracking-[0.3em] mb-2 md:mb-3">Project_Designation</label>
                <input v-model="projectForm.title" type="text" required class="w-full bg-surface-grid/20 border-b border-surface-grid p-3 md:p-4 text-white focus:outline-none focus:border-brand-accent font-bold text-base md:text-lg" placeholder="TITLE_STRING">
              </div>
              <div>
                <label class="block text-[9px] md:text-[10px] font-bold text-muted uppercase tracking-[0.2em] md:tracking-[0.3em] mb-2 md:mb-3">Executive_Summary</label>
                <textarea v-model="projectForm.summary" required rows="3" class="w-full bg-surface-grid/20 border border-surface-grid p-3 md:p-4 text-white focus:outline-none focus:border-brand-accent text-xs md:text-sm" placeholder="BRIEF_NARRATIVE_DATA"></textarea>
              </div>
              <div>
                <label class="block text-[9px] md:text-[10px] font-bold text-muted uppercase tracking-[0.2em] md:tracking-[0.3em] mb-2 md:mb-3">Tech_Stack (Comma_Delimited)</label>
                <input v-model="projectForm.tools" type="text" required class="w-full bg-surface-grid/20 border-b border-surface-grid p-3 md:p-4 text-white focus:outline-none focus:border-brand-accent text-xs md:text-sm" placeholder="PYTHON, SQL, TABLEAU...">
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                <div>
                  <label class="block text-[9px] md:text-[10px] font-bold text-muted uppercase tracking-[0.2em] md:tracking-[0.3em] mb-2 md:mb-3">Project_Asset_File</label>
                  <input 
                    type="file" 
                    @change="handleFileUpload"
                    accept="image/*"
                    class="w-full bg-surface-grid/20 border-b border-surface-grid p-3 text-white focus:outline-none focus:border-brand-accent text-[10px] file:bg-brand-accent file:border-none file:text-neutral-ink file:font-bold file:px-3 file:py-1 file:mr-4 file:cursor-pointer"
                  >
                  <p v-if="isUploading" class="text-[8px] text-brand-accent animate-pulse mt-2 font-bold uppercase tracking-widest">Uploading_Binary_Data...</p>
                </div>
                <div>
                  <label class="block text-[9px] md:text-[10px] font-bold text-muted uppercase tracking-[0.2em] md:tracking-[0.3em] mb-2 md:mb-3">Asset_URL_Override</label>
                  <input v-model="projectForm.imageUrl" type="text" class="w-full bg-surface-grid/20 border-b border-surface-grid p-3 md:p-4 text-white focus:outline-none focus:border-brand-accent text-[9px] md:text-[10px]" placeholder="HTTPS://...">
                </div>
              </div>
              <div>
                <label class="block text-[9px] md:text-[10px] font-bold text-muted uppercase tracking-[0.2em] md:tracking-[0.3em] mb-2 md:mb-3">External_Link (e.g. GitHub)</label>
                <input v-model="projectForm.externalLink" type="text" class="w-full bg-surface-grid/20 border-b border-surface-grid p-3 md:p-4 text-white focus:outline-none focus:border-brand-accent text-[9px] md:text-[10px]" placeholder="HTTPS://GITHUB.COM/...">
              </div>
            </div>

            <!-- Right Column (STAR) -->
            <div class="space-y-4 md:space-y-6">
              <div class="text-[9px] md:text-[10px] text-brand-accent font-bold uppercase tracking-[0.3em] md:tracking-[0.5em] mb-2 md:mb-4">S.T.A.R. Narrative_Buffer</div>
              <div>
                <label class="block text-[7px] md:text-[8px] font-bold text-muted uppercase mb-1.5 md:mb-2">01_SITUATION</label>
                <textarea v-model="projectForm.situation" required rows="2" class="w-full bg-surface-grid/20 border border-surface-grid p-2.5 md:p-3 text-[10px] md:text-xs text-white focus:outline-none focus:border-brand-accent" placeholder="CONTEXT_STRING"></textarea>
              </div>
              <div>
                <label class="block text-[7px] md:text-[8px] font-bold text-muted uppercase mb-1.5 md:mb-2">02_TASK</label>
                <textarea v-model="projectForm.task" required rows="2" class="w-full bg-surface-grid/20 border border-surface-grid p-2.5 md:p-3 text-[10px] md:text-xs text-white focus:outline-none focus:border-brand-accent" placeholder="OBJECTIVE_STRING"></textarea>
              </div>
              <div>
                <label class="block text-[7px] md:text-[8px] font-bold text-muted uppercase mb-1.5 md:mb-2">03_ACTION</label>
                <textarea v-model="projectForm.action" required rows="3" class="w-full bg-surface-grid/20 border border-surface-grid p-2.5 md:p-3 text-[10px] md:text-xs text-white focus:outline-none focus:border-brand-accent" placeholder="EXECUTION_STRING"></textarea>
              </div>
              <div>
                <label class="block text-[7px] md:text-[8px] font-bold text-muted uppercase mb-1.5 md:mb-2">04_RESULT</label>
                <textarea v-model="projectForm.result" required rows="2" class="w-full bg-brand-accent/10 border border-brand-accent/30 p-2.5 md:p-3 text-[10px] md:text-xs text-white focus:outline-none focus:border-brand-accent" placeholder="IMPACT_STRING"></textarea>
              </div>
            </div>

            <div class="md:col-span-2 flex flex-col sm:flex-row justify-end gap-4 md:gap-8 pt-6 md:pt-8 border-t border-surface-grid">
              <button @click="resetForm" type="button" class="order-2 sm:order-1 text-[9px] md:text-[10px] font-bold uppercase tracking-widest text-muted hover:text-white transition-colors py-4 px-8">Abort_Change</button>
              <button type="submit" class="order-1 sm:order-2 bg-brand-accent text-neutral-ink px-8 md:px-12 py-4 md:py-5 font-bold uppercase tracking-widest hover:brightness-110 active:translate-y-px transition-all text-xs">
                {{ editingProject ? 'Commit_Update' : 'Execute_Upload' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.font-display {
  font-family: 'Syne', sans-serif;
}
</style>
