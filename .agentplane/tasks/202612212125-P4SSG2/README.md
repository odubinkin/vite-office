---
id: "202612212125-P4SSG2"
title: "Audit Writer merged cell keyboard travel"
result_summary: "Fixed Writer horizontal travel through vertically merged cells."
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
  updated_at: "2026-12-21T21:25:48.774Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T21:30:05.947Z"
  updated_by: "CODER"
  note: "Verified 603dc6306 with 4 model tests and 6 distinct Chrome scenarios covering merged cells, Tab, selection, protected content and adjacent tables."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T21:30:06.436Z"
  updated_by: "EVALUATOR"
  note: "Writer horizontal travel and selection now resume the logical row across vertical merges."
  evaluated_sha: "603dc6306742b5b947f5c0f4a75d139e67f95e1b"
  blueprint_digest: "003081d1a954a097d1e4ec9d1475a1ba0fe916c88460acdbb7e729e7ac89b4c0"
  evidence_refs:
    - ".agentplane/tasks/202612212125-P4SSG2/README.md"
    - ".agentplane/tasks/202612212125-P4SSG2/quality/20261221-213006436-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212125-P4SSG2/quality/20261221-213006436-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212125-P4SSG2/quality/20261221-213006436-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212125-P4SSG2/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts"
  findings:
    - "Visible adjacent paragraphs skipped covered cells. The model tracks signed spans for arrows and Tab."
commit:
  hash: "603dc6306742b5b947f5c0f4a75d139e67f95e1b"
  message: "🐛 P4SSG2 code: keep Writer horizontal arrows on the logical row of merged cells"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer keyboard traversal and selection through merged cells."
  -
    author: "CODER"
    body: "Verified: Four targeted model tests and six Chrome scenarios passed including arrows, Shift and Tab through vertical merges."
events:
  -
    type: "status"
    at: "2026-12-21T21:25:49.132Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer keyboard traversal and selection through merged cells."
  -
    type: "verify"
    at: "2026-12-21T21:30:05.947Z"
    author: "CODER"
    state: "ok"
    note: "Verified 603dc6306 with 4 model tests and 6 distinct Chrome scenarios covering merged cells, Tab, selection, protected content and adjacent tables."
  -
    type: "status"
    at: "2026-12-21T21:31:14.072Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Four targeted model tests and six Chrome scenarios passed including arrows, Shift and Tab through vertical merges."
doc_version: 3
doc_updated_at: "2026-12-21T21:31:14.073Z"
doc_updated_by: "CODER"
description: "Compare existing keyboard travel across Writer row spans and merged boxes against native cursor behavior and fix deviations with targeted regressions."
sections:
  Summary: |-
    Audit Writer merged cell keyboard travel

    Compare existing keyboard travel across Writer row spans and merged boxes against native cursor behavior and fix deviations with targeted regressions.
  Scope: |-
    - In scope: Compare existing keyboard travel across Writer row spans and merged boxes against native cursor behavior and fix deviations with targeted regressions.
    - Out of scope: unrelated refactors not required for "Audit Writer merged cell keyboard travel".
  Plan: "Check Writer keyboard traversal and selection through merged cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwCursor LeftRight UpDown and table navigation. Run targeted Writer merged table cursor tests and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T21:30:05.947Z — VERIFY — ok

    By: CODER

    Note: Verified 603dc6306 with 4 model tests and 6 distinct Chrome scenarios covering merged cells, Tab, selection, protected content and adjacent tables.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T21:30:05.350Z, excerpt_hash=sha256:07ab119522be527448f7f44224685d91742c02cda6826e6d393ab7b3982f0d15

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212125-P4SSG2/blueprint/resolved-snapshot.json
    - old_digest: 003081d1a954a097d1e4ec9d1475a1ba0fe916c88460acdbb7e729e7ac89b4c0
    - current_digest: 003081d1a954a097d1e4ec9d1475a1ba0fe916c88460acdbb7e729e7ac89b4c0
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212125-P4SSG2

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212125-P4SSG2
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
  Findings: "Native sw/source/core/crsr/swcrsr.cxx SwCursor::LeftRight resolves covered positions to a master and replays departure from the logical row. SwTableCursor::LeftRight uses cell traversal. Browser DOM adjacency previously skipped the middle column of row two, landing on Right1 instead of AB in the new Chrome test. Commit 603dc6306 uses a temporary registered position and reuses Tab row affinity through character motion. Verified 4 targeted native-table-traversal Vitest cases and 6 distinct Chrome cases from writer-table-travel and writer-table-navigation. Reran the new case with Shift extension, reversal and editing in the third row. Local Chrome config removed. Vite build, scoped lint, typecheck and diff check passed."
id_source: "generated"
---
## Summary

Audit Writer merged cell keyboard travel

Compare existing keyboard travel across Writer row spans and merged boxes against native cursor behavior and fix deviations with targeted regressions.

## Scope

- In scope: Compare existing keyboard travel across Writer row spans and merged boxes against native cursor behavior and fix deviations with targeted regressions.
- Out of scope: unrelated refactors not required for "Audit Writer merged cell keyboard travel".

## Plan

Check Writer keyboard traversal and selection through merged cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwCursor LeftRight UpDown and table navigation. Run targeted Writer merged table cursor tests and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T21:30:05.947Z — VERIFY — ok

By: CODER

Note: Verified 603dc6306 with 4 model tests and 6 distinct Chrome scenarios covering merged cells, Tab, selection, protected content and adjacent tables.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T21:30:05.350Z, excerpt_hash=sha256:07ab119522be527448f7f44224685d91742c02cda6826e6d393ab7b3982f0d15

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212125-P4SSG2/blueprint/resolved-snapshot.json
- old_digest: 003081d1a954a097d1e4ec9d1475a1ba0fe916c88460acdbb7e729e7ac89b4c0
- current_digest: 003081d1a954a097d1e4ec9d1475a1ba0fe916c88460acdbb7e729e7ac89b4c0
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212125-P4SSG2

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212125-P4SSG2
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

Native sw/source/core/crsr/swcrsr.cxx SwCursor::LeftRight resolves covered positions to a master and replays departure from the logical row. SwTableCursor::LeftRight uses cell traversal. Browser DOM adjacency previously skipped the middle column of row two, landing on Right1 instead of AB in the new Chrome test. Commit 603dc6306 uses a temporary registered position and reuses Tab row affinity through character motion. Verified 4 targeted native-table-traversal Vitest cases and 6 distinct Chrome cases from writer-table-travel and writer-table-navigation. Reran the new case with Shift extension, reversal and editing in the third row. Local Chrome config removed. Vite build, scoped lint, typecheck and diff check passed.
