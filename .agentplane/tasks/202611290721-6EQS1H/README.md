---
id: "202611290721-6EQS1H"
title: "Connect interactive text frame insertion in Writer"
result_summary: "Connected interactive frame drawing, menu modifier insertion and native selected-table conversion with one history action."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on:
  - "202611290708-ZE0SVE"
tags:
  - "code"
  - "writer"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T07:21:50.505Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T07:31:45.518Z"
  updated_by: "CODER"
  note: "49 focused Writer tests, 4 Chromium scenarios, 2 resource tests, production build, ESLint, formatting, provenance, source tree, boundaries, size, JSDoc and routing passed. Detailed commands, upstream references and residual parity gaps are in Findings."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T07:32:00.307Z"
  updated_by: "EVALUATOR"
  note: "Writer interactive frame creation meets the approved native command, geometry and history contract."
  evaluated_sha: "271598c4c9f75ee8ad121c7e06d682d2595b8e71"
  blueprint_digest: "7551e19d8a4af097dcc6b408f9a07f007f7c7bd812640825b2b819154be77822"
  evidence_refs:
    - ".agentplane/tasks/202611290721-6EQS1H/README.md"
    - ".agentplane/tasks/202611290721-6EQS1H/quality/20261129-073200307-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290721-6EQS1H/quality/20261129-073200307-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290721-6EQS1H/quality/20261129-073200307-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290721-6EQS1H/blueprint/resolved-snapshot.json"
  findings:
    - "Final Chromium run covered drag preview, Escape, reverse draw, selection, modifier activation and Undo/Redo. Native tests cover the direct whole-table path and geometry."
commit:
  hash: "271598c4c9f75ee8ad121c7e06d682d2595b8e71"
  message: "🧩 6EQS1H code: Connect Writer interactive frame creation"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: 49 focused Writer tests, 4 Chromium scenarios, resource tests, production build, and static checks passed."
events:
  -
    type: "status"
    at: "2026-11-29T07:21:56.273Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-11-29T07:31:45.518Z"
    author: "CODER"
    state: "ok"
    note: "49 focused Writer tests, 4 Chromium scenarios, 2 resource tests, production build, ESLint, formatting, provenance, source tree, boundaries, size, JSDoc and routing passed. Detailed commands, upstream references and residual parity gaps are in Findings."
  -
    type: "status"
    at: "2026-11-29T07:34:04.112Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 49 focused Writer tests, 4 Chromium scenarios, resource tests, production build, and static checks passed."
