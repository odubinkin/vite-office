---
id: "202612071603-M2GXK5"
title: "Connect Calc native insertion and link actions for block drops"
result_summary: "Connected original private block insertion and link transfer, retained CALC-1084 and CALC-1085, verified affected Calc, shared VCL and Writer behavior."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "ui"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-07T16:03:15.528Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-07T16:15:55.749Z"
  updated_by: "CODER"
  note: "149 Calc, one shared and 15 Writer tests passed across 23 affected suites; all scoped static and provenance checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-07T16:15:56.687Z"
  updated_by: "EVALUATOR"
  note: "Native Calc insertion and link drops verified."
  evaluated_sha: "58eca1a43f3d9e3b2b519e08e876d70e0c29778b"
  blueprint_digest: "94a06e019d599b6e098f8733458f08732f8fdf9d83498a492a3a0bdf2cb546fb"
  evidence_refs:
    - ".agentplane/tasks/202612071603-M2GXK5/README.md"
    - ".agentplane/tasks/202612071603-M2GXK5/quality/20261207-161556687-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612071603-M2GXK5/quality/20261207-161556687-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612071603-M2GXK5/quality/20261207-161556687-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612071603-M2GXK5/blueprint/resolved-snapshot.json"
    - "output/calc-next/drag-insert-related-tests.log"
    - "output/calc-next/drag-insert-shared-tests.log"
    - "output/calc-next/drag-insert-writer-tests.log"
    - "output/calc-next/drag-insert-provenance.log"
  findings:
    - "Actual grid exercises modifier preview and grouped shifts; LinkBlock creates absolute references for empty and populated cells, with native return boundaries and history. Affected shared VCL and Writer suites pass."
commit:
  hash: "58eca1a43f3d9e3b2b519e08e876d70e0c29778b"
  message: "✨ M2GXK5 calc: connect native insertion and link drops"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: native Calc Alt insertion, link transfer and history view behavior; 165 affected tests and all scoped static checks passed."
events:
  -
    type: "status"
    at: "2026-12-07T16:03:30.242Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-07T16:15:55.749Z"
    author: "CODER"
    state: "ok"
    note: "149 Calc, one shared and 15 Writer tests passed across 23 affected suites; all scoped static and provenance checks passed."
  -
    type: "status"
    at: "2026-12-07T16:19:24.773Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native Calc Alt insertion, link transfer and history view behavior; 165 affected tests and all scoped static checks passed."
