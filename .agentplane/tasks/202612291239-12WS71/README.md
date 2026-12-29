---
id: "202612291239-12WS71"
title: "Align Writer and Calc context menu access keys with VCL"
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
  updated_at: "2026-12-29T12:39:54.360Z"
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
    body: "Start: Reproduce and correct existing context menu letter handling."
events:
  -
    type: "status"
    at: "2026-12-29T12:39:55.088Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct existing context menu letter handling."
doc_version: 3
doc_updated_at: "2026-12-29T12:39:55.088Z"
doc_updated_by: "CODER"
description: "Audit existing context menu resources, mnemonic lookup, activation and child focus in both editors. Restore pinned access keys and verify with targeted unit and browser tests."
sections:
  Summary: |-
    Align Writer and Calc context menu access keys with VCL

    Audit existing context menu resources, mnemonic lookup, activation and child focus in both editors. Restore pinned access keys and verify with targeted unit and browser tests.
  Scope: |-
    - In scope: Audit existing context menu resources, mnemonic lookup, activation and child focus in both editors. Restore pinned access keys and verify with targeted unit and browser tests.
    - Out of scope: unrelated refactors not required for "Align Writer and Calc context menu access keys with VCL".
  Plan: "Compare popup menu behavior with pinned VCL, reproduce discrepancies in targeted tests, fix existing context menu input and resource projection, run targeted checks and close."
  Verify Steps: |-
    1. Compare context menu keys and labels with pinned VCL and XCU catalogs.
    2. Run targeted context menu unit and browser tests including access key regressions and verify resource generation.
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

Align Writer and Calc context menu access keys with VCL

Audit existing context menu resources, mnemonic lookup, activation and child focus in both editors. Restore pinned access keys and verify with targeted unit and browser tests.

## Scope

- In scope: Audit existing context menu resources, mnemonic lookup, activation and child focus in both editors. Restore pinned access keys and verify with targeted unit and browser tests.
- Out of scope: unrelated refactors not required for "Align Writer and Calc context menu access keys with VCL".

## Plan

Compare popup menu behavior with pinned VCL, reproduce discrepancies in targeted tests, fix existing context menu input and resource projection, run targeted checks and close.

## Verify Steps

1. Compare context menu keys and labels with pinned VCL and XCU catalogs.
2. Run targeted context menu unit and browser tests including access key regressions and verify resource generation.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
