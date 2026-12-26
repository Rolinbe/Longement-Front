import { createApiService } from './apiService.js'

export const createRapportService = (api) => {
  const http = createApiService(api)
  return {
    obtenirRapportActivites: (jours = 14) => http.get(`/api/assistant/rapport?jours=${jours}`),
  }
}