doc_version: 3
doc_updated_at: "2026-11-29T07:34:04.113Z"
doc_updated_by: "CODER"
description: "Expose the pinned InsertFrameInteract menu placement and edit-window drawing mode. Connect native paragraph anchored rectangle placement, cancellation, modifier default and complete table selection through one Writer frame history action. Verify actual Chromium pointer gestures and targeted native tests."
sections:
  Summary: |-
    Connect interactive text frame insertion in Writer

    Expose the pinned InsertFrameInteract menu placement and edit-window drawing mode. Connect native paragraph anchored rectangle placement, cancellation, modifier default and complete table selection through one Writer frame history action. Verify actual Chromium pointer gestures and targeted native tests.
  Scope: |-
    - In scope: Expose the pinned InsertFrameInteract menu placement and edit-window drawing mode. Connect native paragraph anchored rectangle placement, cancellation, modifier default and complete table selection through one Writer frame history action. Verify actual Chromium pointer gestures and targeted native tests.
    - Out of scope: unrelated refactors not required for "Connect interactive text frame insertion in Writer".
  Plan: "Bind InsertFrameInteract in the generated Insert > Frame menu. Keep the transient mode in SwEditWin and browser rectangle/anchor conversion in the DOM edit-window adapter. Insert a native paragraph frame with the dragged size, position and parallel wrap, use the native centered default and selected-table branches, and verify cancellation and one history action through focused tests."
  Verify Steps: |-
    1. Use the original Insert > Frame menu to start frame drawing. Verify preview, reverse drag, cancellation and no document mutation until a rectangle is committed.
    2. Verify anchored geometry, modifier default, complete selected table conversion and original frame identity on Undo/Redo.
    3. Run scoped Writer and Chromium tests, build, resources and static checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T07:31:45.518Z — VERIFY — ok

    By: CODER

    Note: 49 focused Writer tests, 4 Chromium scenarios, 2 resource tests, production build, ESLint, formatting, provenance, source tree, boundaries, size, JSDoc and routing passed. Detailed commands, upstream references and residual parity gaps are in Findings.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T07:31:39.573Z, excerpt_hash=sha256:95dad9f5ccbe4803b89064055025da6356a8e7a2125079579e7daadfc0ab894c

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290721-6EQS1H/blueprint/resolved-snapshot.json
    - old_digest: 7551e19d8a4af097dcc6b408f9a07f007f7c7bd812640825b2b819154be77822
    - current_digest: 7551e19d8a4af097dcc6b408f9a07f007f7c7bd812640825b2b819154be77822
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290721-6EQS1H

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290721-6EQS1H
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
    ### Pinned source

    - `sw/sdi/swriter.sdi` and the Writer UNO command and menu resources supply the command name, typed `Columns` and `Modifier` arguments, and its placement.
    - `sw/source/uibase/shells/textsh.cxx:452–494` and `sw/source/uibase/uiview/view2.cxx:2492` define the edit-window mode, modifier rectangle, and complete table selection shortcut.
    - `sw/source/uibase/docvw/edtwin.cxx` owns the lifetime of frame insertion mode. `sw/source/core/frmedt/feshview.cxx:1896–2160` resolves the anchor from the draw rectangle and creates a minimum-sized, manually positioned native fly with parallel wrapping. The browser device projects DOM geometry into the same model coordinates and the existing native history action inserts and selects the frame.

    ### Residual gaps

    - The exposed menu uses one column. Native multiple-column frame attributes and page-anchor fallback require additional layout/model support. The browser anchor lookup uses mounted paragraph geometry. It does not reproduce the full layout-aware anchor search or HTML-specific reorientation. The draw path inserts an empty frame for a text selection; the whole-table path transfers the selected table.
    - No suspected upstream issue was identified. Full-suite verification is excluded by the goal's focused-test instruction.

    ### Verification evidence

    - Command: `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/shells/native-insert-frame-dialog.test.ts src/sw/source/uibase/shells/native-frame-content-history.test.ts src/sw/browser/editor/browser-writer-edit-window.test.ts src/sw/browser/presentation/WriterMenuBar.test.tsx src/sw/browser/presentation/native-menubar-chain.test.tsx src/sw/browser/presentation/native-menubar-document-key.test.tsx --maxWorkers 2`
    - Result: pass.
    - Evidence: 49 tests across 6 files.
    - Scope: frame geometry, selection, history, edit-window events and Writer menu routing.

    - Command: `npm run build -w @vite-office/office`
    - Result: pass.
    - Evidence: TypeScript check and Vite production bundle completed. Vite reported existing browser externalization and chunk size warnings.
    - Scope: native and browser build.

    - Command: `npx playwright test -c output/playwright/writer-inline-frame.config.ts apps/office/e2e/writer-frame-properties.spec.ts`
    - Result: pass.
    - Evidence: 4 Chromium scenarios.
    - Scope: frame properties, dialog insertion, whole-table floating frame, menu gesture, inert preview, Escape, reverse drag, modifier default, and Undo/Redo.

    - Command: `npm run check:writer-resources && npm run check:source-provenance && npm run check:source-tree && npm run check:dependencies && npm run check:file-size && npm run check:docs && node .agentplane/policy/check-routing.mjs && git diff --check`
    - Result: pass.
    - Evidence: 2 resource tests, 3311 runtime provenance entries, source paths, module boundaries, file sizes, documentation, routing and whitespace checked.
    - Scope: Writer resource generation and repository static contracts. The initial file-size check reported the resource generator at the cap; removing an extra blank line resolved it without changing the generated resource.

    - Command: `npx eslint apps/office/e2e/writer-frame-properties.spec.ts apps/office/src/framework/browser/presentation/{CommandMenuBar.tsx,command-surface.ts} apps/office/src/sw/browser/editor/{browser-writer-edit-window.ts,browser-writer-frame-creation.ts} apps/office/src/sw/browser/presentation/{writer-command-presentation.ts,writer-view.tsx} apps/office/src/sw/source/uibase/{docvw/edtwin.ts,frmdlg/frmmgr.ts,shells/native-insert-frame-dialog.test.ts,shells/textsh1-commands.ts,shells/textsh1.ts} scripts/generate-writer-ui-resources.ts`
    - Result: pass.
    - Evidence: no diagnostics.
    - Scope: touched TypeScript sources and tests.
id_source: "generated"
---
## Summary

Connect interactive text frame insertion in Writer

Expose the pinned InsertFrameInteract menu placement and edit-window drawing mode. Connect native paragraph anchored rectangle placement, cancellation, modifier default and complete table selection through one Writer frame history action. Verify actual Chromium pointer gestures and targeted native tests.

## Scope

- In scope: Expose the pinned InsertFrameInteract menu placement and edit-window drawing mode. Connect native paragraph anchored rectangle placement, cancellation, modifier default and complete table selection through one Writer frame history action. Verify actual Chromium pointer gestures and targeted native tests.
- Out of scope: unrelated refactors not required for "Connect interactive text frame insertion in Writer".

## Plan

Bind InsertFrameInteract in the generated Insert > Frame menu. Keep the transient mode in SwEditWin and browser rectangle/anchor conversion in the DOM edit-window adapter. Insert a native paragraph frame with the dragged size, position and parallel wrap, use the native centered default and selected-table branches, and verify cancellation and one history action through focused tests.

