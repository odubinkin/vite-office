---
id: "202612291220-YKVHKK"
title: "Align shared menu mnemonic lookup with VCL"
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
  updated_at: "2026-12-29T12:20:52.139Z"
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
    body: "Start: Reproduce and correct existing menu letter selection."
events:
  -
    type: "status"
    at: "2026-12-29T12:20:52.521Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct existing menu letter selection."
doc_version: 3
doc_updated_at: "2026-12-29T12:20:52.521Z"
doc_updated_by: "CODER"
description: "Trace native mnemonic resources and matching, correct letter handling in existing Writer and Calc menus and verify command dispatch and focus using focused tests."
sections:
  Summary: |-
    Align shared menu mnemonic lookup with VCL

    Trace native mnemonic resources and matching, correct letter handling in existing Writer and Calc menus and verify command dispatch and focus using focused tests.
  Scope: |-
    - In scope: Trace native mnemonic resources and matching, correct letter handling in existing Writer and Calc menus and verify command dispatch and focus using focused tests.
    - Out of scope: unrelated refactors not required for "Align shared menu mnemonic lookup with VCL".
  Plan: "Compare menu mnemonics with pinned VCL, reproduce discrepancies in targeted tests, fix existing menu letter handling, run targeted checks and close."
  Verify Steps: |-
    1. Compare menu character lookup with pinned VCL and command resources.
    2. Run targeted menu tests including mnemonic regressions.
    3. Check changed code with ESLint, Prettier and git diff --check.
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

Align shared menu mnemonic lookup with VCL

Trace native mnemonic resources and matching, correct letter handling in existing Writer and Calc menus and verify command dispatch and focus using focused tests.

## Scope

- In scope: Trace native mnemonic resources and matching, correct letter handling in existing Writer and Calc menus and verify command dispatch and focus using focused tests.
- Out of scope: unrelated refactors not required for "Align shared menu mnemonic lookup with VCL".

## Plan

Compare menu mnemonics with pinned VCL, reproduce discrepancies in targeted tests, fix existing menu letter handling, run targeted checks and close.

## Verify Steps

1. Compare menu character lookup with pinned VCL and command resources.
2. Run targeted menu tests including mnemonic regressions.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
