---
id: "202612212001-KZG406"
title: "Audit existing Calc input and selection preferences in grid interaction"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-21T20:01:57.477Z"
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
    body: "Start: inspect Calc input preferences and grid selection with keyboard and mouse."
events:
  -
    type: "status"
    at: "2026-12-21T20:01:57.836Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc input preferences and grid selection with keyboard and mouse."
doc_version: 3
doc_updated_at: "2026-12-21T20:01:57.836Z"
doc_updated_by: "CODER"
description: "Compare active profile defaults and use of configured selection and edit options against Calc schema and upstream view handlers. Resolve observed discrepancies in existing grid UI with focused tests."
sections:
  Summary: |-
    Audit existing Calc input and selection preferences in grid interaction

    Compare active profile defaults and use of configured selection and edit options against Calc schema and upstream view handlers. Resolve observed discrepancies in existing grid UI with focused tests.
  Scope: |-
    - In scope: Compare active profile defaults and use of configured selection and edit options against Calc schema and upstream view handlers. Resolve observed discrepancies in existing grid UI with focused tests.
    - Out of scope: unrelated refactors not required for "Audit existing Calc input and selection preferences in grid interaction".
  Plan: "Check Calc input preferences and grid selection with keyboard and mouse against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc.xcs, ScInputOptions and grid interaction handlers. Run targeted Calc selection unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit existing Calc input and selection preferences in grid interaction

Compare active profile defaults and use of configured selection and edit options against Calc schema and upstream view handlers. Resolve observed discrepancies in existing grid UI with focused tests.

## Scope

- In scope: Compare active profile defaults and use of configured selection and edit options against Calc schema and upstream view handlers. Resolve observed discrepancies in existing grid UI with focused tests.
- Out of scope: unrelated refactors not required for "Audit existing Calc input and selection preferences in grid interaction".

## Plan

Check Calc input preferences and grid selection with keyboard and mouse against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc.xcs, ScInputOptions and grid interaction handlers. Run targeted Calc selection unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
