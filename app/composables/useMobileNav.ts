/** Open state of the full-screen mobile menu, shared by the toggle and the overlay. */
export function useMobileNav() {
  const open = useState('fm-menu-open', () => false)
  const close = () => { open.value = false }
  const toggle = () => { open.value = !open.value }
  return { open, close, toggle }
}
