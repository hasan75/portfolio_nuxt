/** "YYYY-MM-DD HH:MM UTC". UTC renders the same on server and client, with no daylight-saving label. */
export function formatRevised(iso: string): string {
  return `${new Date(iso).toISOString().slice(0, 16).replace('T', ' ')} UTC`
}

export function useLastRevised() {
  const { builtAt } = useRuntimeConfig().public
  return computed(() => formatRevised(builtAt as string))
}
