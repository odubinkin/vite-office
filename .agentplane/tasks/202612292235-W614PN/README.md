---
id: "202612292235-W614PN"
title: "Audit Calc Delete Contents keyboard behavior"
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
  updated_at: "2026-12-29T22:35:44.356Z"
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
    body: "Start: Compare checkbox and button handling with VCL and cover keyboard cancellation."
events:
  -
    type: "status"
    at: "2026-12-29T22:35:44.780Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare checkbox and button handling with VCL and cover keyboard cancellation."
doc_version: 3
doc_updated_at: "2026-12-29T22:35:44.780Z"
doc_updated_by: "CODER"
description: "Compare existing Delete Contents keyboard focus, checkbox shortcuts, disabled controls and scrolling with pinned VCL and Calc. Correct confirmed mismatches and add focused coverage."
sections:
  Summary: |-
    Audit Calc Delete Contents keyboard behavior

    Compare existing Delete Contents keyboard focus, checkbox shortcuts, disabled controls and scrolling with pinned VCL and Calc. Correct confirmed mismatches and add focused coverage.
  Scope: |-
    - In scope: Compare existing Delete Contents keyboard focus, checkbox shortcuts, disabled controls and scrolling with pinned VCL and Calc. Correct confirmed mismatches and add focused coverage.
    - Out of scope: unrelated refactors not required for "Audit Calc Delete Contents keyboard behavior".
  Plan: "Compare existing Calc dialog keys with VCL CheckBox and PushButton behavior. Reproduce held Space cancellation and modifier handling on Delete Contents, correct shared response handling and test both delete dialogs."
  Verify Steps: "Check pinned button.cxx and dlgctrl.cxx. Run targeted Calc dialog unit tests, Chrome delete dialog scenarios, scoped ESLint, Prettier and git diff --check."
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

Audit Calc Delete Contents keyboard behavior

Compare existing Delete Contents keyboard focus, checkbox shortcuts, disabled controls and scrolling with pinned VCL and Calc. Correct confirmed mismatches and add focused coverage.

## Scope

- In scope: Compare existing Delete Contents keyboard focus, checkbox shortcuts, disabled controls and scrolling with pinned VCL and Calc. Correct confirmed mismatches and add focused coverage.
- Out of scope: unrelated refactors not required for "Audit Calc Delete Contents keyboard behavior".

## Plan

Compare existing Calc dialog keys with VCL CheckBox and PushButton behavior. Reproduce held Space cancellation and modifier handling on Delete Contents, correct shared response handling and test both delete dialogs.

## Verify Steps

Check pinned button.cxx and dlgctrl.cxx. Run targeted Calc dialog unit tests, Chrome delete dialog scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
