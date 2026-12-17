/*
Copyright 2024-2026 ChatterMate

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
*/

import { registerSW } from 'virtual:pwa-register'
import { toast } from 'vue-sonner'

// Never register inside the Shopify admin iframe or on /shopify/* routes —
// the embedded app has its own lifecycle and must not install an app shell.
export const isShopifyEmbedded = (): boolean => {
  try {
    return window.top !== window.self || window.location.pathname.startsWith('/shopify')
  } catch {
    return true
  }
}

// The agent list, creation form, and open editor all share this URL. Opening
// another tab in the editor only changes its query; protect every such edit.
const isAgentSettingsRoute = () => /^\/ai-agents\/?$/.test(window.location.pathname)

export function setupPWA(reloadPage = () => window.location.reload()) {
  if (!('serviceWorker' in navigator) || isShopifyEmbedded()) return

  let applying = false
  let reloading = false
  let offered = false

  const reloadOnce = () => {
    if (reloading) return
    reloading = true
    reloadPage()
  }

  const offerReload = () => {
    if (offered || reloading) return
    offered = true
    toast.info('An app update is ready', {
      id: 'pwa-update-ready',
      duration: Infinity,
      description: 'Save any changes before reloading the app.',
      action: { label: 'Reload', onClick: () => void applyUpdate(true) },
      onDismiss: () => { offered = false },
    })
  }

  async function applyUpdate(requestedByUser = false) {
    if (applying || reloading) return
    if (!requestedByUser && isAgentSettingsRoute()) {
      offerReload()
      return
    }
    applying = true
    try {
      await updateSW(true)
      // updateSW hands SKIP_WAITING to Workbox. Some browsers don't send it a
      // controlling event, so keep a fallback, checking the current route
      // again in case the user opened an editor while activation was pending.
      if (!requestedByUser && isAgentSettingsRoute()) offerReload()
      else reloadOnce()
    } catch (err) {
      offered = false
      console.error('Failed to apply app update:', err)
      offerReload()
    } finally {
      applying = false
    }
  }

  // Clients from pre-PWA deployments still hold the Firebase-only worker that
  // Firebase's getToken() self-registered; drop it so only one SW owns scope /.
  navigator.serviceWorker
    .getRegistrations()
    .then((registrations) => {
      registrations.forEach((registration) => {
        const scriptUrl =
          registration.active?.scriptURL ||
          registration.waiting?.scriptURL ||
          registration.installing?.scriptURL ||
          ''
        if (scriptUrl.endsWith('firebase-messaging-sw.js')) {
          registration.unregister()
        }
      })
    })
    .catch(() => {})

  const updateSW = registerSW({
    immediate: true,
    onNeedRefresh() {
      void applyUpdate()
    },
    onNeedReload() {
      // Another app tab can activate the waiting worker too. Block Workbox's
      // default document reload while this tab is in any agent settings view.
      if (isAgentSettingsRoute()) offerReload()
      else reloadOnce()
    },
  })
}

/**
 * The single app SW registration — passed to Firebase's getToken() so it never
 * self-registers a second worker. navigator.serviceWorker.ready never settles
 * when no SW gets registered (vite dev, or a failed registration), so race it
 * against a timeout instead of hanging callers forever.
 */
// Generous enough for a cold first install on low-end devices; a miss only
// delays token registration to the next visit.
const SW_READY_TIMEOUT_MS = 8000

export async function getSWRegistration(): Promise<ServiceWorkerRegistration | undefined> {
  if (!('serviceWorker' in navigator) || isShopifyEmbedded()) return undefined
  return Promise.race([
    navigator.serviceWorker.ready,
    new Promise<undefined>((resolve) => setTimeout(() => resolve(undefined), SW_READY_TIMEOUT_MS)),
  ])
}
