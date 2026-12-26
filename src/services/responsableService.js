import { createApiService } from './apiService.js'

export const createResponsableService = (api) => {
  const http = createApiService(api)
  return {
    lister: () => http.get('/api/auth/invitations/responsables'),
    creerInvitation: () => http.post('/api/auth/invitations'),
  }
}
