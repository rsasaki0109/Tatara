// Share links: the Share button puts the whole project in the URL fragment,
// and opening that URL anywhere rebuilds the scene and its editable recipe.
import zlib from 'node:zlib'

const link = (base, value) => `${base}#scene=1.${zlib.deflateRawSync(Buffer.from(JSON.stringify(value))).toString('base64url')}`

export async function checkShare(browser, base, check) {
  const origin = new URL(base).origin
  const context = await browser.newContext({ viewport: { width: 1280, height: 720 } })
  await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin })
  const errors = []
  try {
    const page = await context.newPage()
    page.on('pageerror', (e) => errors.push(e.message))
    await page.goto(`${base}?share-check`)
    await page.evaluate(() => window.__tatara.ready)
    const command = (commands) =>
      page.evaluate(async (commands) => {
        const r = await fetch('/api/commands', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ commands }) })
        if (!r.ok) throw new Error(await r.text())
        await window.__tatara.refresh(false)
      }, commands)
    await command([{ op: 'clear' }])
    await command([
      { op: 'add', name: 'Vase', primitive: { kind: 'vessel', profile: [[0.2, 0], [0.4, 0.4], [0.15, 0.9]] }, preset: 'jade' },
      { op: 'add', name: 'Ball', primitive: { kind: 'quadsphere' }, translation: [1.4, 0.5, 0] },
    ])
    await command([{ op: 'material', id: 'Ball', preset: 'gold' }])
    const summary = (p) =>
      p.evaluate(async () => {
        const scene = await (await fetch('/api/scene')).json()
        const project = await (await fetch('/api/project')).json()
        return {
          objects: scene.objects.map((o) => ({ name: o.name, faces: o.mesh.faces.length, material: o.material, transform: o.transform })),
          steps: project.steps.map((s) => s.commands),
        }
      })
    const source = await summary(page)

    await page.click('[data-action=share]')
    await page.waitForFunction(() => /Link copied/.test(document.querySelector('#toasts').textContent))
    const url = await page.evaluate(() => navigator.clipboard.readText())
    check(url.startsWith(`${base}#scene=1.`) && url.length < 4000, `Share copies a link that holds the scene (${url.length} characters)`)

    // Another browser profile, as a recipient would have.
    const other = await browser.newContext({ viewport: { width: 1280, height: 720 } })
    try {
      const recipient = await other.newPage()
      recipient.on('pageerror', (e) => errors.push(e.message))
      await recipient.goto(url)
      await recipient.evaluate(() => window.__tatara.ready)
      const opened = await summary(recipient)
      check(JSON.stringify(opened.objects) === JSON.stringify(source.objects), 'opening the link rebuilds the same objects, meshes, materials and transforms')
      check(JSON.stringify(opened.steps) === JSON.stringify(source.steps), 'the link keeps the editable recipe (history steps)')
      check(new URL(recipient.url()).hash === '', 'the link is cleared from the address bar once opened')
      await recipient.click('[data-action=undo]')
      await recipient.waitForFunction(() => document.querySelectorAll('#outliner li').length === 0)
      check(true, 'one Undo returns to the scene from before the link')

      // Pasting a link into an open tab opens it too.
      await recipient.evaluate((hash) => (location.hash = hash), new URL(url).hash)
      await recipient.waitForFunction(() => document.querySelectorAll('#outliner li').length === 2)
      check(new URL(recipient.url()).hash === '', 'a link pasted into an open tab opens without a reload')

      for (const [what, bad] of [
        ['a damaged link', `${base}#scene=1.not*base64`],
        ['a truncated link', url.slice(0, url.length - 40)],
        ['a link without a Tatara project', link(base, { format: 'something-else' })],
        ['a link with an invalid project', link(base, { format: 'tatara-project', version: 1, base: { objects: 'nope' }, steps: [] })],
      ]) {
        // Same-page links arrive as a hash change, so clear earlier messages first.
        await recipient.evaluate(() => document.getElementById('toasts').replaceChildren())
        await recipient.goto(bad)
        await recipient.evaluate(() => window.__tatara.ready)
        await recipient.waitForFunction(() => /Could not open the shared link/.test(document.querySelector('#toasts').textContent))
        const after = await summary(recipient)
        check(after.objects.length === 2 && new URL(recipient.url()).hash === '', `${what} is reported and leaves the scene unchanged`)
      }
    } finally {
      await other.close()
    }
    check(errors.length === 0, `share links produce no page errors${errors.length ? `: ${errors.join('; ')}` : ''}`)
  } finally {
    await context.close()
  }
}
