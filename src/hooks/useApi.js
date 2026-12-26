import { useCallback } from 'react'

export default function useApi(auth) {
  const api = useCallback(async (url, options = {}) => {
    const method = (options.method || 'GET').toUpperCase()
    const headers = {
      ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
      ...(auth === 'google' ? {} : { Authorization: `Basic ${auth}` }),
      ...options.headers,
    }
    if (!['GET', 'HEAD', 'OPTIONS', 'TRACE'].includes(method)) {
      const csrfResponse = await fetch('/api/auth/csrf', { credentials: 'include', cache: 'no-store' })
      if (!csrfResponse.ok) throw new Error('Impossible de vérifier la sécurité de la session. Actualisez la page puis réessayez.')
      const csrfData = await csrfResponse.json()
      headers['X-XSRF-TOKEN'] = csrfData.token
    }
    const response = await fetch(url, {
      ...options,
      method,
      headers,
      credentials: 'include',
    })
    if (!response.ok) {
      let message = 'Une erreur est survenue.'
      try {
        const data = await response.json()
        message = data.detail || data.message || message
      } catch { /* réponse sans JSON */ }
      throw new Error(message)
    }
    if (response.status === 204) return null
    return response.json()
  }, [auth])
  return api
}