## Verify Steps

1. Use the original Insert > Frame menu to start frame drawing. Verify preview, reverse drag, cancellation and no document mutation until a rectangle is committed.
2. Verify anchored geometry, modifier default, complete selected table conversion and original frame identity on Undo/Redo.
3. Run scoped Writer and Chromium tests, build, resources and static checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T07:31:45.518Z — VERIFY — ok

By: CODER

Note: 49 focused Writer tests, 4 Chromium scenarios, 2 resource tests, production build, ESLint, formatting, provenance, source tree, boundaries, size, JSDoc and routing passed. Detailed commands, upstream references and residual parity gaps are in Findings.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T07:31:39.573Z, excerpt_hash=sha256:95dad9f5ccbe4803b89064055025da6356a8e7a2125079579e7daadfc0ab894c

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290721-6EQS1H/blueprint/resolved-snapshot.json
- old_digest: 7551e19d8a4af097dcc6b408f9a07f007f7c7bd812640825b2b819154be77822
- current_digest: 7551e19d8a4af097dcc6b408f9a07f007f7c7bd812640825b2b819154be77822
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290721-6EQS1H

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290721-6EQS1H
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

### Pinned source

- `sw/sdi/swriter.sdi` and the Writer UNO command and menu resources supply the command name, typed `Columns` and `Modifier` arguments, and its placement.
- `sw/source/uibase/shells/textsh.cxx:452–494` and `sw/source/uibase/uiview/view2.cxx:2492` define the edit-window mode, modifier rectangle, and complete table selection shortcut.
- `sw/source/uibase/docvw/edtwin.cxx` owns the lifetime of frame insertion mode. `sw/source/core/frmedt/feshview.cxx:1896–2160` resolves the anchor from the draw rectangle and creates a minimum-sized, manually positioned native fly with parallel wrapping. The browser device projects DOM geometry into the same model coordinates and the existing native history action inserts and selects the frame.

### Residual gaps

- The exposed menu uses one column. Native multiple-column frame attributes and page-anchor fallback require additional layout/model support. The browser anchor lookup uses mounted paragraph geometry. It does not reproduce the full layout-aware anchor search or HTML-specific reorientation. The draw path inserts an empty frame for a text selection; the whole-table path transfers the selected table.
- No suspected upstream issue was identified. Full-suite verification is excluded by the goal's focused-test instruction.

### Verification evidence

- Command: `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/shells/native-insert-frame-dialog.test.ts src/sw/source/uibase/shells/native-frame-content-history.test.ts src/sw/browser/editor/browser-writer-edit-window.test.ts src/sw/browser/presentation/WriterMenuBar.test.tsx src/sw/browser/presentation/native-menubar-chain.test.tsx src/sw/browser/presentation/native-menubar-document-key.test.tsx --maxWorkers 2`
- Result: pass.
- Evidence: 49 tests across 6 files.
- Scope: frame geometry, selection, history, edit-window events and Writer menu routing.

- Command: `npm run build -w @vite-office/office`
- Result: pass.
- Evidence: TypeScript check and Vite production bundle completed. Vite reported existing browser externalization and chunk size warnings.
- Scope: native and browser build.

- Command: `npx playwright test -c output/playwright/writer-inline-frame.config.ts apps/office/e2e/writer-frame-properties.spec.ts`
- Result: pass.
- Evidence: 4 Chromium scenarios.
- Scope: frame properties, dialog insertion, whole-table floating frame, menu gesture, inert preview, Escape, reverse drag, modifier default, and Undo/Redo.

- Command: `npm run check:writer-resources && npm run check:source-provenance && npm run check:source-tree && npm run check:dependencies && npm run check:file-size && npm run check:docs && node .agentplane/policy/check-routing.mjs && git diff --check`
- Result: pass.
- Evidence: 2 resource tests, 3311 runtime provenance entries, source paths, module boundaries, file sizes, documentation, routing and whitespace checked.
- Scope: Writer resource generation and repository static contracts. The initial file-size check reported the resource generator at the cap; removing an extra blank line resolved it without changing the generated resource.

- Command: `npx eslint apps/office/e2e/writer-frame-properties.spec.ts apps/office/src/framework/browser/presentation/{CommandMenuBar.tsx,command-surface.ts} apps/office/src/sw/browser/editor/{browser-writer-edit-window.ts,browser-writer-frame-creation.ts} apps/office/src/sw/browser/presentation/{writer-command-presentation.ts,writer-view.tsx} apps/office/src/sw/source/uibase/{docvw/edtwin.ts,frmdlg/frmmgr.ts,shells/native-insert-frame-dialog.test.ts,shells/textsh1-commands.ts,shells/textsh1.ts} scripts/generate-writer-ui-resources.ts`
- Result: pass.
- Evidence: no diagnostics.
- Scope: touched TypeScript sources and tests.
