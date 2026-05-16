<script setup>
const { loggedIn, user, clear } = useUserSession()
const username = ref('')
const password = ref('')
const error = ref('')

const handleLogin = async () => {
  error.value = ''
  try {
    await $fetch('/api/auth/login', {
      method: 'POST',
      body: { username: username.value, password: password.value }
    })
    // Refresh session data
    await useUserSession()
    navigateTo('/admin')
  } catch (e) {
    error.value = 'ACCESS_DENIED: Invalid Credentials'
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-neutral-ink px-4 font-mono selection:bg-brand-accent selection:text-neutral-ink">
    <div class="max-w-md w-full border border-surface-grid bg-neutral-ink p-6 md:p-10 relative">
      <!-- Decorative corner elements -->
      <div class="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-brand-accent"></div>
      <div class="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-brand-accent"></div>
      
      <div class="mb-10 text-center">
        <div class="text-[10px] text-brand-accent font-bold uppercase tracking-[0.4em] md:tracking-[0.5em] mb-4">Secure Terminal</div>
        <h2 class="text-3xl md:text-4xl font-display font-black uppercase tracking-tighter leading-none">System <br/> Access</h2>
      </div>
      
      <form @submit.prevent="handleLogin" class="space-y-6 md:space-y-8">
        <div>
          <label class="block text-[10px] font-bold text-muted uppercase tracking-widest mb-2">Operator_ID</label>
          <input 
            v-model="username" 
            type="text" 
            required
            class="w-full bg-surface-grid/30 border border-surface-grid p-3 md:p-4 text-white focus:outline-none focus:border-brand-accent transition-colors text-sm"
            placeholder="Username"
          >
        </div>
        
        <div>
          <label class="block text-[10px] font-bold text-muted uppercase tracking-widest mb-2">Security_Cipher</label>
          <input 
            v-model="password" 
            type="password" 
            required
            class="w-full bg-surface-grid/30 border border-surface-grid p-3 md:p-4 text-white focus:outline-none focus:border-brand-accent transition-colors text-sm"
            placeholder="********"
          >
        </div>
        
        <p v-if="error" class="text-brand-accent text-[10px] md:text-xs font-bold animate-pulse">{{ error }}</p>
        
        <button 
          type="submit"
          class="w-full bg-brand-accent text-neutral-ink py-4 font-bold uppercase tracking-[0.15em] md:tracking-[0.2em] hover:brightness-110 transition-all active:translate-y-px text-xs md:text-sm"
        >
          Authorize Login
        </button>
      </form>
      
      <div class="mt-8 md:mt-10 pt-6 border-t border-surface-grid text-center">
        <NuxtLink to="/" class="text-[9px] md:text-[10px] text-muted font-bold hover:text-brand-accent transition-colors uppercase tracking-widest">← Abort to Public Archive</NuxtLink>
      </div>
    </div>
  </div>
</template>

<style scoped>
.font-display {
  font-family: 'Syne', sans-serif;
}
</style>
