<p align="center">
  <img src="docs/media/hero.gif" width="960" alt="A tour of Tatara: a clay ball is sculpted into a goblin head with mirrored strokes and turned to gold in one click; an agent adds a glass vase, a chrome orb and a neon ring over MCP and checks the result with render_view; the neon colour is keyed and plays back with bloom">
</p>

<h1 align="center">Tatara</h1>

<p align="center"><b>An AI-native 3D editor, built with Rust.</b><br>
Create in your browser. Give your agent the same tools. Keep every edit inspectable and undoable.</p>

<p align="center"><a href="https://rsasaki0109.github.io/Tatara/"><b>▶ Try it in your browser</b></a> — no install; the Rust core runs as WebAssembly. Works on phones too: drag to orbit, pinch to zoom, long-press to pick a face. Add it to your home screen to run it full-screen and offline.</p>

<table>
  <tr>
    <td width="50%"><img src="docs/media/vision.gif" alt="An agent builds a vase, a cup and a plinth over MCP, calls render_view, sees front and top renders showing the cup overlapping the vase, moves and re-glazes the cup, then renders again to confirm"></td>
    <td width="50%"><img src="docs/media/inspect.gif" alt="An agent builds a still life over MCP and its render looks fine, but inspect_scene reports a vase and an apple sunk into the plinth, the apple cutting into a book and a chrome orb floating 24 cm up; three drop commands settle them and a second inspection reports no issues"></td>
  </tr>
  <tr>
    <td><b>See</b> — agents render the scene, spot their own mistakes and fix them.</td>
    <td><b>Measure</b> — <code>inspect_scene</code> finds intersections, gaps and sunk objects; <code>drop</code> settles them.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/furnish.gif" alt="Over MCP an agent builds a table and four chairs and arranges the chairs in a circle facing the table, places a glowing lamp and a mug on the table, a plant beside it and a shelf behind it, then inspect_scene reports no issues; the outliner lists each piece as one group"></td>
    <td width="50%"><img src="docs/media/agent.gif" alt="A chat request becomes a validated command batch that builds a tea set; a second request recolors the cups by name"></td>
  </tr>
  <tr>
    <td><b>Arrange</b> — <code>build</code> furniture, <code>place</code> it on or beside things, <code>arrange</code> in a circle: relations, not coordinates.</td>
    <td><b>Ask</b> — chat turns into an atomic, undoable command batch.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/materials.gif" alt="Four plain objects become glass, gold, jade and a neon ring with one click each; the neon glow is turned up, its colour is keyed from pink to cyan to amber and the animation plays back with bloom"></td>
    <td width="50%"><img src="docs/media/textures.gif" alt="A plain room corner gets a tiled floor and a brick wall from presets, the bricks are resized with the tile-size slider, the vase on the wooden table turns to marble and a crate cycles through wood and checker patterns, then the scene turns"></td>
  </tr>
  <tr>
    <td><b>Shade</b> — glass, metal, jade and neon presets; glowing surfaces bloom and are keyable.</td>
    <td><b>Texture</b> — wood, marble, brick and tile patterns with no UV unwrapping, baked into glTF.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/editing.gif" alt="In edit mode a cube gets a loop cut, its ridge vertices are raised into a gable roof, two front panels are inset and pushed in, then every edge is bevelled and smoothed"></td>
    <td width="50%"><img src="docs/media/modeling.gif" alt="A cube is extruded face by face into a cactus, subdivided with Catmull-Clark, glazed and shown in wireframe"></td>
  </tr>
  <tr>
    <td><b>Edit</b> — vertex, edge and face selection, loop cut, move and bevel.</td>
    <td><b>Model</b> — Alt+click a face, extrude, subdivide, glaze.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/sculpt.gif" alt="In sculpt mode a clay ball becomes a goblin head: mirrored draw strokes raise a nose and brow, Ctrl-strokes carve eyes and a mouth, the grab brush pulls out pointed ears, inflate swells the cheeks and a Shift-stroke smooths the face"></td>
    <td width="50%"><img src="docs/media/boolean.gif" alt="A cylinder is subtracted from a block to drill a hole, a cube is intersected with a sphere to make a rounded die, then an agent drills six pips into it with boolean difference commands over MCP"></td>
  </tr>
  <tr>
    <td><b>Sculpt</b> — draw, carve, grab, inflate and smooth with mirror symmetry.</td>
    <td><b>Cut</b> — boolean difference, union and intersect, from the panel or an agent.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/animate.gif" alt="A vessel is keyed at frame 1, the timeline is scrubbed to frames 36 and 72 where edits auto-key a lift, a tilt and a cobalt glaze, then the animation plays back"></td>
    <td width="50%"><img src="docs/media/modifiers.gif" alt="A slab is inset and extruded, then stacked with array, twist, taper and subdivision modifiers; extruding the base face updates every layer"></td>
  </tr>
  <tr>
    <td><b>Animate</b> — key a pose, scrub, edit (auto-key), play; exports as a glTF animation.</td>
    <td><b>Stack</b> — non-destructive modifiers; edit the base and every layer follows.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/mcp.gif" alt="An external agent calls tatara --mcp tools; a stale edit is rejected and undo/redo work from the agent"></td>
    <td width="50%"><img src="docs/media/surfaces.gif" alt="A relief slider makes the mortar of a brick wall and the grout of a tiled floor sink in, seen up close at a grazing angle; a painted sunset is dropped onto a framed canvas, fits it exactly and gets embossed with relief, then the room turns"></td>
  </tr>
  <tr>
    <td><b>Connect</b> — any MCP agent edits the scene you are looking at.</td>
    <td><b>Surface</b> — relief and normal maps, and pictures from any PNG or JPEG.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/wrap.gif" alt="Marble goes on a vase, wood on a torus and marble on a clay ball, all without seams; the ball is then sculpted into a face with a nose, brow and carved eyes while the marble veins stay in place, and the agent's render shows the same blended textures"></td>
    <td width="50%"><img src="docs/media/dyntopo.gif" alt="A coarse 384-face clay ball is shown in wireframe; with dynamic detail on, strokes for a nose, brow and carved eyes fill only those areas with small triangles while the rest of the ball keeps its large quads, then the wireframe turns off and the head spins"></td>
  </tr>
  <tr>
    <td><b>Wrap</b> — textures blend across curved surfaces with no seams, even while you sculpt.</td>
    <td><b>Refine</b> — dynamic detail adds faces only where the brush goes.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/nodes.gif" alt="In the node editor a Voronoi node is added and wired into a colour ramp, turning a grey ball into a cell mosaic; a cylinder gets the Rusty metal preset with metal showing through rust, then an agent writes a terrazzo node graph as JSON over MCP and the floor gets scattered polygonal chips"></td>
    <td width="50%"><img src="docs/media/uv.gif" alt="A plain can is opened in the UV editor and unwrapped with the Cylinder method into a side strip and two cap discs over a coloured A1-H8 grid that also shows on the can; the side island is dragged, shrunk and scaled to fill the square while the grid on the can follows, then a painted sunset label is dropped onto the material and wraps exactly around the side"></td>
  </tr>
  <tr>
    <td><b>Nodes</b> — wire noise, Voronoi, ramps and maths into materials; agents write the same graph.</td>
    <td><b>Unwrap</b> — cut seams, unwrap to UV islands and lay them out over a UV grid.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/render.gif" alt="Pressing the rendered preview button turns the viewport into a path-traced image that refines from noise to clean in moments: a clear glass vase refracts the plinth, a chrome orb and a gold bottle mirror the studio, and a neon ring casts pink light on the plinth; the camera orbits and the image refines again, the orb is switched to jade and re-renders, then the Agent panel shows four path-traced views from render_view"></td>
    <td width="50%"><img src="docs/media/rig.gif" alt="A tapered pink tentacle gets a four-bone chain from the Rig card; turning bone 2 and bone 3 bends it into an S while the bones follow, poses are keyed at frames 1, 48 and 96 and play back as a sway, then an agent adds a purple tentacle over MCP, rigs it and keys a travelling wave so both sway together"></td>
  </tr>
  <tr>
    <td><b>Render</b> — path trace the view: glass, mirrors, soft shadows and glow, refined live.</td>
    <td><b>Rig</b> — bones bend meshes with automatic weights; key poses and export glTF skins.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/ik.gif" alt="A pink tentacle gets a five-bone chain and the Reach (IK) handle at its tip; dragging the handle to a gold ball and then a teal ball bends the whole chain in a smooth arch to follow, then an agent sends four reach commands keyed at frames 1, 32, 64 and 96 and the tentacle plays back reaching from ball to ball"></td>
    <td width="50%"><img src="docs/media/final.gif" alt="With the chrome orb selected, the Render panel opens and path traces the view at 960 by 540, refining from noise to a clean image of a glass vase, the chrome orb, a gold bottle and a neon ring; depth of field is switched on and the blur turned up, so the second render keeps the orb sharp while the vase, bottle and ring melt into soft focus; then an agent calls render_image over MCP and writes a PNG with depth of field to disk"></td>
  </tr>
  <tr>
    <td><b>Reach</b> — drag a bone's tip and the chain bends to follow (inverse kinematics).</td>
    <td><b>Final render</b> — full-size path-traced stills and animated PNGs, with depth of field.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/world.gif" alt="The rendered preview of a glass vase, a chrome orb, a gold bottle, a clay ball and a neon ring is lit by the studio, then by the Daylight sky with a blue reflection and crisp sun shadows, then by a warm Sunset; the Rotation slider turns the world so the sun and its long shadows swing around, Show as background puts the glowing sky behind the scene, the Night sky turns it moonlit with the neon ring glowing, and finally an agent switches the world back to daylight over MCP"></td>
    <td width="50%"><img src="docs/media/proposals.gif" alt="An agent proposes three glaze sets over MCP instead of applying one; three cards with path-traced thumbnails appear, and hovering each previews it in the viewport with the changed vase and bottle outlined in amber and the added moon in green; Terracotta is accepted and the others drop; a second proposal to swap the chrome orb for a cup shows the orb as a red ghost and is rejected; the agent then lists the decisions"></td>
  </tr>
  <tr>
    <td><b>World</b> — light with daylight, sunset, overcast or night skies, or your own HDRI.</td>
    <td><b>Proposals</b> — agents offer changes and options; preview each in place, accept one.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/history.gif" alt="An agent builds a table, four chairs arranged in a circle around it, a lamp and a mug placed on the table, one step each; in the History tab the first step, build table, is opened, a scale value is added and dragged up to 1.35, and the scene replays live: the table grows, the chairs circle it again and the lamp and mug stay on the new top; Apply commits it, then the agent reads the history and revises the arrange step for more room and the table step for a dark walnut colour"></td>
    <td width="50%"><img src="docs/media/constraints.gif" alt="A blue vase is kept on a table from the Constraints card, a dashed line tying it to the table; the right speaker is made the mirror of the left and snaps into place; an agent keeps three cups on the table and makes two of them match the first; the table is moved and the vase and cups ride along on top, the left speaker is moved and turned and the right one mirrors it, and glazing the middle cup jade turns all three jade"></td>
  </tr>
  <tr>
    <td><b>History</b> — change any earlier step; everything after it replays.</td>
    <td><b>Constraints</b> — keep on, mirror and match: say it once, it holds through every edit.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/collaborate.gif" alt="Mira joins through a real MCP process; her cursor, selection outline, camera and advisory editing lock appear in the local editor. She raises and recolours the cube, and the History tab records her name. An edit based on revision zero is refused with a recovery reason; leaving clears her presence."></td>
    <td><b>Shared session</b> — see another person or agent’s cursor, selection and camera, review who changed what, and refuse stale edits safely.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/chatReview.gif" alt="A fixed chat reply proposes a copper-red cup while keeping the original green cup unchanged; hovering previews the change, accepting applies it, and one Undo restores the original."></td>
    <td><b>Chat, then review</b> — keep the original while AI suggests a change, preview it, and accept it as one undo step.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/distance.gif" alt="The Constraints card keeps two objects two metres apart; moving the anchor moves its partner, moving the partner moves the anchor, and one Undo restores both endpoints."></td>
    <td><b>Keep the distance</b> — either object can lead while their centre distance stays fixed, with the same result in proposals and history.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/alignment.gif" alt="The Constraints card aligns two object centres on world Y; lifting either endpoint lifts its partner, X and Z remain free, and one Undo restores both."></td>
    <td><b>Keep them aligned</b> — select world axes and keep centres in line through later edits, with either endpoint leading.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/keepLayout.gif" alt="The Arrangements card keeps four chairs in a circle facing a table; moving the table moves every chair, changing spacing expands the circle, and one Undo restores the entire arrangement."></td>
    <td><b>Keep the whole layout</b> — maintained rows, grids and circles follow a reference through later edits, proposals and history.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/rebase.gif" alt="Two actor-tagged batches share one context: Alice lifts her object, Bob recolours his object using the older revision, the edit is safely rebased, history names both authors and marks the combined edit, and Undo restores only Bob's change."></td>
    <td><b>Combine independent edits</b> — preserve both people's work when their object dependencies are unchanged; conflicting edits still need review.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/spotlight.gif" alt="Switch a stage point light to a spot, narrow its inner and outer cones, limit its range, and Undo restores the original illumination."></td>
    <td><b>Direct the light</b> — spot cones and range share typed edits, review, history, native rendering and glTF.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/orthographicCamera.gif" alt="Two equal cubes appear different sizes in perspective. Switching the scene camera to orthographic keeps the same scale across depth; editing view height frames the shot, and Undo restores the camera."></td>
    <td><b>Equal size at different depths</b> — orthographic scene cameras share world-space view height across the viewport, renderer, animation and peer views.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/opticalAnimation.gif" alt="A scene camera zooms while a light changes colour and power. Scrubbing the timeline samples typed optical keys in the inspector and viewport."></td>
    <td><b>Animate the shot and lighting</b> — key the camera lens and light colour/power; the viewport, agent context and Rust renderer sample the same frame.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/faceHistory.gif" alt="A top triangle of a cylinder is extruded by a local geometric reference. Editing an earlier step increases its segments from 9 to 12; the later extrusion reidentifies a nearby top polygon despite changed numbering. Undo restores the earlier topology."></td>
    <td><b>Keep surface intent</b> — bounded geometric face references make history less sensitive to changing detail, with explicit missing/ambiguity errors.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/orientation.gif" alt="The Constraints card captures the rotation offset between two objects. Turning either side turns its partner, their locations stay fixed, and one Undo restores both rotations."></td>
    <td><b>Keep the relative orientation</b> — preserve the angle between individual objects, cameras and lights through editing, proposals and history.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/concurrentCreation.gif" alt="Alice adds a tower; Bob adds a sculpture from the same older context. Both additions survive with distinct IDs and their authors in history. Undo removes only Bob's sculpture."></td>
    <td><b>Build together</b> — independent primitive, camera and light additions combine safely; conflicting names and mixed stale batches are refused.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/sceneCamera.gif" alt="A scene camera captures the current viewport; Look through uses its lens, changing vertical FOV widens the shot, and one Undo restores the composition."></td>
    <td><b>Keep the shot</b> — camera objects store the view and lens alongside the scene, editable through commands, proposals and history.</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/media/sceneLight.gif" alt="With the world turned off, a point light illuminates a sphere and plinth; the inspector increases its power, a typed command warms its colour, and Undo restores the light."></td>
    <td><b>Edit the lighting</b> — point and sun lights belong to the scene, with shared command edits, shadow rays and glTF punctual-light interchange.</td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/media/propertyRebase.gif" alt="Alice raises a shared sculpture and Bob applies gold from the same older context; both properties and authors survive, and Undo removes only Bob's material edit"></td>
  </tr>
  <tr>
    <td colspan="2"><b>Shape and shade together</b> — independent static properties combine on the same object; conflicting fields still require review.</td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/media/nativeRestart.gif" alt="A native server saves a box and extrusion, actually restarts, restores the scene and recipe, and revises the original cube step"></td>
  </tr>
  <tr>
    <td colspan="2"><b>Continue</b> — native server recovery retains the editable recipe across a real process restart.</td>
  </tr>
  <tr><td colspan="2"><img src="docs/media/imageHistory.gif" alt="Revise geometry while keeping its image, replace the picture in a history preview, apply, undo and redo"></td></tr>
  <tr><td colspan="2"><b>Image-aware history</b> — preserve assets while revising the recipe, or preview a replacement before committing the replay.</td></tr>
  <tr><td colspan="2"><img src="docs/media/packedMaterials.gif" alt="Assign one packed metallic and roughness image to a sphere, orbit the surface, undo and redo"></td></tr>
  <tr><td colspan="2"><b>Packed PBR images</b> — different material regions on one surface, with glTF channel and factor compatibility.</td></tr>
  <tr><td colspan="2"><img src="docs/media/mergeVertices.gif" alt="Select four connected top vertices, merge into a pyramid apex, undo and redo, then raise the apex"></td></tr>
  <tr><td colspan="2"><b>Merge connected vertices</b> — centre, first or last position, with one Undo and surviving UVs.</td></tr>
  <tr>
    <td colspan="2"><img src="docs/media/solidifyShell.gif" alt="Give a sheet inward thickness, undo and redo the thickness edit, then bake its closed Solidify shell"></td>
  </tr>
  <tr><td colspan="2"><b>Give surfaces thickness</b> — editable Solidify shells preserve the outer surface and close open boundaries.</td></tr>
  <tr>
    <td colspan="2"><img src="docs/media/browserRecovery.gif" alt="A browser-only editor saves a local recipe, reloads to an empty WASM instance, restores the prior session and revises the first step to replay a later extrusion"></td>
  </tr>
  <tr><td colspan="2"><b>Recover the recipe</b> — local snapshots restore editable projects after a real browser reload, with one Undo.</td></tr>
  <tr>
    <td colspan="2"><img src="docs/media/projectHistory.gif" alt="Save a project, clear the scene, reopen its command history, then revise the first step and replay the later extrusion"></td>
  </tr>
  <tr><td colspan="2"><b>Keep the recipe</b> — project files retain editable steps and authors, with atomic Open and one Undo.</td></tr>
  <tr>
    <td colspan="2"><img src="docs/media/bezierHandles.gif" alt="Drag a Bezier time and value handle without moving authored keys, undo and redo the shape, then scrub the revised acceleration"></td>
  </tr>
  <tr><td colspan="2"><b>Shape the acceleration</b> — component-wise Bezier handles share commands, proposals and one-edit Undo.</td></tr>
  <tr>
    <td colspan="2"><img src="docs/media/jointLimits.gif" alt="Set a knee's local bend limit to 60 degrees, show the remaining IK target distance, undo and redo the bounds, then clear them to restore the full pose"></td>
  </tr>
  <tr><td colspan="2"><b>Limit the bend</b> — keep poses, keys and IK within a joint's allowed angles, with target distances visible to humans and agents.</td></tr>
  <tr>
    <td colspan="2"><img src="docs/media/poleTarget.gif" alt="Bind a two-bone leg to a foot target and a separate knee pole, reverse its bend, undo, then animate the pole while the foot stays planted"></td>
  </tr>
  <tr><td colspan="2"><b>Direct the bend</b> — control elbows and knees with an animated pole target, without keying each joint.</td></tr>
  <tr>
    <td colspan="2"><img src="docs/media/animationCurves.gif" alt="Drag an authored animation key to change its time and value, undo and redo the edit, then scrub the revised motion"></td>
  </tr>
  <tr><td colspan="2"><b>Animation curves</b> — edit authored timing and values with one command and one Undo.</td></tr>
  <tr>
    <td colspan="2"><img src="docs/media/motionExport.gif" alt="An animated target drives a four-bone arm, then Motion GLB exports the solved playback range as standard glTF joint animation without adding authored bone keys"></td>
  </tr>
  <tr><td colspan="2"><b>Solved motion export</b> — take constraint followers and target IK into other tools as standard glTF animation.</td></tr>
  <tr>
    <td colspan="2"><img src="docs/media/targetIk.gif" alt="An arm follows a moving target sphere with persistent IK; scrubbing backwards restores the same solved bone pose without extra joint keys."></td>
  </tr>
  <tr>
    <td colspan="2"><b>Target IK</b> — animate the target object and let the rig follow, in the viewport and Rust renders.</td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/media/constrainedAnimation.gif" alt="Scrubbing the tray's animation moves an unkeyed cup with it; backwards seeking restores the same constraint-solved pose without editing keys or history."></td>
  </tr>
  <tr><td colspan="2"><b>Constrained animation</b> — key the support once; its passengers follow at every frame.</td></tr>
  <tr><td colspan="2"><img src="docs/media/proposalAssets.gif" alt="An agent offers ocean and dusk image variants; each previews its own pixels on a panel, accepting ocean drops the sibling, Undo restores the original artwork and Redo returns to ocean"></td></tr>
  <tr><td colspan="2"><b>Review images</b> — inspect candidate image bytes before accepting a proposal; one Undo restores the previous picture.</td></tr>
