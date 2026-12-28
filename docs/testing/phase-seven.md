# Phase 7 · Performance and accessibility

## Using the changes

- Open **Help → Offline labs → Download labs** in a production build on HTTPS or localhost. Wait for **Ready offline** before leaving the network. Reopen the same site in the same browser profile. Choose **Remove download** in Help to clear the pack. A normal visit does not install a worker.
- The pack includes the app shell, all 90 lab modules, account interface code, styles, fonts and illustrations. It excludes API responses and personal data. Account restoration and synchronization need a connection. Starting offline opens a guest session. Export guest observations before refreshing or signing in.
- Use **Alt + Shift + F** to select the library search field. Tab through the lab header to the links for the simulation, parameters and observations. Inside a spin model, arrow keys rotate, **+** and **−** zoom and **Home** resets the camera. The existing sliders and buttons remain available.
- The account, dashboard and discovery pages load on demand. A failed page download offers a retry without a full refresh. Collapsed volume inspectors skip drawing until opened. Spinning models pause outside the viewport. Atomic Orbitals draws the original 1,000 samples onto one canvas inside the SVG, keeping the axes and orientation labels in SVG.

## Delivery and recovery

The build hashes the worker template and the list and contents of public files. The worker fetches eight files at a time without credentials. A failed fetch, a missing module rewritten to HTML or a cache write failure rejects installation and discards that release. An existing worker keeps serving its release until the updated pack has installed and all old tabs close. Open the site online periodically to receive updates. Browser storage eviction or clearing site data can require another download.

The worker serves only listed GET URLs and the site root. Hash navigation keeps lab routes local. It leaves the API and unrelated caches alone. Offline access can be tested with `npm run build` and `npm run preview`. The development server intentionally omits the download control.

## Measurements

Run `node scripts/phase-seven.mjs http://127.0.0.1:4173` against each production preview. Use the same machine without other test jobs. The script launches Chromium with a 390 × 844 viewport, reduced motion, 4× CPU slowdown, 100 ms latency, 5 Mbps down and 1 Mbps up.

The library timing runs from navigation to the filtered count after entering “Free Fall” in five fresh contexts. Encoded resource counts depend on which featured illustration loads. For the first three contexts the script also starts Atomic Orbitals, waits 500 ms and counts compass mutation batches for two seconds. These are camera updates. Display refresh and presented frames can differ.

| Metric | Phase 6 | Phase 7 |
| --- | ---: | ---: |
| Entry JavaScript, gzip bytes | 96,220 | 87,016 |
| Median navigation through first filtered result | 1,036 ms | 988 ms |
| Median camera updates per second | 27 | 57 |

The timing comparison used the same benchmark script on both previews, before the last Help copy and focus styling changes. The entry file sizes use the final builds. The small difference in search timing falls within the variation between runs. The camera improvement was consistent across the three samples.

## Additional local checks

A Chromium session downloaded the production pack, went offline, reloaded and opened the simulation panel for all 90 catalogue entries without page errors. In a separate local update test, an injected quota error during a cache write left the previous pack intact. A subsequent successful version waited for the first tab to close, removed the previous cache and opened Atomic Orbitals in a new offline tab.

These small samples describe local browser emulation. They do not establish physical phone performance, production hosting latency or an accessibility certification. Check real devices, screen readers, storage pressure and release upgrades before relying on offline access in a classroom.

[Browser tests](../../e2e/phase-seven.spec.ts) exercise offline reload, previously unopened labs, recording, reconnect, removal, failed page retry, navigation and camera controls. Failure injection for a missing module uses Chromium worker request interception. The [guest suite](../../e2e/session.spec.ts) checks default storage behavior.
