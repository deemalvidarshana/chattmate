const MARKETING_HOST = 'scalemiq.io'
const APP_ORIGIN = 'https://chat.growmiq.io'

export function scalemiqAppNavigation(host: string, path: string, fullPath: string): string | null {
  if (host !== MARKETING_HOST || path === '/') return null
  // Embedded pages and provider endpoints must not move between hosts.
  if (/^\/(?:widget|api|socket\.io)(?:\/|$)/.test(path) ||
      path === '/integrations/tiktok/callback' ||
      /^\/shopify\/(?:session-token-bounce|auth-complete)(?:\/|$)/.test(path)) return null
  if (!fullPath.startsWith('/') || fullPath.startsWith('//') || fullPath.includes('\\')) return null
  return APP_ORIGIN + fullPath
}
