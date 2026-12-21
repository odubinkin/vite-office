---
id: "202612212122-JF6GJC"
title: "Align existing Calc formula indicators with upstream"
result_summary: "Aligned Calc formula mark zoom and high contrast."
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
  updated_at: "2026-12-21T21:22:47.545Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T21:24:29.775Z"
  updated_by: "CODER"
  note: "Verified 8d35b05fe with focused Vitest and Chrome tests, lint, typecheck and Vite build."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T21:24:30.268Z"
  updated_by: "EVALUATOR"
  note: "Formula marks now follow worksheet zoom and forced colors."
  evaluated_sha: "8d35b05fe773989d20d663261f949d29560fbe14"
  blueprint_digest: "cb086a09cd15186cccbe56ea69f3f3926a5637a078d6c623c591567c80fbef49"
  evidence_refs:
    - ".agentplane/tasks/202612212122-JF6GJC/README.md"
    - ".agentplane/tasks/202612212122-JF6GJC/quality/20261221-212430268-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212122-JF6GJC/quality/20261221-212430268-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212122-JF6GJC/quality/20261221-212430268-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212122-JF6GJC/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/view-display.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-options.test.tsx"
  findings:
    - "Fixed-size triangles disagreed with DrawFormulaMarks when zoom changed."
commit:
  hash: "8d35b05fe773989d20d663261f949d29560fbe14"
  message: "🐛 JF6GJC code: scale Calc formula triangles and respect high contrast"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc formula indicator sizing and help activation across zoom levels."
  -
    author: "CODER"
    body: "Verified: Chrome merged cell zoom and forced colors plus focused Vitest option persistence passed."
events:
  -
    type: "status"
    at: "2026-12-21T21:22:47.905Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc formula indicator sizing and help activation across zoom levels."
  -
    type: "verify"
    at: "2026-12-21T21:24:29.775Z"
    author: "CODER"
    state: "ok"
    note: "Verified 8d35b05fe with focused Vitest and Chrome tests, lint, typecheck and Vite build."
  -
    type: "status"
    at: "2026-12-21T21:25:25.949Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Chrome merged cell zoom and forced colors plus focused Vitest option persistence passed."
doc_version: 3
doc_updated_at: "2026-12-21T21:25:25.950Z"
doc_updated_by: "CODER"
description: "Review existing Calc grid formula marks and hover help against LibreOffice and correct rendering and interaction mismatches without adding commands."
sections:
  Summary: |-
    Align existing Calc formula indicators with upstream

    Review existing Calc grid formula marks and hover help against LibreOffice and correct rendering and interaction mismatches without adding commands.
  Scope: |-
    - In scope: Review existing Calc grid formula marks and hover help against LibreOffice and correct rendering and interaction mismatches without adding commands.
    - Out of scope: unrelated refactors not required for "Align existing Calc formula indicators with upstream".
  Plan: "Check Calc formula indicator sizing and help activation across zoom levels against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc DrawFormulaMarks and ScGridWindow RequestHelp. Run targeted Calc indicator rendering and browser interaction checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T21:24:29.775Z — VERIFY — ok

    By: CODER

    Note: Verified 8d35b05fe with focused Vitest and Chrome tests, lint, typecheck and Vite build.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T21:24:29.136Z, excerpt_hash=sha256:e01be79e2d8b63cde9fc8bdd88a732512162f9cf5edd13dd1338d4cf0ac5b807

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212122-JF6GJC/blueprint/resolved-snapshot.json
    - old_digest: cb086a09cd15186cccbe56ea69f3f3926a5637a078d6c623c591567c80fbef49
    - current_digest: cb086a09cd15186cccbe56ea69f3f3926a5637a078d6c623c591567c80fbef49
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212122-JF6GJC

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212122-JF6GJC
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
  Findings: "ScOutputData::DrawFormulaMarks in sc/source/ui/view/output.cxx uses zoom times six plus four and a white outline. Browser CSS includes both endpoints. ScGridWindow::RequestHelp uses formula text for the cell when marks are enabled. Preserved the existing whole-cell title. Before 8d35b05fe Chrome measured 11px at 150 percent instead of 14px. Targeted view-display Chrome test passed for merged cells at 100, 150 and 50 percent, title on hover and forced colors. Temporary local Chrome config removed. Vitest calc-options persisted formula markers, scoped lint, typecheck, Vite build and whitespace checks passed."
id_source: "generated"
---
## Summary

Align existing Calc formula indicators with upstream

Review existing Calc grid formula marks and hover help against LibreOffice and correct rendering and interaction mismatches without adding commands.

## Scope

- In scope: Review existing Calc grid formula marks and hover help against LibreOffice and correct rendering and interaction mismatches without adding commands.
- Out of scope: unrelated refactors not required for "Align existing Calc formula indicators with upstream".

## Plan

Check Calc formula indicator sizing and help activation across zoom levels against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc DrawFormulaMarks and ScGridWindow RequestHelp. Run targeted Calc indicator rendering and browser interaction checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T21:24:29.775Z — VERIFY — ok

By: CODER

Note: Verified 8d35b05fe with focused Vitest and Chrome tests, lint, typecheck and Vite build.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T21:24:29.136Z, excerpt_hash=sha256:e01be79e2d8b63cde9fc8bdd88a732512162f9cf5edd13dd1338d4cf0ac5b807

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212122-JF6GJC/blueprint/resolved-snapshot.json
- old_digest: cb086a09cd15186cccbe56ea69f3f3926a5637a078d6c623c591567c80fbef49
- current_digest: cb086a09cd15186cccbe56ea69f3f3926a5637a078d6c623c591567c80fbef49
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212122-JF6GJC

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212122-JF6GJC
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

ScOutputData::DrawFormulaMarks in sc/source/ui/view/output.cxx uses zoom times six plus four and a white outline. Browser CSS includes both endpoints. ScGridWindow::RequestHelp uses formula text for the cell when marks are enabled. Preserved the existing whole-cell title. Before 8d35b05fe Chrome measured 11px at 150 percent instead of 14px. Targeted view-display Chrome test passed for merged cells at 100, 150 and 50 percent, title on hover and forced colors. Temporary local Chrome config removed. Vitest calc-options persisted formula markers, scoped lint, typecheck, Vite build and whitespace checks passed.
