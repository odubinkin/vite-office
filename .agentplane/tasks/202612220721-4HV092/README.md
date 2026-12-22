---
id: "202612220721-4HV092"
title: "Audit Writer viewport after inline and border formatting"
result_summary: "Aligned Writer viewport after inline formatting."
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
  updated_at: "2026-12-22T07:21:20.568Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T07:26:28.578Z"
  updated_by: "CODER"
  note: "Verified b5ed19818 with 33 targeted Writer tests, 15 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T07:26:29.078Z"
  updated_by: "EVALUATOR"
  note: "Writer reveals stationary selections and pending typing formats on later pages."
  evaluated_sha: "b5ed19818bde9e3ed64e372897816828eeaae155"
  blueprint_digest: "34da06147161e4e8e1159be277c1b8402681594542daaef87bbc9ef51708f3b8"
  evidence_refs:
    - ".agentplane/tasks/202612220721-4HV092/README.md"
    - ".agentplane/tasks/202612220721-4HV092/quality/20261222-072629078-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220721-4HV092/quality/20261222-072629078-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220721-4HV092/quality/20261222-072629078-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220721-4HV092/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-viewport.spec.ts"
    - "apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts"
    - "apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts"
  findings:
    - "The four Chrome failures now pass, including subsequent input, selection and history checks."
commit:
  hash: "b5ed19818bde9e3ed64e372897816828eeaae155"
  message: "🐛 4HV092 code: reveal Writer selections and carets after character formatting"
comments:
  -
    author: "CODER"
    body: "Start: compare Writer inline formatting and borders with upstream cursor updates."
  -
    author: "CODER"
    body: "Verified: 33 targeted tests, 15 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T07:21:20.929Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Writer inline formatting and borders with upstream cursor updates."
  -
    type: "verify"
    at: "2026-12-22T07:26:28.578Z"
    author: "CODER"
    state: "ok"
    note: "Verified b5ed19818 with 33 targeted Writer tests, 15 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T07:27:42.720Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 33 targeted tests, 15 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T07:27:42.721Z"
doc_updated_by: "CODER"
description: "Compare connected Writer formatting with upstream cursor reveal for stationary text and table selections and fix confirmed discrepancies."
sections:
  Summary: |-
    Audit Writer viewport after inline and border formatting

    Compare connected Writer formatting with upstream cursor reveal for stationary text and table selections and fix confirmed discrepancies.
  Scope: |-
    - In scope: Compare connected Writer formatting with upstream cursor reveal for stationary text and table selections and fix confirmed discrepancies.
    - Out of scope: unrelated refactors not required for "Audit Writer viewport after inline and border formatting".
  Plan: "Compare connected inline and table border formatting and cursor reveal with upstream. Reproduce stationary text or table selection mismatches on later pages, fix and verify. Preserve passive scrolling, dialog and file behavior."
  Verify Steps: "Trace upstream cursor updates for inline and table border commands. Run focused later-page formatting and history Chrome regressions, relevant Writer tests, scoped lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T07:26:28.578Z — VERIFY — ok

    By: CODER

    Note: Verified b5ed19818 with 33 targeted Writer tests, 15 Chrome scenarios, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T07:26:27.921Z, excerpt_hash=sha256:0dc7e6964f7b51593aacc004dcda7eadd30c7e24fbb2aaf3ff3bf5ba65ae4f16

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220721-4HV092/blueprint/resolved-snapshot.json
    - old_digest: 34da06147161e4e8e1159be277c1b8402681594542daaef87bbc9ef51708f3b8
    - current_digest: 34da06147161e4e8e1159be277c1b8402681594542daaef87bbc9ef51708f3b8
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220721-4HV092

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220721-4HV092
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
  Findings: "SwEditShell::SetAttrItem and SetAttrSet end actions and SwCursorShell::EndAction requests SCROLLWIN. Four Chrome checks reproduced zero viewport intersection for Bold on selections and pending Italic at collapsed carets in paragraphs and cells. Track explicit character requests separately from passive caret updates and document revisions. The Writer table toolbar excludes SetBorderStyle in writer-ui.generated.json. Preserved dialog-only border controls and checked row drag. Removed temporary Chrome config."
id_source: "generated"
---
## Summary

Audit Writer viewport after inline and border formatting

Compare connected Writer formatting with upstream cursor reveal for stationary text and table selections and fix confirmed discrepancies.

## Scope

- In scope: Compare connected Writer formatting with upstream cursor reveal for stationary text and table selections and fix confirmed discrepancies.
- Out of scope: unrelated refactors not required for "Audit Writer viewport after inline and border formatting".

## Plan

Compare connected inline and table border formatting and cursor reveal with upstream. Reproduce stationary text or table selection mismatches on later pages, fix and verify. Preserve passive scrolling, dialog and file behavior.

## Verify Steps

Trace upstream cursor updates for inline and table border commands. Run focused later-page formatting and history Chrome regressions, relevant Writer tests, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T07:26:28.578Z — VERIFY — ok

By: CODER

Note: Verified b5ed19818 with 33 targeted Writer tests, 15 Chrome scenarios, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T07:26:27.921Z, excerpt_hash=sha256:0dc7e6964f7b51593aacc004dcda7eadd30c7e24fbb2aaf3ff3bf5ba65ae4f16

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220721-4HV092/blueprint/resolved-snapshot.json
- old_digest: 34da06147161e4e8e1159be277c1b8402681594542daaef87bbc9ef51708f3b8
- current_digest: 34da06147161e4e8e1159be277c1b8402681594542daaef87bbc9ef51708f3b8
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220721-4HV092

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220721-4HV092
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

SwEditShell::SetAttrItem and SetAttrSet end actions and SwCursorShell::EndAction requests SCROLLWIN. Four Chrome checks reproduced zero viewport intersection for Bold on selections and pending Italic at collapsed carets in paragraphs and cells. Track explicit character requests separately from passive caret updates and document revisions. The Writer table toolbar excludes SetBorderStyle in writer-ui.generated.json. Preserved dialog-only border controls and checked row drag. Removed temporary Chrome config.
