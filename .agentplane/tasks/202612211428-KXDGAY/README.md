---
id: "202612211428-KXDGAY"
title: "Review Calc page and edge keyboard navigation"
result_summary: "Aligned page and edge navigation for Calc grid and typed references with native selection routing."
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
  updated_at: "2026-12-21T14:28:17.391Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T14:37:43.534Z"
  updated_by: "CODER"
  note: "Verified 769e6b8a9 using 51 targeted unit and 14 browser tests plus production build, typecheck, scoped lint and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T14:37:44.020Z"
  updated_by: "EVALUATOR"
  note: "Calc page and edge keys follow native reference and selection routing."
  evaluated_sha: "769e6b8a9ca1481b9f386dae900372136c45e823"
  blueprint_digest: "bfd39eeea307ad8265602799bc7b6bf8679cde300c5f7b2562ba1f4a8192e4d9"
  evidence_refs:
    - ".agentplane/tasks/202612211428-KXDGAY/README.md"
    - ".agentplane/tasks/202612211428-KXDGAY/quality/20261221-143744020-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211428-KXDGAY/quality/20261221-143744020-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211428-KXDGAY/quality/20261221-143744020-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211428-KXDGAY/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/formula-pointing.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx"
  findings:
    - "Observed unit failures for formula Home and retained range PageDown before implementation. Chrome confirms typed entry and F2 separation."
commit:
  hash: "769e6b8a9ca1481b9f386dae900372136c45e823"
  message: "🐛 KXDGAY code: route Calc page and edge keys through reference and selection motion"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc keyboard navigation and viewport alignment."
  -
    author: "CODER"
    body: "Verified: Calc cursor movement, formula reference and retained selection scenarios passed."
events:
  -
    type: "status"
    at: "2026-12-21T14:28:17.750Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc keyboard navigation and viewport alignment."
  -
    type: "verify"
    at: "2026-12-21T14:37:43.534Z"
    author: "CODER"
    state: "ok"
    note: "Verified 769e6b8a9 using 51 targeted unit and 14 browser tests plus production build, typecheck, scoped lint and whitespace checks."
  -
    type: "status"
    at: "2026-12-21T14:38:54.301Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc cursor movement, formula reference and retained selection scenarios passed."
doc_version: 3
doc_updated_at: "2026-12-21T14:38:54.301Z"
doc_updated_by: "CODER"
description: "Compare connected Calc Home, End and page key movement, selection and view alignment with upstream Calc. Correct observed differences without extending UI."
sections:
  Summary: |-
    Review Calc page and edge keyboard navigation

    Compare connected Calc Home, End and page key movement, selection and view alignment with upstream Calc. Correct observed differences without extending UI.
  Scope: |-
    - In scope: Compare connected Calc Home, End and page key movement, selection and view alignment with upstream Calc. Correct observed differences without extending UI.
    - Out of scope: unrelated refactors not required for "Review Calc page and edge keyboard navigation".
  Plan: "Check Home, End and page keyboard movement and selection against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc cursor and view handlers. Run targeted Calc unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T14:37:43.534Z — VERIFY — ok

    By: CODER

    Note: Verified 769e6b8a9 using 51 targeted unit and 14 browser tests plus production build, typecheck, scoped lint and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T14:37:42.901Z, excerpt_hash=sha256:385f94e71aec8a8d9fa05d27c295a2770d0ac00a09a1a34eff2341239dd93f15

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211428-KXDGAY/blueprint/resolved-snapshot.json
    - old_digest: bfd39eeea307ad8265602799bc7b6bf8679cde300c5f7b2562ba1f4a8192e4d9
    - current_digest: bfd39eeea307ad8265602799bc7b6bf8679cde300c5f7b2562ba1f4a8192e4d9
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211428-KXDGAY

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211428-KXDGAY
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
  Findings: "Traced sc/source/ui/view/tabvwsh4.cxx TabKeyInput, tabvwsha.cxx IsRefInputMode and ExecuteInputDirect, cellsh4.cxx, tabview2.cxx GetPageMoveEndPosition, tabview3.cxx MoveCursorEnd and viewdata.cxx CellsAtY. Confirmed signed expression handling in formula/source/core/api/token.cxx MayReferenceFollow and sc/source/core/tool/compiler.cxx. Before changes Home left the C3 formula as a bare equals sign and Ctrl Alt Shift PageDown stayed at B2. Now references move without accepting an edit, text and signed values commit as appropriate, and temporary ADD restores the lock. In apps/office ran npm run test:calc -- calc-page-cursor formula-pointing calc-selection-mode calc-view-controller.test.ts compiler-format-type compiler.external calc-sheet-commands --maxWorkers=1 (47 tests), npm run test:shared -- formula/inc/tokenarray.test.ts --maxWorkers=1 (4 tests), vite build and npm run typecheck. Playwright calc/formula-pointing calc/cell-selection with Chrome passed 14 tests. Temporary config removed. Scoped Prettier, ESLint and cached whitespace check passed."
id_source: "generated"
---
## Summary

Review Calc page and edge keyboard navigation

Compare connected Calc Home, End and page key movement, selection and view alignment with upstream Calc. Correct observed differences without extending UI.

## Scope

- In scope: Compare connected Calc Home, End and page key movement, selection and view alignment with upstream Calc. Correct observed differences without extending UI.
- Out of scope: unrelated refactors not required for "Review Calc page and edge keyboard navigation".

## Plan

Check Home, End and page keyboard movement and selection against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc cursor and view handlers. Run targeted Calc unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T14:37:43.534Z — VERIFY — ok

By: CODER

Note: Verified 769e6b8a9 using 51 targeted unit and 14 browser tests plus production build, typecheck, scoped lint and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T14:37:42.901Z, excerpt_hash=sha256:385f94e71aec8a8d9fa05d27c295a2770d0ac00a09a1a34eff2341239dd93f15

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211428-KXDGAY/blueprint/resolved-snapshot.json
- old_digest: bfd39eeea307ad8265602799bc7b6bf8679cde300c5f7b2562ba1f4a8192e4d9
- current_digest: bfd39eeea307ad8265602799bc7b6bf8679cde300c5f7b2562ba1f4a8192e4d9
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211428-KXDGAY

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211428-KXDGAY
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

Traced sc/source/ui/view/tabvwsh4.cxx TabKeyInput, tabvwsha.cxx IsRefInputMode and ExecuteInputDirect, cellsh4.cxx, tabview2.cxx GetPageMoveEndPosition, tabview3.cxx MoveCursorEnd and viewdata.cxx CellsAtY. Confirmed signed expression handling in formula/source/core/api/token.cxx MayReferenceFollow and sc/source/core/tool/compiler.cxx. Before changes Home left the C3 formula as a bare equals sign and Ctrl Alt Shift PageDown stayed at B2. Now references move without accepting an edit, text and signed values commit as appropriate, and temporary ADD restores the lock. In apps/office ran npm run test:calc -- calc-page-cursor formula-pointing calc-selection-mode calc-view-controller.test.ts compiler-format-type compiler.external calc-sheet-commands --maxWorkers=1 (47 tests), npm run test:shared -- formula/inc/tokenarray.test.ts --maxWorkers=1 (4 tests), vite build and npm run typecheck. Playwright calc/formula-pointing calc/cell-selection with Chrome passed 14 tests. Temporary config removed. Scoped Prettier, ESLint and cached whitespace check passed.
