---
id: "202611290759-DTA224"
title: "Connect Writer frame page anchoring in dialogs and native command"
result_summary: "Connected the physical Page anchor in Writer Frame dialogs, direct slot, relation geometry, Navigator and deletion history."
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
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T07:59:22.583Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T08:16:28.486Z"
  updated_by: "CODER"
  note: "Passed 23 focused Writer tests, 7 Chromium frame scenarios on the final production bundle, 2 resource tests, lint, formatting, source provenance, module boundaries, JSDoc, file size and policy routing."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T08:16:42.867Z"
  updated_by: "EVALUATOR"
  note: "Writer uses the physical Page anchor throughout the supported text-frame controls and native command."
  evaluated_sha: "8fc223214d3c5e5e615f96f44adfbc6091ffad93"
  blueprint_digest: "42e3b3d8c46490b07351b929e2bbaa0a9d05d070fbf16183b686d9cbfae6281b"
  evidence_refs:
    - ".agentplane/tasks/202611290759-DTA224/README.md"
    - ".agentplane/tasks/202611290759-DTA224/quality/20261129-081642867-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290759-DTA224/quality/20261129-081642867-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290759-DTA224/quality/20261129-081642867-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290759-DTA224/blueprint/resolved-snapshot.json"
  findings:
    - "The final Chromium run verifies the Page relation controls, actual mounted frame editing and unchanged standard popup. Loaded native tests verify physical page context and deletion history."
commit:
  hash: "8fc223214d3c5e5e615f96f44adfbc6091ffad93"
  message: "🧩 DTA224 code: Connect frame Page anchor controls"
comments:
  -
    author: "CODER"
    body: "Start: connect the native physical page anchor in the Frame dialogs, direct dispatch and frame history."
  -
    author: "CODER"
    body: "Verified: 23 focused Writer tests, 7 Chromium scenarios and the final production build passed with scoped static checks."
events:
  -
    type: "status"
    at: "2026-11-29T07:59:42.456Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the native physical page anchor in the Frame dialogs, direct dispatch and frame history."
  -
    type: "verify"
    at: "2026-11-29T08:16:28.486Z"
    author: "CODER"
    state: "ok"
    note: "Passed 23 focused Writer tests, 7 Chromium frame scenarios on the final production bundle, 2 resource tests, lint, formatting, source provenance, module boundaries, JSDoc, file size and policy routing."
  -
    type: "status"
    at: "2026-11-29T08:18:14.131Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 23 focused Writer tests, 7 Chromium scenarios and the final production build passed with scoped static checks."
