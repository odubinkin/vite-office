---
id: "202612220032-TW89T3"
title: "Audit Calc keyboard travel inside marked ranges"
result_summary: "Reduced per-cell work for Calc traversal through hidden and merged ranges while preserving native order."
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
  updated_at: "2026-12-22T00:32:36.992Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T00:37:41.725Z"
  updated_by: "CODER"
  note: "Verified 4fb0bce53 with 28 Calc checks, 12 focused Chrome cases, typecheck and lint."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T00:37:42.219Z"
  updated_by: "EVALUATOR"
  note: "Calc retains native traversal while skipping contiguous hidden column and covered row runs."
  evaluated_sha: "4fb0bce53e792d18eb06dd0e141e123c3ed53c23"
  blueprint_digest: "7ba142689a673e7888a76697fd91de6cf7900e31611e28bfe5b69877eb05fa8f"
  evidence_refs:
    - ".agentplane/tasks/202612220032-TW89T3/README.md"
    - ".agentplane/tasks/202612220032-TW89T3/quality/20261222-003742219-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220032-TW89T3/quality/20261222-003742219-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220032-TW89T3/quality/20261222-003742219-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220032-TW89T3/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/cell-selection.spec.ts"
    - "apps/office/src/sc/source/ui/view/tabview2-protection.test.ts"
  findings:
    - "Mixed forward and backward travel, wrapping and protected forms retain the expected cells."
commit:
  hash: "4fb0bce53e792d18eb06dd0e141e123c3ed53c23"
  message: "🐛 TW89T3 code: skip covered Calc row runs and hidden columns during keyboard travel"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc Tab Enter and arrow movement inside selected merged and hidden ranges."
  -
    author: "CODER"
    body: "Verified: Verified 28 focused Calc checks and 12 Chrome cases, lint and typecheck."
events:
  -
    type: "status"
    at: "2026-12-22T00:32:37.353Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc Tab Enter and arrow movement inside selected merged and hidden ranges."
  -
    type: "verify"
    at: "2026-12-22T00:37:41.725Z"
    author: "CODER"
    state: "ok"
    note: "Verified 4fb0bce53 with 28 Calc checks, 12 focused Chrome cases, typecheck and lint."
  -
    type: "status"
    at: "2026-12-22T00:38:51.971Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified 28 focused Calc checks and 12 Chrome cases, lint and typecheck."
doc_version: 3
doc_updated_at: "2026-12-22T00:38:51.971Z"
doc_updated_by: "CODER"
description: "Compare connected Tab, Enter and arrow travel through marked Calc ranges with merged and hidden cells against native code, and correct discrepancies."
sections:
  Summary: |-
    Audit Calc keyboard travel inside marked ranges

    Compare connected Tab, Enter and arrow travel through marked Calc ranges with merged and hidden cells against native code, and correct discrepancies.
  Scope: |-
    - In scope: Compare connected Tab, Enter and arrow travel through marked Calc ranges with merged and hidden cells against native code, and correct discrepancies.
    - Out of scope: unrelated refactors not required for "Audit Calc keyboard travel inside marked ranges".
  Plan: "Check Calc Tab Enter and arrow movement inside selected merged and hidden ranges against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace ScTabView and ScTable next position and block movement. Run targeted Calc navigation unit and Chrome checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T00:37:41.725Z — VERIFY — ok

    By: CODER

    Note: Verified 4fb0bce53 with 28 Calc checks, 12 focused Chrome cases, typecheck and lint.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T00:37:41.078Z, excerpt_hash=sha256:0b25f047cde57c8d62ee18a5f83dd1a39bc72fdae82d7bf777fcae35986e1cf0

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220032-TW89T3/blueprint/resolved-snapshot.json
    - old_digest: 7ba142689a673e7888a76697fd91de6cf7900e31611e28bfe5b69877eb05fa8f
    - current_digest: 7ba142689a673e7888a76697fd91de6cf7900e31611e28bfe5b69877eb05fa8f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220032-TW89T3

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220032-TW89T3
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
  Findings: "Compared sc/source/ui/view/tabview3.cxx MoveCursorEnter, FindNextUnprot, MoveCursorRel, tabview2.cxx SkipCursorHorizontal and core/data/table1.cxx GetNextPos, ValidNextPos and SkipRow. Combined marks, hidden cells and merges followed native order. Browser overhead was linear in every covered row and hidden column. In measured fixtures the old walks made 8191 attribute and 4096 visibility probes. The new checks require fewer than 16 and 10 respectively while retaining the same endpoints and protected travel. npm run test:calc -- tabview2-protection.test tabview3.test tabview2.test calc-general-options.test --maxWorkers=1 passed 28 checks across three matching files. Vite build and Playwright calc/cell-selection.spec filtered for marked travel, incoming axis, traversal, Shift arrows, moving Shift, marked range and Shift Home plus calc/protected-travel.spec passed 12 Chrome cases including 36 steps over C3:D12 in B3:F13. Temporary Chrome configuration removed. Scoped Prettier, ESLint, typecheck and whitespace checks passed."
id_source: "generated"
---
## Summary

Audit Calc keyboard travel inside marked ranges

Compare connected Tab, Enter and arrow travel through marked Calc ranges with merged and hidden cells against native code, and correct discrepancies.

## Scope

- In scope: Compare connected Tab, Enter and arrow travel through marked Calc ranges with merged and hidden cells against native code, and correct discrepancies.
- Out of scope: unrelated refactors not required for "Audit Calc keyboard travel inside marked ranges".

## Plan

Check Calc Tab Enter and arrow movement inside selected merged and hidden ranges against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace ScTabView and ScTable next position and block movement. Run targeted Calc navigation unit and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T00:37:41.725Z — VERIFY — ok

By: CODER

Note: Verified 4fb0bce53 with 28 Calc checks, 12 focused Chrome cases, typecheck and lint.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T00:37:41.078Z, excerpt_hash=sha256:0b25f047cde57c8d62ee18a5f83dd1a39bc72fdae82d7bf777fcae35986e1cf0

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220032-TW89T3/blueprint/resolved-snapshot.json
- old_digest: 7ba142689a673e7888a76697fd91de6cf7900e31611e28bfe5b69877eb05fa8f
- current_digest: 7ba142689a673e7888a76697fd91de6cf7900e31611e28bfe5b69877eb05fa8f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220032-TW89T3

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220032-TW89T3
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

Compared sc/source/ui/view/tabview3.cxx MoveCursorEnter, FindNextUnprot, MoveCursorRel, tabview2.cxx SkipCursorHorizontal and core/data/table1.cxx GetNextPos, ValidNextPos and SkipRow. Combined marks, hidden cells and merges followed native order. Browser overhead was linear in every covered row and hidden column. In measured fixtures the old walks made 8191 attribute and 4096 visibility probes. The new checks require fewer than 16 and 10 respectively while retaining the same endpoints and protected travel. npm run test:calc -- tabview2-protection.test tabview3.test tabview2.test calc-general-options.test --maxWorkers=1 passed 28 checks across three matching files. Vite build and Playwright calc/cell-selection.spec filtered for marked travel, incoming axis, traversal, Shift arrows, moving Shift, marked range and Shift Home plus calc/protected-travel.spec passed 12 Chrome cases including 36 steps over C3:D12 in B3:F13. Temporary Chrome configuration removed. Scoped Prettier, ESLint, typecheck and whitespace checks passed.
