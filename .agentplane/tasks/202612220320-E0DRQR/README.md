---
id: "202612220320-E0DRQR"
title: "Audit connected toolbar dropdown mouse activation and choice"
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
  updated_at: "2026-12-22T03:20:30.716Z"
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
    body: "Start: inspect toolbar dropdown mouse activation, gesture selection and editor focus."
events:
  -
    type: "status"
    at: "2026-12-22T03:20:31.075Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect toolbar dropdown mouse activation, gesture selection and editor focus."
doc_version: 3
doc_updated_at: "2026-12-22T03:20:31.075Z"
doc_updated_by: "CODER"
description: "Compare Writer and Calc dropdown gestures with LibreOffice toolbar and popup tracking. Correct existing button activation and focus without adding commands."
sections:
  Summary: |-
    Audit connected toolbar dropdown mouse activation and choice

    Compare Writer and Calc dropdown gestures with LibreOffice toolbar and popup tracking. Correct existing button activation and focus without adding commands.
  Scope: |-
    - In scope: Compare Writer and Calc dropdown gestures with LibreOffice toolbar and popup tracking. Correct existing button activation and focus without adding commands.
    - Out of scope: unrelated refactors not required for "Audit connected toolbar dropdown mouse activation and choice".
  Plan: "Check toolbar dropdown mouse activation, gesture selection and editor focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL ToolBox and menu mouse handlers. Run targeted toolbar and menu unit and Chrome checks. Run scoped lint, typecheck and whitespace validation."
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

Audit connected toolbar dropdown mouse activation and choice

Compare Writer and Calc dropdown gestures with LibreOffice toolbar and popup tracking. Correct existing button activation and focus without adding commands.

## Scope

- In scope: Compare Writer and Calc dropdown gestures with LibreOffice toolbar and popup tracking. Correct existing button activation and focus without adding commands.
- Out of scope: unrelated refactors not required for "Audit connected toolbar dropdown mouse activation and choice".

## Plan

Check toolbar dropdown mouse activation, gesture selection and editor focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL ToolBox and menu mouse handlers. Run targeted toolbar and menu unit and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
