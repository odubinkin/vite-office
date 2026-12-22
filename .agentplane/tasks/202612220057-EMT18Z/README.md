---
id: "202612220057-EMT18Z"
title: "Align Calc Functions sidebar keyboard interaction with upstream"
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
  updated_at: "2026-12-22T00:57:06.826Z"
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
    body: "Start: inspect Calc Functions tree keyboard travel, search focus and insertion."
events:
  -
    type: "status"
    at: "2026-12-22T00:57:07.184Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc Functions tree keyboard travel, search focus and insertion."
doc_version: 3
doc_updated_at: "2026-12-22T00:57:07.184Z"
doc_updated_by: "CODER"
description: "Review the connected Functions tree and search focus, keyboard travel and insertion against LibreOffice. Preserve dialogs and document workflows."
sections:
  Summary: |-
    Align Calc Functions sidebar keyboard interaction with upstream

    Review the connected Functions tree and search focus, keyboard travel and insertion against LibreOffice. Preserve dialogs and document workflows.
  Scope: |-
    - In scope: Review the connected Functions tree and search focus, keyboard travel and insertion against LibreOffice. Preserve dialogs and document workflows.
    - Out of scope: unrelated refactors not required for "Align Calc Functions sidebar keyboard interaction with upstream".
  Plan: "Check Calc Functions tree keyboard travel, search focus and insertion against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc ScFunctionWin and native VCL handlers. Run targeted Calc sidebar tests and Chrome keyboard workflows. Run scoped lint, typecheck and whitespace validation."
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

Align Calc Functions sidebar keyboard interaction with upstream

Review the connected Functions tree and search focus, keyboard travel and insertion against LibreOffice. Preserve dialogs and document workflows.

## Scope

- In scope: Review the connected Functions tree and search focus, keyboard travel and insertion against LibreOffice. Preserve dialogs and document workflows.
- Out of scope: unrelated refactors not required for "Align Calc Functions sidebar keyboard interaction with upstream".

## Plan

Check Calc Functions tree keyboard travel, search focus and insertion against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc ScFunctionWin and native VCL handlers. Run targeted Calc sidebar tests and Chrome keyboard workflows. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
