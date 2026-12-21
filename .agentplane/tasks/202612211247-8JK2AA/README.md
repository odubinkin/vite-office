---
id: "202612211247-8JK2AA"
title: "Align Writer drag selection following repeated clicks"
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
  updated_at: "2026-12-21T12:47:27.292Z"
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
    body: "Start: inspect Writer drag extension after repeated clicks."
events:
  -
    type: "status"
    at: "2026-12-21T12:47:27.675Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer drag extension after repeated clicks."
doc_version: 3
doc_updated_at: "2026-12-21T12:47:27.675Z"
doc_updated_by: "CODER"
description: "Compare changes in selected word and sentence ranges on drag in existing Writer text and table surfaces against SwWrtShell. Fix confirmed discrepancies and check selection direction and release."
sections:
  Summary: |-
    Align Writer drag selection following repeated clicks

    Compare changes in selected word and sentence ranges on drag in existing Writer text and table surfaces against SwWrtShell. Fix confirmed discrepancies and check selection direction and release.
  Scope: |-
    - In scope: Compare changes in selected word and sentence ranges on drag in existing Writer text and table surfaces against SwWrtShell. Fix confirmed discrepancies and check selection direction and release.
    - Out of scope: unrelated refactors not required for "Align Writer drag selection following repeated clicks".
  Plan: "Check text dragging after multiple clicks in body and table text against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer native drag selection. Run targeted Writer geometry and browser selection tests. Run scoped lint, typecheck and whitespace validation."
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

Align Writer drag selection following repeated clicks

Compare changes in selected word and sentence ranges on drag in existing Writer text and table surfaces against SwWrtShell. Fix confirmed discrepancies and check selection direction and release.

## Scope

- In scope: Compare changes in selected word and sentence ranges on drag in existing Writer text and table surfaces against SwWrtShell. Fix confirmed discrepancies and check selection direction and release.
- Out of scope: unrelated refactors not required for "Align Writer drag selection following repeated clicks".

## Plan

Check text dragging after multiple clicks in body and table text against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer native drag selection. Run targeted Writer geometry and browser selection tests. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
