import { createApiService } from './apiService.js'

export const createChambreService = (api) => {
  const http = createApiService(api)
  return {
    lister: () => http.get('/api/chambres'),
    enregistrer: (id, donnees) => id
      ? http.put(`/api/chambres/${id}`, donnees)
      : http.post('/api/chambres', donnees),
  }
}
