---
id: "202612211253-EC4FNV"
title: "Audit Calc Tab and Enter traversal of selected cells"
result_summary: "Verified Calc Tab and Enter traversal and added live input regression checks"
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
  updated_at: "2026-12-21T12:54:03.715Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T12:58:28.375Z"
  updated_by: "CODER"
  note: "Verified 9dde1bd04 against upstream paths with 10 unit and 6 browser checks. Both live input checks passed again after strengthening assertions. Typecheck, lint and whitespace passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T12:58:28.912Z"
  updated_by: "EVALUATOR"
  note: "The existing Calc traversal matches native results for the checked input and selection sequences."
  evaluated_sha: "9dde1bd04c81d4e857ffac3dd65a1c2199926e7c"
  blueprint_digest: "a1fa3eb2d3b651eabc5fc4a635eee912308e979062dae31121cd1810f369d513"
  evidence_refs:
    - ".agentplane/tasks/202612211253-EC4FNV/README.md"
    - ".agentplane/tasks/202612211253-EC4FNV/quality/20261221-125828912-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211253-EC4FNV/quality/20261221-125828912-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211253-EC4FNV/quality/20261221-125828912-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211253-EC4FNV/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/cell-selection.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-input-traversal.test.tsx"
  findings:
    - "The browser preserves selection and focus during reverse wrapping. Enter returns to the first Tab column until ordinary movement."
commit:
  hash: "9dde1bd04c81d4e857ffac3dd65a1c2199926e7c"
  message: "🧪 EC4FNV code: verify Calc Tab and Enter traversal with live input"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc input traversal and marked selection navigation."
  -
    author: "CODER"
    body: "Verified: Calc traversal matched native behavior across targeted unit and browser checks."
events:
  -
    type: "status"
    at: "2026-12-21T12:54:04.080Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc input traversal and marked selection navigation."
  -
    type: "verify"
    at: "2026-12-21T12:58:28.375Z"
    author: "CODER"
    state: "ok"
    note: "Verified 9dde1bd04 against upstream paths with 10 unit and 6 browser checks. Both live input checks passed again after strengthening assertions. Typecheck, lint and whitespace passed."
  -
    type: "status"
    at: "2026-12-21T12:58:58.289Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc traversal matched native behavior across targeted unit and browser checks."
doc_version: 3
doc_updated_at: "2026-12-21T12:58:58.290Z"
doc_updated_by: "CODER"
description: "Trace the existing Calc keyboard navigation and input submission paths against native Calc. Check Tab sequence origin and movement within marked ranges. Fix verified differences without adding commands."
sections:
  Summary: |-
    Audit Calc Tab and Enter traversal of selected cells

    Trace the existing Calc keyboard navigation and input submission paths against native Calc. Check Tab sequence origin and movement within marked ranges. Fix verified differences without adding commands.
  Scope: |-
    - In scope: Trace the existing Calc keyboard navigation and input submission paths against native Calc. Check Tab sequence origin and movement within marked ranges. Fix verified differences without adding commands.
    - Out of scope: unrelated refactors not required for "Audit Calc Tab and Enter traversal of selected cells".
  Plan: "Check Tab, Shift Tab, and Enter traversal of selected cells against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace native Calc traversal. Run targeted Calc unit and browser selection checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T12:58:28.375Z — VERIFY — ok

    By: CODER

    Note: Verified 9dde1bd04 against upstream paths with 10 unit and 6 browser checks. Both live input checks passed again after strengthening assertions. Typecheck, lint and whitespace passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T12:58:27.695Z, excerpt_hash=sha256:c1aaf4f4a25265aa5b4063594d036a6280d15614b7c6cb455f448b3a679656a9

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211253-EC4FNV/blueprint/resolved-snapshot.json
    - old_digest: a1fa3eb2d3b651eabc5fc4a635eee912308e979062dae31121cd1810f369d513
    - current_digest: a1fa3eb2d3b651eabc5fc4a635eee912308e979062dae31121cd1810f369d513
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211253-EC4FNV

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211253-EC4FNV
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
  Findings: "Compared native sc/source/ui/view/tabview3.cxx MoveCursorEnter, FindNextUnprot and MoveCursorRel, tabview2.cxx SkipCursorHorizontal and SkipCursorVertical and sc/source/core/data/table1.cxx GetNextPos to the connected keyboard paths. Confirmed the same results in marked ranges and through merged cells beside hidden columns and rows. No runtime change warranted for these scenarios. Ran npm run test:calc -- calc-input-traversal.test.tsx --maxWorkers=1 (10 passed), Playwright calc/cell-selection (6 passed, then both new tests passed with distinct value assertions in local Chrome), npm run typecheck, scoped ESLint and git diff --cached --check. Removed temporary Chrome config."
id_source: "generated"
---
## Summary

Audit Calc Tab and Enter traversal of selected cells

Trace the existing Calc keyboard navigation and input submission paths against native Calc. Check Tab sequence origin and movement within marked ranges. Fix verified differences without adding commands.

## Scope

- In scope: Trace the existing Calc keyboard navigation and input submission paths against native Calc. Check Tab sequence origin and movement within marked ranges. Fix verified differences without adding commands.
- Out of scope: unrelated refactors not required for "Audit Calc Tab and Enter traversal of selected cells".

## Plan

Check Tab, Shift Tab, and Enter traversal of selected cells against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace native Calc traversal. Run targeted Calc unit and browser selection checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T12:58:28.375Z — VERIFY — ok

By: CODER

Note: Verified 9dde1bd04 against upstream paths with 10 unit and 6 browser checks. Both live input checks passed again after strengthening assertions. Typecheck, lint and whitespace passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T12:58:27.695Z, excerpt_hash=sha256:c1aaf4f4a25265aa5b4063594d036a6280d15614b7c6cb455f448b3a679656a9

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211253-EC4FNV/blueprint/resolved-snapshot.json
- old_digest: a1fa3eb2d3b651eabc5fc4a635eee912308e979062dae31121cd1810f369d513
- current_digest: a1fa3eb2d3b651eabc5fc4a635eee912308e979062dae31121cd1810f369d513
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211253-EC4FNV

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211253-EC4FNV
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

Compared native sc/source/ui/view/tabview3.cxx MoveCursorEnter, FindNextUnprot and MoveCursorRel, tabview2.cxx SkipCursorHorizontal and SkipCursorVertical and sc/source/core/data/table1.cxx GetNextPos to the connected keyboard paths. Confirmed the same results in marked ranges and through merged cells beside hidden columns and rows. No runtime change warranted for these scenarios. Ran npm run test:calc -- calc-input-traversal.test.tsx --maxWorkers=1 (10 passed), Playwright calc/cell-selection (6 passed, then both new tests passed with distinct value assertions in local Chrome), npm run typecheck, scoped ESLint and git diff --cached --check. Removed temporary Chrome config.
