---
id: "202612291058-N7MTV1"
title: "Align Calc frozen pane drag transitions with upstream"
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
  updated_at: "2026-12-29T10:59:05.198Z"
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
    body: "Start: Reproduce and correct frozen pane tracking in existing Calc drags."
events:
  -
    type: "status"
    at: "2026-12-29T10:59:05.764Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct frozen pane tracking in existing Calc drags."
doc_version: 3
doc_updated_at: "2026-12-29T10:59:05.764Z"
doc_updated_by: "CODER"
description: "Audit and correct existing Calc reference and grid drag tracking across frozen pane boundaries, including pointer release."
sections:
  Summary: |-
    Align Calc frozen pane drag transitions with upstream

    Audit and correct existing Calc reference and grid drag tracking across frozen pane boundaries, including pointer release.
  Scope: |-
    - In scope: Audit and correct existing Calc reference and grid drag tracking across frozen pane boundaries, including pointer release.
    - Out of scope: unrelated refactors not required for "Align Calc frozen pane drag transitions with upstream".
  Plan: "Compare frozen pane transitions to pinned Calc, reproduce discrepancies in mounted tests, fix existing pointer tracking, run targeted checks and close."
  Verify Steps: |-
    1. Compare pointer transitions with pinned Calc grid source.
    2. Run targeted Calc drag and pane tests including a frozen boundary regression.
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

Align Calc frozen pane drag transitions with upstream

Audit and correct existing Calc reference and grid drag tracking across frozen pane boundaries, including pointer release.

## Scope

- In scope: Audit and correct existing Calc reference and grid drag tracking across frozen pane boundaries, including pointer release.
- Out of scope: unrelated refactors not required for "Align Calc frozen pane drag transitions with upstream".

## Plan

Compare frozen pane transitions to pinned Calc, reproduce discrepancies in mounted tests, fix existing pointer tracking, run targeted checks and close.

## Verify Steps

1. Compare pointer transitions with pinned Calc grid source.
2. Run targeted Calc drag and pane tests including a frozen boundary regression.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
