---
id: "202612220415-PQWYHB"
title: "Match Writer list conversion of leading spaces and tabs"
result_summary: "Aligned Writer new list creation with native prefix removal and master frame width measurement."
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
  updated_at: "2026-12-22T04:15:32.363Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T04:21:50.285Z"
  updated_by: "CODER"
  note: "Verified e9afde592 with 119 Writer unit checks and 10 targeted Chrome scenarios plus build, types, lint and diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T04:21:50.784Z"
  updated_by: "EVALUATOR"
  note: "New lists transfer the active prefix width and remove selected prefixes with undo and redo."
  evaluated_sha: "e9afde5923a306a33e7a14e34a4e02efc5157e37"
  blueprint_digest: "debae9d3850addb0a2291a7162508a33fadcdf895999fa6d5808b9f94f103ac1"
  evidence_refs:
    - ".agentplane/tasks/202612220415-PQWYHB/README.md"
    - ".agentplane/tasks/202612220415-PQWYHB/quality/20261222-042150784-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220415-PQWYHB/quality/20261222-042150784-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220415-PQWYHB/quality/20261222-042150784-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220415-PQWYHB/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-lists.spec.ts"
    - "apps/office/src/sw/source/uibase/docvw/native-list-enter.test.ts"
  findings:
    - "Both initial unit failures and the Chrome failure pass, with tab measurement and tracked insertion coverage."
commit:
  hash: "e9afde5923a306a33e7a14e34a4e02efc5157e37"
  message: "🐛 PQWYHB code: convert Writer leading spaces and tabs to list indentation"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer list whitespace conversion and undo for selected paragraphs and cells."
  -
    author: "CODER"
    body: "Verified: Verified measured indentation, selection and history in 119 focused Writer unit checks, 10 Chrome checks, lint, typecheck and build."
events:
  -
    type: "status"
    at: "2026-12-22T04:15:32.724Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer list whitespace conversion and undo for selected paragraphs and cells."
  -
    type: "verify"
    at: "2026-12-22T04:21:50.285Z"
    author: "CODER"
    state: "ok"
    note: "Verified e9afde592 with 119 Writer unit checks and 10 targeted Chrome scenarios plus build, types, lint and diff checks."
  -
    type: "status"
    at: "2026-12-22T04:23:00.000Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified measured indentation, selection and history in 119 focused Writer unit checks, 10 Chrome checks, lint, typecheck and build."
doc_version: 3
doc_updated_at: "2026-12-22T04:23:00.000Z"
doc_updated_by: "CODER"
description: "Align the existing numbered and bullet list commands with upstream leading whitespace handling, selection and history for paragraphs and table cells."
sections:
  Summary: |-
    Match Writer list conversion of leading spaces and tabs

    Align the existing numbered and bullet list commands with upstream leading whitespace handling, selection and history for paragraphs and table cells.
  Scope: |-
    - In scope: Align the existing numbered and bullet list commands with upstream leading whitespace handling, selection and history for paragraphs and table cells.
    - Out of scope: unrelated refactors not required for "Match Writer list conversion of leading spaces and tabs".
  Plan: "Check Writer list whitespace conversion and undo for selected paragraphs and cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer NumOrBulletOn, GetWidthOfLeadingTabs and RemoveLeadingWhiteSpace. Run targeted Writer list unit and browser checks including history. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T04:21:50.285Z — VERIFY — ok

    By: CODER

    Note: Verified e9afde592 with 119 Writer unit checks and 10 targeted Chrome scenarios plus build, types, lint and diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T04:21:49.629Z, excerpt_hash=sha256:2e00f83042a1ad54ad4d58f6414c3fb031c0a5d772c150d63c43911ae2795816

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220415-PQWYHB/blueprint/resolved-snapshot.json
    - old_digest: debae9d3850addb0a2291a7162508a33fadcdf895999fa6d5808b9f94f103ac1
    - current_digest: debae9d3850addb0a2291a7162508a33fadcdf895999fa6d5808b9f94f103ac1
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220415-PQWYHB

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220415-PQWYHB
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
  Findings: "Traced SwWrtShell::NumOrBulletOn in wrtsh1.cxx, SwTextNode::GetWidthOfLeadingTabs in itratr.cxx and DocumentContentOperationsManager::RemoveLeadingWhiteSpace in DocumentContentOperationsManager.cxx. Baseline Chrome kept four spaces before Item and both unit families left tabs and spaces intact. New rules use the active master frame caret for the prefix width and physically delete leading ASCII spaces and tabs over the selection ring as one history operation. Continuing a prior list keeps literal whitespace. Tested reversed endpoints, multiple paragraphs, selected rows, existing tracked insertion, nonbreaking space, undo and redo. npm run test:writer -- native-list-enter.test textsh1.test native-table-cursor-rings.test native-cell-list-enter.test native-list-context.test native-label-affinity.test native-cell-list-level.test native-list-tab.test --maxWorkers=1 passed 119 checks. Chrome passed 10 scenarios across writer-lists, writer-table-row-lists, writer-cell-list-continue and native-label-affinity. Temporary Chrome config removed. Vite build, npm run typecheck, scoped ESLint and staged diff checks passed."
id_source: "generated"
---
## Summary

Match Writer list conversion of leading spaces and tabs

Align the existing numbered and bullet list commands with upstream leading whitespace handling, selection and history for paragraphs and table cells.

## Scope

- In scope: Align the existing numbered and bullet list commands with upstream leading whitespace handling, selection and history for paragraphs and table cells.
- Out of scope: unrelated refactors not required for "Match Writer list conversion of leading spaces and tabs".

## Plan

Check Writer list whitespace conversion and undo for selected paragraphs and cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer NumOrBulletOn, GetWidthOfLeadingTabs and RemoveLeadingWhiteSpace. Run targeted Writer list unit and browser checks including history. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T04:21:50.285Z — VERIFY — ok

By: CODER

Note: Verified e9afde592 with 119 Writer unit checks and 10 targeted Chrome scenarios plus build, types, lint and diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T04:21:49.629Z, excerpt_hash=sha256:2e00f83042a1ad54ad4d58f6414c3fb031c0a5d772c150d63c43911ae2795816

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220415-PQWYHB/blueprint/resolved-snapshot.json
- old_digest: debae9d3850addb0a2291a7162508a33fadcdf895999fa6d5808b9f94f103ac1
- current_digest: debae9d3850addb0a2291a7162508a33fadcdf895999fa6d5808b9f94f103ac1
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220415-PQWYHB

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220415-PQWYHB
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

Traced SwWrtShell::NumOrBulletOn in wrtsh1.cxx, SwTextNode::GetWidthOfLeadingTabs in itratr.cxx and DocumentContentOperationsManager::RemoveLeadingWhiteSpace in DocumentContentOperationsManager.cxx. Baseline Chrome kept four spaces before Item and both unit families left tabs and spaces intact. New rules use the active master frame caret for the prefix width and physically delete leading ASCII spaces and tabs over the selection ring as one history operation. Continuing a prior list keeps literal whitespace. Tested reversed endpoints, multiple paragraphs, selected rows, existing tracked insertion, nonbreaking space, undo and redo. npm run test:writer -- native-list-enter.test textsh1.test native-table-cursor-rings.test native-cell-list-enter.test native-list-context.test native-label-affinity.test native-cell-list-level.test native-list-tab.test --maxWorkers=1 passed 119 checks. Chrome passed 10 scenarios across writer-lists, writer-table-row-lists, writer-cell-list-continue and native-label-affinity. Temporary Chrome config removed. Vite build, npm run typecheck, scoped ESLint and staged diff checks passed.
