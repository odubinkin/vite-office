---
id: "202612021230-3SASGG"
title: "Connect the Calc formula bar AutoSum menu"
status: "DOING"
priority: "high"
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
  updated_at: "2026-12-02T12:31:12.307Z"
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
    body: "Start: connect all native formula bar AutoSum actions and their required aggregate interpreter paths."
events:
  -
    type: "status"
    at: "2026-12-02T12:31:12.915Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect all native formula bar AutoSum actions and their required aggregate interpreter paths."
doc_version: 3
doc_updated_at: "2026-12-02T12:31:12.915Z"
doc_updated_by: "CODER"
description: "Expose every native formula bar aggregate through the existing AutoSum view path, including regular and filtered subtotal selections, and port the missing aggregate interpreter owners."
sections:
  Summary: |-
    Connect the Calc formula bar AutoSum menu

    Expose every native formula bar aggregate through the existing AutoSum view path, including regular and filtered subtotal selections, and port the missing aggregate interpreter owners.
  Scope: |-
    - In scope: Expose every native formula bar aggregate through the existing AutoSum view path, including regular and filtered subtotal selections, and port the missing aggregate interpreter owners.
    - Out of scope: unrelated refactors not required for "Connect the Calc formula bar AutoSum menu".
  Plan: |-
    1. Read pinned inputwin, autosum.ui, viewfun2 and aggregate interpreter source. Model the source menu identities and expose the existing DoAutoSum flow via the input line with its normal focus/selection behavior.
    2. Port the missing interpreter functions with their native shared count, min/max, variance/deviation and SUBTOTAL paths using existing value iterators, matrix, flags, errors and arithmetic. Preserve the existing direct Sum command.
    3. Verify focused mounted, source formula, matrix and filtered range regressions, provenance and repository code guards. Finish through Graphify and AgentPlane.
  Verify Steps: "Run one-worker affected Calc formula bar, AutoSum, interpreter aggregate, compiler/parser, subtotal/range and filter suites. Verify menu source order and IDs, primary Sum, keyboard/focus, formula text and output for all eleven choices, sample/population and empty/error/string cases, filtered SUBTOTAL selectors and preexisting Sum/Average/Product paths. Verify typecheck, scoped lint, format, authored JSDoc, pinned provenance, runtime semantics, Calc parity/resources, size, boundaries, and routing. Do not run the full test suite."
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

Connect the Calc formula bar AutoSum menu

Expose every native formula bar aggregate through the existing AutoSum view path, including regular and filtered subtotal selections, and port the missing aggregate interpreter owners.

## Scope

- In scope: Expose every native formula bar aggregate through the existing AutoSum view path, including regular and filtered subtotal selections, and port the missing aggregate interpreter owners.
- Out of scope: unrelated refactors not required for "Connect the Calc formula bar AutoSum menu".

## Plan

1. Read pinned inputwin, autosum.ui, viewfun2 and aggregate interpreter source. Model the source menu identities and expose the existing DoAutoSum flow via the input line with its normal focus/selection behavior.
2. Port the missing interpreter functions with their native shared count, min/max, variance/deviation and SUBTOTAL paths using existing value iterators, matrix, flags, errors and arithmetic. Preserve the existing direct Sum command.
3. Verify focused mounted, source formula, matrix and filtered range regressions, provenance and repository code guards. Finish through Graphify and AgentPlane.

## Verify Steps

Run one-worker affected Calc formula bar, AutoSum, interpreter aggregate, compiler/parser, subtotal/range and filter suites. Verify menu source order and IDs, primary Sum, keyboard/focus, formula text and output for all eleven choices, sample/population and empty/error/string cases, filtered SUBTOTAL selectors and preexisting Sum/Average/Product paths. Verify typecheck, scoped lint, format, authored JSDoc, pinned provenance, runtime semantics, Calc parity/resources, size, boundaries, and routing. Do not run the full test suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
