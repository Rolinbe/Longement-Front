import { createApiService } from './apiService.js'

export const createAssistantService = (api) => {
  const http = createApiService(api)
  return {
    poserQuestion: (question) => http.post('/api/assistant/question', { question }),
    diagnostic: () => http.get('/api/assistant/diagnostic'),
    propositionsEnAttente: () => http.get('/api/propositions/attente'),
    genererPropositions: () => http.post('/api/propositions/generer'),
    traiterProposition: (id, decision) => http.post(`/api/propositions/${id}/${decision}`, {}),
    rapportActivites: (jours = 14) => http.get(`/api/assistant/rapport?jours=${jours}`),
  }
}
