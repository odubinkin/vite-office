---
id: "202612071546-WN9WAT"
title: "Connect Calc native selected block drag, move and copy"
result_summary: "Connected same-sheet marked-range dragging, MoveBlock and reference-aware undo/redo; preserved CALC-1082 and CALC-1083."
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
  updated_at: "2026-12-07T15:47:01.610Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-07T16:00:45.009Z"
  updated_by: "CODER"
  note: "155 tests across 18 affected suites, including 56 final targeted checks; scoped static, resource and provenance validation passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-07T16:00:45.778Z"
  updated_by: "EVALUATOR"
  note: "Native Calc selected-block move and copy verified."
  evaluated_sha: "04589cd33ac9c7d66a32075c396552e704e8769d"
  blueprint_digest: "bb19c3dc692992625679dc96407af4c56a238787d797fd99822b00081d7bb438"
  evidence_refs:
    - ".agentplane/tasks/202612071546-WN9WAT/README.md"
    - ".agentplane/tasks/202612071546-WN9WAT/quality/20261207-160045778-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612071546-WN9WAT/quality/20261207-160045778-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612071546-WN9WAT/quality/20261207-160045778-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612071546-WN9WAT/blueprint/resolved-snapshot.json"
    - "output/calc-next/blockdrag-final-tests.log"
    - "output/calc-next/blockdrag-provenance.log"
  findings:
    - "Mounted drag and release preserve native source admission, destination marks and source-offset cursor; native clipboard update and Undo/Redo cover overlap, formulas, notes and failed target protection."
commit:
  hash: "04589cd33ac9c7d66a32075c396552e704e8769d"
  message: "✨ WN9WAT calc: connect native worksheet block drag"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: native Calc selected-block drag, movement and copy, 155 affected tests, static checks and scoped provenance."
events:
  -
    type: "status"
    at: "2026-12-07T15:47:16.633Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-07T16:00:45.009Z"
    author: "CODER"
    state: "ok"
    note: "155 tests across 18 affected suites, including 56 final targeted checks; scoped static, resource and provenance validation passed."
  -
    type: "status"
    at: "2026-12-07T16:02:33.500Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native Calc selected-block drag, movement and copy, 155 affected tests, static checks and scoped provenance."
