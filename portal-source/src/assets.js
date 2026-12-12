// The portable build supplies a table of embedded assets. On a server we
// keep normal relative URLs and fetch each resource only when needed.
const packed = globalThis.RB_PORTABLE
export const portable = Boolean(packed)
const urls = new Map()
export function asset(path) {
  if (!packed || !path || !(path in packed)) return path
  if (!urls.has(path)) {
    const [mime, encoded] = packed[path]
    const bytes = Uint8Array.from(atob(encoded), (c) => c.charCodeAt(0))
    urls.set(path, URL.createObjectURL(new Blob([bytes], { type: mime })))
  }
  return urls.get(path)
}