doc_version: 3
doc_updated_at: "2026-12-07T16:19:24.774Z"
doc_updated_by: "CODER"
description: "Connect original same-worksheet insertion and link actions through native range transfer, bounded cell shifts and linked paste, including view and compound history behavior."
sections:
  Summary: |-
    Connect Calc native insertion and link actions for block drops

    Connect original same-worksheet insertion and link actions through native range transfer, bounded cell shifts and linked paste, including view and compound history behavior.
  Scope: |-
    - In scope: Connect original same-worksheet insertion and link actions through native range transfer, bounded cell shifts and linked paste, including view and compound history behavior.
    - Out of scope: unrelated refactors not required for "Connect Calc native insertion and link actions for block drops".
  Plan: "Complete same-worksheet private block drop modifiers using the existing native marked-source, cell shift and clip-paste owners. Port Alt insertion-mode selection, direction and overlap admission, source/destination and cursor correction around the original insertion and deletion sequence, and the original compound Move/Copy history. Connect the native LinkBlock path with absolute link creation through the existing paste operation and original overlap checks. Mirror original modifier release and pane drop-frame geometry in the browser. Complete the ordinary drag undo/redo view binding so the active cursor and marked area follow upstream history behavior. Exercise successful vertical/horizontal insert moves and copies, same-document link formulas, protected or conflicting drops, and one-step Undo/Redo. Record and preserve verified source edge cases. Stay inside the normal worksheet and existing cell transfer scope and run only affected tests, one worker."
  Verify Steps: |-
    1. Verify pinned AcceptPrivateDrop, DropTransferObj and LinkBlock geometry, mode direction and overlap admission, source/destination and cursor shifts, original error boundaries, and one compound action.
    2. Exercise the actual Calc grid for modifier changes, direction-aware frame, same-column and same-row moves in both directions, copy insertion, reference-valued link drops, and cancellation. Check original clipboard and structural reference owners plus Undo and Redo viewport MarkData and cursor behavior.
    3. Run only affected pointer, structural edit, block drag, clipboard, formula-reference, history and pane suites with one Vitest worker. Run typecheck, scoped ESLint and Prettier, resources, dependencies, source tree, file size, docs, whitespace and provenance.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-07T16:15:55.749Z — VERIFY — ok

    By: CODER

    Note: 149 Calc, one shared and 15 Writer tests passed across 23 affected suites; all scoped static and provenance checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T16:15:54.947Z, excerpt_hash=sha256:db632535e7452eb7517eea9904d1f09abf2113ca188b771d6e885d94895f98b5

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071603-M2GXK5/blueprint/resolved-snapshot.json
    - old_digest: 94a06e019d599b6e098f8733458f08732f8fdf9d83498a492a3a0bdf2cb546fb
    - current_digest: 94a06e019d599b6e098f8733458f08732f8fdf9d83498a492a3a0bdf2cb546fb
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612071603-M2GXK5

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612071603-M2GXK5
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
    - Command: from apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-block-drag,calc-pointer-selection,calc-pane-commands,calc-cell-shift-dialog,calc-paste-shift,calc-cell-clipboard,calc-filtered-clipboard,calc-merged-clipboard,calc-matrix-clipboard,calc-range-finder,calc-auto-fill,calc-page-break-drag}.test.tsx src/sc/source/ui/{operation/MoveBlockOperation,view/gridwin.drag-drop,view/paste-block}.test.ts src/sc/source/core/data/{document.reference-shift,column.structural,column.shift,clipboard-block,clipboard-undo-copy}.test.ts src/vcl/browser/use-window-tracking.test.tsx src/sw/browser/presentation/{use-ruler-tracking,writer-view-ruler-tracking}.test.tsx`.
      Result: 149 passed across 20 Calc suites. Calc project selection excluded shared/Writer targets. Coverage: Alt direction and toggle paint, accepted and rejected stripe moves, insertion-copy, absolute linked formulas in both populated and empty source cells, grouped Undo/Redo, protection, original partial-completion and link paste result, and Calc pointer/clipboard regressions. The pinned testCopyPasteAsLink source values and cross-sheet references pass through LinkBlock.
    - Commands: same environment, worker and reporter using `--config ../../output/calc-next/drag-insert-shared-vitest.config.ts src/vcl/browser/use-window-tracking.test.tsx` and then `--config ../../output/calc-next/drag-insert-writer-vitest.config.ts src/sw/browser/presentation/use-ruler-tracking.test.tsx src/sw/browser/presentation/writer-view-ruler-tracking.test.tsx`.
      Result: 1 shared and 15 Writer scenarios passed. Combined: 165 tests across 23 affected suites. The optional VCL modifier change callback leaves existing toolbar and ruler capture intact.
    - Commands: `npm run typecheck`, scoped ESLint and Prettier, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:source-tree`, `git diff --check`.
      Result: pass. Native resource check covers 520 generated commands.
    - Command: `node_modules/.bin/tsx output/calc-next/drag-insert-provenance.ts`.
      Result: pass. Evidence: 14 runtime and provenance modules, one capability, 44 resolved markers and zero semantic violations.
    - The first linked paste run had one exception during the history setup after cell writes. The admitted native ALL-as-Link flag now reaches the original paste history and a mounted test verifies complete undo/redo. Drop history no longer falls through to generic cursor reset. CALC-1084 and CALC-1085 retain original partial structural completion and the return value after a refused paste.
    - Scope: normal local worksheet block drop, browser Alt insertion and primary-modifier-plus-Shift link action, native clip/protection/history and formula ownership. Grouped/alternate sheets, desktop file URLs and external transfer, pivot/chart and drawing-object drops are separate. The full suite was excluded per user instruction.
id_source: "generated"
---
## Summary

Connect Calc native insertion and link actions for block drops

Connect original same-worksheet insertion and link actions through native range transfer, bounded cell shifts and linked paste, including view and compound history behavior.

## Scope

- In scope: Connect original same-worksheet insertion and link actions through native range transfer, bounded cell shifts and linked paste, including view and compound history behavior.
- Out of scope: unrelated refactors not required for "Connect Calc native insertion and link actions for block drops".

## Plan

Complete same-worksheet private block drop modifiers using the existing native marked-source, cell shift and clip-paste owners. Port Alt insertion-mode selection, direction and overlap admission, source/destination and cursor correction around the original insertion and deletion sequence, and the original compound Move/Copy history. Connect the native LinkBlock path with absolute link creation through the existing paste operation and original overlap checks. Mirror original modifier release and pane drop-frame geometry in the browser. Complete the ordinary drag undo/redo view binding so the active cursor and marked area follow upstream history behavior. Exercise successful vertical/horizontal insert moves and copies, same-document link formulas, protected or conflicting drops, and one-step Undo/Redo. Record and preserve verified source edge cases. Stay inside the normal worksheet and existing cell transfer scope and run only affected tests, one worker.

