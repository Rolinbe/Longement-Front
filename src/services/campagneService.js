import { createApiService } from './apiService.js'

export const createCampagneService = (api) => {
  const http = createApiService(api)
  return {
    lister: () => http.get('/api/campagnes'),
    enregistrer: (id, donnees) => id
      ? http.put(`/api/campagnes/${id}`, donnees)
      : http.post('/api/campagnes', donnees),
    changerStatut: (id, statut) => http.patch(`/api/campagnes/${id}/statut?statut=${encodeURIComponent(statut)}`),
  }
}
