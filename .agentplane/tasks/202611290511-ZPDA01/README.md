---
id: "202611290511-ZPDA01"
title: "Enforce Calc validity rules in native input completion"
result_summary: "Connected native interactive Calc validity rules and asynchronous input error responses."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T05:11:37.025Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T05:21:19.589Z"
  updated_by: "CODER"
  note: "39 one-worker tests passed in twelve affected modules. Office types, scoped ESLint, Prettier and JSDoc, Calc inventory and provenance, file size, module boundaries and routing passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T05:21:21.861Z"
  updated_by: "EVALUATOR"
  note: "The native interactive validation modes and alert continuation have passing focused evidence."
  evaluated_sha: "114a948a6cbb72c9e92900bcf0ff98111ba00963"
  blueprint_digest: "f6062ba5f7c6e882367841f2631ec454163bd17b91e24e87b96386a2c42bc8de"
  evidence_refs:
    - ".agentplane/tasks/202611290511-ZPDA01/README.md"
    - ".agentplane/tasks/202611290511-ZPDA01/quality/20261129-052121861-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290511-ZPDA01/quality/20261129-052121861-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290511-ZPDA01/quality/20261129-052121861-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290511-ZPDA01/blueprint/resolved-snapshot.json"
    - "apps/office/src/sc/browser/presentation/calc-validation-input.test.tsx"
    - "apps/office/src/sc/source/core/data/validation-input.test.ts"
    - "docs/program/calc-upstream-suspected-issues.md"
  findings:
    - "Typed values, formula results, custom candidate restoration, Stop, Warning, Information and silent rejection are verified with the real input and history owners."
    - "The direct-write slot and unaffected matrix, ODS, and grid input paths pass targeted regression coverage."
commit:
  hash: "114a948a6cbb72c9e92900bcf0ff98111ba00963"
  message: "🧩 ZPDA01 code: validate interactive Calc input"
comments:
  -
    author: "CODER"
    body: "Start: enforce Calc validation in interactive input and preserve the native acceptance continuation."
  -
    author: "CODER"
    body: "Verified: 39 focused tests across twelve modules and all declared static and provenance checks passed."
events:
  -
    type: "status"
    at: "2026-11-29T05:11:37.385Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: enforce Calc validation in interactive input and preserve the native acceptance continuation."
  -
    type: "verify"
    at: "2026-11-29T05:21:19.589Z"
    author: "CODER"
    state: "ok"
    note: "39 one-worker tests passed in twelve affected modules. Office types, scoped ESLint, Prettier and JSDoc, Calc inventory and provenance, file size, module boundaries and routing passed."
  -
    type: "status"
    at: "2026-11-29T05:22:56.112Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 39 focused tests across twelve modules and all declared static and provenance checks passed."
doc_version: 3
doc_updated_at: "2026-11-29T05:22:56.113Z"
doc_updated_by: "CODER"
description: "Evaluate native validation modes for user-entered scalar and formula values at the original input cursor. Connect Stop, Warning, Information, and Reject silently to the native input completion and preserve accepted input/history semantics. Retain stored macro configuration with the existing absent browser macro execution boundary."
sections:
  Summary: |-
    Enforce Calc validity rules in native input completion

    Evaluate native validation modes for user-entered scalar and formula values at the original input cursor. Connect Stop, Warning, Information, and Reject silently to the native input completion and preserve accepted input/history semantics. Retain stored macro configuration with the existing absent browser macro execution boundary.
  Scope: |-
    - In scope: Evaluate native validation modes for user-entered scalar and formula values at the original input cursor. Connect Stop, Warning, Information, and Reject silently to the native input completion and preserve accepted input/history semantics. Retain stored macro configuration with the existing absent browser macro execution boundary.
    - Out of scope: unrelated refactors not required for "Enforce Calc validity rules in native input completion".
  Plan: "Trace the pinned ScValidationData and ScInputHandler admission, temporary formula results and continuation. Implement native scalar and formula checks and alerts through the existing Calc draft, document input and history owners. Cover interactive input, cancel/confirm, edit persistence and focused regression tests. Use the browser Sfx dialog lifecycle and keep script execution with the separate macro service."
  Verify Steps: |-
    Trace pinned validat.cxx, simpleformulacalc.cxx and inputhdl.cxx through the native validation modes and error completion.
    Run only affected Calc validation, formula, input and mounted grid tests with one worker. Cover invalid rejection without history, accepted warnings and information, disabled alerts, typed list and formatted operand checks, custom same-cell rules and protected edit preservation.
    Run Office typecheck, scoped lint, format and JSDoc, Calc inventory and provenance, file size, module boundaries and routing checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T05:21:19.589Z — VERIFY — ok

    By: CODER

    Note: 39 one-worker tests passed in twelve affected modules. Office types, scoped ESLint, Prettier and JSDoc, Calc inventory and provenance, file size, module boundaries and routing passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T05:21:03.593Z, excerpt_hash=sha256:c47afeedce855e018825c7716c3b6289ae5abc889c17b9614e3bb84c4b7452a4

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290511-ZPDA01/blueprint/resolved-snapshot.json
    - old_digest: f6062ba5f7c6e882367841f2631ec454163bd17b91e24e87b96386a2c42bc8de
    - current_digest: f6062ba5f7c6e882367841f2631ec454163bd17b91e24e87b96386a2c42bc8de
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290511-ZPDA01

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290511-ZPDA01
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
  Findings: |-
    - **Command:** Office Vitest with the pinned-vendor Calc config and `--maxWorkers=1`. **Result:** pass. **Evidence:** 39 tests in twelve affected modules. **Scope:** scalar, formatted length, formula, typed list, custom candidate restoration, Stop/Warning/Information/silent responses, direct-write slot, draft cancellation and history, shared input mode, rule authoring, ODS and formula matrix regressions.
    - **Command:** `npm run typecheck --workspace @vite-office/office -- --singleThreaded`, scoped ESLint, Prettier and JSDoc, Calc registry and provenance, `npm run check:dependencies`, `npm run check:file-size`, and AgentPlane routing. **Result:** pass. **Scope:** affected code, source ownership and repository boundaries.
    - **Source finding:** CALC-901 records the original validity comparison of formula-produced text with quotes.
    - **Boundary:** Macro alert settings are retained. The browser has no macro execution service. The input handler discards the invalid entry in that mode.
