<script setup>
const isVisible = ref(false)
const command = ref('')
const output = ref(['// SYSTEM_INITIALIZED', '// ACCESSING ARCHIVE_01...', '// READY FOR INPUT. TYPE "HELP"'])

const toggle = () => {
  isVisible.value = !isVisible.value
  if (isVisible.value) {
    nextTick(() => {
      document.querySelector('#terminal-input')?.focus()
    })
  }
}

// Global shortcut: Backtick `
useEventListener('keydown', (e) => {
  if (e.key === '`') {
    e.preventDefault()
    toggle()
  }
})

const handleCommand = () => {
  const cmd = command.value.trim().toLowerCase()
  if (!cmd) return
  
  output.value.push(`> ${command.value}`)
  
  switch(cmd) {
    case 'help':
      output.value.push('AVAILABLE COMMANDS: HELP, CLEAR, STATUS, SKILLS, EXIT')
      break
    case 'status':
      output.value.push('OPERATOR: OGHENETEJIRI EJEVUVOR')
      output.value.push('LEVEL: SENIOR ANALYST')
      output.value.push('CORE_RIGOR: 98%')
      break
    case 'skills':
      output.value.push('PYTHON, SQL, R, SCIPY, PANDAS, TABLEAU, MONGODB')
      break
    case 'clear':
      output.value.push('// BUFFER_CLEARED')
      output.value.push('// READY')
      output.value.slice(0, 0)
      break
    case 'exit':
      isVisible.value = false
      break
    default:
      output.value.push(`UNKNOWN COMMAND: ${cmd}. TYPE "HELP"`)
  }
  
  command.value = ''
  nextTick(() => {
    const el = document.querySelector('#terminal-output')
    if (el) el.scrollTop = el.scrollHeight
  })
}
</script>

<template>
  <div v-if="isVisible" class="fixed inset-0 bg-neutral-ink/90 backdrop-blur-md z-[200] p-4 md:p-10 flex flex-col font-mono">
    <div class="flex justify-between items-center border-b border-surface-grid pb-4 mb-6">
      <div class="flex items-center gap-4">
        <div class="w-3 h-3 bg-brand-accent animate-ping"></div>
        <span class="text-xs font-bold uppercase tracking-widest text-brand-accent underline decoration-2 underline-offset-8">Terminal_Session // Active</span>
      </div>
      <button @click="isVisible = false" class="text-[10px] font-bold uppercase border border-white/20 px-3 py-1 hover:bg-white hover:text-neutral-ink">[ CLOSE_X ]</button>
    </div>
    
    <div id="terminal-output" class="flex-grow overflow-y-auto mb-6 space-y-2 text-sm text-white/80 pr-4 custom-scrollbar">
      <div v-for="(line, i) in output" :key="i" :class="line.startsWith('>') ? 'text-brand-accent font-bold' : ''">
        {{ line }}
      </div>
    </div>
    
    <div class="flex items-center gap-4 border-t border-surface-grid pt-6">
      <span class="text-brand-accent font-bold font-display">ARCHIVE_01@SYSTEM:~$</span>
      <input 
        id="terminal-input"
        v-model="command" 
        @keyup.enter="handleCommand"
        type="text" 
        autocomplete="off"
        autofocus
        class="bg-transparent border-none outline-none flex-grow text-white font-bold"
        placeholder="..."
      />
    </div>
  </div>
  
  <!-- Trigger Button (Floating) -->
  <button 
    @click="toggle"
    class="fixed bottom-8 right-8 w-12 h-12 bg-neutral-ink border border-surface-grid text-white flex items-center justify-center hover:border-brand-accent hover:text-brand-accent transition-all z-[150] group shadow-2xl"
    title="Toggle Terminal (`)"
  >
    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  </button>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 4px;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #1a1c23;
}
</style>
