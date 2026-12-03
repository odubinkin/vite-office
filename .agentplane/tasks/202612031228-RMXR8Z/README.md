---
id: "202612031228-RMXR8Z"
title: "Connect Calc external area links to the Links dialog and Navigator"
result_summary: "Connected registered external data areas to Calc Edit Links and Navigator. Native unlink metadata history preserves destination values and serializes restored registrations."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on:
  - "202612031037-37DDVB"
tags:
  - "calc"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Run focused mounted Links and Navigator, area link ODS round trip and link history tests."
  - "Run office typecheck, scoped lint, formatting, JSDoc, module boundaries, file-size and provenance checks."
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T12:29:42.041Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-03T12:41:52.121Z"
  updated_by: "CODER"
  note: "20 affected Calc cases and all 48 boundary tests passed. Verified the native Links modal, selected clients and constructor state, unlink and history, Navigator range selection, preserved worksheet data, and ODS and Worker registrations. Typecheck, lint, size and provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-03T12:42:25.264Z"
  updated_by: "EVALUATOR"
  note: "The native Calc external area link registry is exposed through Edit Links, unlink history and Navigator."
  evaluated_sha: "96cecd258d24a0a34c54c9f4aa01f4418b3d29c4"
  blueprint_digest: "3a616789cbed82071c32de449e86cc24cec8769869863e5cd4dea18a12a89906"
  evidence_refs:
    - ".agentplane/tasks/202612031228-RMXR8Z/README.md"
    - ".agentplane/tasks/202612031228-RMXR8Z/quality/20261203-124225264-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612031228-RMXR8Z/quality/20261203-124225264-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612031228-RMXR8Z/quality/20261203-124225264-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612031228-RMXR8Z/blueprint/resolved-snapshot.json"
    - "output/calc-next/links-final-targeted.log"
    - "output/calc-next/links-boundary-tests.log"
    - "output/calc-next/links-provenance.log"
  findings:
    - "Mounted verification used the original loaded ODS area-link fixture and tested single and multi selection, cancellation, persistence and retained destination values."
commit:
  hash: "96cecd258d24a0a34c54c9f4aa01f4418b3d29c4"
  message: "✨ RMXR8Z calc: connect external area link management"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: 20 focused Calc cases, native ODS and Worker area registration, unlink history and Navigator, 48 module boundary tests, and static and provenance checks."
events:
  -
    type: "status"
    at: "2026-12-03T12:30:25.035Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-03T12:41:52.121Z"
    author: "CODER"
    state: "ok"
    note: "20 affected Calc cases and all 48 boundary tests passed. Verified the native Links modal, selected clients and constructor state, unlink and history, Navigator range selection, preserved worksheet data, and ODS and Worker registrations. Typecheck, lint, size and provenance passed."
  -
    type: "status"
    at: "2026-12-03T12:43:56.797Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 20 focused Calc cases, native ODS and Worker area registration, unlink history and Navigator, 48 module boundary tests, and static and provenance checks."
