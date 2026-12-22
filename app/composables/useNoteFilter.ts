import type { Ref } from 'vue'
import type { Note, NoteTag } from '~/data/notes'

const stripTags = (html: string) => html.replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, ' ')

/** Free-text search plus one active tag, combined, as on the static Notes page. */
export function useNoteFilter(notes: Note[], search: Ref<HTMLInputElement | null>) {
  const query = ref('')
  const activeTag = ref<NoteTag | '*'>('*')

  const haystacks = notes.map(n =>
    `${n.search} ${n.num} ${stripTags(n.title)} ${stripTags(n.deck)} ${n.tag} ${n.date} ${n.read}`.toLowerCase())

  const visible = computed(() => notes.map((n, i) => {
    const q = query.value.trim().toLowerCase()
    return (activeTag.value === '*' || n.tag === activeTag.value) && (!q || haystacks[i]!.includes(q))
  }))
  const visibleCount = computed(() => visible.value.filter(Boolean).length)

  function onKey(e: KeyboardEvent) {
    const input = search.value
    if (!input) return
    if (e.key === '/' && document.activeElement !== input) {
      e.preventDefault()
      input.focus()
    }
    if (e.key === 'Escape' && document.activeElement === input) {
      query.value = ''
      input.blur()
    }
  }
  onMounted(() => document.addEventListener('keydown', onKey))
  onBeforeUnmount(() => document.removeEventListener('keydown', onKey))

  return { query, activeTag, visible, visibleCount }
}
