---
id: "202612220835-G780EG"
title: "Audit Writer table Tab travel through merged cells"
result_summary: "Aligned Writer Tab travel in repeated table headlines."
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
  updated_at: "2026-12-22T08:35:31.078Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T08:46:09.878Z"
  updated_by: "CODER"
  note: "Verified 70fb726cf with 130 targeted Writer tests, 18 Chrome scenarios, Vite build, scoped lint, types and whitespace. Repeated 21 traversal checks and both physical headline scenarios after cursor assignment cleanup."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T08:46:10.384Z"
  updated_by: "EVALUATOR"
  note: "Writer Tab stays in the current repeated headline across cells."
  evaluated_sha: "70fb726cfd3684908cd78c261e51f753b9b1a961"
  blueprint_digest: "19798077e38e7a9b966943860c7d74d5e759a1abbe8d8335fbfd6fd0a0a8954f"
  evidence_refs:
    - ".agentplane/tasks/202612220835-G780EG/README.md"
    - ".agentplane/tasks/202612220835-G780EG/quality/20261222-084610384-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220835-G780EG/quality/20261222-084610384-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220835-G780EG/quality/20261222-084610384-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220835-G780EG/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/source/uibase/wrtsh/native-table-traversal.test.ts"
  findings:
    - "Both physical copy failures fixed. Existing merged and nested travel checked."
commit:
  hash: "70fb726cfd3684908cd78c261e51f753b9b1a961"
  message: "🐛 G780EG code: keep Writer Tab travel on the active repeated table headline"
comments:
  -
    author: "CODER"
    body: "Start: compare Writer merged-cell movement and selection against upstream."
  -
    author: "CODER"
    body: "Verified: 130 targeted tests, 18 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T08:35:31.436Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Writer merged-cell movement and selection against upstream."
  -
    type: "verify"
    at: "2026-12-22T08:46:09.878Z"
    author: "CODER"
    state: "ok"
    note: "Verified 70fb726cf with 130 targeted Writer tests, 18 Chrome scenarios, Vite build, scoped lint, types and whitespace. Repeated 21 traversal checks and both physical headline scenarios after cursor assignment cleanup."
  -
    type: "status"
    at: "2026-12-22T08:47:21.943Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 130 targeted tests, 18 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T08:47:21.944Z"
doc_updated_by: "CODER"
description: "Compare existing forward and backward table traversal with upstream for merges, row boundaries and selection."
sections:
  Summary: |-
    Audit Writer table Tab travel through merged cells

    Compare existing forward and backward table traversal with upstream for merges, row boundaries and selection.
  Scope: |-
    - In scope: Compare existing forward and backward table traversal with upstream for merges, row boundaries and selection.
    - Out of scope: unrelated refactors not required for "Audit Writer table Tab travel through merged cells".
  Plan: "Check Writer table Tab and Shift+Tab against upstream across merged cells and table boundaries. Reproduce and correct differences in existing movement and selection. Preserve dialog and file workflows."
  Verify Steps: "Trace native Writer table key routes. Run targeted Writer table cursor and Chrome checks, types, scoped lint and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T08:46:09.878Z — VERIFY — ok

    By: CODER

    Note: Verified 70fb726cf with 130 targeted Writer tests, 18 Chrome scenarios, Vite build, scoped lint, types and whitespace. Repeated 21 traversal checks and both physical headline scenarios after cursor assignment cleanup.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T08:46:09.219Z, excerpt_hash=sha256:e5febfb86b26d2fb6e0405799d137960874f577494808f68cd5bc2cbbafcd9f7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220835-G780EG/blueprint/resolved-snapshot.json
    - old_digest: 19798077e38e7a9b966943860c7d74d5e759a1abbe8d8335fbfd6fd0a0a8954f
    - current_digest: 19798077e38e7a9b966943860c7d74d5e759a1abbe8d8335fbfd6fd0a0a8954f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220835-G780EG

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220835-G780EG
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
  Findings: "Compared trvltbl.cxx, SwCursor::GoPrevNextCell and SwCursorShell::UpdateCursor. GetFrameOfModify resolves repeated frames by physical position. Both new Chrome tests lost the current copy on Tab from the last page. Preserve the repeated heading across cells, reject marked crossings and use the existing page hint for the physical copy. Checked typing, reversal, row insertion restrictions, marked ranges, protected, nested and merged traversal. Reproduced the stale whole-paragraph assertion on the baseline and split coverage for partial and full Heading 4 selections. Temporary Chrome configuration removed."
id_source: "generated"
---
## Summary

Audit Writer table Tab travel through merged cells

Compare existing forward and backward table traversal with upstream for merges, row boundaries and selection.

## Scope

- In scope: Compare existing forward and backward table traversal with upstream for merges, row boundaries and selection.
- Out of scope: unrelated refactors not required for "Audit Writer table Tab travel through merged cells".

## Plan

Check Writer table Tab and Shift+Tab against upstream across merged cells and table boundaries. Reproduce and correct differences in existing movement and selection. Preserve dialog and file workflows.

## Verify Steps

Trace native Writer table key routes. Run targeted Writer table cursor and Chrome checks, types, scoped lint and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T08:46:09.878Z — VERIFY — ok

By: CODER

Note: Verified 70fb726cf with 130 targeted Writer tests, 18 Chrome scenarios, Vite build, scoped lint, types and whitespace. Repeated 21 traversal checks and both physical headline scenarios after cursor assignment cleanup.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T08:46:09.219Z, excerpt_hash=sha256:e5febfb86b26d2fb6e0405799d137960874f577494808f68cd5bc2cbbafcd9f7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220835-G780EG/blueprint/resolved-snapshot.json
- old_digest: 19798077e38e7a9b966943860c7d74d5e759a1abbe8d8335fbfd6fd0a0a8954f
- current_digest: 19798077e38e7a9b966943860c7d74d5e759a1abbe8d8335fbfd6fd0a0a8954f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220835-G780EG

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220835-G780EG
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

Compared trvltbl.cxx, SwCursor::GoPrevNextCell and SwCursorShell::UpdateCursor. GetFrameOfModify resolves repeated frames by physical position. Both new Chrome tests lost the current copy on Tab from the last page. Preserve the repeated heading across cells, reject marked crossings and use the existing page hint for the physical copy. Checked typing, reversal, row insertion restrictions, marked ranges, protected, nested and merged traversal. Reproduced the stale whole-paragraph assertion on the baseline and split coverage for partial and full Heading 4 selections. Temporary Chrome configuration removed.
