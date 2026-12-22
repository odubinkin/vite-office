---
id: "202612220611-5AN1Q0"
title: "Match vertical Calc in-cell editor growth while typing"
result_summary: "Aligned vertical growth of the live Calc editor with EditGrowY."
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
  updated_at: "2026-12-22T06:11:25.754Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T06:15:48.953Z"
  updated_by: "CODER"
  note: "Verified cdcd9dd59 with 34 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T06:15:49.452Z"
  updated_by: "EVALUATOR"
  note: "Calc live editing expands vertically through visible rows."
  evaluated_sha: "cdcd9dd59466de869f09d2d145195270e08e7ad3"
  blueprint_digest: "cb80c166430b1405430dabd554d7c8a8366e907cd730b8fce234fb849b43e197"
  evidence_refs:
    - ".agentplane/tasks/202612220611-5AN1Q0/README.md"
    - ".agentplane/tasks/202612220611-5AN1Q0/quality/20261222-061549452-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220611-5AN1Q0/quality/20261222-061549452-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220611-5AN1Q0/quality/20261222-061549452-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220611-5AN1Q0/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/cell-selection.spec.ts"
    - "apps/office/src/sc/browser/presentation/ScGridWindow.tsx"
    - "apps/office/src/sc/browser/presentation/ScCellInput.tsx"
  findings:
    - "Chrome verifies both baseline failures, lower edge, mixed character height, cancellation and history."
commit:
  hash: "cdcd9dd59466de869f09d2d145195270e08e7ad3"
  message: "🐛 5AN1Q0 code: grow live Calc editor through visible rows"
comments:
  -
    author: "CODER"
    body: "Start: compare Calc active edit height with upstream."
  -
    author: "CODER"
    body: "Verified: 34 targeted tests, 12 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T06:11:26.113Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Calc active edit height with upstream."
  -
    type: "verify"
    at: "2026-12-22T06:15:48.953Z"
    author: "CODER"
    state: "ok"
    note: "Verified cdcd9dd59 with 34 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T06:17:01.178Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 34 targeted tests, 12 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T06:17:01.179Z"
doc_updated_by: "CODER"
description: "Audit connected editor vertical sizing against ScViewData::EditGrowY, including draft paragraphs, pane boundaries and cancel."
sections:
  Summary: |-
    Match vertical Calc in-cell editor growth while typing

    Audit connected editor vertical sizing against ScViewData::EditGrowY, including draft paragraphs, pane boundaries and cancel.
  Scope: |-
    - In scope: Audit connected editor vertical sizing against ScViewData::EditGrowY, including draft paragraphs, pane boundaries and cancel.
    - Out of scope: unrelated refactors not required for "Match vertical Calc in-cell editor growth while typing".
  Plan: "Compare the connected vertical editor size with upstream EditGrowY, reproduce mismatches, correct draft growth and exercise focused tests. Preserve commands, dialogs and file behavior."
  Verify Steps: "Trace EditGrowY and actual editor size. Run targeted Calc edit tests and Chrome checks of draft growth, boundary, cancellation and history, lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T06:15:48.953Z — VERIFY — ok

    By: CODER

    Note: Verified cdcd9dd59 with 34 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T06:15:48.288Z, excerpt_hash=sha256:979cb6891f219443bd13c311c78b7e78f27ed39a036bdf66ceea55e959ec791f

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220611-5AN1Q0/blueprint/resolved-snapshot.json
    - old_digest: cb80c166430b1405430dabd554d7c8a8366e907cd730b8fce234fb849b43e197
    - current_digest: cb80c166430b1405430dabd554d7c8a8366e907cd730b8fce234fb849b43e197
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220611-5AN1Q0

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220611-5AN1Q0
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
  Findings: "ScViewData::EditGrowY in viewdata.cxx expands by rows before enabling scrolling. Both Ctrl+Enter and wrapped drafts stayed at 13 pixels with at least 30 required in Chrome. Use the multiline surface for wrapping and grow it up to the active pane limit without resizing underlying rows. Confirmed retained extent after Backspace and fresh geometry after Escape. Temporary Chrome configuration removed."
id_source: "generated"
---
## Summary

Match vertical Calc in-cell editor growth while typing

Audit connected editor vertical sizing against ScViewData::EditGrowY, including draft paragraphs, pane boundaries and cancel.

## Scope

- In scope: Audit connected editor vertical sizing against ScViewData::EditGrowY, including draft paragraphs, pane boundaries and cancel.
- Out of scope: unrelated refactors not required for "Match vertical Calc in-cell editor growth while typing".

## Plan

Compare the connected vertical editor size with upstream EditGrowY, reproduce mismatches, correct draft growth and exercise focused tests. Preserve commands, dialogs and file behavior.

## Verify Steps

Trace EditGrowY and actual editor size. Run targeted Calc edit tests and Chrome checks of draft growth, boundary, cancellation and history, lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T06:15:48.953Z — VERIFY — ok

By: CODER

Note: Verified cdcd9dd59 with 34 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T06:15:48.288Z, excerpt_hash=sha256:979cb6891f219443bd13c311c78b7e78f27ed39a036bdf66ceea55e959ec791f

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220611-5AN1Q0/blueprint/resolved-snapshot.json
- old_digest: cb80c166430b1405430dabd554d7c8a8366e907cd730b8fce234fb849b43e197
- current_digest: cb80c166430b1405430dabd554d7c8a8366e907cd730b8fce234fb849b43e197
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220611-5AN1Q0

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220611-5AN1Q0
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

ScViewData::EditGrowY in viewdata.cxx expands by rows before enabling scrolling. Both Ctrl+Enter and wrapped drafts stayed at 13 pixels with at least 30 required in Chrome. Use the multiline surface for wrapping and grow it up to the active pane limit without resizing underlying rows. Confirmed retained extent after Backspace and fresh geometry after Escape. Temporary Chrome configuration removed.
