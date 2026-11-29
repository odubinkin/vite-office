---
id: "202611290542-ZSC50X"
title: "Connect Writer To Frame anchors for nested flies"
result_summary: "Connected the native To Frame command, nested browser layout and Navigator selection, format and leaf deletion history, ODT and Worker transport."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "writer"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T05:42:56.147Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T05:55:02.750Z"
  updated_by: "CODER"
  note: "Passed 56 targeted Writer tests, four Chromium Anchor scenarios, the production build, and static checks. The original nested frame and the later-created-parent graphic both survive ODT and Worker transport."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T05:55:03.329Z"
  updated_by: "EVALUATOR"
  note: "Writer supports native frame-bound selection, layout, history and durable ODT ownership."
  evaluated_sha: "a948fb07e74b519bb821dbb14089e232827fb726"
  blueprint_digest: "a2022527a1727a3d8304514c88db72c755c211733f4aaac38f42b47ed3775330"
  evidence_refs:
    - ".agentplane/tasks/202611290542-ZSC50X/README.md"
    - ".agentplane/tasks/202611290542-ZSC50X/quality/20261129-055503329-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290542-ZSC50X/quality/20261129-055503329-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290542-ZSC50X/quality/20261129-055503329-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290542-ZSC50X/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-fly-anchor.spec.ts"
    - "apps/office/src/sw/source/filter/xml/odt-frame-anchor.test.ts"
    - "apps/office/src/sw/source/core/objectpositioning/anchoredobjectposition.test.ts"
  findings:
    - "The parent fly section is the structural anchor. Native cycle checks, leaf deletion history, nested ODF export, Worker ordering and the original alignment condition have targeted regression coverage."
commit:
  hash: "a948fb07e74b519bb821dbb14089e232827fb726"
  message: "🧩 ZSC50X code: Connect Writer frame-bound anchors and retain them in ODT"
comments:
  -
    author: "CODER"
    body: "Start: connect the original To Frame command, nested frame layout and document transport."
  -
    author: "CODER"
    body: "Verified: 56 targeted Writer cases, four Chromium Anchor scenarios, ODT and Worker preservation, production build and static checks passed."
events:
  -
    type: "status"
    at: "2026-11-29T05:43:01.991Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the original To Frame command, nested frame layout and document transport."
  -
    type: "verify"
    at: "2026-11-29T05:55:02.750Z"
    author: "CODER"
    state: "ok"
    note: "Passed 56 targeted Writer tests, four Chromium Anchor scenarios, the production build, and static checks. The original nested frame and the later-created-parent graphic both survive ODT and Worker transport."
  -
    type: "status"
    at: "2026-11-29T05:56:29.768Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 56 targeted Writer cases, four Chromium Anchor scenarios, ODT and Worker preservation, production build and static checks passed."
