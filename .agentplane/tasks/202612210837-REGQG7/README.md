---
id: "202612210837-REGQG7"
title: "Align Calc grid cursor movement and range selection with upstream"
result_summary: "Aligned Calc scrolling with keyboard selection, cursor jumps and protected sheet admission."
status: "DONE"
priority: "high"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-21T08:37:24.135Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T08:46:29.345Z"
  updated_by: "CODER"
  note: "Verified 308efad6a with 55 focused Vitest and 6 Chrome cases, types, scoped lint, registry markers and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T08:46:29.845Z"
  updated_by: "EVALUATOR"
  note: "Viewport follows Calc moving range boundaries and command-specific jumps."
  evaluated_sha: "308efad6a21246fccb29f5ab4f8d40b0f28f0d6e"
  blueprint_digest: "b7baf6562c79cfeaa30dd0fbb5b4826b63479f5b6cbe72658d02a97a00113b60"
  evidence_refs:
    - ".agentplane/tasks/202612210837-REGQG7/README.md"
    - ".agentplane/tasks/202612210837-REGQG7/quality/20261221-084629845-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612210837-REGQG7/quality/20261221-084629845-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612210837-REGQG7/quality/20261221-084629845-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612210837-REGQG7/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/cell-selection.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx"
  findings:
    - "Reproduced incorrect first visible row and verified the corrected pane and actual browser geometry."
commit:
  hash: "308efad6a21246fccb29f5ab4f8d40b0f28f0d6e"
  message: "🐛 REGQG7 code: follow Calc keyboard selection edges and align cursor jumps with upstream"
comments:
  -
    author: "CODER"
    body: "Start: Trace the connected Calc cursor paths against native Calc and verify keyboard movement and range edges with focused regressions."
  -
    author: "CODER"
    body: "Verified: Calc keyboard navigation keeps moving block edges visible, follows native jump and page alignment and respects pane boundaries."
events:
  -
    type: "status"
    at: "2026-12-21T08:37:24.501Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Trace the connected Calc cursor paths against native Calc and verify keyboard movement and range edges with focused regressions."
  -
    type: "verify"
    at: "2026-12-21T08:46:29.345Z"
    author: "CODER"
    state: "ok"
    note: "Verified 308efad6a with 55 focused Vitest and 6 Chrome cases, types, scoped lint, registry markers and whitespace checks."
  -
    type: "status"
    at: "2026-12-21T08:47:48.234Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc keyboard navigation keeps moving block edges visible, follows native jump and page alignment and respects pane boundaries."
doc_version: 3
doc_updated_at: "2026-12-21T08:47:48.235Z"
doc_updated_by: "CODER"
description: "Audit already connected Calc keyboard navigation and selection against vendored Calc. Reproduce and fix discrepancies, including range and sheet edges. No dialogs or file behavior changes."
sections:
  Summary: |-
    Align Calc grid cursor movement and range selection with upstream

    Audit already connected Calc keyboard navigation and selection against vendored Calc. Reproduce and fix discrepancies, including range and sheet edges. No dialogs or file behavior changes.
  Scope: |-
    - In scope: Audit already connected Calc keyboard navigation and selection against vendored Calc. Reproduce and fix discrepancies, including range and sheet edges. No dialogs or file behavior changes.
    - Out of scope: unrelated refactors not required for "Align Calc grid cursor movement and range selection with upstream".
  Plan: "Compare connected Calc navigation commands and selection edges with native Calc, reproduce defects, repair the existing paths and verify with focused tests."
  Verify Steps: |-
    1. Trace Calc grid navigation in vendored view and document code.
    2. Run focused Calc unit and browser checks for affected cursor and range operations, including boundaries.
    3. Check office types, scoped lint and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T08:46:29.345Z — VERIFY — ok

    By: CODER

    Note: Verified 308efad6a with 55 focused Vitest and 6 Chrome cases, types, scoped lint, registry markers and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T08:46:28.699Z, excerpt_hash=sha256:5f749bbcfbd32b752cf73e6ffd7f2503bb3344f443db28e547715ddaee1dff11

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612210837-REGQG7/blueprint/resolved-snapshot.json
    - old_digest: b7baf6562c79cfeaa30dd0fbb5b4826b63479f5b6cbe72658d02a97a00113b60
    - current_digest: b7baf6562c79cfeaa30dd0fbb5b4826b63479f5b6cbe72658d02a97a00113b60
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612210837-REGQG7

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612210837-REGQG7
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
    Compared cellsh4.cxx ExecuteCursor and ExecutePage, tabview2.cxx ExpandBlock and GetAreaMoveEndPosition, tabview3.cxx AlignToCursor and MoveCursorRel, viewdata.cxx GetMergeSizePixel and table1.cxx FindAreaPos in the pinned reference. Shift movement previously left firstRow at 0 instead of 3. A jump to A31 showed firstRow 27 instead of 28. Fixed both, plus blocked cursor requests on fully protected sheets. Updated source markers to reflect the shared follow path without changing registry status.

    Command: npm run test:calc -- calc-page-cursor.test.tsx calc-input-traversal.test.tsx calc-cursor-commands.test.tsx calc-selection-mode.test.tsx calc-cell-selection.test.tsx calc-pane-commands.test.tsx tabview2-protection.test.ts table1.cursor.test.ts (apps/office)
    Result: pass. Evidence: 55 tests passed in eight files. Scope: cursor and selection movement, whole-axis marks, data jumps, sheet limits, protection and pane changes.
    Command: node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list calc/cell-selection.spec --workers=1 calc/xlsx-frozen-grid.spec calc/xlsx-split-grid.spec
    Result: pass. Evidence: 6 scenarios on a fresh Vite build with a temporary installed Chrome channel override. Scope: keyboard selection through row 1048576, return to B2's neighbor, split and frozen panes, and row and column selection on desktop and mobile.
    Command: npm run typecheck and ../../node_modules/.bin/eslint ${=files} --max-warnings 0 in apps/office with files from git diff --name-only --relative, git diff --cached --check
    Result: pass. Evidence: no errors. Also checked 53 changed-record source markers and local symbol references against files. Scope: app types, changed TS/TSX files, Calc navigation records and whitespace.
    Only targeted tests. Dialog positioning and file behavior remain outside this change.
