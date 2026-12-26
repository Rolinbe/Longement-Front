import { createApiService } from './apiService.js'

export const createAttributionService = (api) => {
  const http = createApiService(api)
  return {
    lister: () => http.get('/api/attributions'),
    enregistrer: (id, donnees) => id
      ? http.put(`/api/attributions/${id}`, donnees)
      : http.post('/api/attributions', donnees),
    annuler: (id, membreDejaHeberge) => http.patch(`/api/attributions/${id}/annuler`, { membreDejaHeberge }),
    terminer: (id) => http.patch(`/api/attributions/${id}/terminer`),
    reactiver: (id) => http.patch(`/api/attributions/${id}/reactiver`),
  }
}
