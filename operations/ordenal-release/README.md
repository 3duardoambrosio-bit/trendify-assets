# ORDENAL commercial release and dispatch

Current state: BLOCKED. No commercial sends or production release until the bilingual site and both receiver views pass.

Canonical email: operations/ordenal-email/renderer.mjs. Use the original HEIICM layout in ES/EN. Personalize content, not layout. Do not use independent HTML or a plain-text-only commercial message. Keep the plain-text alternative complete.

Before approving a release, execute verify.mjs from the repo root, test the real pages in desktop/mobile, inspect both received email layouts, check all capabilities, downloads, tools, contacts and language routes. Record actual evidence. Create an approved-manifest.json with SHA-256 of the actual deployed HTML for all 38 page URLs; state.release is the SHA-256 of that exact manifest file, state.approvedTemplate is the SHA-256 of renderer.mjs. Never manufacture approval values. A changed source or live destination invalidates its approval.

Before any prospect send, run prepare-dispatch.mjs with the personalized JSON input to prepareEmail on stdin. It fails closed if approvals, source hashes, or live destination hashes are missing or different. It returns a subject, complete plain-text and canonical HTML only; it does not send. Create a Gmail draft using those exact values, inspect recipient, links, and MIME; send only when authorized. Do not bypass a failed check. Confirm delivery separately; SENT is not proof of receipt.

The preflight is an application-level control, not a Gmail account permission or GitHub branch protection. Direct Gmail use can bypass it; the operating process must use it. No perpetual uptime or identical rendering across every email client is guaranteed. If a live check fails, stop commercial sending and preserve the last verified public version. Continue legitimate active recruiting responses independently.

Tests: node operations/ordenal-release/preflight.test.mjs
Static site gate: node operations/ordenal-release/verify.mjs
Preparation: node operations/ordenal-release/prepare-dispatch.mjs < message.json