id_source: "generated"
---
## Summary

Align Calc grid cursor movement and range selection with upstream

Audit already connected Calc keyboard navigation and selection against vendored Calc. Reproduce and fix discrepancies, including range and sheet edges. No dialogs or file behavior changes.

## Scope

- In scope: Audit already connected Calc keyboard navigation and selection against vendored Calc. Reproduce and fix discrepancies, including range and sheet edges. No dialogs or file behavior changes.
- Out of scope: unrelated refactors not required for "Align Calc grid cursor movement and range selection with upstream".

## Plan

Compare connected Calc navigation commands and selection edges with native Calc, reproduce defects, repair the existing paths and verify with focused tests.

## Verify Steps

1. Trace Calc grid navigation in vendored view and document code.
2. Run focused Calc unit and browser checks for affected cursor and range operations, including boundaries.
3. Check office types, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T08:46:29.345Z — VERIFY — ok

By: CODER

Note: Verified 308efad6a with 55 focused Vitest and 6 Chrome cases, types, scoped lint, registry markers and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T08:46:28.699Z, excerpt_hash=sha256:5f749bbcfbd32b752cf73e6ffd7f2503bb3344f443db28e547715ddaee1dff11

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612210837-REGQG7/blueprint/resolved-snapshot.json
- old_digest: b7baf6562c79cfeaa30dd0fbb5b4826b63479f5b6cbe72658d02a97a00113b60
- current_digest: b7baf6562c79cfeaa30dd0fbb5b4826b63479f5b6cbe72658d02a97a00113b60
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612210837-REGQG7

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612210837-REGQG7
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

Compared cellsh4.cxx ExecuteCursor and ExecutePage, tabview2.cxx ExpandBlock and GetAreaMoveEndPosition, tabview3.cxx AlignToCursor and MoveCursorRel, viewdata.cxx GetMergeSizePixel and table1.cxx FindAreaPos in the pinned reference. Shift movement previously left firstRow at 0 instead of 3. A jump to A31 showed firstRow 27 instead of 28. Fixed both, plus blocked cursor requests on fully protected sheets. Updated source markers to reflect the shared follow path without changing registry status.

Command: npm run test:calc -- calc-page-cursor.test.tsx calc-input-traversal.test.tsx calc-cursor-commands.test.tsx calc-selection-mode.test.tsx calc-cell-selection.test.tsx calc-pane-commands.test.tsx tabview2-protection.test.ts table1.cursor.test.ts (apps/office)
Result: pass. Evidence: 55 tests passed in eight files. Scope: cursor and selection movement, whole-axis marks, data jumps, sheet limits, protection and pane changes.
Command: node_modules/.bin/playwright test --config apps/office/playwright.local.config.ts --reporter=list calc/cell-selection.spec --workers=1 calc/xlsx-frozen-grid.spec calc/xlsx-split-grid.spec
Result: pass. Evidence: 6 scenarios on a fresh Vite build with a temporary installed Chrome channel override. Scope: keyboard selection through row 1048576, return to B2's neighbor, split and frozen panes, and row and column selection on desktop and mobile.
Command: npm run typecheck and ../../node_modules/.bin/eslint ${=files} --max-warnings 0 in apps/office with files from git diff --name-only --relative, git diff --cached --check
Result: pass. Evidence: no errors. Also checked 53 changed-record source markers and local symbol references against files. Scope: app types, changed TS/TSX files, Calc navigation records and whitespace.
Only targeted tests. Dialog positioning and file behavior remain outside this change.
