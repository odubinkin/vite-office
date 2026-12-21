---
id: "202612211452-T9NS8T"
title: "Review mounted toolbar presentation and overflow"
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
  updated_at: "2026-12-21T14:52:40.973Z"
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
    body: "Start: inspect toolbar display and clipped command access."
events:
  -
    type: "status"
    at: "2026-12-21T14:52:41.334Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect toolbar display and clipped command access."
doc_version: 3
doc_updated_at: "2026-12-21T14:52:41.334Z"
doc_updated_by: "CODER"
description: "Check Writer and Calc connected toolbars against upstream ToolBox behavior for clipped controls, command images and popup access. Correct observed mismatches without adding commands or changing dialogues or file workflows."
sections:
  Summary: |-
    Review mounted toolbar presentation and overflow

    Check Writer and Calc connected toolbars against upstream ToolBox behavior for clipped controls, command images and popup access. Correct observed mismatches without adding commands or changing dialogues or file workflows.
  Scope: |-
    - In scope: Check Writer and Calc connected toolbars against upstream ToolBox behavior for clipped controls, command images and popup access. Correct observed mismatches without adding commands or changing dialogues or file workflows.
    - Out of scope: unrelated refactors not required for "Review mounted toolbar presentation and overflow".
  Plan: "Check connected Writer and Calc toolbar presentation, clipping and popup access against native VCL, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace ToolBox clipping, images and command popup handlers. Run targeted shared toolbar unit tests and Writer and Calc browser checks. Run scoped lint, typecheck and whitespace validation."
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

Review mounted toolbar presentation and overflow

Check Writer and Calc connected toolbars against upstream ToolBox behavior for clipped controls, command images and popup access. Correct observed mismatches without adding commands or changing dialogues or file workflows.

## Scope

- In scope: Check Writer and Calc connected toolbars against upstream ToolBox behavior for clipped controls, command images and popup access. Correct observed mismatches without adding commands or changing dialogues or file workflows.
- Out of scope: unrelated refactors not required for "Review mounted toolbar presentation and overflow".

## Plan

Check connected Writer and Calc toolbar presentation, clipping and popup access against native VCL, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace ToolBox clipping, images and command popup handlers. Run targeted shared toolbar unit tests and Writer and Calc browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
