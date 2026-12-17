// Share a scene as a link. The project (its editable recipe, not meshes) is
// compressed into the URL fragment, which browsers never send to a server:
// the scene travels inside the link and nothing is uploaded.

export const SHARE_PREFIX = '#scene=1.'
// Chromium refuses URLs over 2 MB; stay under it.
export const MAX_LINK = 2_000_000
// A link must not unpack into more than this (a "zip bomb" guard).
const MAX_JSON = 64 * 1024 * 1024

const toBase64Url = (bytes) => {
  let s = ''
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000))
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

const fromBase64Url = (text) => {
  if (!/^[A-Za-z0-9_-]*$/.test(text)) throw new Error('the link is damaged')
  const s = atob(text.replace(/-/g, '+').replace(/_/g, '/'))
  const bytes = new Uint8Array(s.length)
  for (let i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i)
  return bytes
}

/** The link that opens `project` on this page. */
export async function shareLink(project, base = location.origin + location.pathname) {
  const stream = new Blob([JSON.stringify(project)]).stream().pipeThrough(new CompressionStream('deflate-raw'))
  const bytes = new Uint8Array(await new Response(stream).arrayBuffer())
  return `${base}${SHARE_PREFIX}${toBase64Url(bytes)}`
}

/** The project inside a `#scene=` fragment, or null when there is none. */
export async function sharedProject(hash = location.hash) {
  if (!hash.startsWith(SHARE_PREFIX)) return null
  let bytes
  try {
    bytes = fromBase64Url(hash.slice(SHARE_PREFIX.length))
  } catch {
    throw new Error('the link is damaged')
  }
  const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('deflate-raw')).getReader()
  const parts = []
  let size = 0
  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      size += value.length
      if (size > MAX_JSON) throw new Error('the shared scene is too large')
      parts.push(value)
    }
  } catch (err) {
    reader.cancel().catch(() => {})
    throw err.message === 'the shared scene is too large' ? err : new Error('the link is damaged or incomplete')
  }
  let project
  try {
    project = JSON.parse(await new Blob(parts).text())
  } catch {
    throw new Error('the link is damaged or incomplete')
  }
  if (project?.format !== 'tatara-project') throw new Error('the link does not hold a Tatara project')
  return project
}