doc_version: 3
doc_updated_at: "2026-12-07T16:02:33.501Z"
doc_updated_by: "CODER"
description: "Connect the source selection drag engine and worksheet drop feedback for local move and copy. Complete the needed MoveBlockOperation and ScUndoDragDrop owners including reference updates, overlap, filtered-row and protection behavior."
sections:
  Summary: |-
    Connect Calc native selected block drag, move and copy

    Connect the source selection drag engine and worksheet drop feedback for local move and copy. Complete the needed MoveBlockOperation and ScUndoDragDrop owners including reference updates, overlap, filtered-row and protection behavior.
  Scope: |-
    - In scope: Connect the source selection drag engine and worksheet drop feedback for local move and copy. Complete the needed MoveBlockOperation and ScUndoDragDrop owners including reference updates, overlap, filtered-row and protection behavior.
    - Out of scope: unrelated refactors not required for "Connect Calc native selected block drag, move and copy".
  Plan: "Connect original Calc simple marked block movement and duplication by dragging within the same worksheet. Preserve the selected starting cell's offset inside the marked rectangle, original selection-engine start and drop validation, copy versus move modifier, native drop rectangle, filtered row behavior, and final marks and cursor. Reuse the active worksheet and pane-aware pointer tracking. Port the needed MoveBlockOperation and ScUndoDragDrop contracts, preserving overlapping edits, native clipboard storage, formula reference updates, editability, and atomic history. Keep scope to local same-worksheet normal drag operations over the represented cell data. Desktop cross-document transfer, alternate sheet views, grouped sheets, chart/pivot-specific drops, link and Alt insertion drops are separate source branches. Preserve existing platform save, recovery, clipboard and other pointer behavior. Port applicable pinned MoveBlock regression cases and run affected tests on one worker with static and provenance checks."
  Verify Steps: |-
    1. Source-match selection admission, clicked-cell offset, destination clipping, move/copy eligibility, filtered and protected areas, drop feedback, cancellation and destination range selection. Exercise the mounted worksheet with ordinary selection, editing, fill markers and frozen panes.
    2. Port pinned native MoveBlock tests for overlapping move and relative and dependent formula references, verifying native clipboard transfer, rejection without partial updates, and one-step undo and redo. Verify source and destination data and marks through user-visible gestures.
    3. Run only related block move, pointer, pane, clipboard, structural formula and undo suites with one Vitest worker. Run typecheck, scoped ESLint and Prettier, source tree, resources, dependencies, file size, docs, whitespace and scoped provenance.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-07T16:00:45.009Z — VERIFY — ok

    By: CODER

    Note: 155 tests across 18 affected suites, including 56 final targeted checks; scoped static, resource and provenance validation passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T16:00:44.295Z, excerpt_hash=sha256:bdf51c4c8cf01946931775d63865d96d8646a04ec0263daae62a57511bb4e379

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071546-WN9WAT/blueprint/resolved-snapshot.json
    - old_digest: bb19c3dc692992625679dc96407af4c56a238787d797fd99822b00081d7bb438
    - current_digest: bb19c3dc692992625679dc96407af4c56a238787d797fd99822b00081d7bb438
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612071546-WN9WAT

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612071546-WN9WAT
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
    - Command: from apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/source/ui/operation/MoveBlockOperation.test.ts src/sc/browser/presentation/{calc-block-drag,calc-pointer-selection,calc-pane-commands,calc-range-finder,calc-auto-fill,calc-page-break-drag,calc-quick-sort,calc-database-repeat,calc-cell-clipboard,calc-filtered-clipboard,calc-merged-clipboard,calc-matrix-clipboard}.test.tsx src/sc/source/core/data/{clipboard-block,clipboard-reference,clipboard-undo-copy}.test.ts src/sc/source/ui/view/{paste-block,reference-input}.test.ts`.
      Result: 154 passed in 18 affected suites. Regression evidence includes copy-to-destination sort and repeat, reference and clipboard behavior, ordinary/RangeFinder/AutoFill/Page Break pointer precedence and merge/protection behavior.
    - Command: same Vitest configuration for `src/sc/source/ui/operation/MoveBlockOperation.test.ts src/sc/browser/presentation/{calc-block-drag,calc-pointer-selection,calc-pane-commands,calc-quick-sort}.test.tsx src/sc/source/ui/view/paste-block.test.ts`.
      Result: 56 passed in the final six suites. Combined latest count is 155 checks across 18 suites. Scope: original MoveBlockTo view contract, pointer wait and cancelled move, copy modifier, source offset, fixed panes, native undo/redo, and pinned overlap/notes and relative singleton formula regression ports.
    - Commands: `npm run typecheck`, scoped ESLint and Prettier, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:source-tree`, and `git diff --check`.
      Result: pass. Scope: changed production, documentation and tests. Native generated resource check covers 520 commands.
    - Command: `node_modules/.bin/tsx output/calc-next/blockdrag-provenance.ts`.
      Result: pass. Evidence: 14 runtime/provenance modules, one capability, 44 resolved markers and zero semantic violations.
    - CALC-1082 and CALC-1083 preserve the original full drag-admission footprint and one-row filtered source extent. Scope is ordinary same-worksheet move and copy of simple marked cell blocks. Insertion and link drops, alternate and grouped sheet views, drawing-object movement, cross-document/platform transfer, and chart and pivot-specific drops are independent source branches. The full suite was excluded per user instruction.
id_source: "generated"
---
## Summary

Connect Calc native selected block drag, move and copy

Connect the source selection drag engine and worksheet drop feedback for local move and copy. Complete the needed MoveBlockOperation and ScUndoDragDrop owners including reference updates, overlap, filtered-row and protection behavior.

## Scope

- In scope: Connect the source selection drag engine and worksheet drop feedback for local move and copy. Complete the needed MoveBlockOperation and ScUndoDragDrop owners including reference updates, overlap, filtered-row and protection behavior.
- Out of scope: unrelated refactors not required for "Connect Calc native selected block drag, move and copy".

## Plan