doc_version: 3
doc_updated_at: "2026-11-29T05:56:29.769Z"
doc_updated_by: "CODER"
description: "Connect native FLY_AT_FLY menu state and selection geometry to nested text and graphic frame layout, preserve native ownership with Undo/Redo and through ODT and Worker transfer, and verify pinned LibreOffice fixtures and focused UI behavior."
sections:
  Summary: |-
    Connect Writer To Frame anchors for nested flies

    Connect native FLY_AT_FLY menu state and selection geometry to nested text and graphic frame layout, preserve native ownership with Undo/Redo and through ODT and Worker transfer, and verify pinned LibreOffice fixtures and focused UI behavior.
  Scope: |-
    - In scope: Connect native FLY_AT_FLY menu state and selection geometry to nested text and graphic frame layout, preserve native ownership with Undo/Redo and through ODT and Worker transfer, and verify pinned LibreOffice fixtures and focused UI behavior.
    - Out of scope: unrelated refactors not required for "Connect Writer To Frame anchors for nested flies".
  Plan: "1. Resolve the eligible containing fly with the original shell and browser layout hit test. Use the actual section start as the native anchor; reject incomplete and cyclic ownership. 2. Render native frame-bound text and graphic children against the parent frame, wiring selection, placement and history. 3. Connect ODT frame anchoring and Worker transport using existing native format and content ownership paths. 4. Verify pinned behavior and representative nested-frame fixtures through focused native and browser checks."
  Verify Steps: "Run targeted native fly-anchor, nested frame ownership and protection, ODT import/export and Worker transfer tests. Run focused Chromium Anchor commands for a selected nested object with Undo/Redo and regressions for existing modes. Run the workspace TypeScript and Vite build, changed-file ESLint and Prettier, file-size, module boundaries, source provenance, and JSDoc. Use targeted tests only."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T05:55:02.750Z — VERIFY — ok

    By: CODER

    Note: Passed 56 targeted Writer tests, four Chromium Anchor scenarios, the production build, and static checks. The original nested frame and the later-created-parent graphic both survive ODT and Worker transport.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T05:55:01.770Z, excerpt_hash=sha256:3b8ae585f63b4c1f967c514b9096fa44c2ae8ecba8ac51d66db23ff05ba20330

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290542-ZSC50X/blueprint/resolved-snapshot.json
    - old_digest: a2022527a1727a3d8304514c88db72c755c211733f4aaac38f42b47ed3775330
    - current_digest: a2022527a1727a3d8304514c88db72c755c211733f4aaac38f42b47ed3775330
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290542-ZSC50X

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290542-ZSC50X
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
    ### Implementation

    - The Anchor controller admits To Frame when the painted origin resolves to a writable containing fly. The selected native format changes to a section-start anchor, with cycle checks and original attribute history. Navigator retains frame and graphic identity for structural anchors.
    - Browser text and raster children use their parent’s mounted fly box. The frame-bound vertical alignment branch preserves the pinned conjunction and is recorded in the Writer suspected issues register as WRITER-800.
    - ODF reads and writes direct frame-bound draw:frame children of a draw:text-box. Worker transport records the parent section separately from text offsets and visits parents before children even when a later-created fly becomes the anchor.
    - Deletion and Undo retain an admitted leaf frame and its section anchor. Existing deletion admission continues to guard parent sections with dependants.
    - The nested text fixture comes from the pinned SwUiWriterTest11::testTdf169651. This slice covers the original nested section, native Anchor dispatch, selection, layout, and ODT transport. The upstream unfloat command has a separate scope.

    ### Verification

    - Command: `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/shells/native-fly-anchor.test.ts src/sw/source/filter/xml/odt-frame-anchor.test.ts src/sw/source/filter/xml/odt-inline-text-frame.test.ts src/sw/source/filter/xml/odt-inline-graphics.test.ts src/sw/source/filter/xml/odt-frame-bitmap.test.ts src/sw/source/core/layout/native-text-frame-owner.test.ts src/sw/source/core/objectpositioning/anchoredobjectposition.test.ts src/sw/source/core/txtnode/atrflyin.test.ts src/sw/browser/editor/native-text-frame-owner.test.tsx src/sw/browser/editor/browser-writer-edit-window.test.ts --maxWorkers 2`. Result: pass. Evidence: 40 tests in 10 files. Scope: native anchor and leaf history, fixed-size/through-wrap alignment, ODT and Worker ownership of the upstream text fixture and a graphic attached to a later-created parent, existing inline and frame behavior.
    - Command: `npm run test:writer -w @vite-office/office -- src/sw/browser/presentation/WriterNavigator.test.tsx src/sw/browser/presentation/WriterNavigatorFields.test.tsx --maxWorkers 1`. Result: pass. Evidence: 16 tests in two files. Scope: existing Navigator behavior.
    - Command: `./node_modules/.bin/playwright test --config output/playwright/writer-inline-frame.config.ts --project writer --workers 1 --timeout 45000 --output output/playwright/writer-to-frame-results writer-fly-anchor.spec.ts`. Result: pass. Evidence: all four Chromium scenarios. Scope: nested frame import and painting, Navigator selection, original menu radio state, conversion from and to the parent frame, Undo/Redo and prior inline object behavior.
    - Commands: `npm run build -w @vite-office/office`, `npm run typecheck:tools`, changed-file ESLint and Prettier, `npm run check:docs`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:source-tree`, `npm run check:source-provenance`, `node .agentplane/policy/check-routing.mjs`, and `git diff --check`. Result: pass. Scope: build, authored-source checks, module boundaries and provenance. No full test run per the user’s test budget.
id_source: "generated"
---
## Summary

Connect Writer To Frame anchors for nested flies

Connect native FLY_AT_FLY menu state and selection geometry to nested text and graphic frame layout, preserve native ownership with Undo/Redo and through ODT and Worker transfer, and verify pinned LibreOffice fixtures and focused UI behavior.

## Scope

- In scope: Connect native FLY_AT_FLY menu state and selection geometry to nested text and graphic frame layout, preserve native ownership with Undo/Redo and through ODT and Worker transfer, and verify pinned LibreOffice fixtures and focused UI behavior.
- Out of scope: unrelated refactors not required for "Connect Writer To Frame anchors for nested flies".

## Plan

1. Resolve the eligible containing fly with the original shell and browser layout hit test. Use the actual section start as the native anchor; reject incomplete and cyclic ownership. 2. Render native frame-bound text and graphic children against the parent frame, wiring selection, placement and history. 3. Connect ODT frame anchoring and Worker transport using existing native format and content ownership paths. 4. Verify pinned behavior and representative nested-frame fixtures through focused native and browser checks.

## Verify Steps

Run targeted native fly-anchor, nested frame ownership and protection, ODT import/export and Worker transfer tests. Run focused Chromium Anchor commands for a selected nested object with Undo/Redo and regressions for existing modes. Run the workspace TypeScript and Vite build, changed-file ESLint and Prettier, file-size, module boundaries, source provenance, and JSDoc. Use targeted tests only.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T05:55:02.750Z — VERIFY — ok

By: CODER

Note: Passed 56 targeted Writer tests, four Chromium Anchor scenarios, the production build, and static checks. The original nested frame and the later-created-parent graphic both survive ODT and Worker transport.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T05:55:01.770Z, excerpt_hash=sha256:3b8ae585f63b4c1f967c514b9096fa44c2ae8ecba8ac51d66db23ff05ba20330

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290542-ZSC50X/blueprint/resolved-snapshot.json
- old_digest: a2022527a1727a3d8304514c88db72c755c211733f4aaac38f42b47ed3775330
- current_digest: a2022527a1727a3d8304514c88db72c755c211733f4aaac38f42b47ed3775330
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290542-ZSC50X

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290542-ZSC50X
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

### Implementation

- The Anchor controller admits To Frame when the painted origin resolves to a writable containing fly. The selected native format changes to a section-start anchor, with cycle checks and original attribute history. Navigator retains frame and graphic identity for structural anchors.
- Browser text and raster children use their parent’s mounted fly box. The frame-bound vertical alignment branch preserves the pinned conjunction and is recorded in the Writer suspected issues register as WRITER-800.
- ODF reads and writes direct frame-bound draw:frame children of a draw:text-box. Worker transport records the parent section separately from text offsets and visits parents before children even when a later-created fly becomes the anchor.
- Deletion and Undo retain an admitted leaf frame and its section anchor. Existing deletion admission continues to guard parent sections with dependants.
- The nested text fixture comes from the pinned SwUiWriterTest11::testTdf169651. This slice covers the original nested section, native Anchor dispatch, selection, layout, and ODT transport. The upstream unfloat command has a separate scope.

### Verification

- Command: `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/shells/native-fly-anchor.test.ts src/sw/source/filter/xml/odt-frame-anchor.test.ts src/sw/source/filter/xml/odt-inline-text-frame.test.ts src/sw/source/filter/xml/odt-inline-graphics.test.ts src/sw/source/filter/xml/odt-frame-bitmap.test.ts src/sw/source/core/layout/native-text-frame-owner.test.ts src/sw/source/core/objectpositioning/anchoredobjectposition.test.ts src/sw/source/core/txtnode/atrflyin.test.ts src/sw/browser/editor/native-text-frame-owner.test.tsx src/sw/browser/editor/browser-writer-edit-window.test.ts --maxWorkers 2`. Result: pass. Evidence: 40 tests in 10 files. Scope: native anchor and leaf history, fixed-size/through-wrap alignment, ODT and Worker ownership of the upstream text fixture and a graphic attached to a later-created parent, existing inline and frame behavior.
- Command: `npm run test:writer -w @vite-office/office -- src/sw/browser/presentation/WriterNavigator.test.tsx src/sw/browser/presentation/WriterNavigatorFields.test.tsx --maxWorkers 1`. Result: pass. Evidence: 16 tests in two files. Scope: existing Navigator behavior.
- Command: `./node_modules/.bin/playwright test --config output/playwright/writer-inline-frame.config.ts --project writer --workers 1 --timeout 45000 --output output/playwright/writer-to-frame-results writer-fly-anchor.spec.ts`. Result: pass. Evidence: all four Chromium scenarios. Scope: nested frame import and painting, Navigator selection, original menu radio state, conversion from and to the parent frame, Undo/Redo and prior inline object behavior.
- Commands: `npm run build -w @vite-office/office`, `npm run typecheck:tools`, changed-file ESLint and Prettier, `npm run check:docs`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:source-tree`, `npm run check:source-provenance`, `node .agentplane/policy/check-routing.mjs`, and `git diff --check`. Result: pass. Scope: build, authored-source checks, module boundaries and provenance. No full test run per the user’s test budget.
