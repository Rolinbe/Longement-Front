import { createApiService } from './apiService.js'

export const createMembreService = (api) => {
  const http = createApiService(api)
  return {
    lister: () => http.get('/api/membres'),
    enregistrer: (id, donnees) => id
      ? http.put(`/api/membres/${id}`, donnees)
      : http.post('/api/membres', donnees),
    archiver: (id) => http.patch(`/api/membres/${id}/archiver`),
    desarchiver: (id) => http.patch(`/api/membres/${id}/desarchiver`),
    envoyerSignature: (id, fichier) => {
      const data = new FormData()
      data.append('fichier', fichier)
      return http.post(`/api/membres/${id}/documents/signature`, data)
    },
  }
}
