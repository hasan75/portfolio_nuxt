import type { Ref } from 'vue'

interface ScrollCraftApi { destroy: () => void }
declare global {
  interface Window { ScrollCraft?: { mount: (root: Element) => ScrollCraftApi; instances: unknown[] } }
}

/**
 * Mounts the unedited scroll-craft engine on `root` once the page (and every chapter's own
 * setup) has mounted, and destroys it on leave so client-side navigation leaves no loops behind.
 */
export function useScrollCraft(root: Ref<HTMLElement | null>) {
  let api: ScrollCraftApi | null = null
  let alive = true
  onMounted(async () => {
    await import('~/vendor/scrollcraft.js')
    if (!alive || !root.value || !window.ScrollCraft) return
    api = window.ScrollCraft.mount(root.value)
  })
  onBeforeUnmount(() => {
    alive = false
    api?.destroy()
    api = null
  })
}