Connect original Calc simple marked block movement and duplication by dragging within the same worksheet. Preserve the selected starting cell's offset inside the marked rectangle, original selection-engine start and drop validation, copy versus move modifier, native drop rectangle, filtered row behavior, and final marks and cursor. Reuse the active worksheet and pane-aware pointer tracking. Port the needed MoveBlockOperation and ScUndoDragDrop contracts, preserving overlapping edits, native clipboard storage, formula reference updates, editability, and atomic history. Keep scope to local same-worksheet normal drag operations over the represented cell data. Desktop cross-document transfer, alternate sheet views, grouped sheets, chart/pivot-specific drops, link and Alt insertion drops are separate source branches. Preserve existing platform save, recovery, clipboard and other pointer behavior. Port applicable pinned MoveBlock regression cases and run affected tests on one worker with static and provenance checks.

## Verify Steps

1. Source-match selection admission, clicked-cell offset, destination clipping, move/copy eligibility, filtered and protected areas, drop feedback, cancellation and destination range selection. Exercise the mounted worksheet with ordinary selection, editing, fill markers and frozen panes.
2. Port pinned native MoveBlock tests for overlapping move and relative and dependent formula references, verifying native clipboard transfer, rejection without partial updates, and one-step undo and redo. Verify source and destination data and marks through user-visible gestures.
3. Run only related block move, pointer, pane, clipboard, structural formula and undo suites with one Vitest worker. Run typecheck, scoped ESLint and Prettier, source tree, resources, dependencies, file size, docs, whitespace and scoped provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-07T16:00:45.009Z — VERIFY — ok

By: CODER

Note: 155 tests across 18 affected suites, including 56 final targeted checks; scoped static, resource and provenance validation passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T16:00:44.295Z, excerpt_hash=sha256:bdf51c4c8cf01946931775d63865d96d8646a04ec0263daae62a57511bb4e379

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071546-WN9WAT/blueprint/resolved-snapshot.json
- old_digest: bb19c3dc692992625679dc96407af4c56a238787d797fd99822b00081d7bb438
- current_digest: bb19c3dc692992625679dc96407af4c56a238787d797fd99822b00081d7bb438
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612071546-WN9WAT

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612071546-WN9WAT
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

- Command: from apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/source/ui/operation/MoveBlockOperation.test.ts src/sc/browser/presentation/{calc-block-drag,calc-pointer-selection,calc-pane-commands,calc-range-finder,calc-auto-fill,calc-page-break-drag,calc-quick-sort,calc-database-repeat,calc-cell-clipboard,calc-filtered-clipboard,calc-merged-clipboard,calc-matrix-clipboard}.test.tsx src/sc/source/core/data/{clipboard-block,clipboard-reference,clipboard-undo-copy}.test.ts src/sc/source/ui/view/{paste-block,reference-input}.test.ts`.
  Result: 154 passed in 18 affected suites. Regression evidence includes copy-to-destination sort and repeat, reference and clipboard behavior, ordinary/RangeFinder/AutoFill/Page Break pointer precedence and merge/protection behavior.
- Command: same Vitest configuration for `src/sc/source/ui/operation/MoveBlockOperation.test.ts src/sc/browser/presentation/{calc-block-drag,calc-pointer-selection,calc-pane-commands,calc-quick-sort}.test.tsx src/sc/source/ui/view/paste-block.test.ts`.
  Result: 56 passed in the final six suites. Combined latest count is 155 checks across 18 suites. Scope: original MoveBlockTo view contract, pointer wait and cancelled move, copy modifier, source offset, fixed panes, native undo/redo, and pinned overlap/notes and relative singleton formula regression ports.
- Commands: `npm run typecheck`, scoped ESLint and Prettier, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:source-tree`, and `git diff --check`.
  Result: pass. Scope: changed production, documentation and tests. Native generated resource check covers 520 commands.
- Command: `node_modules/.bin/tsx output/calc-next/blockdrag-provenance.ts`.
  Result: pass. Evidence: 14 runtime/provenance modules, one capability, 44 resolved markers and zero semantic violations.
- CALC-1082 and CALC-1083 preserve the original full drag-admission footprint and one-row filtered source extent. Scope is ordinary same-worksheet move and copy of simple marked cell blocks. Insertion and link drops, alternate and grouped sheet views, drawing-object movement, cross-document/platform transfer, and chart and pivot-specific drops are independent source branches. The full suite was excluded per user instruction.
