---
id: "202612220548-A3WZP0"
title: "Audit Calc automatic row height for range edits"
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
  updated_at: "2026-12-22T05:48:54.674Z"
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
    body: "Start: check Calc automatic row sizing for existing range and format commands."
events:
  -
    type: "status"
    at: "2026-12-22T05:48:55.053Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: check Calc automatic row sizing for existing range and format commands."
doc_version: 3
doc_updated_at: "2026-12-22T05:48:55.053Z"
doc_updated_by: "CODER"
description: "Compare existing Calc block edits, wrapping, paste and history with native automatic row sizing and manual height retention."
sections:
  Summary: |-
    Audit Calc automatic row height for range edits

    Compare existing Calc block edits, wrapping, paste and history with native automatic row sizing and manual height retention.
  Scope: |-
    - In scope: Compare existing Calc block edits, wrapping, paste and history with native automatic row sizing and manual height retention.
    - Out of scope: unrelated refactors not required for "Audit Calc automatic row height for range edits".
  Plan: "Compare connected Calc wrap and range edit paths with upstream block height adjustment. Correct confirmed sizing mismatches, verify paste, wrap and history. Keep commands, dialog and file behavior unchanged."
  Verify Steps: "Trace Calc row adjustments, reproduce actual range edits in targeted tests, check Chrome geometry, history, manual height retention, lint, types and whitespace."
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

Audit Calc automatic row height for range edits

Compare existing Calc block edits, wrapping, paste and history with native automatic row sizing and manual height retention.

## Scope

- In scope: Compare existing Calc block edits, wrapping, paste and history with native automatic row sizing and manual height retention.
- Out of scope: unrelated refactors not required for "Audit Calc automatic row height for range edits".

## Plan

Compare connected Calc wrap and range edit paths with upstream block height adjustment. Correct confirmed sizing mismatches, verify paste, wrap and history. Keep commands, dialog and file behavior unchanged.

## Verify Steps

Trace Calc row adjustments, reproduce actual range edits in targeted tests, check Chrome geometry, history, manual height retention, lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
