/**
 * Adaptateur commun autour de useApi.
 * La gestion de session, des cookies et du CSRF reste dans hooks/useApi.js.
 */
export function createApiService(api) {
  const request = (url, method = 'GET', body) =>
    api(url, {
      method,
      ...(body === undefined ? {} : {
        body: body instanceof FormData ? body : JSON.stringify(body),
      }),
    })

  return {
    get: (url) => request(url),
    post: (url, body) => request(url, 'POST', body),
    put: (url, body) => request(url, 'PUT', body),
    patch: (url, body) => request(url, 'PATCH', body),
  }
}
