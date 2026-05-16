import { defineStore } from 'pinia'

export const useProjectStore = defineStore('projects', {
  state: () => ({
    projects: [],
    loading: false,
    error: null
  }),
  
  actions: {
    async fetchProjects() {
      this.loading = true
      try {
        this.projects = await $fetch('/api/projects/list')
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    },
    
    async addProject(project) {
      try {
        const newProject = await $fetch('/api/projects/create', {
          method: 'POST',
          body: project
        })
        this.projects.unshift(newProject)
        return true
      } catch (err) {
        this.error = err.message
        return false
      }
    },

    async updateProject(id, project) {
      try {
        const updated = await $fetch(`/api/projects/${id}`, {
          method: 'PUT',
          body: project
        })
        const index = this.projects.findIndex(p => p.id === id)
        if (index !== -1) {
          this.projects[index] = updated
        }
        return true
      } catch (err) {
        this.error = err.message
        return false
      }
    },

    async deleteProject(id) {
      try {
        await $fetch(`/api/projects/${id}`, {
          method: 'DELETE'
        })
        this.projects = this.projects.filter(p => p.id !== id)
        return true
      } catch (err) {
        this.error = err.message
        return false
      }
    }
  }
})
