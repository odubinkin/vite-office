---
id: "202611290735-0ST2HW"
title: "Complete Writer interactive frame text transfer and drawing modifiers"
result_summary: "Connected native selected-text transfer and cursor-based anchor restoration to interactive frame insertion, with Shift and Alt drawing geometry."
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
  updated_at: "2026-11-29T07:36:18.852Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T07:41:31.045Z"
  updated_by: "CODER"
  note: "Passed 19 focused Writer tests, all 4 Chromium frame tests, TypeScript and a production build, ESLint, Prettier, provenance, module boundaries, file size, JSDoc and policy routing. Findings record pinned source and WRITER-801."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T07:41:47.861Z"
  updated_by: "EVALUATOR"
  note: "Interactive insertion transfers supported Writer selections and follows the pinned draw geometry and undo contract."
  evaluated_sha: "858496ea4000ff61f8d3ceca0243cf9dc21bef12"
  blueprint_digest: "5ecb8a9be3d7b67ea0ff3dc95983ce875e585cd3d7a2fd5c81f65958f87d2263"
  evidence_refs:
    - ".agentplane/tasks/202611290735-0ST2HW/README.md"
    - ".agentplane/tasks/202611290735-0ST2HW/quality/20261129-074147861-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290735-0ST2HW/quality/20261129-074147861-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290735-0ST2HW/quality/20261129-074147861-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290735-0ST2HW/blueprint/resolved-snapshot.json"
  findings:
    - "Final Chromium verifies the actual Insert command, a stable source paragraph after transfer, one Undo/Redo, centered orthogonal preview and commit, and standard modifier dimensions."
commit:
  hash: "858496ea4000ff61f8d3ceca0243cf9dc21bef12"
  message: "🧩 0ST2HW code: Move text into interactive Writer frames"
comments:
  -
    author: "CODER"
    body: "Start: Wire the existing native Writer text transfer into interactive frame creation and match the pinned drawing gestures."
  -
    author: "CODER"
    body: "Verified: 19 focused Writer tests, 4 Chromium frame scenarios, production build and all scoped static checks passed."
events:
  -
    type: "status"
    at: "2026-11-29T07:36:23.732Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Wire the existing native Writer text transfer into interactive frame creation and match the pinned drawing gestures."
  -
    type: "verify"
    at: "2026-11-29T07:41:31.045Z"
    author: "CODER"
    state: "ok"
    note: "Passed 19 focused Writer tests, all 4 Chromium frame tests, TypeScript and a production build, ESLint, Prettier, provenance, module boundaries, file size, JSDoc and policy routing. Findings record pinned source and WRITER-801."
  -
    type: "status"
    at: "2026-11-29T07:42:55.444Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 19 focused Writer tests, 4 Chromium frame scenarios, production build and all scoped static checks passed."
