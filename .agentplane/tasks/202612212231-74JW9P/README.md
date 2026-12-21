---
id: "202612212231-74JW9P"
title: "Align connected context menu shortcuts and keyboard behavior"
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
  updated_at: "2026-12-21T22:31:14.716Z"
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
    body: "Start: inspect Writer and Calc context popup shortcuts, labels and keyboard access."
events:
  -
    type: "status"
    at: "2026-12-21T22:31:15.074Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc context popup shortcuts, labels and keyboard access."
doc_version: 3
doc_updated_at: "2026-12-21T22:31:15.074Z"
doc_updated_by: "CODER"
description: "Audit Writer and Calc context popup command labels, accelerator hints and keyboard handling in active text, table and grid contexts against the vendored upstream, correcting mismatches without adding commands or changing dialogs and storage."
sections:
  Summary: |-
    Align connected context menu shortcuts and keyboard behavior

    Audit Writer and Calc context popup command labels, accelerator hints and keyboard handling in active text, table and grid contexts against the vendored upstream, correcting mismatches without adding commands or changing dialogs and storage.
  Scope: |-
    - In scope: Audit Writer and Calc context popup command labels, accelerator hints and keyboard handling in active text, table and grid contexts against the vendored upstream, correcting mismatches without adding commands or changing dialogs and storage.
    - Out of scope: unrelated refactors not required for "Align connected context menu shortcuts and keyboard behavior".
  Plan: "Check Writer and Calc context popup shortcuts, labels and keyboard access against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL popup and framework menu handling and connected context providers. Run targeted menu and browser checks for both editors. Run scoped lint, typecheck and whitespace validation."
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

Align connected context menu shortcuts and keyboard behavior

Audit Writer and Calc context popup command labels, accelerator hints and keyboard handling in active text, table and grid contexts against the vendored upstream, correcting mismatches without adding commands or changing dialogs and storage.

## Scope

- In scope: Audit Writer and Calc context popup command labels, accelerator hints and keyboard handling in active text, table and grid contexts against the vendored upstream, correcting mismatches without adding commands or changing dialogs and storage.
- Out of scope: unrelated refactors not required for "Align connected context menu shortcuts and keyboard behavior".

## Plan

Check Writer and Calc context popup shortcuts, labels and keyboard access against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL popup and framework menu handling and connected context providers. Run targeted menu and browser checks for both editors. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
