---
id: "202612220252-BYJPH8"
title: "Audit Writer and Calc toolbar quick help"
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
  updated_at: "2026-12-22T02:52:19.440Z"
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
    body: "Start: inspect Writer and Calc toolbar quick help timing, shortcuts and dismissal."
events:
  -
    type: "status"
    at: "2026-12-22T02:52:19.802Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc toolbar quick help timing, shortcuts and dismissal."
doc_version: 3
doc_updated_at: "2026-12-22T02:52:19.802Z"
doc_updated_by: "CODER"
description: "Compare timing, dismissal and shortcut text on existing toolbar tooltips with native VCL. Preserve dialog and file behavior."
sections:
  Summary: |-
    Audit Writer and Calc toolbar quick help

    Compare timing, dismissal and shortcut text on existing toolbar tooltips with native VCL. Preserve dialog and file behavior.
  Scope: |-
    - In scope: Compare timing, dismissal and shortcut text on existing toolbar tooltips with native VCL. Preserve dialog and file behavior.
    - Out of scope: unrelated refactors not required for "Audit Writer and Calc toolbar quick help".
  Plan: "Check Writer and Calc toolbar quick help timing, shortcuts and dismissal against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL Help and ToolBox quick help paths. Run targeted shared and Chrome toolbar checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer and Calc toolbar quick help

Compare timing, dismissal and shortcut text on existing toolbar tooltips with native VCL. Preserve dialog and file behavior.

## Scope

- In scope: Compare timing, dismissal and shortcut text on existing toolbar tooltips with native VCL. Preserve dialog and file behavior.
- Out of scope: unrelated refactors not required for "Audit Writer and Calc toolbar quick help".

## Plan

Check Writer and Calc toolbar quick help timing, shortcuts and dismissal against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL Help and ToolBox quick help paths. Run targeted shared and Chrome toolbar checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
