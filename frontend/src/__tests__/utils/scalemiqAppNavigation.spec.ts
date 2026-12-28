import { describe, expect, it } from 'vitest'
import { scalemiqAppNavigation as go } from '@/utils/scalemiqAppNavigation'

describe('Scalemiq public homepage navigation', () => {
  it('preserves app paths, queries and fragments on the original app host', () => {
    expect(go('scalemiq.io', '/login', '/login?source=homepage#form'))
      .toBe('https://chat.growmiq.io/login?source=homepage#form')
    expect(go('scalemiq.io', '/settings/integrations', '/settings/integrations'))
      .toBe('https://chat.growmiq.io/settings/integrations')
  })
  it('leaves the apex homepage and the existing app host alone', () => {
    expect(go('scalemiq.io', '/', '/#mini-product')).toBeNull()
    expect(go('chat.growmiq.io', '/login', '/login')).toBeNull()
    expect(go('scalemiq.io.example.net', '/signup', '/signup')).toBeNull()
  })
  it('does not move OAuth callbacks, embeds, backend paths or invalid targets', () => {
    for (const p of ['/integrations/tiktok/callback', '/shopify/auth-complete', '/widget/abc', '/api/x', '/socket.io/']) {
      expect(go('scalemiq.io', p, p)).toBeNull()
    }
    expect(go('scalemiq.io', '/login', '//example.net/login')).toBeNull()
  })
})