id_source: "generated"
---
## Summary

Enforce Calc validity rules in native input completion

Evaluate native validation modes for user-entered scalar and formula values at the original input cursor. Connect Stop, Warning, Information, and Reject silently to the native input completion and preserve accepted input/history semantics. Retain stored macro configuration with the existing absent browser macro execution boundary.

## Scope

- In scope: Evaluate native validation modes for user-entered scalar and formula values at the original input cursor. Connect Stop, Warning, Information, and Reject silently to the native input completion and preserve accepted input/history semantics. Retain stored macro configuration with the existing absent browser macro execution boundary.
- Out of scope: unrelated refactors not required for "Enforce Calc validity rules in native input completion".

## Plan

Trace the pinned ScValidationData and ScInputHandler admission, temporary formula results and continuation. Implement native scalar and formula checks and alerts through the existing Calc draft, document input and history owners. Cover interactive input, cancel/confirm, edit persistence and focused regression tests. Use the browser Sfx dialog lifecycle and keep script execution with the separate macro service.

## Verify Steps

Trace pinned validat.cxx, simpleformulacalc.cxx and inputhdl.cxx through the native validation modes and error completion.
Run only affected Calc validation, formula, input and mounted grid tests with one worker. Cover invalid rejection without history, accepted warnings and information, disabled alerts, typed list and formatted operand checks, custom same-cell rules and protected edit preservation.
Run Office typecheck, scoped lint, format and JSDoc, Calc inventory and provenance, file size, module boundaries and routing checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T05:21:19.589Z — VERIFY — ok

By: CODER

Note: 39 one-worker tests passed in twelve affected modules. Office types, scoped ESLint, Prettier and JSDoc, Calc inventory and provenance, file size, module boundaries and routing passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T05:21:03.593Z, excerpt_hash=sha256:c47afeedce855e018825c7716c3b6289ae5abc889c17b9614e3bb84c4b7452a4

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290511-ZPDA01/blueprint/resolved-snapshot.json
- old_digest: f6062ba5f7c6e882367841f2631ec454163bd17b91e24e87b96386a2c42bc8de
- current_digest: f6062ba5f7c6e882367841f2631ec454163bd17b91e24e87b96386a2c42bc8de
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290511-ZPDA01

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290511-ZPDA01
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

- **Command:** Office Vitest with the pinned-vendor Calc config and `--maxWorkers=1`. **Result:** pass. **Evidence:** 39 tests in twelve affected modules. **Scope:** scalar, formatted length, formula, typed list, custom candidate restoration, Stop/Warning/Information/silent responses, direct-write slot, draft cancellation and history, shared input mode, rule authoring, ODS and formula matrix regressions.
- **Command:** `npm run typecheck --workspace @vite-office/office -- --singleThreaded`, scoped ESLint, Prettier and JSDoc, Calc registry and provenance, `npm run check:dependencies`, `npm run check:file-size`, and AgentPlane routing. **Result:** pass. **Scope:** affected code, source ownership and repository boundaries.
- **Source finding:** CALC-901 records the original validity comparison of formula-produced text with quotes.
- **Boundary:** Macro alert settings are retained. The browser has no macro execution service. The input handler discards the invalid entry in that mode.