</table>

Every GIF above is a deterministic recording of the real editor: real toolbar clicks and face picks, real Rust mesh operations and a real `tatara --mcp` process. Both chat clips replay fixed command batches, so they need no API key; the review clip uses the real Rust proposal and approval path. In the *See* clip the agent's decisions are scripted, but every tool call, including the images it gets back, comes from a real `tatara --mcp` process. Regenerate them all with `node scripts/record-demo.mjs`.

## Why Tatara

Blender is the benchmark for what a 3D suite can do. Tatara starts from a different premise: **agents are first-class users**. Every action, from a toolbar click to a chat request or an MCP call, becomes the same typed command. That gives you:

- **One command API for everything.** The UI, the in-editor chat and external agents share the same typed command validation and atomic application path, described by a generated JSON Schema at `GET /api/schema`.
- **Edits you can trust.** A batch is validated and applied atomically: if any command fails, nothing changes. Each batch is one undo step. `expected_revision` rejects edits based on a stale scene by default; `rebase: true` can safely reapply supported existing-object edits whose dependencies remain unchanged, independent static properties on one object, or independent creation-only batches.
- **A shared, live scene.** Multiple tabs and MCP agents edit the same local session. See each participant’s cursor, selection, camera and advisory editing locks, with command authors in the history. The UI requests safe rebase for independent existing-object edits, independent static properties on one object and creation-only batches, and history marks combined edits. Conflicting or unsupported stale edits are refused with a recovery reason.
- **A history you can change.** Because every edit is a command, the scene is a recipe. Open any earlier step, change a value, and every step after it replays: rebuild the table bigger and the chairs circle it again, and the lamp placed on it stays on top.
- **Intent that holds.** Say what must stay true, such as this vase stays on the table, these speakers mirror each other, these cups share a glaze, or two objects stay two metres apart, and it holds through every later edit, by you, an agent or a replayed history.
- **Review before it lands.** The in-editor chat proposes changes for review by default. Agents can also propose a change, or several alternatives, instead of applying it. Image replacements display their candidate pixels, image-node bakes and environment maps before acceptance. You preview each one in place, see exactly what it adds, changes and removes, and accept the one you want. Nothing changes until you do.
- **Shots belong to the scene.** Add a camera from the current view, look through it, and edit its vertical FOV, lens radius and focus distance. Camera transforms use the same animation tracks as other objects; rendered previews and final stills/animations sample the stored camera.
- **Reproducible output.** Scenes are plain JSON, geometry is generated in Rust, and demo workflows replay frame-for-frame.

