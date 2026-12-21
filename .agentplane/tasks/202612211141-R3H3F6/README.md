---
id: "202612211141-R3H3F6"
title: "Audit Writer and Calc main toolbar keyboard navigation"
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
  updated_at: "2026-12-21T11:41:19.251Z"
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
    body: "Start: inspect shared toolbar navigation and restoration of focus after dismissal."
events:
  -
    type: "status"
    at: "2026-12-21T11:41:19.627Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect shared toolbar navigation and restoration of focus after dismissal."
doc_version: 3
doc_updated_at: "2026-12-21T11:41:19.627Z"
doc_updated_by: "CODER"
description: "Compare existing toolbar keyboard focus, arrow navigation, disabled controls and document return with upstream ToolBox. Correct mismatches on mounted surfaces, retaining existing commands and file and dialog behavior."
sections:
  Summary: |-
    Audit Writer and Calc main toolbar keyboard navigation

    Compare existing toolbar keyboard focus, arrow navigation, disabled controls and document return with upstream ToolBox. Correct mismatches on mounted surfaces, retaining existing commands and file and dialog behavior.
  Scope: |-
    - In scope: Compare existing toolbar keyboard focus, arrow navigation, disabled controls and document return with upstream ToolBox. Correct mismatches on mounted surfaces, retaining existing commands and file and dialog behavior.
    - Out of scope: unrelated refactors not required for "Audit Writer and Calc main toolbar keyboard navigation".
  Plan: "Check toolbar navigation and document focus in both suites against native VCL ToolBox, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL ToolBox handlers. Run targeted shared toolbar unit tests and Writer and Calc browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer and Calc main toolbar keyboard navigation

Compare existing toolbar keyboard focus, arrow navigation, disabled controls and document return with upstream ToolBox. Correct mismatches on mounted surfaces, retaining existing commands and file and dialog behavior.

## Scope

- In scope: Compare existing toolbar keyboard focus, arrow navigation, disabled controls and document return with upstream ToolBox. Correct mismatches on mounted surfaces, retaining existing commands and file and dialog behavior.
- Out of scope: unrelated refactors not required for "Audit Writer and Calc main toolbar keyboard navigation".

## Plan

Check toolbar navigation and document focus in both suites against native VCL ToolBox, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL ToolBox handlers. Run targeted shared toolbar unit tests and Writer and Calc browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