doc_version: 3
doc_updated_at: "2026-11-29T08:18:14.132Z"
doc_updated_by: "CODER"
description: "Complete the ordinary Writer native Frame page anchor choice, relation maps and page reference geometry. Use actual physical page context in Insert Frame and selected Properties, and expose the original direct SetAnchorToPage slot without adding a Writer popup menu item. Extend page-frame deletion admission and verify history and browser behavior."
sections:
  Summary: |-
    Connect Writer frame page anchoring in dialogs and native command

    Complete the ordinary Writer native Frame page anchor choice, relation maps and page reference geometry. Use actual physical page context in Insert Frame and selected Properties, and expose the original direct SetAnchorToPage slot without adding a Writer popup menu item. Extend page-frame deletion admission and verify history and browser behavior.
  Scope: |-
    - In scope: Complete the ordinary Writer native Frame page anchor choice, relation maps and page reference geometry. Use actual physical page context in Insert Frame and selected Properties, and expose the original direct SetAnchorToPage slot without adding a Writer popup menu item. Extend page-frame deletion admission and verify history and browser behavior.
    - Out of scope: unrelated refactors not required for "Connect Writer frame page anchoring in dialogs and native command".
  Plan: "Expose the upstream Page radio and page relation maps in the shared Frame Position and Size dialog. Preserve unchanged attributes and resolve new anchors from the physical page in the shell. Connect the standalone native command while preserving ordinary Writer context-menu placement, implement page margin and mirror reference geometry, and permit existing native removal of page-bound text frames. Verify using targeted shell, layout, resource and Chromium tests."
  Verify Steps: |-
    1. Verify new page-anchored insertion, selected-frame reanchoring through both the dialog and native command, current physical page resolution, no-op dialog edits, and one-step Undo/Redo.
    2. Verify the source page relations and mirroring, removal and restoration of a page-bound frame, and real browser Frame dialog controls. Confirm the ordinary Writer anchor menu keeps its pinned placement.
    3. Run focused Writer and Chromium tests, generated resources, production build and static checks. Full suite is excluded.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T08:16:28.486Z — VERIFY — ok

    By: CODER

    Note: Passed 23 focused Writer tests, 7 Chromium frame scenarios on the final production bundle, 2 resource tests, lint, formatting, source provenance, module boundaries, JSDoc, file size and policy routing.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T08:16:27.879Z, excerpt_hash=sha256:61090e0fdae5034fc031857b3482875e9997125297296e01bc89abf9a07e3ab7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290759-DTA224/blueprint/resolved-snapshot.json
    - old_digest: 42e3b3d8c46490b07351b929e2bbaa0a9d05d070fbf16183b686d9cbfae6281b
    - current_digest: 42e3b3d8c46490b07351b929e2bbaa0a9d05d070fbf16183b686d9cbfae6281b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290759-DTA224

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290759-DTA224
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
    ### Source mapping

    - `sw/uiconfig/swriter/ui/frmtypepage.ui` places the Page radio first in the Position and Size anchor group. `sw/source/ui/frmdlg/frmpage.cxx:160–220,1043–1060,1170–1190,2400–2421` supplies the original page maps and the FillItemSet physical-page rule. The browser controls show the native references and retain untouched stored relations.
    - `sw/source/core/frmedt/fews.cxx:344` resolves the physical page of the current layout frame. The device reads the mounted object's or cursor's physical page independently of virtual numbering. The direct slot follows `sw/source/uibase/shells/basesh.cxx:1429–1453`. The standard Writer anchor popup still follows `sw/uiconfig/swriter/popupmenu/anchor.xml`, which omits the direct page command.
    - `sw/source/core/objectpositioning/anchoredobjectposition.cxx:710–730,848–856` supplies the page margin widths and mirrored references.
    - The native page transition test carries the one-step anchor undo invariant of the upstream SetAnchorToPage regressions in `sw/qa/extras/uiwriter/uiwriter8.cxx:2167–2215` to the currently represented text fly. The browser scenario goes through the actual Frame dialog and Navigator.
    - Initial targeted verification caught a port defect in repeated page-frame deletion. The after-state index was decoded while the original fly section was still connected. Deletion now resolves its cursor from the pre-command logical state, then records the surviving point after detachment. The final native tests pass.
    - No suspected upstream defect was identified. The standard direct command is registered for represented text frames. Page-bound graphics and embedded objects remain outside this task, as do unrelated frame dialog controls.

    ### Verification evidence

    - Command: `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/shells/native-frame-properties-dialog.test.ts src/sw/source/uibase/shells/native-insert-frame-dialog.test.ts src/sw/source/uibase/shells/native-fly-anchor.test.ts src/sw/source/uibase/shells/native-frame-content-history.test.ts src/sw/source/core/objectpositioning/anchoredobjectposition.test.ts --maxWorkers 1`
    - Result: pass.
    - Evidence: 23 tests in 5 files.
    - Scope: physical cursor and fly page, native command state, insertion and edit history, page-frame deletion and redo, no-op properties and mirror geometry.

    - Command: `npm run check:writer-resources`
    - Result: pass.
    - Evidence: generated resource is fresh and 2 targeted resource tests passed.
    - Scope: direct native Page anchor command and unchanged Writer popup resource.

    - Command: `npm run build -w @vite-office/office`
    - Result: pass.
    - Scope: production bundle and TypeScript.

    - Command: `npx playwright test -c output/playwright/writer-inline-frame.config.ts apps/office/e2e/writer-frame-properties.spec.ts`
    - Result: pass.
    - Evidence: 7 Chromium frame scenarios.
    - Scope: native dialog controls, insertion and reanchoring, Navigator, context submenu placement, page frame layout and frame history.

    - Command: `npm run check:source-provenance && npm run check:dependencies && npm run check:docs && npm run check:file-size && node .agentplane/policy/check-routing.mjs && git diff --check`.
    - Result: pass.
    - Scope: source provenance, boundaries, JSDoc, authored file size, routing and whitespace. Scoped ESLint and Prettier passed. The full suite was excluded by the goal.
id_source: "generated"
---
## Summary

Connect Writer frame page anchoring in dialogs and native command

Complete the ordinary Writer native Frame page anchor choice, relation maps and page reference geometry. Use actual physical page context in Insert Frame and selected Properties, and expose the original direct SetAnchorToPage slot without adding a Writer popup menu item. Extend page-frame deletion admission and verify history and browser behavior.

## Scope

- In scope: Complete the ordinary Writer native Frame page anchor choice, relation maps and page reference geometry. Use actual physical page context in Insert Frame and selected Properties, and expose the original direct SetAnchorToPage slot without adding a Writer popup menu item. Extend page-frame deletion admission and verify history and browser behavior.
- Out of scope: unrelated refactors not required for "Connect Writer frame page anchoring in dialogs and native command".

## Plan

