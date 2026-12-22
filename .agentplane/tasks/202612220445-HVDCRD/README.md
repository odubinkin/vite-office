---
id: "202612220445-HVDCRD"
title: "Audit Calc marked travel through merged and hidden cells"
result_summary: "Verified Calc Enter and Tab travel in sparse marks and across distant merged corners."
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
  updated_at: "2026-12-22T04:45:23.699Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T04:49:13.467Z"
  updated_by: "CODER"
  note: "Verified e01789095 with nine selected Calc Chrome scenarios, 21 targeted unit tests, typecheck, scoped lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T04:49:13.972Z"
  updated_by: "EVALUATOR"
  note: "Verified Calc marked travel over disjoint, merged and hidden cells."
  evaluated_sha: "e017890957fd6318d871f35393687f638e215d92"
  blueprint_digest: "93de3f63c5171762caef1d2fe67e3a16290af5733ccb00b0ae0b44fda3bf98c9"
  evidence_refs:
    - ".agentplane/tasks/202612220445-HVDCRD/README.md"
    - ".agentplane/tasks/202612220445-HVDCRD/quality/20261222-044913972-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220445-HVDCRD/quality/20261222-044913972-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220445-HVDCRD/quality/20261222-044913972-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220445-HVDCRD/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/cell-selection.spec.ts"
    - "apps/office/src/sc/source/ui/view/tabview.traverse.ts"
  findings:
    - "Both directions wrap while retaining marks, committed input and visible active cell."
commit:
  hash: "e017890957fd6318d871f35393687f638e215d92"
  message: "🧪 HVDCRD code: verify Calc travel across disjoint marks and distant merged corners"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc Enter and Tab travel across marked merged and hidden cells."
  -
    author: "CODER"
    body: "Verified: 21 targeted unit tests and nine Chrome scenarios passed with typecheck, scoped lint and whitespace checks."
events:
  -
    type: "status"
    at: "2026-12-22T04:45:24.057Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc Enter and Tab travel across marked merged and hidden cells."
  -
    type: "verify"
    at: "2026-12-22T04:49:13.467Z"
    author: "CODER"
    state: "ok"
    note: "Verified e01789095 with nine selected Calc Chrome scenarios, 21 targeted unit tests, typecheck, scoped lint and whitespace."
  -
    type: "status"
    at: "2026-12-22T04:50:23.520Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 21 targeted unit tests and nine Chrome scenarios passed with typecheck, scoped lint and whitespace checks."
doc_version: 3
doc_updated_at: "2026-12-22T04:50:23.521Z"
doc_updated_by: "CODER"
description: "Compare existing Enter and Tab selection travel with native Calc, including reverse travel, merges and hidden rows. Correct observed discrepancies without expanding commands."
sections:
  Summary: |-
    Audit Calc marked travel through merged and hidden cells

    Compare existing Enter and Tab selection travel with native Calc, including reverse travel, merges and hidden rows. Correct observed discrepancies without expanding commands.
  Scope: |-
    - In scope: Compare existing Enter and Tab selection travel with native Calc, including reverse travel, merges and hidden rows. Correct observed discrepancies without expanding commands.
    - Out of scope: unrelated refactors not required for "Audit Calc marked travel through merged and hidden cells".
  Plan: "Check Calc Enter and Tab travel across marked merged and hidden cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc selection cursor travel, wrapping and hidden span handling. Run targeted Calc selection navigation unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T04:49:13.467Z — VERIFY — ok

    By: CODER

    Note: Verified e01789095 with nine selected Calc Chrome scenarios, 21 targeted unit tests, typecheck, scoped lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T04:49:12.820Z, excerpt_hash=sha256:0c0bc2a7f66c45eb104009e02cdc6fe644fd0a2c94c6f9707bf95723da6c8c3b

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220445-HVDCRD/blueprint/resolved-snapshot.json
    - old_digest: 93de3f63c5171762caef1d2fe67e3a16290af5733ccb00b0ae0b44fda3bf98c9
    - current_digest: 93de3f63c5171762caef1d2fe67e3a16290af5733ccb00b0ae0b44fda3bf98c9
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220445-HVDCRD

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220445-HVDCRD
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
  Findings: "Traced sc/source/ui/view/tabview3.cxx MoveCursorEnter, FindNextUnprot, MoveCursorRel and AlignToCursor through sc/source/core/data/table1.cxx ScTable::GetNextPos, ValidNextPos and SkipRow. Chrome preserved a disjoint block and isolated typed cell through both traversal orders. From B2 with AA99:AB100 merged, Z and row 98 hidden, reverse Tab reaches Y100 and reverse Enter reaches AB97. Each forward command wraps to B2 and reveals it. No discrepancy in these paths required a runtime change. Temporary Chrome config removed."
id_source: "generated"
---
## Summary

Audit Calc marked travel through merged and hidden cells

Compare existing Enter and Tab selection travel with native Calc, including reverse travel, merges and hidden rows. Correct observed discrepancies without expanding commands.

## Scope

- In scope: Compare existing Enter and Tab selection travel with native Calc, including reverse travel, merges and hidden rows. Correct observed discrepancies without expanding commands.
- Out of scope: unrelated refactors not required for "Audit Calc marked travel through merged and hidden cells".

## Plan

Check Calc Enter and Tab travel across marked merged and hidden cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc selection cursor travel, wrapping and hidden span handling. Run targeted Calc selection navigation unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T04:49:13.467Z — VERIFY — ok

By: CODER

Note: Verified e01789095 with nine selected Calc Chrome scenarios, 21 targeted unit tests, typecheck, scoped lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T04:49:12.820Z, excerpt_hash=sha256:0c0bc2a7f66c45eb104009e02cdc6fe644fd0a2c94c6f9707bf95723da6c8c3b

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220445-HVDCRD/blueprint/resolved-snapshot.json
- old_digest: 93de3f63c5171762caef1d2fe67e3a16290af5733ccb00b0ae0b44fda3bf98c9
- current_digest: 93de3f63c5171762caef1d2fe67e3a16290af5733ccb00b0ae0b44fda3bf98c9
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220445-HVDCRD

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220445-HVDCRD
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

Traced sc/source/ui/view/tabview3.cxx MoveCursorEnter, FindNextUnprot, MoveCursorRel and AlignToCursor through sc/source/core/data/table1.cxx ScTable::GetNextPos, ValidNextPos and SkipRow. Chrome preserved a disjoint block and isolated typed cell through both traversal orders. From B2 with AA99:AB100 merged, Z and row 98 hidden, reverse Tab reaches Y100 and reverse Enter reaches AB97. Each forward command wraps to B2 and reveals it. No discrepancy in these paths required a runtime change. Temporary Chrome config removed.
