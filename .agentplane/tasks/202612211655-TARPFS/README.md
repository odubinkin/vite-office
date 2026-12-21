---
id: "202612211655-TARPFS"
title: "Audit Calc sheet tab selection and scrolling"
result_summary: "Aligned Calc sheet strip selection, wheel handling, edge alignment and symbols with VCL."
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
  updated_at: "2026-12-21T16:56:09.657Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T17:02:25.429Z"
  updated_by: "CODER"
  note: "Verified 2749c3f78 with 21 sheet unit tests, 4 targeted Chrome tests, Vite build, TypeScript, lint and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T17:02:25.920Z"
  updated_by: "EVALUATOR"
  note: "Sheet bar matches the reviewed VCL press and wheel paths."
  evaluated_sha: "2749c3f78df6ce8e870b65e8dbf8da321bd41f88"
  blueprint_digest: "29fd7bb6be8054d5a8ce6b8f23e0afe7710ac46c88f403d67e0cde89104af792"
  evidence_refs:
    - ".agentplane/tasks/202612211655-TARPFS/README.md"
    - ".agentplane/tasks/202612211655-TARPFS/quality/20261221-170225920-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211655-TARPFS/quality/20261221-170225920-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211655-TARPFS/quality/20261221-170225920-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211655-TARPFS/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/sheet-tabs.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-sheet-commands.test.tsx"
  findings:
    - "Both previously failing browser cases passed including RTL and blank-strip group handling."
commit:
  hash: "2749c3f78df6ce8e870b65e8dbf8da321bd41f88"
  message: "🐛 TARPFS code: align Calc sheet press selection, strip scrolling and symbols with VCL"
comments:
  -
    author: "CODER"
    body: "Start: compare sheet tab controls and selection behavior against native Calc and VCL."
  -
    author: "CODER"
    body: "Verified: Sheet selection, scrolling, mirrored layout and popup checks passed."
events:
  -
    type: "status"
    at: "2026-12-21T16:56:27.941Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare sheet tab controls and selection behavior against native Calc and VCL."
  -
    type: "verify"
    at: "2026-12-21T17:02:25.429Z"
    author: "CODER"
    state: "ok"
    note: "Verified 2749c3f78 with 21 sheet unit tests, 4 targeted Chrome tests, Vite build, TypeScript, lint and whitespace checks."
  -
    type: "status"
    at: "2026-12-21T17:03:36.017Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Sheet selection, scrolling, mirrored layout and popup checks passed."
doc_version: 3
doc_updated_at: "2026-12-21T17:03:36.018Z"
doc_updated_by: "CODER"
description: "Compare connected sheet tabs with Calc and VCL including modifiers, pointer selection, tab strip visibility and navigation. Correct existing behavior without adding controls, changing dialogs or touching file flows."
sections:
  Summary: |-
    Audit Calc sheet tab selection and scrolling

    Compare connected sheet tabs with Calc and VCL including modifiers, pointer selection, tab strip visibility and navigation. Correct existing behavior without adding controls, changing dialogs or touching file flows.
  Scope: |-
    - In scope: Compare connected sheet tabs with Calc and VCL including modifiers, pointer selection, tab strip visibility and navigation. Correct existing behavior without adding controls, changing dialogs or touching file flows.
    - Out of scope: unrelated refactors not required for "Audit Calc sheet tab selection and scrolling".
  Plan: "Check Calc sheet tab selection, visibility and navigation against native VCL and Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL and Calc tab handlers. Run targeted Calc sheet tab unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T17:02:25.429Z — VERIFY — ok

    By: CODER

    Note: Verified 2749c3f78 with 21 sheet unit tests, 4 targeted Chrome tests, Vite build, TypeScript, lint and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T17:02:24.784Z, excerpt_hash=sha256:d6eac41c7f1f6ae12cae802e746fe2f0453f886ebc7de440ba5c9fdb321de189

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211655-TARPFS/blueprint/resolved-snapshot.json
    - old_digest: 29fd7bb6be8054d5a8ce6b8f23e0afe7710ac46c88f403d67e0cde89104af792
    - current_digest: 29fd7bb6be8054d5a8ce6b8f23e0afe7710ac46c88f403d67e0cde89104af792
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211655-TARPFS

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211655-TARPFS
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
  Findings: "Compared svtools/source/control/tabbar.cxx PreNotify, ImplGetLastFirstPos, SetCurPageId and MouseButtonDown, Calc tabcont.cxx MouseButtonUp and VCL decoview.cxx symbols. Chrome reproduced both failures before implementation (wheel left the first sheet visible and mouse press left the old sheet active). Both regressions and two sheet context viewport checks passed after Vite build. Ran npm run test:calc -- calc-sheet-{commands,direction,rename,popup,protection,insert}.test.tsx --maxWorkers=1 (21 passed), npm run typecheck, scoped Prettier and ESLint, git diff --cached --check and Playwright calc/sheet-tabs and calc/sheet-context-menu via temporary Chrome channel config (removed). No full run."
id_source: "generated"
---
## Summary

Audit Calc sheet tab selection and scrolling

Compare connected sheet tabs with Calc and VCL including modifiers, pointer selection, tab strip visibility and navigation. Correct existing behavior without adding controls, changing dialogs or touching file flows.

## Scope

- In scope: Compare connected sheet tabs with Calc and VCL including modifiers, pointer selection, tab strip visibility and navigation. Correct existing behavior without adding controls, changing dialogs or touching file flows.
- Out of scope: unrelated refactors not required for "Audit Calc sheet tab selection and scrolling".

## Plan

Check Calc sheet tab selection, visibility and navigation against native VCL and Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL and Calc tab handlers. Run targeted Calc sheet tab unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T17:02:25.429Z — VERIFY — ok

By: CODER

Note: Verified 2749c3f78 with 21 sheet unit tests, 4 targeted Chrome tests, Vite build, TypeScript, lint and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T17:02:24.784Z, excerpt_hash=sha256:d6eac41c7f1f6ae12cae802e746fe2f0453f886ebc7de440ba5c9fdb321de189

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211655-TARPFS/blueprint/resolved-snapshot.json
- old_digest: 29fd7bb6be8054d5a8ce6b8f23e0afe7710ac46c88f403d67e0cde89104af792
- current_digest: 29fd7bb6be8054d5a8ce6b8f23e0afe7710ac46c88f403d67e0cde89104af792
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211655-TARPFS

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211655-TARPFS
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

Compared svtools/source/control/tabbar.cxx PreNotify, ImplGetLastFirstPos, SetCurPageId and MouseButtonDown, Calc tabcont.cxx MouseButtonUp and VCL decoview.cxx symbols. Chrome reproduced both failures before implementation (wheel left the first sheet visible and mouse press left the old sheet active). Both regressions and two sheet context viewport checks passed after Vite build. Ran npm run test:calc -- calc-sheet-{commands,direction,rename,popup,protection,insert}.test.tsx --maxWorkers=1 (21 passed), npm run typecheck, scoped Prettier and ESLint, git diff --cached --check and Playwright calc/sheet-tabs and calc/sheet-context-menu via temporary Chrome channel config (removed). No full run.