## Verify Steps

1. Verify pinned AcceptPrivateDrop, DropTransferObj and LinkBlock geometry, mode direction and overlap admission, source/destination and cursor shifts, original error boundaries, and one compound action.
2. Exercise the actual Calc grid for modifier changes, direction-aware frame, same-column and same-row moves in both directions, copy insertion, reference-valued link drops, and cancellation. Check original clipboard and structural reference owners plus Undo and Redo viewport MarkData and cursor behavior.
3. Run only affected pointer, structural edit, block drag, clipboard, formula-reference, history and pane suites with one Vitest worker. Run typecheck, scoped ESLint and Prettier, resources, dependencies, source tree, file size, docs, whitespace and provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-07T16:15:55.749Z — VERIFY — ok

By: CODER

Note: 149 Calc, one shared and 15 Writer tests passed across 23 affected suites; all scoped static and provenance checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T16:15:54.947Z, excerpt_hash=sha256:db632535e7452eb7517eea9904d1f09abf2113ca188b771d6e885d94895f98b5

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071603-M2GXK5/blueprint/resolved-snapshot.json
- old_digest: 94a06e019d599b6e098f8733458f08732f8fdf9d83498a492a3a0bdf2cb546fb
- current_digest: 94a06e019d599b6e098f8733458f08732f8fdf9d83498a492a3a0bdf2cb546fb
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612071603-M2GXK5

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612071603-M2GXK5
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

- Command: from apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-block-drag,calc-pointer-selection,calc-pane-commands,calc-cell-shift-dialog,calc-paste-shift,calc-cell-clipboard,calc-filtered-clipboard,calc-merged-clipboard,calc-matrix-clipboard,calc-range-finder,calc-auto-fill,calc-page-break-drag}.test.tsx src/sc/source/ui/{operation/MoveBlockOperation,view/gridwin.drag-drop,view/paste-block}.test.ts src/sc/source/core/data/{document.reference-shift,column.structural,column.shift,clipboard-block,clipboard-undo-copy}.test.ts src/vcl/browser/use-window-tracking.test.tsx src/sw/browser/presentation/{use-ruler-tracking,writer-view-ruler-tracking}.test.tsx`.
  Result: 149 passed across 20 Calc suites. Calc project selection excluded shared/Writer targets. Coverage: Alt direction and toggle paint, accepted and rejected stripe moves, insertion-copy, absolute linked formulas in both populated and empty source cells, grouped Undo/Redo, protection, original partial-completion and link paste result, and Calc pointer/clipboard regressions. The pinned testCopyPasteAsLink source values and cross-sheet references pass through LinkBlock.
- Commands: same environment, worker and reporter using `--config ../../output/calc-next/drag-insert-shared-vitest.config.ts src/vcl/browser/use-window-tracking.test.tsx` and then `--config ../../output/calc-next/drag-insert-writer-vitest.config.ts src/sw/browser/presentation/use-ruler-tracking.test.tsx src/sw/browser/presentation/writer-view-ruler-tracking.test.tsx`.
  Result: 1 shared and 15 Writer scenarios passed. Combined: 165 tests across 23 affected suites. The optional VCL modifier change callback leaves existing toolbar and ruler capture intact.
- Commands: `npm run typecheck`, scoped ESLint and Prettier, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:source-tree`, `git diff --check`.
  Result: pass. Native resource check covers 520 generated commands.
- Command: `node_modules/.bin/tsx output/calc-next/drag-insert-provenance.ts`.
  Result: pass. Evidence: 14 runtime and provenance modules, one capability, 44 resolved markers and zero semantic violations.
- The first linked paste run had one exception during the history setup after cell writes. The admitted native ALL-as-Link flag now reaches the original paste history and a mounted test verifies complete undo/redo. Drop history no longer falls through to generic cursor reset. CALC-1084 and CALC-1085 retain original partial structural completion and the return value after a refused paste.
- Scope: normal local worksheet block drop, browser Alt insertion and primary-modifier-plus-Shift link action, native clip/protection/history and formula ownership. Grouped/alternate sheets, desktop file URLs and external transfer, pivot/chart and drawing-object drops are separate. The full suite was excluded per user instruction.
