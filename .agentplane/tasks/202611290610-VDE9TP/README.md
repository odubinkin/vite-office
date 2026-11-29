---
id: "202611290610-VDE9TP"
title: "Connect native Writer text frame properties and appearance"
result_summary: "Connected native selected text frame Properties, pooled position and appearance edits, one Undo/Redo transaction, and floating/inline paint and ODT retention."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
  - "writer"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T06:10:24.356Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T06:29:00.264Z"
  updated_by: "CODER"
  note: "17 targeted Writer cases, five Chromium cases, generated Writer resources, production build, and scoped static checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T06:29:01.391Z"
  updated_by: "EVALUATOR"
  note: "The native selected Frame Properties routes represented pooled geometry and appearance controls to one undoable edit."
  evaluated_sha: "c1bc6a90821c83a78a4deef80c5eba8f8bd23612"
  blueprint_digest: "6c4a10eb1a3e5bb0f78c8d00dcee7bc898a5266156b57c66e122970fd0ff85d8"
  evidence_refs:
    - ".agentplane/tasks/202611290610-VDE9TP/README.md"
    - ".agentplane/tasks/202611290610-VDE9TP/quality/20261129-062901391-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290610-VDE9TP/quality/20261129-062901391-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290610-VDE9TP/quality/20261129-062901391-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290610-VDE9TP/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-frame-properties.spec.ts"
    - "apps/office/src/sw/source/uibase/shells/native-frame-properties-dialog.test.ts"
  findings:
    - "Frame menu and context request identity, native ODT protection and shadow, border and fill paint after inline conversion, and parent protection are exercised."
commit:
  hash: "c1bc6a90821c83a78a4deef80c5eba8f8bd23612"
  message: "🧩 VDE9TP code: Connect native text frame properties and appearance"
comments:
  -
    author: "CODER"
    body: "Start: connect selected native Writer frame properties, item exchange and frame paint."
  -
    author: "CODER"
    body: "Verified: 17 focused Writer cases, five selected-frame and Anchor Chromium scenarios, ODT round trip, production build, resources and scoped static checks passed."
events:
  -
    type: "status"
    at: "2026-11-29T06:10:30.183Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect selected native Writer frame properties, item exchange and frame paint."
  -
    type: "verify"
    at: "2026-11-29T06:29:00.264Z"
    author: "CODER"
    state: "ok"
    note: "17 targeted Writer cases, five Chromium cases, generated Writer resources, production build, and scoped static checks passed."
  -
    type: "status"
    at: "2026-11-29T06:32:16.254Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 17 focused Writer cases, five selected-frame and Anchor Chromium scenarios, ODT round trip, production build, resources and scoped static checks passed."
