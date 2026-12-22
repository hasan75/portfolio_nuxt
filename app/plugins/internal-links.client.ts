/**
 * Content strings rendered with v-html contain plain <a href="/work/"> links.
 * Route same-site clicks through the router so they navigate like NuxtLink.
 */
export default defineNuxtPlugin((nuxtApp) => {
  const router = useRouter()
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const a = (e.target as Element | null)?.closest?.('a')
    if (!a || a.target || a.hasAttribute('download')) return
    const href = a.getAttribute('href')
    if (!href || !href.startsWith('/') || href.startsWith('//')) return
    e.preventDefault()
    router.push(href)
  })
  void nuxtApp
})
