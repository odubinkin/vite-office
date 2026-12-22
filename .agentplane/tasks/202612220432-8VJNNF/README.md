---
id: "202612220432-8VJNNF"
title: "Audit Writer viewport during list and paragraph editing"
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
  updated_at: "2026-12-22T04:33:03.084Z"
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
    body: "Start: inspect Writer scroll position during list and paragraph edits on distant pages."
events:
  -
    type: "status"
    at: "2026-12-22T04:33:03.444Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer scroll position during list and paragraph edits on distant pages."
doc_version: 3
doc_updated_at: "2026-12-22T04:33:03.444Z"
doc_updated_by: "CODER"
description: "Check connected list and paragraph editing, toolbar actions and history against native cursor reveal on distant pages, fixing demonstrated scrolling discrepancies."
sections:
  Summary: |-
    Audit Writer viewport during list and paragraph editing

    Check connected list and paragraph editing, toolbar actions and history against native cursor reveal on distant pages, fixing demonstrated scrolling discrepancies.
  Scope: |-
    - In scope: Check connected list and paragraph editing, toolbar actions and history against native cursor reveal on distant pages, fixing demonstrated scrolling discrepancies.
    - Out of scope: unrelated refactors not required for "Audit Writer viewport during list and paragraph editing".
  Plan: "Check Writer scroll position during list and paragraph edits on distant pages against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer shell cursor updates, scrolling and edit reveal. Run targeted Writer viewport and editing unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer viewport during list and paragraph editing

Check connected list and paragraph editing, toolbar actions and history against native cursor reveal on distant pages, fixing demonstrated scrolling discrepancies.

## Scope

- In scope: Check connected list and paragraph editing, toolbar actions and history against native cursor reveal on distant pages, fixing demonstrated scrolling discrepancies.
- Out of scope: unrelated refactors not required for "Audit Writer viewport during list and paragraph editing".

## Plan

Check Writer scroll position during list and paragraph edits on distant pages against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer shell cursor updates, scrolling and edit reveal. Run targeted Writer viewport and editing unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