doc_version: 3
doc_updated_at: "2026-11-29T07:42:55.445Z"
doc_updated_by: "CODER"
description: "Connect interactive frame creation to the existing native supported text selection move and one undo action. Match the pinned post-transfer anchor contract, Shift orthogonal and Alt centered draw gestures, including preview and commit. Verify focused shell and Chromium behavior."
sections:
  Summary: |-
    Complete Writer interactive frame text transfer and drawing modifiers

    Connect interactive frame creation to the existing native supported text selection move and one undo action. Match the pinned post-transfer anchor contract, Shift orthogonal and Alt centered draw gestures, including preview and commit. Verify focused shell and Chromium behavior.
  Scope: |-
    - In scope: Connect interactive frame creation to the existing native supported text selection move and one undo action. Match the pinned post-transfer anchor contract, Shift orthogonal and Alt centered draw gestures, including preview and commit. Verify focused shell and Chromium behavior.
    - Out of scope: unrelated refactors not required for "Complete Writer interactive frame text transfer and drawing modifiers".
  Plan: "Reuse the existing supported selection transfer and native frame insertion history for mouse and modifier insertion. Derive the post-transfer anchor from the original cursor location as in NewFlyFrame while preserving the draw offsets. Keep unsupported selection validation atomic. Translate the pinned Sdr create gesture modifiers in the browser drawing device and share normalized geometry between preview and commit."
  Verify Steps: |-
    1. Verify that a supported selected text fragment moves into the frame in one action with formatting, source selection restoration on Undo, and the same frame on Redo. Exercise the original cursor and drawn anchor in separate paragraphs when checking the post-transfer anchor.
    2. In Chromium exercise actual Insert > Frame menu selection retention, Shift square and Alt centered motion, preview and committed geometry, cancellation and Undo.
    3. Run only the touched Writer and Chromium tests, a production build, and formatting, lint and repository static checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T07:41:31.045Z — VERIFY — ok

    By: CODER

    Note: Passed 19 focused Writer tests, all 4 Chromium frame tests, TypeScript and a production build, ESLint, Prettier, provenance, module boundaries, file size, JSDoc and policy routing. Findings record pinned source and WRITER-801.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T07:41:30.373Z, excerpt_hash=sha256:9842cbf3566a0fd70feb9da24b11a709276d909aee0a3c4c5649bfee4254689b

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290735-0ST2HW/blueprint/resolved-snapshot.json
    - old_digest: 5ecb8a9be3d7b67ea0ff3dc95983ce875e585cd3d7a2fd5c81f65958f87d2263
    - current_digest: 5ecb8a9be3d7b67ea0ff3dc95983ce875e585cd3d7a2fd5c81f65958f87d2263
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290735-0ST2HW

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290735-0ST2HW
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

    - `sw/source/core/frmedt/feshview.cxx:1896–2160` derives the drawn rectangle's paragraph anchor and manual offsets, then calls `NewFlyFrame`.
    - `sw/source/core/frmedt/fefly1.cxx:782–938` records the original cursor position, transfers the selection through `MakeFlyAndMove`, resolves the final anchor at that position, and restores the manual orientation items. `sw/source/core/doc/doclay.cxx:342–453` supplies the text and table branches. The port uses the existing one-action Writer insertion/move history for the supported same-paragraph selection.
    - `sw/source/uibase/ribbar/drawbase.cxx:62–112,213–232` sets the centered creation flag on mouse-down and updates orthogonality on mouse movement. `svx/source/svdraw/svddrag.cxx:114–127` and `svdtrans.cxx:537–549` supply the centered rectangle and big-orthogonal geometry. Browser keyboard modifier events remain available to the draw gesture.
    - The post-transfer anchor and offset combination is documented under WRITER-801. No pinned automated scenario was found for the interactive selection or modifier path in the Writer and drawing QA sources. The new focused cases verify those contracts.

    ### Remaining parity

    - The native range mover currently supports a single text node. Multi-paragraph and multi-range transfers, partial table selections, and cut ranges containing marks or anchored objects require additional model support. Interactive insertion rejects unsupported selections before creating a fly.
    - The existing paragraph geometry adapter does not have native page fallback or full layout-aware anchor lookup. The source's small default object on a click remains outside this task's text-transfer and modifier gesture scope.

    ### Verification evidence

    - Command: `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/shells/native-insert-frame-dialog.test.ts src/sw/source/uibase/shells/native-frame-content-history.test.ts src/sw/browser/editor/browser-writer-edit-window.test.ts --maxWorkers 2`
    - Result: pass.
    - Evidence: 19 tests in 3 files.
    - Scope: same-paragraph text with formatting, independently placed rectangle, cursor anchor, unsupported range retention, native modifier insertion, frame history and edit window.

    - Command: `npm run build -w @vite-office/office`
    - Result: pass.
    - Scope: TypeScript and production bundle for the touched UI/core paths.

    - Command: `npx playwright test -c output/playwright/writer-inline-frame.config.ts apps/office/e2e/writer-frame-properties.spec.ts`
    - Result: pass.
    - Evidence: 4 Chromium scenarios.
    - Scope: real menu and frame editing, reverse drag, cancel, selected text transfer and Undo/Redo, centered orthogonal preview and release geometry, standard modifier rectangle. In the initial run the positional DOM locator selected the newly mounted frame paragraph instead of the source paragraph. The regression now tracks the original stable paragraph identity.

    - Command: `npm run check:source-provenance && npm run check:dependencies && npm run check:file-size && npm run check:docs && node .agentplane/policy/check-routing.mjs && git diff --check`
    - Result: pass.
    - Scope: provenance evidence, module boundaries, file size, documentation, routing and whitespace. ESLint and Prettier also passed for the touched TypeScript and registry JSON files.
id_source: "generated"
---
## Summary

Complete Writer interactive frame text transfer and drawing modifiers

Connect interactive frame creation to the existing native supported text selection move and one undo action. Match the pinned post-transfer anchor contract, Shift orthogonal and Alt centered draw gestures, including preview and commit. Verify focused shell and Chromium behavior.

## Scope

- In scope: Connect interactive frame creation to the existing native supported text selection move and one undo action. Match the pinned post-transfer anchor contract, Shift orthogonal and Alt centered draw gestures, including preview and commit. Verify focused shell and Chromium behavior.
- Out of scope: unrelated refactors not required for "Complete Writer interactive frame text transfer and drawing modifiers".

## Plan

