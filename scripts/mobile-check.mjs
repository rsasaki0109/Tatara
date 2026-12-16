// Phones: the bottom-sheet layout and touch input on a real emulated phone,
// and the installable, offline-capable browser-only build.
//
// Touches go through the Chrome DevTools Protocol, so several fingers can be
// down at once, as they are for a pinch.

// Device pixel ratio 1 keeps software rendering on CI light, so input stays prompt.
const PHONE = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true }

export async function checkMobile(browser, base, check) {
  const context = await browser.newContext(PHONE)
  const errors = []
  try {
    const page = await context.newPage()
    page.on('pageerror', (e) => errors.push(e.message))
    // A fresh scene: no recovered work from the desktop checks.
    await page.goto(`${base}?mobile-check`)
    await page.evaluate(() => window.__tatara.ready)
    await page.evaluate(async () => {
      const r = await fetch('/api/commands', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ commands: [{ op: 'clear' }] }) })
      if (!r.ok) throw new Error(await r.text())
      await window.__tatara.refresh(false)
    })
    const cdp = await context.newCDPSession(page)
    const touch = (type, points) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: points.map(([x, y], id) => ({ x, y, id })) })
    const revision = async () => Number((await page.textContent('#status-rev')).match(/\d+/)[0])
    const faces = async () => Number((await page.textContent('#status-mesh')).match(/([\d,]+) faces/)[1].replace(/,/g, ''))
    const settle = (rev) => page.waitForFunction((rev) => document.querySelector('#status-rev').textContent === `Revision ${rev}`, rev)
    const box = (sel) => page.locator(sel).boundingBox()

    // -- layout ---------------------------------------------------------------
    const layout = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth <= innerWidth && scrollX === 0,
      view: document.getElementById('viewport').getBoundingClientRect().height / innerHeight,
      panels: [...document.querySelectorAll('.tab-panel')].every((p) => getComputedStyle(p).display === 'none'),
    }))
    check(layout.scroll, 'phone: the page does not scroll sideways')
    check(layout.view > 0.65, `phone: the viewport fills most of the screen (${Math.round(layout.view * 100)}%)`)
    check(layout.panels, 'phone: the side panel starts as a closed bottom sheet')
    await page.tap('.tabs [data-tab=properties]')
    const open = await page.evaluate(() => ({
      sheet: document.getElementById('app').classList.contains('sheet-open'),
      panel: getComputedStyle(document.getElementById('properties')).display !== 'none',
      view: document.getElementById('viewport').getBoundingClientRect().height,
    }))
    check(open.sheet && open.panel && open.view > 250, 'phone: tapping a tab opens the sheet and keeps the viewport usable')
    await page.tap('.tabs [data-tab=scene]')
    check(await page.isVisible('#scene-panel .outliner'), 'phone: the Scene tab holds the outliner')
    await page.tap('.tabs [data-tab=scene]')
    check(!(await page.evaluate(() => document.getElementById('app').classList.contains('sheet-open'))), 'phone: tapping the open tab closes the sheet')

    // -- long-press picks a face -------------------------------------------------
    await page.tap('[data-add=cube]')
    await page.waitForFunction(() => /6 faces/.test(document.querySelector('#status-mesh').textContent))
    const id = (await page.evaluate(() => window.__tatara.selection())).id
    // Low on the +X face, clear of the gizmo at the cube's centre.
    const [fx, fy] = await page.evaluate(() => window.__tatara.project([0.5, 0.15, 0.3]))
    await touch('touchStart', [[fx, fy]])
    await page.waitForTimeout(700)
    await touch('touchEnd', [])
    await page.waitForFunction(() => window.__tatara.selection().face != null)
    const picked = await page.evaluate(() => window.__tatara.selection())
    check(picked.id === id && picked.face != null, 'phone: a long press picks a single face (Alt+click on desktop)')
    check(/Face \d+ selected/.test(await page.textContent('.face-info')), 'phone: the picked face is reported in the viewport')
    await page.tap('[data-action=extrude]')
    await page.waitForFunction(() => /10 faces/.test(document.querySelector('#status-mesh').textContent))
    check((await faces()) === 10, 'phone: Extrude acts on the long-pressed face')
    // A quick tap selects the object, not a face. Both touches are sent
    // together: awaiting each round trip on a loaded machine can stretch the
    // tap past the long-press delay. The face from above is still picked.
    await page.tap('[data-action=undo]')
    await page.waitForFunction(() => /6 faces/.test(document.querySelector('#status-mesh').textContent))
    await page.evaluate(() => {
      const log = (window.__taps = [])
      for (const t of ['pointerdown', 'pointerup']) document.querySelector('.viewport canvas').addEventListener(t, (e) => log.push(`${t} at ${Math.round(e.timeStamp)} handled ${Math.round(performance.now())}`))
    })
    await Promise.all([touch('touchStart', [[fx, fy]]), touch('touchEnd', [])])
    await page.waitForFunction(() => window.__taps.length === 2)
    await page.waitForTimeout(600)
    const tapped = await page.evaluate(() => ({ selection: window.__tatara.selection(), taps: window.__taps }))
    check(tapped.selection.face == null, `phone: a short tap selects the object without picking a face${tapped.selection.face == null ? '' : ` (${tapped.taps.join(', ')})`}`)

    // -- sculpt, pinch and orbit ------------------------------------------------
    await page.tap('[data-action=delete]')
    await page.waitForFunction(() => document.querySelectorAll('#outliner li').length === 0)
    await page.tap('[data-add=sphere]')
    await page.waitForFunction(() => document.querySelectorAll('#outliner li').length === 1)
    await page.tap('#frame-btn')
    await page.waitForTimeout(900)
    await page.tap('[data-mode=sculpt]')
    await page.waitForFunction(() => document.querySelector('[data-mode=sculpt]').classList.contains('on'))
    const [cx, cy] = await page.evaluate(() => window.__tatara.project(window.__tatara.position(window.__tatara.selection().id)))
    const before = await revision()
    const camera0 = await page.evaluate(() => window.__tatara.camera())
    await touch('touchStart', [[cx, cy]])
    for (let i = 1; i <= 12; i++) {
      await touch('touchMove', [[cx + i * 3, cy + i * 2]])
      await page.waitForTimeout(16)
    }
    await touch('touchEnd', [])
    await settle(before + 1)
    const camera1 = await page.evaluate(() => window.__tatara.camera())
    check(JSON.stringify(camera1) === JSON.stringify(camera0), 'phone: one finger on the object sculpts it (one command) without moving the camera')

    const view = await box('#viewport')
    const [ox, oy] = [view.x + 30, view.y + view.height * 0.3]
    await touch('touchStart', [[ox, oy]])
    for (let i = 1; i <= 10; i++) {
      await touch('touchMove', [[ox + i * 12, oy]])
      await page.waitForTimeout(16)
    }
    await touch('touchEnd', [])
    await page.waitForTimeout(800)
    const orbited = await page.evaluate(() => window.__tatara.camera())
    check((await revision()) === before + 1 && Math.abs(orbited.azimuth - camera1.azimuth) > 5, `phone: one finger off the object orbits in sculpt mode (${camera1.azimuth.toFixed(1)}° → ${orbited.azimuth.toFixed(1)}°)`)

    await touch('touchStart', [[cx - 15, cy - 15]])
    await page.waitForTimeout(30)
    await touch('touchStart', [[cx - 15, cy - 15], [cx + 15, cy + 15]])
    for (let i = 1; i <= 10; i++) {
      await touch('touchMove', [[cx - 15 - i * 3, cy - 15 - i * 3], [cx + 15 + i * 3, cy + 15 + i * 3]])
      await page.waitForTimeout(16)
    }
    await touch('touchEnd', [])
    await page.waitForTimeout(800)
    const pinched = await page.evaluate(() => window.__tatara.camera())
    check((await revision()) === before + 1, 'phone: a pinch that starts on the object does not sculpt')
    check(pinched.distance < orbited.distance * 0.9, `phone: a pinch zooms in sculpt mode (${orbited.distance.toFixed(2)} → ${pinched.distance.toFixed(2)})`)

    check(errors.length === 0, `phone: no page errors${errors.length ? `: ${errors.join('; ')}` : ''}`)
  } finally {
    await context.close()
  }
}

