# Barefoot Bay

Create your own island destination resort. A mobile-first, original 3D browser simulation from Cedarleaf.

## Play

GitHub Pages serves the root of the main branch at https://nickcedarleaf.github.io/barefoot-bay/ once Pages is enabled.

## Features

- 50-acre tropical island with a 2.6-acre development property and $10,000 starting funds.
- 3D orbit, pan, zoom, beach and island views.
- Hammock rentals, cabanas, pools, landscape catalog, and connected walkways.
- Guests arrive at reception, use facilities, and give personal and daily survey feedback.
- Local browser autosave, manual slots, and portable save files/codes.

## Development

Open index.html in a WebGL-capable browser, or serve the repository locally with a static server. No build process, application server, or database is required. The game code is in game.js; catalog photos are stored under assets. Changes pushed to main are deployed automatically when GitHub Pages is set to deploy from main / (root).

Save data is local to the browser and origin. Import a portable save to move between devices, browser profiles, and the old standalone Hammockopia prototype. The original save format and storage identifiers are kept for compatibility.

## Version 2.1
- Desktop toolbar, bottom controls and readable text are enlarged; mobile remains compact.
- Space-click (or Multi toggle) selects lots for batch construction, clearing, or demolition. Total cost is validated before applying. Undo reverts the entire last development.
- Path designer provides automatic routes and six rotatable manual shapes; saved pieces retain rotation. Rotate existing same-material pieces at no cost.
- Graphics settings offer capped rendering, lower resolution and idle frame rates. Hidden tabs stop drawing.

## Version 2.2
- Five resort stages with measurable goals, catalog unlocks and a visible checklist.
- Live guest count, latest survey satisfaction and projected daily revenue.
- Direct guest conversations, stable scenery per lot, and gentler daylight.
- Dedicated outdoor furniture picker, 3m placement spots, rotation, removal, and guest seating. Prior buildings and saves are retained.

## Version 2.3
- Food carts, ice cream carts, food trucks, cafés and beach grill restaurants, with new income and guest preferences.
- Eleven new pool designs, including multi-lot infinity pools, grottos, waterfalls, spa pools, lazy rivers and splash parks. Every new design is stage-gated and shown with its own photographic catalog preview.
- Click a lot in Explore for contextual tools; retain selected lots when changing construction mode. Clearing and construction happen together, with a combined quote.
- Move existing facilities and furniture without repurchase; pay only for clearing when necessary. Large facilities occupy a validated rectangular footprint and compatible saves retain the original format.
- All build, move, clear and demolition operations support undo and browser autosave.

## Version 2.3.1
- Explore now shows the development grid by default, with a Grid toggle. Lot actions appear as a popover and also in the bottom action bar.
- Touch taps tolerate minor movement without triggering orbit, and guest interactions occur in Guests mode only.

## Version 2.4.0
- Pools have moved into Build; modular lazy river designer offers straight, corner, end and perpendicular timber bridge pieces (Stage 5). Closed loops generate income.
- Watersports rentals: paddleboards, kayaks, canoes, rowboats, underwater scooters and sailing dinghies. Beach-adjacent placement includes a simple launch.
- Hanging nest retreats, swing bars and suspended cabana daybeds, with distinct photographic catalog cards.
- Rotate existing facilities and furniture in 90-degree increments with footprint checks, preview, undo and autosave.
- Night/day/automatic lighting previews under Explore; emissive pools, garden lanterns, bollards, tiki torches and walkway lighting. More natural surface textures and softer static shadows without realtime light/shadow passes.
- Daily finances with automatically scaled staffing, water, power, maintenance, food supplies and projected net income. Development costs remain discounted; toggle standard costs in Resort → Finances.
- Existing browser saves remain compatible. New rotation, river, lights and finance fields persist in autosave and portable saves.

## Version 2.4.1
- Save migration now uses a separate autosave key, retaining the previous-version autosave. Failed loading never writes a new empty save over the old one.
- Five automatic recovery copies, raw unreadable-save export and conflict protection for two tabs. Open Save → Recovery copies to review and restore.
- Legacy path/facility overlap is accepted without deleting existing development; new facility placement onto a path is prevented.
- Older autosave recovery can repair invalid optional survey/note metadata and uncleared footprint flags without removing buildings or money.

## Version 2.5.0
- Persistent top-right Next Day button closes the day without a survey pop-up; surveys and finances remain accessible.
- Copy existing facilities or furniture with orientation preserved. Upgrade compatible facilities in place, crediting the original purchase price and quoting extra clearing. Earned stages stay unlocked, even after Undo.
- Photographic WebP material atlas, varied palm fronds, curved thatched roofs, smoother guest shading, water caustics and local night lamp illumination. Texture detail fades at long distances; the existing frame-rate and resolution limits remain in place. Beach view hides the grid in Explore.
- Retains the 2.4.1 autosave key and save schema; run `node tests/save-regression.cjs` for the developed-save migration, construction, daily settlement, reload and conflict regression.

## Version 2.5.1
- Fixed Explore return beside the action controls (or press E). Successful ordinary construction, clearing, furniture, relocation, upgrade and demolition return to the lot inspection mode.
- Lot-menu copy, path and river actions also return to Explore on completion; deliberately opened route and copy tools can continue until Explore is pressed.
- Same save key and schema as 2.5.0.

## Version 2.5.2
- Copy sand, gravel, limestone and timber path tiles directly from Explore or the Copy tool. Explicit shapes and rotation are preserved; automatic paths are copied as their currently visible manual shape. Copying lights adds the normal light cost; existing lights are retained.
- Landscape → Small plants provides six quarter-lot plants and planters, sharing the existing 3 × 3 m furniture grid. Copy, move, rotate, remove, multi-select and undo work with plants. A planted lot contributes to landscaping goals once, and newly planted uncleared sites include the normal clearing cost.
- Adaptive overview rendering reduces FPS, resolution, texture detail and ocean effects at distant zoom, retaining detailed beach views in Balanced and High modes. Battery saver continues using a simpler water shader.
- Save schema and key are unchanged; new plant IDs are understood by 2.5.2 and newer.

## Version 2.5.3
- Existing walkways in Explore now have a nested Edit popup. Rotate 90° immediately, select a different material at the usual path price, or change the shape free of charge. Automatic connections can be restored.
- The selected tile stays selected and the menu returns to the Edit level after a change. Back navigation and the bottom action bar mirror the same options. Every edit is undoable and autosaved; path copying is unchanged.

## Version 2.5.4
- Remove a walkway from its Explore popup at no cost. The path, rotation, shape and attached lighting are removed, the lot remains cleared, and the popup immediately switches to the empty lot's build and landscape commands. Undo restores the previous walkway and lights.

## Version 2.5.5
- Lower the Stage 4 → Stage 5 guest-satisfaction goal from 85% to 80% for development/testing. Other goals and the final 90% Island Paradise completion target are unchanged.

Current version: 2.5.5.