Reuse the existing supported selection transfer and native frame insertion history for mouse and modifier insertion. Derive the post-transfer anchor from the original cursor location as in NewFlyFrame while preserving the draw offsets. Keep unsupported selection validation atomic. Translate the pinned Sdr create gesture modifiers in the browser drawing device and share normalized geometry between preview and commit.

## Verify Steps

1. Verify that a supported selected text fragment moves into the frame in one action with formatting, source selection restoration on Undo, and the same frame on Redo. Exercise the original cursor and drawn anchor in separate paragraphs when checking the post-transfer anchor.
2. In Chromium exercise actual Insert > Frame menu selection retention, Shift square and Alt centered motion, preview and committed geometry, cancellation and Undo.
3. Run only the touched Writer and Chromium tests, a production build, and formatting, lint and repository static checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T07:41:31.045Z — VERIFY — ok

By: CODER

Note: Passed 19 focused Writer tests, all 4 Chromium frame tests, TypeScript and a production build, ESLint, Prettier, provenance, module boundaries, file size, JSDoc and policy routing. Findings record pinned source and WRITER-801.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T07:41:30.373Z, excerpt_hash=sha256:9842cbf3566a0fd70feb9da24b11a709276d909aee0a3c4c5649bfee4254689b

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202611290735-0ST2HW/blueprint/resolved-snapshot.json
- old_digest: 5ecb8a9be3d7b67ea0ff3dc95983ce875e585cd3d7a2fd5c81f65958f87d2263
- current_digest: 5ecb8a9be3d7b67ea0ff3dc95983ce875e585cd3d7a2fd5c81f65958f87d2263
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290735-0ST2HW

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290735-0ST2HW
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

- `sw/source/core/frmedt/feshview.cxx:1896–2160` derives the drawn rectangle's paragraph anchor and manual offsets, then calls `NewFlyFrame`.
- `sw/source/core/frmedt/fefly1.cxx:782–938` records the original cursor position, transfers the selection through `MakeFlyAndMove`, resolves the final anchor at that position, and restores the manual orientation items. `sw/source/core/doc/doclay.cxx:342–453` supplies the text and table branches. The port uses the existing one-action Writer insertion/move history for the supported same-paragraph selection.
- `sw/source/uibase/ribbar/drawbase.cxx:62–112,213–232` sets the centered creation flag on mouse-down and updates orthogonality on mouse movement. `svx/source/svdraw/svddrag.cxx:114–127` and `svdtrans.cxx:537–549` supply the centered rectangle and big-orthogonal geometry. Browser keyboard modifier events remain available to the draw gesture.
- The post-transfer anchor and offset combination is documented under WRITER-801. No pinned automated scenario was found for the interactive selection or modifier path in the Writer and drawing QA sources. The new focused cases verify those contracts.

### Remaining parity

- The native range mover currently supports a single text node. Multi-paragraph and multi-range transfers, partial table selections, and cut ranges containing marks or anchored objects require additional model support. Interactive insertion rejects unsupported selections before creating a fly.
- The existing paragraph geometry adapter does not have native page fallback or full layout-aware anchor lookup. The source's small default object on a click remains outside this task's text-transfer and modifier gesture scope.

### Verification evidence

- Command: `npm run test:writer -w @vite-office/office -- src/sw/source/uibase/shells/native-insert-frame-dialog.test.ts src/sw/source/uibase/shells/native-frame-content-history.test.ts src/sw/browser/editor/browser-writer-edit-window.test.ts --maxWorkers 2`
- Result: pass.
- Evidence: 19 tests in 3 files.
- Scope: same-paragraph text with formatting, independently placed rectangle, cursor anchor, unsupported range retention, native modifier insertion, frame history and edit window.

- Command: `npm run build -w @vite-office/office`
- Result: pass.
- Scope: TypeScript and production bundle for the touched UI/core paths.

- Command: `npx playwright test -c output/playwright/writer-inline-frame.config.ts apps/office/e2e/writer-frame-properties.spec.ts`
- Result: pass.
- Evidence: 4 Chromium scenarios.
- Scope: real menu and frame editing, reverse drag, cancel, selected text transfer and Undo/Redo, centered orthogonal preview and release geometry, standard modifier rectangle. In the initial run the positional DOM locator selected the newly mounted frame paragraph instead of the source paragraph. The regression now tracks the original stable paragraph identity.

- Command: `npm run check:source-provenance && npm run check:dependencies && npm run check:file-size && npm run check:docs && node .agentplane/policy/check-routing.mjs && git diff --check`
- Result: pass.
- Scope: provenance evidence, module boundaries, file size, documentation, routing and whitespace. ESLint and Prettier also passed for the touched TypeScript and registry JSON files.
