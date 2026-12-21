---
id: "202612211059-3R84YD"
title: "Audit shared menu travel, dismissal and editor focus"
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
  updated_at: "2026-12-21T10:59:51.254Z"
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
    body: "Start: inspect shared menu navigation and restoration of focus after dismissal."
events:
  -
    type: "status"
    at: "2026-12-21T10:59:51.612Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect shared menu navigation and restoration of focus after dismissal."
doc_version: 3
doc_updated_at: "2026-12-21T10:59:51.612Z"
doc_updated_by: "CODER"
description: "Compare connected Writer and Calc menu bar and popup interactions with VCL. Fix reproduced navigation, submenu or dismissal mismatches without adding commands or changing dialogs and file flows."
sections:
  Summary: |-
    Audit shared menu travel, dismissal and editor focus

    Compare connected Writer and Calc menu bar and popup interactions with VCL. Fix reproduced navigation, submenu or dismissal mismatches without adding commands or changing dialogs and file flows.
  Scope: |-
    - In scope: Compare connected Writer and Calc menu bar and popup interactions with VCL. Fix reproduced navigation, submenu or dismissal mismatches without adding commands or changing dialogs and file flows.
    - Out of scope: unrelated refactors not required for "Audit shared menu travel, dismissal and editor focus".
  Plan: "Check menu navigation, nested popup dismissal and editor focus in both suites against native VCL, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL menu handlers. Run targeted shared menu unit tests and Writer and Calc browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit shared menu travel, dismissal and editor focus

Compare connected Writer and Calc menu bar and popup interactions with VCL. Fix reproduced navigation, submenu or dismissal mismatches without adding commands or changing dialogs and file flows.

## Scope

- In scope: Compare connected Writer and Calc menu bar and popup interactions with VCL. Fix reproduced navigation, submenu or dismissal mismatches without adding commands or changing dialogs and file flows.
- Out of scope: unrelated refactors not required for "Audit shared menu travel, dismissal and editor focus".

## Plan

Check menu navigation, nested popup dismissal and editor focus in both suites against native VCL, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL menu handlers. Run targeted shared menu unit tests and Writer and Calc browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