Expose the upstream Page radio and page relation maps in the shared Frame Position and Size dialog. Preserve unchanged attributes and resolve new anchors from the physical page in the shell. Connect the standalone native command while preserving ordinary Writer context-menu placement, implement page margin and mirror reference geometry, and permit existing native removal of page-bound text frames. Verify using targeted shell, layout, resource and Chromium tests.

## Verify Steps

1. Verify new page-anchored insertion, selected-frame reanchoring through both the dialog and native command, current physical page resolution, no-op dialog edits, and one-step Undo/Redo.
2. Verify the source page relations and mirroring, removal and restoration of a page-bound frame, and real browser Frame dialog controls. Confirm the ordinary Writer anchor menu keeps its pinned placement.
3. Run focused Writer and Chromium tests, generated resources, production build and static checks. Full suite is excluded.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T08:16:28.486Z — VERIFY — ok

By: CODER

Note: Passed 23 focused Writer tests, 7 Chromium frame scenarios on the final production bundle, 2 resource tests, lint, formatting, source provenance, module boundaries, JSDoc, file size and policy routing.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T08:16:27.879Z, excerpt_hash=sha256:61090e0fdae5034fc031857b3482875e9997125297296e01bc89abf9a07e3ab7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290759-DTA224/blueprint/resolved-snapshot.json
- old_digest: 42e3b3d8c46490b07351b929e2bbaa0a9d05d070fbf16183b686d9cbfae6281b
- current_digest: 42e3b3d8c46490b07351b929e2bbaa0a9d05d070fbf16183b686d9cbfae6281b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290759-DTA224

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290759-DTA224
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

### Source mapping

- `sw/uiconfig/swriter/ui/frmtypepage.ui` places the Page radio first in the Position and Size anchor group. `sw/source/ui/frmdlg/frmpage.cxx:160–220,1043–1060,1170–1190,2400–2421` supplies the original page maps and the FillItemSet physical-page rule. The browser controls show the native references and retain untouched stored relations.
- `sw/source/core/frmedt/fews.cxx:344` resolves the physical page of the current layout frame. The device reads the mounted object's or cursor's physical page independently of virtual numbering. The direct slot follows `sw/source/uibase/shells/basesh.cxx:1429–1453`. The standard Writer anchor popup still follows `sw/uiconfig/swriter/popupmenu/anchor.xml`, which omits the direct page command.
- `sw/source/core/objectpositioning/anchoredobjectposition.cxx:710–730,848–856` supplies the page margin widths and mirrored references.
- The native page transition test carries the one-step anchor undo invariant of the upstream SetAnchorToPage regressions in `sw/qa/extras/uiwriter/uiwriter8.cxx:2167–2215` to the currently represented text fly. The browser scenario goes through the actual Frame dialog and Navigator.
- Initial targeted verification caught a port defect in repeated page-frame deletion. The after-state index was decoded while the original fly section was still connected. Deletion now resolves its cursor from the pre-command logical state, then records the surviving point after detachment. The final native tests pass.
- No suspected upstream defect was identified. The standard direct command is registered for represented text frames. Page-bound graphics and embedded objects remain outside this task, as do unrelated frame dialog controls.

### Verification evidence

- Command: `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/shells/native-frame-properties-dialog.test.ts src/sw/source/uibase/shells/native-insert-frame-dialog.test.ts src/sw/source/uibase/shells/native-fly-anchor.test.ts src/sw/source/uibase/shells/native-frame-content-history.test.ts src/sw/source/core/objectpositioning/anchoredobjectposition.test.ts --maxWorkers 1`
- Result: pass.
- Evidence: 23 tests in 5 files.
- Scope: physical cursor and fly page, native command state, insertion and edit history, page-frame deletion and redo, no-op properties and mirror geometry.

- Command: `npm run check:writer-resources`
- Result: pass.
- Evidence: generated resource is fresh and 2 targeted resource tests passed.
- Scope: direct native Page anchor command and unchanged Writer popup resource.

- Command: `npm run build -w @vite-office/office`
- Result: pass.
- Scope: production bundle and TypeScript.

- Command: `npx playwright test -c output/playwright/writer-inline-frame.config.ts apps/office/e2e/writer-frame-properties.spec.ts`
- Result: pass.
- Evidence: 7 Chromium frame scenarios.
- Scope: native dialog controls, insertion and reanchoring, Navigator, context submenu placement, page frame layout and frame history.

- Command: `npm run check:source-provenance && npm run check:dependencies && npm run check:docs && npm run check:file-size && node .agentplane/policy/check-routing.mjs && git diff --check`.
- Result: pass.
- Scope: source provenance, boundaries, JSDoc, authored file size, routing and whitespace. Scoped ESLint and Prettier passed. The full suite was excluded by the goal.
