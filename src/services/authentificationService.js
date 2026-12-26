import { createApiService } from './apiService.js'

export const createAuthentificationService = (api) => {
  const http = createApiService(api)
  return {
    deconnecter: () => http.post('/api/auth/logout'),
    moi: () => fetch('/api/auth/me', { credentials: 'include' }).then(async (response) => {
      if (!response.ok) throw new Error('Session non disponible.')
      return response.json()
    }),
  }
}