It is early. Today it is a modeling prototype, and the [roadmap](#roadmap) shows the way toward a full creation suite.

## Try it

**In the browser:** open **https://rsasaki0109.github.io/Tatara/**. The Rust modeling core runs in the tab as WebAssembly, with no server and no install. Modeling, modifiers, edit mode, glTF import/export and the agent renderer all work there. Settled edits keep a local recovery snapshot. Reopen the site and choose **Restore** to recover the scene and its editable recipe, as one Undo. **Save** downloads a portable project file. MCP and chat need the desktop server below.

**On your machine** (needed for MCP agents and chat):

Requirements: current stable Rust, Node.js 22+, and a browser with WebGL 2.

```sh
git clone https://github.com/rsasaki0109/Tatara.git
cd Tatara
npm --prefix web ci
npm --prefix web run build
cargo run --release
```

Open **http://127.0.0.1:3000** and click **Play the tour**, or add a primitive from the toolbar.

The Rust process owns the scene. Set `TATARA_PROJECT=/path/to/workspace.db` to save every accepted edit durably on the native server and recover the scene, editable recipe and authors after restarting. Without this option, server state stays in memory. Use **Save** to download a versioned `.tatara.json` project and **Open** to restore its scene and editable command history. Projects retain the scene base, up to 400 editable batches, authors, image assets and animation controls; older steps are folded into the base. Opening validates and replays the recipe before changing live state, and is one Undo. Older scene-only JSON files still open, starting a new history. Projects do not store the previous Undo stack or pending proposals; save explicitly when you need a portable backup. **Open** also imports `.glb` / `.gltf` models into the current scene, and **GLB** / **OBJ** export the scene for other tools. **Motion GLB** exports constraint- and IK-solved motion over the playback range.

## What works today

- **Workspace:** studio lighting with shadows, orbit and zoom, outliner, properties panel, transform gizmo, polygon wireframe, axis widget and a phone layout (bottom-sheet panels, touch orbit/pinch, long-press face picking, one-finger sculpting).
- **Geometry (Rust):** cube, plane, UV sphere, quad sphere (even quads for sculpting), cylinder or cone, torus, and hollow **vessels** revolved from a smoothed cross section.
- **Modeling:** transform, glaze presets and PBR material, rename, duplicate, array, delete, per-face inset and extrusion, Catmull-Clark subdivision, a non-destructive **Solidify** shell with editable inward thickness, and connected vertex merging at the centre, first or last selected vertex.
- **Sculpt mode:** draw, inflate, smooth, flatten and grab brushes with a smooth falloff and X mirror symmetry. Ctrl carves, Shift smooths and `[` `]` resize the brush. The stroke previews live while you drag and is committed as one `sculpt` command (one undo step), so agents sculpt with exactly the same operation. **Dynamic detail** (dynamic topology) splits the edges under the brush that are longer than the detail size, so a coarse ball grows fine faces exactly where you sculpt and stays light everywhere else. **Smooth shading** blends normals across edges, in the viewport, agent renders and glTF export alike.
- **Booleans:** `boolean` cuts one object out of another (`difference`), merges them (`union`) or keeps their overlap (`intersect`), with a BSP-tree CSG in Rust. The result is welded and its T-junctions repaired, so it stays watertight and renders without cracks. The Properties panel has a Boolean card, and the cutter is consumed unless you keep it.
- **Edit mode (Tab):** vertex, edge and face selection with Shift+click and select all; move a selection with the gizmo; loop cut; bevel selected edges or every edge; merge connected vertices at centre/first/last; extrude and inset several faces at once.
- **Materials:** PBR colour, roughness and metalness, plus emission (with a strength above 1 for glow), opacity and transmission for glass. Sixteen presets cover glass, frosted glass, chrome, steel, gold, copper, jade, ceramic, clay, plastic, rubber, neon, wood, marble, brick and tiles; any field given alongside a preset overrides it. Emissive surfaces bloom in the viewport and in agent renders, and glass shows what is behind it in both.
- **Textures:** procedural wood, marble, brick, tile, checker and stripe patterns mix the material colour with a second colour. Nothing needs UV unwrapping: unless a mesh has its own UVs, textures are projected along the object's axes, and `scale` is the size of one tile in metres of the object as scaled (a long wall gets more bricks, not wider ones). Flat faces take the projection they face; curved surfaces blend the three projections by their normal (triplanar), so vases, spheres and sculpts show no seams, in the viewport's shader and in agent renders alike. Each texture is defined once in Rust (`src/texture.rs`): the viewport shows tiles baked by the core, agent renders sample the same functions, and glTF export bakes them into PNGs with `TEXCOORD_0`, so the model looks the same in any viewer. Furniture from `build` comes in wood grain.
- **Packed PBR images:** choose **Metal/rough image** on the Material card or set `texture.metallic_roughness_map`. Raw linear G controls roughness and B controls metalness, multiplied by the scalar material factors. Embedded glTF `metallicRoughnessTexture` imports and exports use the same channels and factors. Image references, atomic batches, Undo/Redo and portable project recipes use the existing command path in native and WASM. Node graphs retain their absolute baked values and cannot be combined with an explicit packed map.
- **Relief and images:** `relief` (0–1) turns a pattern into bumps: mortar, grout and grain sink in, through a normal map in the viewport, per-pixel normals in agent renders and a baked `normalTexture` with tangents in glTF. Any PNG or JPEG can be stored in the scene (`add_image`, or **Image…** on the Material card) and used as a texture tinted by the material colour, with `fit` to cover each side once like a label or a poster, or as a `normal_map`. Relief also works on pictures, from their brightness. Images travel inside scene files, undo steps and glTF.
- **UV editor:** `unwrap` lays a mesh out flat in UV islands: `smart` splits it where faces turn more than 66°, `cube` and `cylinder` project like the shapes, and `seams` unrolls each piece cut by seams with least-squares conformal mapping (LSCM), so curved patches flatten without flips. Islands are scaled to their true area, turned to pack tightly and shelf-packed into the unit square. In the editor (**UV editor** on the UV card) click an island to select it, drag it, turn it 90°, scale it or fill the square with it; each edit is one `transform_uvs` command. While it is open the object shows a coloured A1–H8 UV grid, so stretching is visible at a glance. In edge select mode, **Mark seam** and **Clear seam** set seams (`mark_seams`), drawn in red. Once a mesh has UVs, image and pattern textures follow them instead of the box projection, in the viewport, agent renders and glTF.
- **Rendered preview (path tracing):** the **Z** key (or the shading button) path traces the viewport camera's view in Rust (`src/pathtrace.rs`): a bounding volume hierarchy over the evaluated scene, GGX microfacet reflection with Fresnel, refraction through glass (rough glass too), see-through surfaces, the key and rim lights with soft shadows, direct light sampled from glowing surfaces, and a studio dome that metals and glass mirror. Every material, texture, node graph and modifier counts. The image refines while the camera rests: the server keeps adding samples to it and answers each pass with an edge-aware À-trous denoiser applied (guided by what each pixel sees first, so textures and reflections stay sharp), plus glow and the viewport's tone mapping. Any camera move, edit or frame change starts it over, and tracing runs on all cores without holding up edits. Agents get the same renderer: `render_view` with `samples` path traces every view.
- **Constraints:** the **Constraints** card (or the `constrain` command) keeps a relation true after every batch. **Keep on** keeps an object or a whole built group resting on another where it sits: move the support and it follows, move it and it keeps its new spot. **Mirror of** keeps it the mirror image of another across X = 0 (or Z = 0); move either one and the other follows. **Match look of** keeps its material the same as another's, whichever is changed, and chains spread (glaze one cup and every matching cup follows). **Keep distance** takes a non-negative number of metres between evaluated world-bound centres (including modifiers and whole groups). Move either endpoint and its partner follows; if both are edited in one batch, the `from` endpoint leads. Coincident centres use +X to separate, and zero distance brings the centres together. **Keep relative orientation** captures the current quaternion rotation offset between two individual objects, including scene cameras and lights. Turning either endpoint turns its partner without changing positions or scales; if both are edited, the referenced object leads. Groups are not supported for this rule. **Keep aligned** aligns evaluated centres on any world-axis combination (X, Y, Z, XY, XZ, YZ or XYZ); unselected axes remain free. It moves whole groups rigidly and includes modifiers in its bounds. Either endpoint can lead, or `from` leads if both were edited. Selecting an object draws dashed lines to what it is tied to. Constraints are solved as part of applying a batch, so undo, the history's replays and proposal previews all agree, and they go away with the objects they name. `unconstrain` drops them. Distance, alignment and orientation solving use up to 32 passes and check that every existing rule still holds; any remaining violation rejects the entire batch with a reason. `inspect_scene` reports constraint violations in loaded scenes as `constraint_violation` issues, including the constraint id, expected and measured distance when available.
- **Geometric face intent:** single-face UI extrusion and inset record a bounded local normal/centroid query. Changing an earlier primitive's detail can reidentify the nearby surface even when face numbering changes. Agents may pass `face: {normal, centre, max_distance, min_dot}` too. Missing or equally close candidates stop the atomic operation with a review reason. Numeric face indices remain supported; multi-face UI batches retain them because earlier operations can deform neighboring faces. This reduces topology sensitivity without claiming persistent face identity through arbitrary split/merge/deformation.
- **Parametric history:** every batch that changes the scene is kept as a step with its source (UI, agent, chat, proposal, import), up to the last 400. Older ones fold into the starting scene, and opening a file starts a new history. The **History** tab lists the steps. Open one to edit its values: numbers (drag a label to scrub), colours, text, vectors and nested settings, plus **+** buttons for values the step didn't set, read from the command schema. The scene replays live as you edit, with what changes outlined, and **Apply** commits it as one undo step. Every later step replays on top, so relations hold: things `place`d on a table follow it, and an `arrange` circles the new size. A revision that would break a later step is refused and names the step. Steps containing images are editable too: keep the original bytes while changing other values, or use **Replace image** to preview a new PNG, JPEG or HDR asset before Apply. Direct material maps, image-node bakes and environment lighting use the preview snapshot. Agents use the same thing: `get_history` reads the steps and `revise_step` changes one.
- **Browser recovery:** the browser-only build saves local project snapshots after edits settle. On reopening, choose a prior session and **Restore**, **Discard** or **Close**. Restore validates the same project recipe and is one Undo; it does not change the scene until clicked. Up to five document sessions are kept, and independent tabs write separate records. The recovery status reports pending/saved/unavailable; manual Save remains available when storage cannot keep a snapshot. Local recovery belongs to this browser and site, rather than another device.
- **Save the recipe:** native projects reopen with editable history, authors, image assets and animation controls. Change an earlier saved step and the later ones replay. Opening is atomic and undoable in both desktop and browser-only builds.
- **Share links:** in the browser-only build, **Share** (the link button) copies a URL that holds the whole project: the editable recipe, not meshes, compressed into the `#scene=` fragment, so a sculpted scene still fits in a few kilobytes. The fragment never reaches a server, so nothing is uploaded. Opening the link anywhere validates and replays the project like **Open** (one Undo), then clears it from the address bar; a damaged or invalid link is reported and leaves the scene unchanged. Scenes whose link would pass 2 MB (large images, for instance) are refused; use **Save** for those.
- **Proposals:** a change can wait for review instead of landing. Added or replaced PNG, JPEG and HDR assets preview their candidate pixels in direct maps, image-node materials and environments; the live scene and asset bytes remain unchanged until Accept. Changing image-node graphs or selecting another existing image/sky also previews candidate bakes and environments; zero roughness/metalness graph outputs remain mapped. Reject restores the live view, and one Undo restores the previous assets after acceptance. `POST /api/proposals` (or the MCP tool `propose_changes`) takes a title and either `commands` or `variants`, alternatives to choose between. Each proposal is checked by applying it to a copy of the scene, then waits in the **Proposals** tray with a path-traced thumbnail from your viewing angle and what it adds (+), changes (~, per object: transform, material, mesh, ...) and removes (−), plus constraint and arrangement changes even when geometry stays the same. Hovering a card shows the scene with it applied, with additions outlined in green, changes in amber and removals as red ghosts. Click a card to keep the preview. **Accept** applies it as one undo step and drops its sibling variants; **✕** drops it. Proposals follow the scene: after every edit they are re-applied to it, and one that no longer applies says why. Chat replies enter the same tray when review is enabled. Agents read the outcome with `list_proposals`.
- **World lighting:** the **World** card (shown when nothing is selected) and the `world` command light the scene with the studio (key and rim lights with a soft dome, the default), a built-in sky (**Daylight**, **Sunset**, **Overcast**, **Night**) or an **HDRI**: any equirectangular panorama added as a scene image, ideally a Radiance `.hdr` file (`add_image` reads HDR up to 32 MB and keeps its real light levels). **Strength** scales the light, **Rotation** turns the world (the sun and its shadows follow) and **Show as background** puts it behind the scene instead of the studio backdrop. The path tracer samples the environment by brightness and weighs it against each surface's own sampling (multiple importance sampling), so small bright suns and broad skies both clear up quickly. The viewport lights with the same map (prefiltered for roughness) and takes a clear sun out of it as a shadow-casting light, so shadows point the same way in both.
- **Final renders:** the **Render** panel (**F12**, or the camera button) path traces the current view at 1280×720, 1920×1080, 1080×1080 or 960×540 with 32 to 512 samples, refining pass by pass. **Depth of field** uses a thin lens focused on the selected object, with a Blur slider for the aperture. Save the result as a PNG over the studio backdrop or with a transparent background, or render the timeline as an animated PNG. Agents render files with `render_image`: any view or camera, size, samples, aperture and focus, one frame or a frame range as an APNG.
- **Node materials:** pattern `nodes` takes a node graph that computes colour, roughness, metalness and height: noise, Voronoi cells, the patterns, gradients and images, mixed with maths and colour ramps. The node editor (the **Nodes** chip on the Material card) wires them with drag and drop and ships Rusty metal, Stone wall and Terrazzo presets; agents send the same graph as JSON. Every source repeats a whole number of times across a tile, so the graph is baked into seamless tiles in Rust and used everywhere: the viewport (colour, normal and roughness/metalness maps, blended triplanar), agent renders and glTF (`baseColorTexture`, `normalTexture` and `metallicRoughnessTexture`).
- **Rigging:** `rig` gives an object bones: a `chain` of them end to end through the mesh (the **Rig** card's 2–6 buttons) or an explicit list with heads, tails and parents. Every vertex of the displayed mesh (modifiers included) follows its nearest bones with automatic weights, blended so joints bend smoothly (linear blend skinning). Weights come from the geometry instead of being stored, so edits never leave them stale. Turn a bone with `pose` or the card's X/Y/Z sliders (the mesh bends live while you drag) and its children follow; bones are drawn in front of the mesh, the chosen one in orange. Keying a pose (`set_keyframe` with property `bone`, the card's **Key pose**, or **K**) animates bones on the timeline. **Inverse kinematics:** with **Reach (IK)** on, a handle sits at the chosen bone's tip; drag it and the bone and its parents bend live to follow (cyclic coordinate descent in small steps, so the bend spreads along the chain instead of curling the tip), and letting go commits a `reach`. Agents call `reach` with a world `target` too, and with `frame` it keys the turned bones there, so a few reaches animate a whole chain. Renders, path tracing, inspection and OBJ use the posed mesh, and glTF export writes a real skin: joint nodes, `JOINTS_0`/`WEIGHTS_0`, inverse bind matrices and bone rotation channels, which pass the Khronos validator. Cylinders take `rings` so they have rings to bend at.
- **Solved motion interchange:** **Motion GLB**, `GET /api/export/glb?frames=1-48`, or MCP `export_gltf` with `frames: [1,48]` samples the shared Rust evaluator and writes standard glTF translation, rotation, scale and joint-rotation channels, including unkeyed constraint/layout followers and target IK. It samples integer frames, range endpoints and fractional driver keys (at most 240 unique samples). At most four million geometry elements evaluated across those samples and 240,000 channel samples bound the work; shorten the range or simplify the scene if refused. The export is read-only and does not add keys, revisions or Undo steps. Without `frames`, GLB retains authored-track export. Frame times that cannot be represented distinctly in glTF are refused. Other viewers interpolate the baked samples; between-frame poses are approximate. Material and optical motion are not standard baked channels; optical tracks retain Tatara extras. Standard animation import is still unsupported.
- **Persistent target IK:** choose a bone and an object in the Rig card's **Follow target** controls, or send `track_target` with `id`, `bone`, `target` and optional `chain` (1–64, default all ancestors). The bone tip follows the target's **world origin**, after object constraints and layouts resolve, including target/rig animation and bone keys. There is one relation per rig; binding again replaces it. `clear_target` removes it and keeps the current static pose. Target deletion removes the relation, Undo restores it, and proposals/history replay the same commands. Rig replacement must retain the bound bone or clear its target in the same batch. Frame reads do not write bone keys or revisions; complete solved bones drive viewport skinning, bone overlays, Turn sliders, agent contexts and native renders. CCD is a bounded best-effort solver: unreachable targets may remain separated. For a connected two-bone chain, set **Pole target** before clicking **Follow**, or add `pole` and `chain: 2` to `track_target`: the pole object's world origin controls the bend plane while the tip reaches the target. Pole and target must be different objects, both separate from the rig. Animated poles use the same per-frame solver, native files retain them, and Motion GLB bakes their solved poses. Deleting a pole removes only the pole control, retaining the IK target; Undo restores it. Collinear poles use a stable fallback plane; unreachable targets clamp to the chain's reachable distance. Longer pole chains and multiple simultaneous effectors are not supported yet. Native files retain the binding; **Motion GLB** bakes target-driven poses over the playback range into standard glTF joint animation. Object-bound constraints use the pre-IK geometry; avoid using an IK-deformed rig as a geometric support.
- **Joint angle limits:** in the Rig card, select a bone, set minimum/maximum **local XYZ degrees** and click **Apply limits**. One `set_bone_limits` command and one Undo bounds manual posing, key sampling, ephemeral Reach and persistent target IK. Commands accept `limits: {min: [x,y,z], max: [x,y,z]}` in radians within -π..π; ordered finite bounds are required. Omit `limits` or use `null` to clear them. Authored bone keys stay intact; clearing limits restores their sampled angles. Limits are static, retained in native scenes, and take priority over a pole's bend direction. Bounded CCD is best effort: a target may remain out of reach. The Rig card shows **Target error**, `get_scene` returns `ik_errors` with sampled world-space distances and a `limited` flag, and static inspection reports `ik_target` issues above 2 mm. Use **Motion GLB** to bake the constrained poses; ordinary GLB exports authored tracks and does not express joint limits. These are hard Euler component bounds, not swing/twist cones or anatomical joint models.
- **Constrained animation:** every frame samples keys, then solves all persistent relations and maintained layouts in the same Rust core. Unkeyed passengers follow moving supports; mirror, material, distance, alignment and relative orientation follow animated endpoints too. Bounds include displayed modifiers and bone deformation. Each evaluation starts from the authored rest scene, preserves support offsets and leaves keys, revision and Undo history unchanged. A changed endpoint leads; when both are changed, the referenced endpoint leads. Incompatible relations fail with a reason after at most 32 passes; playback stops and retains the last valid pose. The viewport coalesces native requests, stops cosmetic transform/material tweens when a solved frame arrives, and displays complete solved frames (it can lag the playhead on slow connections); browser-only WASM uses the same API locally. Detached proposal/history previews evaluate their own scenes. Constraint parameters are static; glTF exports the original transform tracks without baking constraint-driven follower motion. Use native scenes or PNG/APNG renders to retain this intent.
- **Animation curves:** the Properties card plots each authored channel and component. Click a key to seek, drag it to change time and value, or edit Frame, Value and Ease/Linear/Step/Bezier fields. Bezier handles independently control time and value for each component; drag them to preview the curve, release to commit one `set_key_handle` batch and one Undo, or reset either control. Rotations and bone rotations display degrees; commands use radians. Moving keys retains relative handles and rejects destination collisions atomically; other tracks and components remain intact. The left key controls segment interpolation. Playback must be paused to edit. These curves show authored keys rather than constraint/IK output. UI, HTTP, proposals, history replay and MCP share the commands.
- **Animation:** keyframes for location, rotation, scale, colour, roughness, metalness, emission and opacity, with ease, linear, step or component-wise Bezier interpolation. The timeline plays back, scrubs and marks keys with diamonds. **K** keys transform/material properties on meshes, transform/lens properties on cameras, and transform/colour/power properties on lights, and editing a value that already has keys adds a key at the current frame (auto-key). Transform tracks export as glTF animation channels, which pass the Khronos validator. Agents can read every solved pose, including unkeyed followers (`get_scene` with `frame`) and render any frame (`render_view` with `frame`).
- **Optical animation:** `camera_fov`, `camera_aperture`, `camera_focus`, `camera_height`, `light_color` and `light_intensity` are typed keyframe properties. The inspector shows sampled values with diamonds; editing a marked field keys the current frame. FOV is 1–170°, lens radius 0–1 m, focus 0.001–10000 m, power 0–100000 cd/lx. Wrong object kinds or out-of-range keys reject the whole batch. PNG/APNG, progressive rendering, agent context and Three.js share the same frame. glTF preserves these optical tracks in validated `tataraOpticalTracks` node extras; standard viewers use the rest lens/light. Standard transform animation import remains unsupported.
- **Modifier stack:** non-destructive Mirror, Subdivision, Array, Twist and Taper, evaluated in Rust in order. The base mesh stays editable and is drawn as an orange cage. **Apply** bakes the stack into the base mesh.
- **History:** each batch is one undo step, and an invalid batch changes nothing.
- **Scene cameras:** **Camera** captures the current view as a scene object. **Look through** uses its saved perspective or orthographic lens (**Esc** returns to orbit); choose projection, edit vertical FOV or world-space view height, lens radius and focus distance in Properties. Transform tracks animate the shot, and Render uses the stored camera per frame. Camera edits, duplication and deletion share ordinary Undo, proposals and history.
- **Scene lights:** **Light** adds a point light. Its inspector edits point/sun/spot type, colour and intensity (candela for points/spots, lux for suns); point lighting falls off with distance squared and sun rays travel along local −Z. Transform tracks animate lights; an intensity of zero switches one off. Viewport helpers are not renderable geometry. Both the viewport and shared path tracer light the scene; agent views automatically use 8 path-tracing samples when scene lights are present (override with `samples`).
- **Files:** validated JSON scene save/open, and OBJ export with transforms applied.
- **glTF 2.0:** export a binary `.glb` with one node, mesh and PBR material per mesh object, plus perspective camera nodes (emission, `KHR_materials_emissive_strength`, `KHR_materials_transmission`, alpha blending texture images, normal maps, UVs and tangents included), modifiers applied and normals split at creases; it passes the Khronos glTF Validator with no errors or warnings. Import `.glb` or `.gltf` with embedded buffers through the node hierarchy. Base colour and normal textures come in as scene images, and textured meshes keep their UVs per face corner. Split vertices are welded and coplanar triangle pairs become quads again (never across a UV seam), so imported models stay editable. The whole import is one undo step.
- **Agents:** a stdio MCP bridge, generated command schemas, scene bounds, optional full mesh reads and `render_view`. That tool gives agents eyes: a headless Rust renderer returns labelled multi-view PNGs, and the Agent panel shows the same image to you. `inspect_scene` gives them a ruler: it measures intersections (with depth), objects floating above their support (with the gap) and anything sunk below the floor, and the **Checks** card shows the same report with the culprits outlined in red. The `drop` command settles an object on whatever is beneath it.
- **Independent edit rebase:** UI commands request `rebase: true`. If their `expected_revision` is stale, the core replays the batch on its retained context and checks every object it reads or changes, whole group membership and connected constraints. When these dependencies are unchanged, it applies the commands to the current scene as one Undo and returns `rebased_from`; history records the actor and marks the step **combined**. Undo removes that edit while keeping the newer work it was combined with. Same-object edits conflict even if they target different properties, and an edit that was a no-op in the old context cannot overwrite a newer change. References cannot silently switch to a different object or group. Creation-only batches of `add`, `add_camera` and `add_light` also rebase: validate the original intent, allocate IDs and automatic names from the current scene, and return those actual IDs in `created`. Names must remain unambiguous against objects, groups and other additions in both contexts. Mixed creation/edit batches, other creation/global/relational commands and scenes with maintained arrangements need a fresh context; changes to world/images/animation/relations or an unavailable/replaced context also refuse rebase. Whole scene loads and resets are never guessed across.
- **Maintained layouts:** the **Arrangements** card uses the selected object or group as a reference. Choose other items, a row/grid/circle, spacing and an optional circle radius, then **Keep layout**. The reference leads: moving it moves all members, its size updates an automatic circle radius, and member size/modifier changes update row gaps and grid cells. Member moves snap back to the layout; remove the rule to edit them freely. Deleting a member reflows the remaining items; deleting the reference drops the rule. Fixed-centre layouts are also available through the command API. Rules travel in scene files and are solved with other constraints after every batch, with one Undo, proposal preview/approval and parametric history replay. A member belongs to one maintained layout; overlaps or incompatible rules are refused atomically. Inspection reports `arrangement_violation` for broken loaded rules.
- **Layout by relation:** `build` makes furniture from primitives at real-world size (table, chair, lamp, mug, plant, shelf), each piece one **group** that `move`, `drop`, `delete`, `place` and `arrange` treat as a unit. `place` puts something on another object (`at` a spot of its top) or beside it; `arrange` lays items out in a row, a grid or a circle around something, turned to face it. Everything settles onto what is below it, so agents never compute coordinates. The outliner folds each group into one row, and the empty Properties panel builds the same pieces with one click.
- **Collaboration (native server):** open the same server in two tabs and set your name in the session card. Coloured cursors and object outlines show who is looking where; camera frusta and **View camera** show another participant’s view. Focusing an object property or dragging in the viewport announces an **advisory** editing lock. It does not block edits: `expected_revision` protects command batches and history revisions, returning HTTP 409 when the scene changed (refresh, review and retry). Presence heartbeats every 5 seconds while idle. Leaving a page announces departure; if a browser closes abruptly, presence expires after 30 seconds without a heartbeat and disappears on the next update. Command batches may include `actor: {"id":"alice", "name":"Alice"}`; history keeps it through undo/redo and parametric replay. This is a local, in-memory session, shared global undo, at most 64 participants and 32 object IDs per presence list. Participant names are display metadata, not authenticated identities. Presence is not saved to scene files; the browser-only WASM build stays private to its tab. The UI requests conservative automatic rebase for supported independent edits and creations; legacy callers that omit `expected_revision` still apply against the latest scene.
- **Chat (optional):** an OpenAI-compatible Chat Completions endpoint translates requests into validated commands. **Review AI changes before applying** is enabled by default: preview, accept or reject the proposed batch. Turn it off to apply replies immediately.

| Key | Action | Key | Action |
| --- | --- | --- | --- |
| Alt + click | Select a face (on the base cage) | E / I | Extrude / inset selected face |
| G / R / S | Move / rotate / scale gizmo | Shift + D | Duplicate |
| F | Frame scene | X / Delete | Delete |
| W | Wireframe | Ctrl/Cmd + Z | Undo (add Shift to redo) |
| Tab | Edit mode | 1 / 2 / 3 | Vertex / edge / face select (edit mode) |
| Space | Play / pause | K | Key the selection at this frame |
| ← / → | Previous / next frame | | |
| A | Select all (edit mode) | Ctrl + B / Ctrl + R | Bevel / loop cut |
| M | Merge connected vertices (edit vertex mode) | | |
| Esc | Leave edit mode or deselect | Ctrl/Cmd + S | Save |

Units are meters and Y is up. The inspector shows rotations in degrees; the command API takes radians.

## Connect your agent

Start the editor first, then add Tatara to your MCP client's configuration:

```json
{
  "mcpServers": {
    "tatara": {
      "command": "cargo",
      "args": ["run", "--release", "--manifest-path", "/absolute/path/to/Tatara/Cargo.toml", "--", "--mcp"]
    }
  }
}
```

The bridge exposes 18 tools. You can also build once and point the client at `target/release/tatara` with `args: ["--mcp"]`.

| Tool | Purpose |
| --- | --- |
| `get_scene` | IDs, names, transforms, camera lenses, lights, materials, world bounds, counts and revision. Pass `include_mesh: true` for the native scene, including vertices, polygons and authored keys with Bezier controls; `frame` includes every constraint/IK-solved pose, bone rotations, joint bounds and its bounds. `ik_errors` lists target distances for that sampled pose. |
| `get_project` | Save the versioned native project: folded scene base and up to 400 editable command batches, with authors and replay metadata. |
| `load_project` | Validate and replay a `project` before replacing the shared scene as one Undo. Optional `expected_revision` rejects stale replacement; invalid files leave the scene and recipe unchanged. |
| `apply_commands` | Apply a validated, atomic batch, including `merge_vertices` for connected vertex collapse, `track_target` / `clear_target` for persistent IK with optional two-bone pole controls, `set_bone_limits` for local joint bounds and `edit_keyframe` / `set_key_handle` for curve edits. Pass `expected_revision` to guard the context, `rebase: true` to safely reapply supported independent existing-object edits, independent static properties on the same object, or creation-only batches (`add`, `add_camera`, `add_light`), and optional `actor: {id,name}` to attribute them. Successful stale replay returns `rebased_from`; conflicts remain refused. |
| `get_presence` | Active participants: names, selections, cursors, cameras and advisory editing locks. |
| `update_presence` | Join or heartbeat with `actor: {id,name}`, optional `cursor: [u,v]` (0–1), `selection`, `editing` (object IDs) and `camera: {eye,target,fov}`. Heartbeat every 5–10 seconds. |
| `leave_presence` | Remove the participant identified by `id` and release advisory locks. |
| `undo` / `redo` | Step the shared history. |
| `import_gltf` / `export_gltf` | Embedded PNG/JPEG base, normal and packed metallic/roughness images preserve scalar factors. Read a local `.glb`/`.gltf` into the scene, or write it to `.glb`; optional `frames: [start,end]` bakes solved IK and constraints (max 240 samples). |
| `constrain` / `unconstrain` (commands) | `id`, then `on`, `mirrors` (with `axis` `x`/`z`) or `matches`, another object or group; or `distance` (finite, ≥0 metres) or `align` (`x`, `y`, `z`, `xy`, `xz`, `yz`, `xyz`) with `from`, another object or group; or `orientation`, an individual object / `id` and an optional `kind` (`on`, `mirrors`, `matches`, `distance`, `align`, `orientation`). Applied through `apply_commands`; listed in `get_scene` as `constraints`. |
| `arrange` / `unarrange` (commands) | `ids`, `layout` (`row`, `grid`, `circle`), optional `around` or fixed `center`, `spacing`, `radius`; `keep: true` maintains it after every batch. `unarrange` takes its `id` from scene `arrangements`. Applied through `apply_commands`; existing MCP tool count is unchanged. |
| `get_history` | The steps that made the scene, oldest first: number, source, optional actor and commands, optional `rebased_from` for a combined edit, plus the current revision (`limit` keeps the last few). Image bytes are omitted; retain them by keeping the same `add_image` name and command position and passing `expected_revision`, or supply `data` to replace them. |
| `revise_step` | **Change an earlier step** (`step`, and its new `commands`) and replay everything after it, as one undo step. Pass `expected_revision` from `get_history` to reject stale edits. Refused, naming the step, if a later step no longer applies. |
| `propose_changes` | **Offer changes for review.** `title`, then `commands` (like `apply_commands`) or `variants` (`[{"title", "commands"}]`, up to 6). Image variants preview their own asset bytes in the viewport. Nothing changes until the person accepts one in the Proposals tray; returns the proposal ids. |
| `list_proposals` | Pending agent and chat proposals with what each changes (and a conflict if the scene moved on), plus recent decisions: accepted, rejected or superseded. |
| `inspect_scene` | **Measure the scene.** Lists intersections with their depth, floating objects with their gap and objects below the floor, plus each object's world bounds, size and what it rests on. Reports unsatisfied on, mirror, match, distance, alignment and orientation constraints; distance issues include expected/measured centre distances. Broken maintained layouts are reported as `arrangement_violation`; static unreachable IK targets are `ik_target` issues with their remaining distance and whether joint limits are enabled. |
| `render_view` | **Look at the scene.** Scene lights automatically choose 8 path-tracing samples unless `samples` is supplied. Returns a PNG of up to six labelled views (`front`, `back`, `left`, `right`, `top`, `bottom`, `iso` or `azimuth:elevation`). It has shadows, outlines, see-through glass, glowing emission and a 1 m ground grid. Pass `object` to frame one object, `frame` to pose animation at that frame, and `samples` (1–256) to path trace the views instead. |
| `render_image` | **Render a final image to a file.** Path traces a `view`, an `eye`/`target` camera, or a scene `camera` (ID or exact name, with its sampled lens and transform) at `size` (default 1280×720) with `samples` (default 128), optional depth of field (`aperture` in metres, `focus` distance, default the target) and a `transparent` `background`, and writes a `.png`. Pass `frames: [first, last]` for an animated PNG. |

Example request for your agent:

> Make a hollow celadon vase with a wide belly and a narrow neck, and a smaller terracotta one beside it.

The bridge connects to `http://127.0.0.1:3000`. Set `TATARA_URL` if the editor runs elsewhere.

## Command API

```sh
curl http://127.0.0.1:3000/api/commands \
  -H 'Content-Type: application/json' \
  -d '{"commands":[
        {"op":"add","name":"Vase","primitive":{"kind":"vessel","profile":[[0.12,0],[0.27,0.28],[0.12,0.72],[0.11,0.9]]},"color":"#8fb9a0","roughness":0.22},
        {"op":"duplicate","id":"Vase","offset":[0.8,0,0]}
      ]}'
```

| Op | Fields |
| --- | --- |
| `add_light` | Optional `name`, `translation`, `rotation`; `lamp: {kind: "point" \| "sun" \| "spot", color: "#rrggbb", intensity}` (defaults point, white, 10). Optional `inner_cone`/`outer_cone` (radians, defaults 0 / pi/4; 0 <= inner < outer <= pi/2), `range` (0.001–10000 m or null/unlimited). Up to 16 analytic lights per scene. |
| `light_settings` | `id`, complete `lamp` (omitted fields take their defaults). Intensity is finite 0–100000; 0 disables the light. Point/spot intensity uses candela, sun intensity lux. |
| `add_camera` | Optional `name`, `translation`, `rotation` (XYZ radians), `lens: {fov, aperture, focus, ortho_height?}` (defaults 36°, 0 m, 10 m). Looks down local −Z with local +Y up. |
| `camera_settings` | `id`, complete `lens` (omitted lens fields take their defaults); `fov` 1–170°, `aperture` 0–1 m, `focus` 0.001–10000 m; optional `ortho_height` 0.001–10000 m selects orthographic, omission/null selects perspective. |
| creation-only rebase | Batch `expected_revision` and `rebase: true` safely combine independent `add` / `add_camera` / `add_light` commands; `created` contains current IDs. Ambiguous names and mixed stale creation/edit batches are refused. |
| `add` | `primitive` (`cube`, `plane`, `sphere`, `quadsphere`, `cylinder`, `torus`, `vessel`), optional `name`, `translation`, `rotation`, `scale` and material fields |
| `transform` / `material` / `rename` | `id`, plus the fields to change |
| `sculpt` | `id`, `brush` (`draw`, `inflate`, `smooth`, `flatten`, `grab`), `points` (stroke path in object space), `radius`, optional `strength` (0–1), `invert`, `symmetry` (`x`, `y`, `z`), `detail` (dynamic topology: split edges under the brush longer than about this, radius/40 to the radius) and, for `grab`, `offset` |
| `shade` | `id`, `smooth` (`true` for smooth shading) |
| `drop` | `id`: move it straight down onto the floor or the object below it (or up, out of whatever it sank into) |
| `build` | `template` (`table`, `chair`, `lamp`, `mug`, `plant`, `shelf`), optional `name` (the group), `translation`, `rotation_y`, `scale`, `color` |
| `place` | `id`, then `on` (+ optional `at` [u, v]) or `beside` (+ `side`: `left`, `right`, `front`, `back`, and `gap`) |
| `arrange` | `ids`, `layout` (`row`, `grid`, `circle`), optional `around` or `center` [x, z], `spacing`, `radius`, `keep` (default false; true maintains the rule) |
| `unarrange` | maintained arrangement `id` from scene `arrangements` |
| `move` | `id`, optional `offset` and `rotate_y` (radians, about its centre) |
| `boolean` | `id`, `with`, `operation` (`difference`, `union`, `intersect`), optional `keep` (keep the other object) |
| groups | every command that takes an `id` (`move`, `place`, `arrange`, `drop`, `delete`) also accepts a group name |
| material fields | `preset` (`glass`, `frosted`, `chrome`, `steel`, `gold`, `copper`, `jade`, `ceramic`, `clay`, `plastic`, `rubber`, `neon`, `wood`, `marble`, `brick`, `tiles`), `color`, `roughness`, `metalness`, `emissive` (`#rrggbb`), `emissive_strength` (0–20), `opacity`, `transmission`, `texture` (`{"pattern": "wood" \| "marble" \| "brick" \| "tiles" \| "checker" \| "stripes" \| "image" \| "none", "color2": "#rrggbb", "scale": metres per tile, "image": name, "fit": bool, "relief": 0–1, "normal_map": name, "metallic_roughness_map": name, "graph": node graph for pattern \"nodes\"}`) |
| node graph | `{"nodes": [{"id": "n", "type": "noise", "scale": 4}, {"id": "r", "type": "ramp", "factor": {"node": "n"}, "stops": [{"at": 0, "color": "#000000"}, {"at": 1, "color": "#ffffff"}]}], "output": {"color": {"node": "r"}, "height": {"node": "n"}}}`; types `noise` (`scale`, `detail`, `warp`), `voronoi` (`scale`, `output`: `distance` \| `cells` \| `edges`), `pattern`, `gradient`, `image`, `mix` (`a`, `b`, `factor`), `math` (`op`, `a`, `b`), `ramp` (`factor`, `stops`, `constant`); inputs are numbers, `#rrggbb` or `{"node": id}` |
| `add_image` / `delete_image` | `name`, and `data` (a PNG or JPEG as base64 or a `data:` URL, up to 8 MB; or a Radiance `.hdr`, up to 32 MB; 4096 px a side at most) / `name` (only when nothing uses it). In proposals, added/replaced assets stay in the candidate until Accept; HDR surface previews use the existing clamped PNG conversion, while environments retain linear radiance. |
| `world` | `sky` (`studio`, `daylight`, `sunset`, `overcast`, `night`; choosing one drops the image), `image` (a scene image to light with; `""` goes back to the sky), `strength` (0–16), `rotation` (degrees), `background` (show the world behind the scene) |
| `duplicate` / `array` | `id`, `offset` (and `count` for `array`) |
| `extrude` / `inset` | `id`, `face` (numeric index or `{normal, centre, max_distance, min_dot}` in local base-mesh coordinates), and `distance` or `fraction` (0–1) |
| `move_vertices` | `id`, `vertices` (indices), `offset` |
| `merge_vertices` | `id`, `vertices` (at least two connected indices), `at` (`center`, default; `first`; `last`) |
| `bevel` | `id`, `width`, optional `edges` as `[[a, b], …]` (all edges when omitted) |
| `loop_cut` | `id`, `edge` `[a, b]`, optional `fraction` |
| `set_keyframe` | `id`, `property` (`translation`, `rotation`, `scale`, `color`, `roughness`, `metalness`, `emissive`, `emissive_strength`, `opacity`, `camera_fov`, `camera_aperture`, `camera_focus`, `camera_height`, `light_color`, `light_intensity`, or `bone` with `bone` naming the bone), `frame`, optional `value` (current value if omitted; colours as `#rrggbb`, also `[r,g,b]` sRGB 0–1 for `light_color`) and `interpolation` (`ease`, `linear`, `step`, `bezier`; omitted means Ease for a new key or retains an existing key's interpolation) |
| `edit_keyframe` | `id`, `property`, source `frame`, optional `bone` for bone rotation; at least one of `new_frame`, `value`, `interpolation`. Edits one existing key, preserves omitted fields and relative Bezier controls, and rejects destination collisions atomically. |
| `set_key_handle` | `id`, `property`, `frame`, `side` (`in` or `out`), optional `bone`; `handle: {time: [...], value: [...]}` with one entry per component. Time is a fraction in 0–1 of the neighbouring interval; value is an offset in native property units (Euler radians for rotations), bounded to ±1000000. Omit `handle` or use `null` to restore the default control. Does not change interpolation. |
| `delete_keyframe` / `clear_animation` | `id`, `frame` / optional `property` (and `bone`) |
| `rig` | `id`, then `chain` (bones end to end through the mesh, optional `axis` `x`/`y`/`z`) or `bones` (`[{"name", "head", "tail", "parent"?, "rotation"?}]`, parents listed first; empty removes the rig) |
| `pose` | `id`, `bone`, `rotation` (Euler XYZ radians about the bone's head) |
| `reach` | `id`, `bone`, `target` (world point for the bone's tip), optional `chain` (how many bones may turn, default all up to the root) and `frame` (key the turned bones there instead of posing them) |
| `set_bone_limits` | `id`, `bone`, optional `limits: {min: [x,y,z], max: [x,y,z]}`; local Euler XYZ radians within -π..π, minimum ≤ maximum; omit/null limits to clear, keys remain authored |
| `track_target` / `clear_target` | `id`, `bone`, `target` (another object name/id), optional `chain` (1–64), optional `pole` (another object, connected two-bone chain with `chain: 2`) / `id`; one persistent bone-tip target per rig |
| `set_animation` | `fps`, `start`, `end` |
| `add_modifier` / `set_modifier` / `remove_modifier` | `id`, `modifier` (`mirror`, `subdivision`, `array`, `twist`, `taper`, `solidify`), `index` |
| `apply_modifiers` | `id`: bake the stack into the base mesh |
| `add_mesh` | explicit `vertices` and `faces` (CCW loops), plus the optional fields of `add` |
| `subdivide` | `id`, `levels` (1–4) |
| `unwrap` | `id`, optional `method` (`smart`, `cube`, `cylinder`, `seams`; default `smart`) and `margin` (0–0.2, gap between islands) |
| `transform_uvs` | `id`, optional `faces` (all when omitted), `offset` [u, v], `rotate` (radians) and `scale`, about the centre of the faces' UVs |
| `mark_seams` | `id`, `edges` as `[[a, b], …]`, optional `clear` (remove them instead) |
| `delete` / `clear` | `id` / nothing |

`id` accepts a numeric ID or an exact object name. New objects take IDs from the scene's `next_id`, in order. Face indices refer to the base mesh. An extruded or inset face keeps its index, and its four new side faces are appended in edge order, so an agent can chain edits without re-reading the mesh. `get_scene` reports both the base and evaluated face counts, and bounds come from the evaluated mesh.

```json
{"commands": [
  {"op": "add", "name": "Tower", "primitive": {"kind": "cube"}, "scale": [1, 0.3, 1]},
  {"op": "add_modifier", "id": "Tower", "modifier": {"type": "array", "count": 9, "offset": [0, 1.2, 0]}},
  {"op": "add_modifier", "id": "Tower", "modifier": {"type": "twist", "angle": 4.7}},
  {"op": "add_modifier", "id": "Tower", "modifier": {"type": "taper", "factor": 0.35}},
  {"op": "add_modifier", "id": "Tower", "modifier": {"type": "subdivision", "levels": 1}}
]}
```

Keep two existing objects or groups a fixed centre distance apart with `{"op":"constrain","id":"Partner","distance":2,"from":"Anchor"}`. This uses the same typed batch endpoint and generated schema as every other edit. Distance changes participate in undo, proposal preview/approval and parametric history replay. `GET /api/inspect` includes `constraint_violation` issues for unsatisfied constraints in loaded scenes, with expected/measured centre distances for distance rules. Batches involving distance or alignment constraints must satisfy every rule or fail atomically.

Keep evaluated world-bound centres at the same height with `{"op":"constrain","id":"Partner","align":"y","from":"Anchor"}`, or align X and Z with `"align":"xz"`. The other axes remain free. The Constraints card exposes all seven combinations, and `{"op":"unconstrain","id":"Anchor","kind":"align"}` removes the symmetric rule from either endpoint. Alignment uses the same proposal preview/approval, one-batch undo and history replay as other commands; loaded broken rules are reported by inspection with `rule: "align"`.

Use `{"op":"extrude","id":"Cylinder","face":{"normal":[0,1,0],"centre":[0.29434,0.5,0.10713],"max_distance":0.1},"distance":0.4}` to locate a nearby top polygon in base-mesh local coordinates. `normal` must be finite and nonzero; it is normalized. `centre` is finite, `max_distance` is 0–10000 local metres, and `min_dot` is 0–1 (default 0.95). The closest qualifying nondegenerate polygon must be unambiguous. Numeric `face: 18` keeps its original behavior. The same reference works for `inset` and flows through proposals and history preview/revise. Changing a 9-segment cylinder to 12 segments demonstrates reidentification; symmetric or split faces can remain ambiguous and require a revised query.

Keep the relative rotation with `{"op":"constrain","id":"Key","orientation":"Shot"}`. The current offset is captured as a unit quaternion; turning either individual object preserves it, including noncommuting XYZ rotations. If both are edited, `orientation` leads. Positions and scales remain free. `{"op":"unconstrain","id":"Shot","kind":"orientation"}` removes the symmetric rule. Camera/light inspectors expose this rule too; group endpoints are rejected. It preserves static edit intent, not an evaluated per-frame relationship between independent animation tracks. Stored scenes include `relative: [x,y,z,w]`, validated as a unit quaternion. Inspection reports unsatisfied imported rules; incompatible rules reject the whole batch.

Opt into safe replay with `{"expected_revision":12,"rebase":true,"commands":[{"op":"transform","id":"Partner","translation":[1,0,0]}]}`. Supported existing-object transform/material/move/rename/shading, camera lens, light settings, local mesh/modifier, rig/pose and UV commands ordinarily require their complete object dependencies to match the retained context. Explicit static `transform` fields, translation-only `move` and individual `material` fields can also combine on the same object when all claimed fields and structural data remain unchanged. A material preset claims every material field. No-field requests, geometry/modifier/name/shading changes, group members, animated or rigged objects, IK targets/poles and connected constraints keep whole-object checks. Changes to IK bindings require a fresh revision. Strict behavior remains the default when `rebase` is omitted. Successful stale replay returns `rebased_from` and adds the same metadata to the history step. Conflicts return HTTP 409 with a refresh/review reason, without changing scene or history. Contexts come from the bounded Undo/Redo snapshots (up to 200 Undo states); popped, replaced or discarded contexts can be unavailable. Creation-only batches (`add`, `add_camera`, `add_light`) validate the old intent and replay with current IDs and names; `created` returns those actual IDs. Name collisions against objects/groups or within either replay are refused. Mixed creation/edit batches, other creation commands, animation, placement/layout, boolean, world/image and constraint commands conservatively require a fresh revision, as do scenes with maintained arrangements.

Maintain a layout with `{"op":"arrange","ids":["Chair A","Chair B"],"layout":"circle","around":"Table","spacing":0.4,"keep":true}`. With `around`, the reference always leads. Without it, `center` is fixed (omitting it captures the initial mean of item centres). `around` and `center` cannot both be set for maintained layouts. Reapplying the same member set replaces its rule, preserving the id; remove it with `{"op":"unarrange","id":1}`. Spacing and radius are finite metres in 0–100, up to 200 disjoint items per layout and 32 maintained layouts per scene. A member may belong to one maintained layout, and rules must converge within the shared 32-pass solver or the batch is refused. Scene files and `GET /api/context` include `arrangements`, and inspection reports loaded layout violations.

Render a saved shot with `GET /api/render/image?camera=Shot&w=1280&h=720&samples=128` or use `camera=1`; progressive `/api/pathtrace` accepts the same selector. With `frames=1-48`, each frame samples the camera's transform and lens and every light's transform, colour and intensity. Explicit `fov`, `aperture` and `focus` override its lens for that request; `eye`/`target` cannot be mixed with `camera`. Explicit free-view cameras also accept `up=x,y,z` for roll. Cameras have no renderable mesh or spatial-constraint/layout membership; the small body in the viewport is only a picking helper. Scene JSON preserves lenses and tracks; glTF exports perspective camera nodes and transform animation, with depth-of-field values in Tatara extras. Imports preserve static perspective lenses and clean node transforms, but currently do not import animation tracks. Orthographic cameras and optical animation are supported as described below.

Spot lights emit along local −Z. `inner_cone` and `outer_cone` are half-angles in radians; the inspector uses degrees. A squared ramp between the cosines matches `KHR_lights_punctual` in the core and the viewport shader. Optional point/spot `range` smoothly fades to zero; sun range is inactive. Cone/range settings remain stored when switching type, so the inspector restores them. The native renderer uses hard shadow rays; viewport shadow maps and attenuation extremely close to a source remain approximate. Cone and range settings are static; transform, colour and intensity tracks animate the spot. All settings use ordinary commands, proposals and history. glTF exports standard spot cones and active punctual ranges.

Use `{"op":"add_camera","name":"Drawing","lens":{"ortho_height":4}}` for an orthographic camera: vertical height is 4 m, horizontal width follows the output aspect ratio. `camera_height` keys animate this height; FOV keys stay inactive in orthographic mode, height keys stay inactive in perspective mode. Depth of field uses the same focal-plane sampling in both projections. Orthographic environment backgrounds sample the parallel viewing direction across the full frame. Free-view render requests and MCP `render_image` accept `ortho_height` and `up` for roll; omit `fov` for orthographic requests. Named cameras store their rotation, so edit that rotation instead of overriding `up`. Presence carries projection, up and aspect, and **View camera** preserves the peer view.

glTF exports orthographic `xmag`/`ymag` for a square view and restores vertical height on import; Tatara adapts horizontal width to the current output aspect rather than retaining a source image crop. Imported clip-plane hints are validated, but native renders do not enforce glTF near/far clipping (the viewport uses its own clipping range). Optical height tracks round-trip in Tatara extras; standard viewers retain the static projection and height.

Lights use the same command batch, proposal and history paths: `{"op":"add_light","name":"Key","translation":[1,2,3],"lamp":{"kind":"point","color":"#ff9966","intensity":30}}`, then `{"op":"light_settings","id":"Key","lamp":{"kind":"point","color":"#ffffff","intensity":20}}`. Scale does not change power; point rotation and sun translation do not change their illumination. glTF exports/imports point, spot and directional lights through `KHR_lights_punctual`, including static colour/intensity and transform animation on export. Imports preserve static transforms and optical property tracks in Tatara extras; standard node transform animation import remains unsupported. Light geometry, modifiers, rigs and assembly membership are refused. Area lights and soft analytic-light shadows are not supported yet; emissive meshes remain available for area illumination. Viewport shadow maps are approximate; final/agent traced views use actual geometry and light distance for shadow visibility.

Bezier controls are stored on native keys as optional `in_handle` / `out_handle` objects. Missing controls use one-third of the interval and a zero value offset; together these reproduce Ease. For a segment of length Δ, the outgoing time control is `left.frame + out.time * Δ` and the incoming one is `right.frame - in.time * Δ`. Sampling inverts the cubic time curve before evaluating its value, including fractional frames and crossed controls. Retiming or re-valuing a key keeps its relative controls; replacing an existing key with `set_keyframe` also keeps them and retains its interpolation when that field is omitted (including auto-key updates). Scalar and colour overshoot is clamped to the property's allowed domain; vector values stay within ±1000000 and sampled scale avoids zero with a signed 0.000001 floor. Negative scale remains supported, but crossing zero is discontinuous. Handles are independent, with no automatic tangent linking or extrapolation modes yet. `GET /api/frame` and `GET /api/context?frame=...` use the same curves as viewport playback and renders. Standard glTF transform channels bake samples once per frame and at authored keys; they approximate the continuous curve between samples. Motion GLB also bakes constraint followers and IK. Tatara optical extras retain camera/light curves and controls on reimport; save the native scene to retain editable transform handles.

`GET /api/context?frame=24` includes `ik_errors` (`rig`, `bone`, `target`, world-space `distance`, `limited`) for the resolved frame. `GET /api/inspect` reports static IK distances over 2 mm as `ik_target` issues.

Other routes are `GET /api/project` (versioned native recipe), `PUT /api/project` (body `{"project": {...}, "expected_revision": 12}`; revision guard optional, atomic validation/replay and one Undo), `GET /api/scene`, `GET /api/context`, `GET /api/state`, `PUT /api/scene`, `POST /api/undo`, `POST /api/redo`, `GET /api/export/obj`, `GET /api/export/glb` (optional `frames=1-48` bakes solved motion), `POST /api/import` (raw `.glb`/`.gltf` body), `GET /api/render?views=front,top&size=512&object=Vase&frame=24&samples=32` (PNG; `samples` path traces it), `GET /api/pathtrace?w=640&h=360&eye=x,y,z&target=x,y,z&fov=36&samples=4` (the next pass of the progressive, denoised rendered preview for that camera: a little-endian u32 sample count, then sRGB RGBA bytes; `aperture` and `focus` add depth of field), `GET /api/render/image?w=1920&h=1080&view=iso&samples=256&aperture=0.05&frames=1-48&background=transparent` (a final render as a PNG, or an animated PNG for a frame range; `eye`/`target`/`fov` set the camera), `GET /api/history?limit=100` (the steps), `POST /api/history/preview` and `POST /api/history/revise` (body `{"step": 3, "commands": [...]}`: the replayed scene, or commit it), `GET /api/proposals` and `POST /api/proposals` (list or offer proposals), `GET /api/proposal?id=3` (its summary and asset-aware scene; changed image data URLs, candidate node bakes and a linear environment snapshot are scoped to this read-only preview), `GET /api/proposal/render?id=3&w=240&h=180&eye=x,y,z&target=x,y,z&samples=8` (a path-traced thumbnail), `POST /api/proposal/accept?id=3` and `POST /api/proposal/reject?id=3`, `GET /api/environment?w=512` (the world's environment map for the viewport: size, the sun split off as a direction and its light, then linear RGBA floats), `GET /api/frame?frame=24` (compact constraint- and IK-solved transform/material/camera/light/bone poses with frame and revision), `POST /api/frame?frame=24` (native scene JSON body: read-only evaluation of a detached preview), `GET /api/context?frame=24` (rest values plus solved poses and bounds at a frame), `GET /api/inspect` (the `inspect_scene` report) and `GET /api/events`. Native chat uses `POST /api/chat` with `{"prompt":"...","mode":"proposal"}` or `"mode":"apply"`. Proposal replies return `proposal_id` without changing the scene revision or undo stack. Omitting `mode` retains immediate application for existing API clients. Presence uses `GET /api/presence`, `POST /api/presence` (the same body as `update_presence`) and `DELETE /api/presence` (`{"id":"alice"}`). Native `GET /api/storage` reports `{configured, available, saved_revision}` when durable storage is enabled, or `{configured:false}` otherwise. The event stream includes `storage` health notifications alongside `revision`, `proposals` and `presence` versions, and `resync` on a lagged subscriber. Reconnecting clients read the current state and presence, including fresh revision/version counters after a server restart.

Image-containing history steps return editable commands with `add_image.data` omitted and an `images` metadata list. Send the complete edited batch to `POST /api/history/preview` or `/api/history/revise`. Retaining omitted bytes requires `expected_revision` from `GET /api/history`, the original image name and the original command position. Provide `data` for a replacement, a renamed image or a reordered image command. A stale revision returns 409; invalid images or a broken later step leave the scene and recipe unchanged. Previews carry temporary image URLs, node bakes and linear environment data without changing live assets; native image processing runs after the editor lock is released. Apply stores the replay as one Undo. Preview URLs are presentation data and do not enter saved projects.

## Optional in-editor chat

Configure an OpenAI-compatible provider on the **server**. The key never reaches the browser.

```sh
export TATARA_AI_BASE_URL="http://127.0.0.1:11434/v1"
export TATARA_AI_MODEL="your-model-name"
# export TATARA_AI_API_KEY="..."   # if the provider needs one
cargo run --release
```

Chat sends your prompt, a scene summary and the command schema to `/chat/completions`. The UI enables **Review AI changes before applying** by default. A validated reply appears in the Proposals tray without changing the scene or undo history: hover to preview, accept it as one undo step, or reject it. Turn review off for immediate application. The HTTP API accepts `mode: "proposal"` or `mode: "apply"`; omitted modes preserve immediate application for existing clients. Both modes require the revision the prompt saw, so invalid or stale replies leave the scene and proposals unchanged. Pending proposals are re-applied when later edits change the scene and show a reason if they conflict. Integration and browser tests use a mock provider; live hosted models have not been tested.

In edit mode, choose vertex selection, Shift+click a connected set, then use **Merge** (or **M**). **Merge at** chooses the unique selected vertices' centre or the first/last selected position. The typed command is `{"op":"merge_vertices","id":"Cube","vertices":[7,6,2,3],"at":"center"}`. The lowest selected vertex index survives compaction and becomes the active vertex. Collapsed faces are removed, surviving face-corner UVs retain the first corner of each collapsed run, and UV seams are remapped and deduplicated. One batch is one Undo; projects preserve the command for revision and replay. Invalid/disconnected selections, pinched, duplicate or zero-area faces, inconsistent winding, non-manifold edges, opening a closed surface, and disconnected face fans at the merged vertex are rejected atomically. This collapses connected geometry; it does not weld disconnected seam duplicates or repair self-intersections.

Solidify gives a surface an inward shell without changing the original outer vertices. Add `{"op":"add_modifier","id":"Panel","modifier":{"type":"solidify","thickness":0.05}}` through the UI, chat or MCP `apply_commands`; edit it with `set_modifier`, or bake it with `apply_modifiers`. Thickness is in object-local units (positive, 0.000001–10000). Open boundaries receive wall quads; authored face-corner UVs are retained on the outer surface and reversed on the inner surface, with rectangular wall UVs. Projects retain the editable modifier recipe. Inconsistent winding, degenerate faces, non-manifold edges, face-budget overflow and offsets greater than eight times thickness are rejected atomically. Self-intersections are not repaired.

Packed maps use the existing `/api/image` assets and `/api/commands` material edits; no additional endpoint or MCP tool is needed (18 tools). Native agent renders and the path tracer sample the same packed channels as the viewport. Interchange currently supports embedded PNG/JPEG images and the first UV set with repeat/bilinear sampling. Separate AO/emissive maps, external images, secondary UV sets and `KHR_texture_transform` are not imported; sampler wrap/filter fidelity remains future work.

## README GIFs

The GIFs come from scripted workflows in [`web/src/scenarios.js`](web/src/scenarios.js). They are rendered with the following pipeline:

1. `scripts/record-demo.mjs` starts a fresh `tatara` server for each scenario and opens the editor in headless Chromium with `?capture=1`.
2. In capture mode the editor runs on a **virtual clock**. The recorder advances it one frame at a time and waits for every API call, then takes a screenshot. Slow software rendering therefore never drops a frame, and every run produces the same GIF.
3. A scenario drives the editor through the real UI: a cursor clicks toolbar buttons and glaze chips, picks faces in the viewport and types into fields. Captions explain each step, and MCP scenarios talk to a real `tatara --mcp` child process.
4. ffmpeg encodes the frames with a two-pass palette into `docs/media/<scenario>.gif`.

```sh
node scripts/record-demo.mjs                # every scenario
node scripts/record-demo.mjs hero modeling  # selected ones
node scripts/record-demo.mjs --fps 12 --mp4 # lower frame rate, also write MP4
```

This needs ffmpeg and a Chromium build. Set `TATARA_BROWSER_PATH` if Playwright's own browser is not installed. To add a GIF, add a scenario to `SCENARIOS`; the recorder picks it up automatically. The **Play the tour** button plays the `hero` scenario live.

## Architecture

| Part | Implementation |
| --- | --- |
| Local browser recovery | UI: `web/src/recovery.js` (bounded IndexedDB records, distinct document keys, serialized writes, explicit restore through the guarded project API); browser-only reload demo in `web/src/scenarios.js` and `scripts/record-demo.mjs` |
| Durable native workspace | Rust: `src/checkpoint.rs` (native-only SQLite transactions, full synchronization and an exclusive process lock), `engine::CommitSink`; blocking server commits, storage status badge and real restart checks/demo |
| Portable project recipe | Rust: `src/project.rs`, `Editor::project` / `load_project`; shared API and MCP, Save/Open in `web/src/main.js` |
| Geometry, commands, validation, history, OBJ | Rust: `src/engine.rs` |
| glTF export, embedded packed PBR maps, solved motion baking and import | Rust: `src/gltf.rs`, shared `Editor::scene_at`; native API and WASM |
| Headless renderer for agent vision | Rust: `src/render.rs` (CPU rasterizer, shadow map, no GPU needed) |
| Rigs and persistent object-target IK (two-bone poles, joint limits, target residuals, automatic weights, skinning) | Rust: `src/rig.rs` (viewport skinning in `web/src/rig.js`, glTF skins in `src/gltf.rs`) |
| Scene lights | Rust: `src/light.rs` (validation, animated emitter transforms, squared spot-cone falloff and finite range attenuation), `src/pathtrace.rs` (lighting and shadow rays), `src/gltf.rs` (`KHR_lights_punctual`); inspector in `web/src/main.js`, helpers and actual lights in `web/src/viewport.js` |
| Scene cameras | Rust: `src/camera.rs` (lens validation, frame-sampled camera transforms, perspective/orthographic projection); picking helpers and Look through in `web/src/viewport.js`, lens card in `web/src/main.js`; glTF camera nodes in `src/gltf.rs` |
| Path tracer (BVH, GGX, glass, light sampling, denoiser) | Rust: `src/pathtrace.rs` (served by `/api/pathtrace` and `/api/render/image`; viewport preview in `web/src/pathpreview.js`, Render panel in `web/src/finalrender.js`) |
| Proposals (review, variants, diffs, candidate assets) | Rust: asset-aware `ScenePreviewJob` in `src/api.rs`, `src/proposal.rs` and `Editor::propose`/`accept`/`reject` in `src/engine.rs` (tray in `web/src/proposals.js`) |
| Bounded geometric face references | Rust: `src/face.rs`, resolved by `extrude`/`inset` in `src/engine.rs`; UI single-face capture in `web/src/main.js`, editable query fields in History |
| History (steps, replay, revision, retained/replaced images) | Rust: `Timeline` and `Editor::revise` in `src/engine.rs`; guarded byte retention and immutable asset preview jobs in `src/api.rs`, native workers in `src/server.rs`; image editor in `web/src/history.js`, preview maps and environment in `web/src/viewport.js` |
| Constraints (on, mirrors, matches, distance, align, orientation) | Rust: `src/constraint.rs`, solved after every batch and sampled frame in `src/engine.rs` (Constraints card and link lines in `web/src/main.js` and `web/src/viewport.js`) |
| World lighting (skies, HDRI, environment sampling) | Rust: `src/world.rs` (HDR files in `src/image.rs`; viewport lighting in `web/src/viewport.js`) |
| Scene inspection and `drop` | Rust: `src/inspect.rs` (point-in-mesh, penetration depth, support search, static IK residuals) |
| Conservative independent-change rebase | Rust: `src/rebase.rs` (retained context replay, static property claims, structural/constraint/IK guards, creation-name guards and current ID allocation), `Editor::apply` in `src/engine.rs`; UI opts in via `web/src/api.js` and marks combined history steps |
| Maintained arrangement rules | Rust: `src/layout.rs`, replayed with constraints after every batch and sampled frame; UI: Arrangements card and link lines in `web/src/main.js` |
| Assemblies and relational layout | Rust: `src/assembly.rs` (templates, `place`, `arrange`, group moves) |
| Boolean operations | Rust: `src/csg.rs` (arena BSP trees after csg.js, T-junction repair) |
| Node materials (graph, evaluation, baking) | Rust: `src/nodes.rs` (tiles served by `/api/nodes`; editor in `web/src/nodes.js`) |
| UV unwrapping (charts, LSCM, packing, island transforms, seams) | Rust: `src/uv.rs` (editor in `web/src/uveditor.js`) |
| Textures, relief, linear packed material channels, box and triplanar projection | Rust: `src/texture.rs` (served as PNG tiles by `/api/texture`; the viewport's shader mirrors the blend) |
| Scene images (PNG, JPEG) | Rust: `src/image.rs` (served by `/api/image`) |
| Shared API router (server and browser) | Rust: `src/api.rs` |
| Browser-only build | Rust → WebAssembly: `wasm/` (plain C ABI, no bindgen) + `web/src/backend.js` |
| Modifier stack evaluation | Rust: `src/modifiers.rs`; inward Solidify shells in `src/solidify.rs` |
| Bevel, loop cut, vertex moves and merging | Rust: `src/edit.rs`; connected vertex collapse in `src/merge.rs` |
| Transform, material, lens and light keyframes and sampling | Rust: `src/anim.rs` (collision-checked `edit_keyframe`, component-wise time-inverted Bezier sampling and `set_key_handle`); `web/src/curves.js` plots and edits authored keys and handles; `Editor::scene_at` samples animation, solves object constraints, then persistent target IK; `web/src/anim.js` samples unconstrained scenes, while `web/src/viewport.js` consumes Rust `/api/frame` packets for constrained playback |
| Sculpt brushes | Rust: `src/sculpt.rs` (mirrored for the live stroke preview in `web/src/sculpt.js`) |
| Ephemeral presence and participant validation | Rust: `src/collaboration.rs` (native endpoints/SSE in `src/server.rs`, session UI in `web/src/collaboration.js`) |
| Chat mode and validated reply completion | Rust: `src/api.rs` (`ChatMode`, `complete_chat`); UI: `web/src/main.js` |
| HTTP API, live events, chat provider | Rust: `src/server.rs` (axum) |
| Stdio MCP bridge | Rust: `src/mcp.rs` |
| Editor UI and WebGL presentation | JavaScript + Three.js: `web/src` |
| Scripted workflows, recorder, smoke test | `web/src/scenarios.js`, `scripts/` |

The native server and the WebAssembly build answer `/api` through the same `api::handle` router. In the browser build, `backend.js` sends the editor's `/api` requests into the module, so the UI is identical in both. Startup revalidates the Rust module against the server, so a returning browser does not combine a new UI with a fresh cached older core; unchanged modules can reuse their bytes through HTTP 304. Build the static site with `node scripts/build-static.mjs` (output in `web/dist-static/`), and check it with `node scripts/static-check.mjs`. The `Pages` workflow publishes it on every push to `main`.

The browser is a presentation layer; geometry and authoritative edits run in Rust. The server binds to loopback; browsers and agents accessing the same local server share one scene and undo history. It is not an authenticated remote collaboration service.

## Development

```sh
rustup toolchain install 1.99 --component clippy
rustup target add wasm32-unknown-unknown
cargo fmt --check
cargo clippy --all-targets -- -D warnings
cargo +1.99 clippy --all-targets -- -D warnings
cargo clippy -p tatara-wasm --target wasm32-unknown-unknown -- -D warnings
cargo test --workspace           # engine, API router, HTTP, MCP bridge, mock chat, wasm ABI
npm --prefix web ci && npm --prefix web run build
cargo build --release
node scripts/browser-check.mjs   # collaboration, chat review, distance/alignment/orientation/layout intent, independent UI edit/creation rebase, geometric face history, optical animation, orthographic cameras and peer views, spot lights and GPU attenuation, constraint-solved playback and rapid seeking, authored curve fields, drag/Undo/collisions and degree conversion, editing and all scenarios
node scripts/build-static.mjs    # browser-only build in web/dist-static
node scripts/static-check.mjs    # drives it under a /Tatara/ sub-path with no server
```

To retain a native workspace across restarts:

```sh
TATARA_PROJECT="$PWD/workspace.db" cargo run --release
```

Choose an existing writable directory. The database and its permanent sibling `.lock` file belong to this workspace; a second native server refuses to use the same file. Accepted commands, history revisions, project/scene loads, proposal acceptance, Undo, Redo and Reset are committed before changing live state or broadcasting a revision. A storage failure returns HTTP 503 and pauses edits until storage is fixed and the server restarts; **Save** still downloads the current portable JSON project. Restart advances the saved revision so stale pre-restart requests are rejected. The database is limited to a 64 MiB serialized recipe; it is separate from portable `.tatara.json` files and is not used by the browser-only build. Pending proposals, Undo/Redo stacks and presence are session-local. Keep separate backups; local persistence is not a remote synchronization service.

`TATARA_PORT` changes the port, and `TATARA_WEB_DIR` points at the built assets when you move the binary. The browser check starts its own isolated server.

## Roadmap

The aim is a creation suite that surpasses Blender for human and agent collaboration, taken one verifiable step at a time:

1. **Modeling depth:** ~~modifier stack~~ ✓, ~~inset~~ ✓, ~~edit mode, bevel, loop cut~~ ✓, ~~sculpting~~ ✓; ~~booleans~~ ✓, ~~dynamic topology~~ ✓; next: edge collapse for dynamic topology, multires sculpting, multi-segment bevel, knife, merge by distance and dissolve, and bevel/boolean modifiers; solidify and connected vertex merging are available.
2. **Interchange:** ~~glTF import and export~~ ✓, ~~browser-only Rust/WASM build~~ ✓, ~~textures and UVs in glTF~~ ✓, ~~image and normal textures both ways~~ ✓; ~~packed metallic-roughness maps with scalar factors~~ ✓; next: occlusion and emissive maps, sampler and texture-transform support, and opening `.tatara.json` links directly in the web build.
3. **Look development:** ~~emission, glass, opacity and material presets~~ ✓, ~~procedural textures~~ ✓, ~~relief, image textures and normal maps~~ ✓, ~~seamless triplanar blending~~ ✓, ~~node-based materials~~ ✓, ~~UV unwrapping and editing~~ ✓, ~~path-traced rendered preview~~ ✓, ~~depth of field and final renders to PNG and animated PNG~~ ✓, ~~HDRI and sky lighting~~ ✓, ~~perspective scene cameras with lens settings, animated transforms and glTF export~~ ✓, ~~lens and light property animation~~ ✓, ~~orthographic scene cameras with shared peer views~~ ✓, ~~editable point/sun/spot lights with animation and glTF punctual-light interchange~~ ✓; next: more nodes (emission, 3D noise, curves), UV pinning and stitching, texture painting, area lights and render passes.
4. **Motion:** ~~keyframes and timeline~~ ✓, ~~rigging with bones, automatic weights and glTF skins~~ ✓, ~~inverse kinematics~~ ✓, ~~IK constraints that follow a target object~~ ✓, ~~per-frame constraint and maintained-layout evaluation~~ ✓, ~~baking follower motion for interchange~~ ✓, ~~authored curve graph with atomic key edits~~ ✓; ~~two-bone IK pole targets~~ ✓, ~~joint-angle limits and target diagnostics~~ ✓, ~~component-wise Bezier curve handles~~ ✓; next: weight painting, animating modifier parameters and constraint parameters.
5. **Agents:** ~~visual feedback (`render_view`)~~ ✓, ~~measurements and collision reports (`inspect_scene`)~~ ✓; ~~layout by relation (`build`, `place`, `arrange`)~~ ✓, ~~reviewable change proposals and variants~~ ✓; ~~a parametric history you can edit and replay~~ ✓; ~~editable image-containing steps and replacement previews~~ ✓; ~~asset-aware image proposal previews~~ ✓; ~~native project files retaining the recipe and authors~~ ✓; ~~local browser recovery of editable projects~~ ✓; ~~constraints that keep intent (on, mirror, match)~~ ✓; ~~centre-distance constraints and constraint violation inspection~~ ✓; ~~persistent world-axis alignment~~ ✓; ~~maintained rows, grids and circles~~ ✓; ~~local multi-user presence, command authors and stale-edit rejection~~ ✓; ~~safe rebase for independent existing-object edits~~ ✓; ~~in-editor chat proposal mode~~ ✓; ~~safe rebase for independent creations~~ ✓; ~~persistent relative orientation for individual objects/cameras/lights~~ ✓; ~~bounded geometric face reidentification in history~~ ✓; ~~durable native scene and recipe recovery~~ ✓; ~~independent static properties on one object~~ ✓; next: finer geometry/animation independence, authenticated remote sessions and more constraints (three-point angle, symmetry within a mesh).

Not yet available: `.blend` compatibility, motion blur and render passes. Extrusion moves a face along its normal and does not repair self-intersections. OBJ carries geometry only. glTF carries geometry, transforms, PBR factors with emission, transmission and alpha, and transform animation, and textures with UVs and normal maps, but no material animation yet. Imports read base colour, normal and packed metallic-roughness textures on the first UV set; occlusion and emissive maps and `KHR_texture_transform` are ignored, and images in external files are skipped. Edits that change a mesh's topology (extrude, subdivide, booleans, mirror) drop its own UVs and fall back to projection. glTF has no triplanar blending, so exported projected textures use the side each face is turned to, which shows seams on curved surfaces in other viewers. Importing a sheared node hierarchy bakes the transform into the vertices. Save a native project to keep modifiers and editable history. Only the latest 400 batches remain revisable; earlier batches are folded into the scene base. Legacy scene-only files have no command recipe.

## License

Dual-licensed under **MIT OR Apache-2.0**. Tatara is an independent implementation and contains no Blender code.
