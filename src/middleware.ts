import { defineMiddleware } from 'astro:middleware'

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next()
  const path = context.url.pathname

  if (
    context.request.method === 'GET' &&
    response.status === 200 &&
    !path.startsWith('/api') &&
    !path.startsWith('/_astro')
  ) {
    if (!response.headers.has('Cache-Control')) {
      response.headers.set(
        'Cache-Control',
        'public, max-age=0, s-maxage=60, stale-while-revalidate=300'
      )
    }
  }

  return response
})
