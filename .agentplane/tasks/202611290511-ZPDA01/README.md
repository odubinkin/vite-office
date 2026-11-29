---
id: "202611290511-ZPDA01"
title: "Enforce Calc validity rules in native input completion"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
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
  state: "pending"
  updated_at: null
  updated_by: null
  note: null
  attempts: 0
commit: null
comments:
  -
    author: "CODER"
    body: "Start: enforce Calc validation in interactive input and preserve the native acceptance continuation."
events:
  -
    type: "status"
    at: "2026-11-29T05:11:37.385Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: enforce Calc validation in interactive input and preserve the native acceptance continuation."
doc_version: 3
doc_updated_at: "2026-11-29T05:11:37.385Z"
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
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: ""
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
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