doc_version: 3
doc_updated_at: "2026-12-03T12:43:56.798Z"
doc_updated_by: "CODER"
description: "Expose the original Edit Links dialog for loaded native external range links, their source and selection state, break confirmation and native reversible metadata removal while preserving destination data. Show live area links in the Navigator using the existing document LinkManager."
sections:
  Summary: |-
    Connect Calc external area links to the Links dialog and Navigator

    Expose the original Edit Links dialog for loaded native external range links, their source and selection state, break confirmation and native reversible metadata removal while preserving destination data. Show live area links in the Navigator using the existing document LinkManager.
  Scope: |-
    - In scope: Expose the original Edit Links dialog for loaded native external range links, their source and selection state, break confirmation and native reversible metadata removal while preserving destination data. Show live area links in the Navigator using the existing document LinkManager.
    - Out of scope: unrelated refactors not required for "Connect Calc external area links to the Links dialog and Navigator".
  Plan: "Use the native SID_LINKS admission and CUI BaseLinksDialog list, selection, detail and confirmation structure for Calc's represented external area links. Add the Sfx2 file-source display and removal contracts where needed, route break through Calc area-link history and stream invalidation, and retain the linked data already in worksheet cells. Populate and navigate the original Navigator area-link category from the same manager. Wire viewport modal lifecycle and document identity, test ODS and Worker round trips and linked worksheet data. Refresh and Change Source depend on the native source-file refresh subsystem and are outside this registered-metadata task."
  Verify Steps: |-
    1. Check the actual Edit Links slot and loaded ODS area-link metadata through the mounted Calc workspace. Verify ordered rows, full source details, file-link manual state, repeated open/close, and the modal input gate.
    2. Verify single and multiple Break Link, cancellation, one native history action per link, unrelated cell data, Navigator destinations, and ODS and Worker persistence after mutation and undo.
    3. Run office typecheck, scoped format, ESLint, JSDoc, module boundary and authored-file size checks. Validate source and capability provenance against the pinned dialog, worksheet slot, Navigator and area-link undo sources.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-03T12:41:52.121Z — VERIFY — ok

    By: CODER

    Note: 20 affected Calc cases and all 48 boundary tests passed. Verified the native Links modal, selected clients and constructor state, unlink and history, Navigator range selection, preserved worksheet data, and ODS and Worker registrations. Typecheck, lint, size and provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T12:41:51.515Z, excerpt_hash=sha256:219b05fb4f73f76618ba21d2ef6cd0470858b254eb25dc5f4512631854313a35

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612031228-RMXR8Z/blueprint/resolved-snapshot.json
    - old_digest: 3a616789cbed82071c32de449e86cc24cec8769869863e5cd4dea18a12a89906
    - current_digest: 3a616789cbed82071c32de449e86cc24cec8769869863e5cd4dea18a12a89906
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612031228-RMXR8Z

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612031228-RMXR8Z
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-links.test.tsx src/sc/source/filter/xml/ods-area-links.test.ts src/sc/browser/presentation/calc-scenarios.test.tsx src/sc/browser/presentation/calc-functions-sidebar.test.tsx --maxWorkers=1 --testTimeout=90000 --reporter=verbose` from `apps/office`. Result pass. Evidence 20 cases covering loaded ODS link list, disabled automatic updates, keyboard multi-selection, canceled and confirmed unlink, undo and redo, preserved destination cells, Navigator destination selection, reopened ODS and detached Worker state, and existing Navigator and Sidebar behavior.
    - Command `npm run typecheck --workspace @vite-office/office -- --incremental` plus scoped ESLint, Prettier, JSDoc, authored file size checks and `git diff --check`. Result pass. Evidence 15 authored source paths and the source-backed CUI dependency declaration.
    - Command `npm run check:dependencies` and `node_modules/.bin/vitest run --config vitest.tooling.config.ts scripts/check-module-boundaries.test.ts --maxWorkers=1`. Result pass. Evidence the actual CUI to Sfx dependency from `cui/Library_cui.mk` passes the scanner and all 48 boundary cases.
    - Commands `node_modules/.bin/tsx output/calc-next/links-provenance.ts` and `node_modules/.bin/tsx output/calc-next/links-semantics.ts`. Result pass. Evidence 14 provenance modules and 29 resolved capability markers.
    - The dialog reads registered external data areas. Source refresh and replacement require the external file source and refresh implementation. Their controls are disabled in this slice.
id_source: "generated"
---
## Summary

Connect Calc external area links to the Links dialog and Navigator

Expose the original Edit Links dialog for loaded native external range links, their source and selection state, break confirmation and native reversible metadata removal while preserving destination data. Show live area links in the Navigator using the existing document LinkManager.

## Scope

- In scope: Expose the original Edit Links dialog for loaded native external range links, their source and selection state, break confirmation and native reversible metadata removal while preserving destination data. Show live area links in the Navigator using the existing document LinkManager.
- Out of scope: unrelated refactors not required for "Connect Calc external area links to the Links dialog and Navigator".

## Plan

Use the native SID_LINKS admission and CUI BaseLinksDialog list, selection, detail and confirmation structure for Calc's represented external area links. Add the Sfx2 file-source display and removal contracts where needed, route break through Calc area-link history and stream invalidation, and retain the linked data already in worksheet cells. Populate and navigate the original Navigator area-link category from the same manager. Wire viewport modal lifecycle and document identity, test ODS and Worker round trips and linked worksheet data. Refresh and Change Source depend on the native source-file refresh subsystem and are outside this registered-metadata task.

## Verify Steps

1. Check the actual Edit Links slot and loaded ODS area-link metadata through the mounted Calc workspace. Verify ordered rows, full source details, file-link manual state, repeated open/close, and the modal input gate.
2. Verify single and multiple Break Link, cancellation, one native history action per link, unrelated cell data, Navigator destinations, and ODS and Worker persistence after mutation and undo.
3. Run office typecheck, scoped format, ESLint, JSDoc, module boundary and authored-file size checks. Validate source and capability provenance against the pinned dialog, worksheet slot, Navigator and area-link undo sources.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-03T12:41:52.121Z — VERIFY — ok

By: CODER

Note: 20 affected Calc cases and all 48 boundary tests passed. Verified the native Links modal, selected clients and constructor state, unlink and history, Navigator range selection, preserved worksheet data, and ODS and Worker registrations. Typecheck, lint, size and provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T12:41:51.515Z, excerpt_hash=sha256:219b05fb4f73f76618ba21d2ef6cd0470858b254eb25dc5f4512631854313a35

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612031228-RMXR8Z/blueprint/resolved-snapshot.json
- old_digest: 3a616789cbed82071c32de449e86cc24cec8769869863e5cd4dea18a12a89906
- current_digest: 3a616789cbed82071c32de449e86cc24cec8769869863e5cd4dea18a12a89906
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612031228-RMXR8Z

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612031228-RMXR8Z
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-links.test.tsx src/sc/source/filter/xml/ods-area-links.test.ts src/sc/browser/presentation/calc-scenarios.test.tsx src/sc/browser/presentation/calc-functions-sidebar.test.tsx --maxWorkers=1 --testTimeout=90000 --reporter=verbose` from `apps/office`. Result pass. Evidence 20 cases covering loaded ODS link list, disabled automatic updates, keyboard multi-selection, canceled and confirmed unlink, undo and redo, preserved destination cells, Navigator destination selection, reopened ODS and detached Worker state, and existing Navigator and Sidebar behavior.
- Command `npm run typecheck --workspace @vite-office/office -- --incremental` plus scoped ESLint, Prettier, JSDoc, authored file size checks and `git diff --check`. Result pass. Evidence 15 authored source paths and the source-backed CUI dependency declaration.
- Command `npm run check:dependencies` and `node_modules/.bin/vitest run --config vitest.tooling.config.ts scripts/check-module-boundaries.test.ts --maxWorkers=1`. Result pass. Evidence the actual CUI to Sfx dependency from `cui/Library_cui.mk` passes the scanner and all 48 boundary cases.
- Commands `node_modules/.bin/tsx output/calc-next/links-provenance.ts` and `node_modules/.bin/tsx output/calc-next/links-semantics.ts`. Result pass. Evidence 14 provenance modules and 29 resolved capability markers.
- The dialog reads registered external data areas. Source refresh and replacement require the external file source and refresh implementation. Their controls are disabled in this slice.