export async function checkInstallable(browser, base, check) {
  const context = await browser.newContext(PHONE)
  const errors = []
  try {
    const page = await context.newPage()
    page.on('pageerror', (e) => errors.push(e.message))
    await page.goto(base)
    await page.evaluate(() => window.__tatara.ready)
    const manifest = await page.evaluate(async () => {
      const link = document.querySelector('link[rel=manifest]')
      const json = await (await fetch(link.href)).json()
      const icons = await Promise.all(json.icons.map(async (i) => (await fetch(new URL(i.src, link.href))).ok))
      const touchIcon = (await fetch(document.querySelector('link[rel=apple-touch-icon]').href)).ok
      return { json, icons, touchIcon }
    })
    const { json } = manifest
    check(
      json.display === 'standalone' && json.start_url === './' && json.icons.some((i) => i.sizes === '512x512' && i.purpose === 'maskable') && manifest.icons.every(Boolean) && manifest.touchIcon,
      'install: the web app manifest is valid and its icons load',
    )

    const scope = await page.evaluate(async () => (await navigator.serviceWorker.ready).scope)
    check(scope === base, `install: the service worker is registered for the site (${scope})`)
    // A reload brings the page under the worker's control.
    await page.reload()
    await page.evaluate(() => window.__tatara.ready)
    await page.waitForFunction(() => navigator.serviceWorker.controller)
    check(true, 'install: the reloaded page is controlled by the service worker')

    await context.setOffline(true)
    await page.reload()
    await page.evaluate(() => window.__tatara.ready)
    await page.tap('[data-add=cube]')
    await page.waitForFunction(() => /\b6 faces/.test(document.querySelector('#status-mesh').textContent))
    check(await page.evaluate(() => document.documentElement.classList.contains('browser-only')), 'install: offline, the page and its Rust core load from the cache and edit')
    await context.setOffline(false)

    check(errors.length === 0, `install: no page errors${errors.length ? `: ${errors.join('; ')}` : ''}`)
  } finally {
    await context.close()
  }
}
