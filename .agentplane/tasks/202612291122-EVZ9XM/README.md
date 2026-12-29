---
id: "202612291122-EVZ9XM"
title: "Align Writer table selection travel across page fragments"
result_summary: "Keep Writer selection visible across merged cell page fragments"
status: "DONE"
priority: "med"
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
  updated_at: "2026-12-29T11:22:55.527Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T11:28:36.995Z"
  updated_by: "CODER"
  note: "Passed 102 targeted Writer tests in 11 files, 9 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T11:28:37.875Z"
  updated_by: "EVALUATOR"
  note: "Keep Writer selection visible across merged cell page fragments"
  evaluated_sha: "10e3652bc0af6ced6b67b65dc212e472b9522ee8"
  blueprint_digest: "aa864776ea6b8ebc8995e7a7869c715ab61062464257415306a7e558cf732daa"
  evidence_refs:
    - ".agentplane/tasks/202612291122-EVZ9XM/README.md"
    - ".agentplane/tasks/202612291122-EVZ9XM/quality/20261229-112837875-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291122-EVZ9XM/quality/20261229-112837875-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291122-EVZ9XM/quality/20261229-112837875-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291122-EVZ9XM/blueprint/resolved-snapshot.json"
    - "10e3652bc0af6ced6b67b65dc212e472b9522ee8"
  findings:
    - "Passed 102 targeted Writer tests in 11 files, 9 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
commit:
  hash: "10e3652bc0af6ced6b67b65dc212e472b9522ee8"
  message: "🐛 EVZ9XM code: Keep Writer selection visible across merged cell page fragments"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct Writer split table tracking in existing arrow navigation."
  -
    author: "CODER"
    body: "Verified: Passed 102 targeted Writer tests in 11 files, 9 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T11:22:55.942Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Writer split table tracking in existing arrow navigation."
  -
    type: "verify"
    at: "2026-12-29T11:28:36.995Z"
    author: "CODER"
    state: "ok"
    note: "Passed 102 targeted Writer tests in 11 files, 9 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T11:30:28.669Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 102 targeted Writer tests in 11 files, 9 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T11:30:28.670Z"
doc_updated_by: "CODER"
description: "Compare Shift arrow movement through continued table boxes with pinned Writer. Correct existing selection and caret behavior and verify rendered destinations."
sections:
  Summary: |-
    Align Writer table selection travel across page fragments

    Compare Shift arrow movement through continued table boxes with pinned Writer. Correct existing selection and caret behavior and verify rendered destinations.
  Scope: |-
    - In scope: Compare Shift arrow movement through continued table boxes with pinned Writer. Correct existing selection and caret behavior and verify rendered destinations.
    - Out of scope: unrelated refactors not required for "Align Writer table selection travel across page fragments".
  Plan: "Compare Writer split table transitions to pinned Writer, reproduce discrepancies in targeted tests, fix existing cursor travel, run targeted checks and close."
  Verify Steps: |-
    1. Compare arrow travel with pinned Writer cursor and layout source.
    2. Run targeted Writer navigation tests including a table boundary regression.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T11:28:36.995Z — VERIFY — ok

    By: CODER

    Note: Passed 102 targeted Writer tests in 11 files, 9 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T11:28:35.953Z, excerpt_hash=sha256:a6a2e9ed655ef1fca22aa80904b182eb3d3b37016b8ce5ccf3401ee58eea9619

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291122-EVZ9XM/blueprint/resolved-snapshot.json
    - old_digest: aa864776ea6b8ebc8995e7a7869c715ab61062464257415306a7e558cf732daa
    - current_digest: aa864776ea6b8ebc8995e7a7869c715ab61062464257415306a7e558cf732daa
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291122-EVZ9XM

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291122-EVZ9XM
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
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- native-table-selection native-table-cursor native-table-headlines native-merge-cells writer-geometry.test --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.EVZ9XM.config.ts --project writer --workers=1 writer-table-travel.spec.ts -g "extends past covered fragments|skips covered fragments of a merged cell|Shift vertical travel skips the remaining|Shift vertical travel reaches the text edge|Shift down restores the saved|Shift down uses the final caret|headline arrows retain" --timeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/writer-view-projection.ts apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/writer-view-projection.ts apps/office/e2e/writer-table-travel.spec.ts
    Result: pass
    Evidence: Pinned SwCursor::UpDown and trvlfrm.cxx lcl_UpDown traverse selected boxes. SwShellTableCursor::FillRects in viscrs.cxx follows GetNextCellLeaf through continuation frames. Before correction reversing Shift+Down with Shift+Up kept the master but highlighted zero of two rendered continuations. The mounted ODT now retains both, reveals the moving endpoint, extends again and clears on Escape. The temporary Playwright config copied from .agentplane/tmp/playwright.local.config.ts selected installed Chrome and was removed after testing.
    Scope: Paint projection for existing Writer merged table cells across pages. Native cursor selection and document data remain unchanged.
id_source: "generated"
---
## Summary

Align Writer table selection travel across page fragments

Compare Shift arrow movement through continued table boxes with pinned Writer. Correct existing selection and caret behavior and verify rendered destinations.

## Scope

- In scope: Compare Shift arrow movement through continued table boxes with pinned Writer. Correct existing selection and caret behavior and verify rendered destinations.
- Out of scope: unrelated refactors not required for "Align Writer table selection travel across page fragments".

## Plan

Compare Writer split table transitions to pinned Writer, reproduce discrepancies in targeted tests, fix existing cursor travel, run targeted checks and close.

## Verify Steps

1. Compare arrow travel with pinned Writer cursor and layout source.
2. Run targeted Writer navigation tests including a table boundary regression.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T11:28:36.995Z — VERIFY — ok

By: CODER

Note: Passed 102 targeted Writer tests in 11 files, 9 Chrome scenarios, Vite build, scoped ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T11:28:35.953Z, excerpt_hash=sha256:a6a2e9ed655ef1fca22aa80904b182eb3d3b37016b8ce5ccf3401ee58eea9619

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291122-EVZ9XM/blueprint/resolved-snapshot.json
- old_digest: aa864776ea6b8ebc8995e7a7869c715ab61062464257415306a7e558cf732daa
- current_digest: aa864776ea6b8ebc8995e7a7869c715ab61062464257415306a7e558cf732daa
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291122-EVZ9XM

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291122-EVZ9XM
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

Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- native-table-selection native-table-cursor native-table-headlines native-merge-cells writer-geometry.test --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.EVZ9XM.config.ts --project writer --workers=1 writer-table-travel.spec.ts -g "extends past covered fragments|skips covered fragments of a merged cell|Shift vertical travel skips the remaining|Shift vertical travel reaches the text edge|Shift down restores the saved|Shift down uses the final caret|headline arrows retain" --timeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/writer-view-projection.ts apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/writer-view-projection.ts apps/office/e2e/writer-table-travel.spec.ts
Result: pass
Evidence: Pinned SwCursor::UpDown and trvlfrm.cxx lcl_UpDown traverse selected boxes. SwShellTableCursor::FillRects in viscrs.cxx follows GetNextCellLeaf through continuation frames. Before correction reversing Shift+Down with Shift+Up kept the master but highlighted zero of two rendered continuations. The mounted ODT now retains both, reveals the moving endpoint, extends again and clears on Escape. The temporary Playwright config copied from .agentplane/tmp/playwright.local.config.ts selected installed Chrome and was removed after testing.
Scope: Paint projection for existing Writer merged table cells across pages. Native cursor selection and document data remain unchanged.
