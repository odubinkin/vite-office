---
id: "202612220223-GSEDYE"
title: "Audit Writer page travel in vertical table text"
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
  updated_at: "2026-12-22T02:24:05.365Z"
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
    body: "Start: inspect Writer PageUp and PageDown in vertical and bottom-up table cells."
events:
  -
    type: "status"
    at: "2026-12-22T02:24:05.724Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer PageUp and PageDown in vertical and bottom-up table cells."
doc_version: 3
doc_updated_at: "2026-12-22T02:24:05.724Z"
doc_updated_by: "CODER"
description: "Compare existing screen navigation and caret placement in vertical Writer cells with upstream, including bottom-up text. Preserve dialog and file behavior."
sections:
  Summary: |-
    Audit Writer page travel in vertical table text

    Compare existing screen navigation and caret placement in vertical Writer cells with upstream, including bottom-up text. Preserve dialog and file behavior.
  Scope: |-
    - In scope: Compare existing screen navigation and caret placement in vertical Writer cells with upstream, including bottom-up text. Preserve dialog and file behavior.
    - Out of scope: unrelated refactors not required for "Audit Writer page travel in vertical table text".
  Plan: "Check Writer PageUp and PageDown in vertical and bottom-up table cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer layout hit testing and SwWrtShell page travel. Run targeted Writer text geometry and Chrome table travel checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer page travel in vertical table text

Compare existing screen navigation and caret placement in vertical Writer cells with upstream, including bottom-up text. Preserve dialog and file behavior.

## Scope

- In scope: Compare existing screen navigation and caret placement in vertical Writer cells with upstream, including bottom-up text. Preserve dialog and file behavior.
- Out of scope: unrelated refactors not required for "Audit Writer page travel in vertical table text".

## Plan

Check Writer PageUp and PageDown in vertical and bottom-up table cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer layout hit testing and SwWrtShell page travel. Run targeted Writer text geometry and Chrome table travel checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
