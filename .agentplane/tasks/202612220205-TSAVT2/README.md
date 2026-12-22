---
id: "202612220205-TSAVT2"
title: "Audit Writer keyboard travel after table selections"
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
  updated_at: "2026-12-22T02:05:12.197Z"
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
    body: "Start: inspect Writer keyboard travel, collapse and reveal after table cell selections."
events:
  -
    type: "status"
    at: "2026-12-22T02:05:12.555Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer keyboard travel, collapse and reveal after table cell selections."
doc_version: 3
doc_updated_at: "2026-12-22T02:05:12.555Z"
doc_updated_by: "CODER"
description: "Check connected Writer navigation after selecting table cells, including selection collapse, focus and reveal. Preserve file and dialog behavior."
sections:
  Summary: |-
    Audit Writer keyboard travel after table selections

    Check connected Writer navigation after selecting table cells, including selection collapse, focus and reveal. Preserve file and dialog behavior.
  Scope: |-
    - In scope: Check connected Writer navigation after selecting table cells, including selection collapse, focus and reveal. Preserve file and dialog behavior.
    - Out of scope: unrelated refactors not required for "Audit Writer keyboard travel after table selections".
  Plan: "Check Writer keyboard travel, collapse and reveal after table cell selections against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer SwWrtShell and SwCursorShell selection travel. Run targeted Writer navigation unit and Chrome checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer keyboard travel after table selections

Check connected Writer navigation after selecting table cells, including selection collapse, focus and reveal. Preserve file and dialog behavior.

## Scope

- In scope: Check connected Writer navigation after selecting table cells, including selection collapse, focus and reveal. Preserve file and dialog behavior.
- Out of scope: unrelated refactors not required for "Audit Writer keyboard travel after table selections".

## Plan

Check Writer keyboard travel, collapse and reveal after table cell selections against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer SwWrtShell and SwCursorShell selection travel. Run targeted Writer navigation unit and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
