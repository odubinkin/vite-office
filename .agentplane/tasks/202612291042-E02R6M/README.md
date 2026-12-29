---
id: "202612291042-E02R6M"
title: "Audit Calc formula reference cursor movement and merge transitions"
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
  updated_at: "2026-12-29T10:42:55.453Z"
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
    body: "Start: trace Calc table command selection boundaries using pinned sources and targeted regressions."
events:
  -
    type: "status"
    at: "2026-12-29T10:42:56.578Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace Calc table command selection boundaries using pinned sources and targeted regressions."
doc_version: 3
doc_updated_at: "2026-12-29T10:42:56.578Z"
doc_updated_by: "CODER"
description: "Verify existing Calc formula reference keyboard movement and state transitions against pinned Calc sources. Correct confirmed cursor discrepancies and test through connected commands."
sections:
  Summary: |-
    Audit Calc formula reference cursor movement and merge transitions

    Verify existing Calc formula reference keyboard movement and state transitions against pinned Calc sources. Correct confirmed cursor discrepancies and test through connected commands.
  Scope: |-
    - In scope: Verify existing Calc formula reference keyboard movement and state transitions against pinned Calc sources. Correct confirmed cursor discrepancies and test through connected commands.
    - Out of scope: unrelated refactors not required for "Audit Calc formula reference cursor movement and merge transitions".
  Plan: "Trace formula navigation through Calc commands, reproduce reference cursor discrepancies, correct affected range handling and add targeted regression coverage."
  Verify Steps: "Compare against pinned Calc selection handling. Run targeted Calc regression tests for reference input and cursor movement, scoped ESLint, Prettier and git diff --check."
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

Audit Calc formula reference cursor movement and merge transitions

Verify existing Calc formula reference keyboard movement and state transitions against pinned Calc sources. Correct confirmed cursor discrepancies and test through connected commands.

## Scope

- In scope: Verify existing Calc formula reference keyboard movement and state transitions against pinned Calc sources. Correct confirmed cursor discrepancies and test through connected commands.
- Out of scope: unrelated refactors not required for "Audit Calc formula reference cursor movement and merge transitions".

## Plan

Trace formula navigation through Calc commands, reproduce reference cursor discrepancies, correct affected range handling and add targeted regression coverage.

## Verify Steps

Compare against pinned Calc selection handling. Run targeted Calc regression tests for reference input and cursor movement, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
