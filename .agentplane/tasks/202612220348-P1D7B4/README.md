---
id: "202612220348-P1D7B4"
title: "Audit Calc modified cell selection and drag gestures"
result_summary: "Aligned Calc active block extension with native selection lifetime across mouse release and command replacement."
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
  updated_at: "2026-12-22T03:48:21.358Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T03:59:46.087Z"
  updated_by: "CODER"
  note: "Verified 7db6f3a69 with 48 targeted unit and 13 Chrome checks including both formerly failing Ctrl rectangle cases, typecheck, build and scoped lint."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T03:59:46.584Z"
  updated_by: "EVALUATOR"
  note: "The last block remains editable in both directions across release."
  evaluated_sha: "7db6f3a690cde5d02d7841bf444a32365570b37b"
  blueprint_digest: "d95daed4dedd962dcbfa963fe5d5a4d9b70cea19c009eebb8d6cc1d4ecdcd0ab"
  evidence_refs:
    - ".agentplane/tasks/202612220348-P1D7B4/README.md"
    - ".agentplane/tasks/202612220348-P1D7B4/quality/20261222-035946584-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220348-P1D7B4/quality/20261222-035946584-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220348-P1D7B4/quality/20261222-035946584-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220348-P1D7B4/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/cell-selection.spec.ts"
    - "apps/office/src/sc/source/ui/view/tabview3.ts"
  findings:
    - "Restoring the active rectangle preserves earlier marks and respects geometry replacements."
commit:
  hash: "7db6f3a690cde5d02d7841bf444a32365570b37b"
  message: "🐛 P1D7B4 code: preserve the editable Calc block across Ctrl and Shift gestures"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc Ctrl and Shift mouse selection, dragging and range subtraction."
  -
    author: "CODER"
    body: "Verified: Both reproduced Ctrl block regressions and Shift keyboard reversal passed alongside 48 unit and 13 Chrome checks, lint, build and typecheck."
events:
  -
    type: "status"
    at: "2026-12-22T03:48:21.718Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc Ctrl and Shift mouse selection, dragging and range subtraction."
  -
    type: "verify"
    at: "2026-12-22T03:59:46.087Z"
    author: "CODER"
    state: "ok"
    note: "Verified 7db6f3a69 with 48 targeted unit and 13 Chrome checks including both formerly failing Ctrl rectangle cases, typecheck, build and scoped lint."
  -
    type: "status"
    at: "2026-12-22T04:00:57.640Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Both reproduced Ctrl block regressions and Shift keyboard reversal passed alongside 48 unit and 13 Chrome checks, lint, build and typecheck."
doc_version: 3
doc_updated_at: "2026-12-22T04:00:57.641Z"
doc_updated_by: "CODER"
description: "Trace already connected Ctrl and Shift selection, range extension and subtraction against VCL and Calc. Reproduce and correct differences without new commands or dialog or file changes."
sections:
  Summary: |-
    Audit Calc modified cell selection and drag gestures

    Trace already connected Ctrl and Shift selection, range extension and subtraction against VCL and Calc. Reproduce and correct differences without new commands or dialog or file changes.
  Scope: |-
    - In scope: Trace already connected Ctrl and Shift selection, range extension and subtraction against VCL and Calc. Reproduce and correct differences without new commands or dialog or file changes.
    - Out of scope: unrelated refactors not required for "Audit Calc modified cell selection and drag gestures".
  Plan: "Check Calc Ctrl and Shift mouse selection, dragging and range subtraction against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL SelectionEngine and ScViewFunctionSet gestures. Run targeted Calc pointer selection unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T03:59:46.087Z — VERIFY — ok

    By: CODER

    Note: Verified 7db6f3a69 with 48 targeted unit and 13 Chrome checks including both formerly failing Ctrl rectangle cases, typecheck, build and scoped lint.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T03:59:45.433Z, excerpt_hash=sha256:746d049f7f584b52023450f0269e3ab47bd0ba565d3c560740cc155ae52adb0e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220348-P1D7B4/blueprint/resolved-snapshot.json
    - old_digest: d95daed4dedd962dcbfa963fe5d5a4d9b70cea19c009eebb8d6cc1d4ecdcd0ab
    - current_digest: d95daed4dedd962dcbfa963fe5d5a4d9b70cea19c009eebb8d6cc1d4ecdcd0ab
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220348-P1D7B4

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220348-P1D7B4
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
  Findings: "VCL seleng.cxx retains the anchor across release. Calc gridwin.cxx, select.cxx and tabview2.cxx maintain the editable block while viewdata.cxx GetSimpleArea simplifies a copy. Both initial Chrome cases failed at G7 after shrinking D4:G7 to E5 over A1:B2 or A1:H8. Preserving the current block through publication fixes both signs and keyboard reversal, invalidating it on selection replacement. In apps/office, npm run test:calc -- pointer-selection.test mouse-block.test src/sc/source/core/data/markdata.test calc-selection-mode.test calc-cell-selection.test --maxWorkers=1 passed 48 checks. npm run typecheck, scoped ESLint, Vite build and 13 selected Playwright cases from cell-selection.spec and header-gestures.spec passed with local Chrome. Temporary channel config removed."
id_source: "generated"
---
## Summary

Audit Calc modified cell selection and drag gestures

Trace already connected Ctrl and Shift selection, range extension and subtraction against VCL and Calc. Reproduce and correct differences without new commands or dialog or file changes.

## Scope

- In scope: Trace already connected Ctrl and Shift selection, range extension and subtraction against VCL and Calc. Reproduce and correct differences without new commands or dialog or file changes.
- Out of scope: unrelated refactors not required for "Audit Calc modified cell selection and drag gestures".

## Plan

Check Calc Ctrl and Shift mouse selection, dragging and range subtraction against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL SelectionEngine and ScViewFunctionSet gestures. Run targeted Calc pointer selection unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T03:59:46.087Z — VERIFY — ok

By: CODER

Note: Verified 7db6f3a69 with 48 targeted unit and 13 Chrome checks including both formerly failing Ctrl rectangle cases, typecheck, build and scoped lint.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T03:59:45.433Z, excerpt_hash=sha256:746d049f7f584b52023450f0269e3ab47bd0ba565d3c560740cc155ae52adb0e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220348-P1D7B4/blueprint/resolved-snapshot.json
- old_digest: d95daed4dedd962dcbfa963fe5d5a4d9b70cea19c009eebb8d6cc1d4ecdcd0ab
- current_digest: d95daed4dedd962dcbfa963fe5d5a4d9b70cea19c009eebb8d6cc1d4ecdcd0ab
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220348-P1D7B4

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220348-P1D7B4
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

VCL seleng.cxx retains the anchor across release. Calc gridwin.cxx, select.cxx and tabview2.cxx maintain the editable block while viewdata.cxx GetSimpleArea simplifies a copy. Both initial Chrome cases failed at G7 after shrinking D4:G7 to E5 over A1:B2 or A1:H8. Preserving the current block through publication fixes both signs and keyboard reversal, invalidating it on selection replacement. In apps/office, npm run test:calc -- pointer-selection.test mouse-block.test src/sc/source/core/data/markdata.test calc-selection-mode.test calc-cell-selection.test --maxWorkers=1 passed 48 checks. npm run typecheck, scoped ESLint, Vite build and 13 selected Playwright cases from cell-selection.spec and header-gestures.spec passed with local Chrome. Temporary channel config removed.