doc_version: 3
doc_updated_at: "2026-11-29T06:32:16.255Z"
doc_updated_by: "CODER"
description: "Expose the represented native frame Position and Size, Options, Wrap, Borders, Area and Transparency controls through selected text-frame Properties, apply pooled item deltas atomically, and project native borders and fill on floating and inline text frames."
sections:
  Summary: |-
    Connect native Writer text frame properties and appearance

    Expose the represented native frame Position and Size, Options, Wrap, Borders, Area and Transparency controls through selected text-frame Properties, apply pooled item deltas atomically, and project native borders and fill on floating and inline text frames.
  Scope: |-
    - In scope: Expose the represented native frame Position and Size, Options, Wrap, Borders, Area and Transparency controls through selected text-frame Properties, apply pooled item deltas atomically, and project native borders and fill on floating and inline text frames.
    - Out of scope: unrelated refactors not required for "Connect native Writer text frame properties and appearance".
  Plan: "1. Add the upstream selected Frame Properties command and native tab controller for represented Position and Size, Options, Wrap, Borders, Area and Transparency. 2. Reuse pooled frame anchor and geometry state, wrap rules, shared border and fill pages, and submit one atomic format delta including changed anchors. 3. Project current native frame border, shadow, padding and fill for floating, inline and nested text frames. 4. Verify native item exchange, undo, and the visible selected-frame path in focused tests."
  Verify Steps: "Run targeted Writer frame shell, original Wrap, frame DOM paint, and related border/fill tab tests. Run focused Chromium for selected frame Properties, applied native changes and Undo. Run TypeScript production build, generated Writer resource checks, changed-file ESLint/Prettier, JSDoc, module boundaries, file size, source tree and provenance. No full suite."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T06:29:00.264Z — VERIFY — ok

    By: CODER

    Note: 17 targeted Writer cases, five Chromium cases, generated Writer resources, production build, and scoped static checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T06:28:58.421Z, excerpt_hash=sha256:95c5ff4630ac14901454a7ce310da4b051e1a465908e9512fcffe721e62bf9eb

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290610-VDE9TP/blueprint/resolved-snapshot.json
    - old_digest: 6c4a10eb1a3e5bb0f78c8d00dcee7bc898a5266156b57c66e122970fd0ff85d8
    - current_digest: 6c4a10eb1a3e5bb0f78c8d00dcee7bc898a5266156b57c66e122970fd0ff85d8
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290610-VDE9TP

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290610-VDE9TP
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

    - The pinned FrameDialog command appears in the frame context menu and Format > Frame and Object. It sends effective native format items through the existing Writer controller, keeps the actual selected frame across tab visits, and merges represented Position and Size, Options, Wrap, Borders, Area and Transparency deltas and any anchor conversion into one original format history action.
    - Browser fly paint uses the native box, padding, shadow, solid/bitmap background, transparency and writing direction. The background transparency applies to its own layer. Both floating and inline text-frame paint use the same attributes.
    - The frame ODF graphic style now applies and emits the original style:protect token list and original style:shadow conversion. Width, orientation, fill and anchor continue through their existing owners. The ODT acceptance test exercises size, protection, writing direction and shadow on the original inline frame after save and reopen.
    - Source reference covers SwFrameShell::Execute, SwFramePage::Reset/FillItemSet, SwFrameAddPage's text direction, SwFrameDlg tab order, and the frame protection/shadow property mapping. Native frame linking, unrepresented dialog pages, and desktop validation outside the represented geometry remain separate. No suspected upstream defect was found in these branches.

    ### Verification

    - Command: `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/shells/native-frame-properties-dialog.test.ts src/sw/source/uibase/shells/native-frame-wrap-dialog.test.ts src/sw/source/uibase/shells/native-fly-anchor.test.ts src/sw/browser/editor/native-text-frame-owner.test.tsx src/sw/source/filter/xml/odt-inline-text-frame.test.ts src/sw/source/filter/xml/odt-frame-anchor.test.ts src/sw/source/filter/xml/odt-frame-bitmap.test.ts src/sw/browser/presentation/WriterPageAreaDialog.test.tsx src/sw/browser/presentation/WriterPageBordersDialog.test.tsx --maxWorkers 2`. Result: pass. Evidence: 17 cases in 9 files. Scope: native item exchange, selected frame/anchor history, protection of ancestors, ODT reopen, original Wrap, and related border/fill owners.
    - Command: `./node_modules/.bin/playwright test --config output/playwright/writer-inline-frame.config.ts --project writer --workers 1 --timeout 50000 --output output/playwright/writer-frame-props-final-results writer-frame-properties.spec.ts writer-fly-anchor.spec.ts`. Result: pass. Evidence: five focused Chromium cases. Scope: original selected frame command entry points, size plus border/fill/transparency, one Undo/Redo, decoration after inline conversion, and existing anchored picture, inline text, and nested frame paths.
    - Commands: `npm run build -w @vite-office/office`, `npm run typecheck:tools`, `npm run check:writer-resources`, changed-file ESLint and Prettier, `npm run check:docs`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:source-tree`, `npm run check:source-provenance`, `node .agentplane/policy/check-routing.mjs`, and `git diff --check`. Result: pass. Scope: production build, generated resources, authored source quality, and provenance. Full suite omitted at the user's direction.
id_source: "generated"
---
## Summary

Connect native Writer text frame properties and appearance

Expose the represented native frame Position and Size, Options, Wrap, Borders, Area and Transparency controls through selected text-frame Properties, apply pooled item deltas atomically, and project native borders and fill on floating and inline text frames.

## Scope

- In scope: Expose the represented native frame Position and Size, Options, Wrap, Borders, Area and Transparency controls through selected text-frame Properties, apply pooled item deltas atomically, and project native borders and fill on floating and inline text frames.
- Out of scope: unrelated refactors not required for "Connect native Writer text frame properties and appearance".

## Plan

1. Add the upstream selected Frame Properties command and native tab controller for represented Position and Size, Options, Wrap, Borders, Area and Transparency. 2. Reuse pooled frame anchor and geometry state, wrap rules, shared border and fill pages, and submit one atomic format delta including changed anchors. 3. Project current native frame border, shadow, padding and fill for floating, inline and nested text frames. 4. Verify native item exchange, undo, and the visible selected-frame path in focused tests.

## Verify Steps

Run targeted Writer frame shell, original Wrap, frame DOM paint, and related border/fill tab tests. Run focused Chromium for selected frame Properties, applied native changes and Undo. Run TypeScript production build, generated Writer resource checks, changed-file ESLint/Prettier, JSDoc, module boundaries, file size, source tree and provenance. No full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T06:29:00.264Z — VERIFY — ok

By: CODER

Note: 17 targeted Writer cases, five Chromium cases, generated Writer resources, production build, and scoped static checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T06:28:58.421Z, excerpt_hash=sha256:95c5ff4630ac14901454a7ce310da4b051e1a465908e9512fcffe721e62bf9eb

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290610-VDE9TP/blueprint/resolved-snapshot.json
- old_digest: 6c4a10eb1a3e5bb0f78c8d00dcee7bc898a5266156b57c66e122970fd0ff85d8
- current_digest: 6c4a10eb1a3e5bb0f78c8d00dcee7bc898a5266156b57c66e122970fd0ff85d8
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290610-VDE9TP

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290610-VDE9TP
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

- The pinned FrameDialog command appears in the frame context menu and Format > Frame and Object. It sends effective native format items through the existing Writer controller, keeps the actual selected frame across tab visits, and merges represented Position and Size, Options, Wrap, Borders, Area and Transparency deltas and any anchor conversion into one original format history action.
- Browser fly paint uses the native box, padding, shadow, solid/bitmap background, transparency and writing direction. The background transparency applies to its own layer. Both floating and inline text-frame paint use the same attributes.
- The frame ODF graphic style now applies and emits the original style:protect token list and original style:shadow conversion. Width, orientation, fill and anchor continue through their existing owners. The ODT acceptance test exercises size, protection, writing direction and shadow on the original inline frame after save and reopen.
- Source reference covers SwFrameShell::Execute, SwFramePage::Reset/FillItemSet, SwFrameAddPage's text direction, SwFrameDlg tab order, and the frame protection/shadow property mapping. Native frame linking, unrepresented dialog pages, and desktop validation outside the represented geometry remain separate. No suspected upstream defect was found in these branches.

### Verification

- Command: `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/shells/native-frame-properties-dialog.test.ts src/sw/source/uibase/shells/native-frame-wrap-dialog.test.ts src/sw/source/uibase/shells/native-fly-anchor.test.ts src/sw/browser/editor/native-text-frame-owner.test.tsx src/sw/source/filter/xml/odt-inline-text-frame.test.ts src/sw/source/filter/xml/odt-frame-anchor.test.ts src/sw/source/filter/xml/odt-frame-bitmap.test.ts src/sw/browser/presentation/WriterPageAreaDialog.test.tsx src/sw/browser/presentation/WriterPageBordersDialog.test.tsx --maxWorkers 2`. Result: pass. Evidence: 17 cases in 9 files. Scope: native item exchange, selected frame/anchor history, protection of ancestors, ODT reopen, original Wrap, and related border/fill owners.
- Command: `./node_modules/.bin/playwright test --config output/playwright/writer-inline-frame.config.ts --project writer --workers 1 --timeout 50000 --output output/playwright/writer-frame-props-final-results writer-frame-properties.spec.ts writer-fly-anchor.spec.ts`. Result: pass. Evidence: five focused Chromium cases. Scope: original selected frame command entry points, size plus border/fill/transparency, one Undo/Redo, decoration after inline conversion, and existing anchored picture, inline text, and nested frame paths.
- Commands: `npm run build -w @vite-office/office`, `npm run typecheck:tools`, `npm run check:writer-resources`, changed-file ESLint and Prettier, `npm run check:docs`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:source-tree`, `npm run check:source-provenance`, `node .agentplane/policy/check-routing.mjs`, and `git diff --check`. Result: pass. Scope: production build, generated resources, authored source quality, and provenance. Full suite omitted at the user's direction.
