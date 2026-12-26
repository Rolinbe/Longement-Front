import { createApiService } from './apiService.js'

export const createLogementService = (api) => {
  const http = createApiService(api)
  return {
    lister: () => http.get('/api/logements'),
    enregistrer: (id, donnees) => id
      ? http.put(`/api/logements/${id}`, donnees)
      : http.post('/api/logements', donnees),
    listerCodes: (type) => http.get('/api/logements/codes?type=' + encodeURIComponent(type)),
    changerStatut: (id, statut) => http.patch(`/api/logements/${id}/statut?statut=${encodeURIComponent(statut)}`),
  }
}
