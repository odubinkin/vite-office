---
id: "202612210829-8RADMK"
title: "Audit keyboard and focus behavior on connected formatting controls"
status: "DOING"
priority: "high"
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
  updated_at: "2026-12-21T08:29:23.755Z"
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
    body: "Start: Compare connected toolbar interactions with the vendored keyboard handlers and reproduce differences before applying scoped repairs."
events:
  -
    type: "status"
    at: "2026-12-21T08:29:24.138Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare connected toolbar interactions with the vendored keyboard handlers and reproduce differences before applying scoped repairs."
doc_version: 3
doc_updated_at: "2026-12-21T08:29:24.138Z"
doc_updated_by: "CODER"
description: "Compare existing Writer and Calc formatting controls with vendored LibreOffice, fix reproduced keyboard and focus discrepancies and add targeted tests. Exclude dialogs and file flows."
sections:
  Summary: |-
    Audit keyboard and focus behavior on connected formatting controls

    Compare existing Writer and Calc formatting controls with vendored LibreOffice, fix reproduced keyboard and focus discrepancies and add targeted tests. Exclude dialogs and file flows.
  Scope: |-
    - In scope: Compare existing Writer and Calc formatting controls with vendored LibreOffice, fix reproduced keyboard and focus discrepancies and add targeted tests. Exclude dialogs and file flows.
    - Out of scope: unrelated refactors not required for "Audit keyboard and focus behavior on connected formatting controls".
  Plan: "Inspect shared formatting interactions, correct confirmed keyboard and focus issues in existing controls, verify with targeted tests and record residual limits. Exclude dialogs and file workflows."
  Verify Steps: |-
    1. Compare connected formatting controls with vendored toolbox and popup handlers.
    2. Reproduce discrepancies and verify selection, dismissal and focus with targeted component or browser tests for affected controls.
    3. Check office types, scoped ESLint and git diff --check.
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

Audit keyboard and focus behavior on connected formatting controls

Compare existing Writer and Calc formatting controls with vendored LibreOffice, fix reproduced keyboard and focus discrepancies and add targeted tests. Exclude dialogs and file flows.

## Scope

- In scope: Compare existing Writer and Calc formatting controls with vendored LibreOffice, fix reproduced keyboard and focus discrepancies and add targeted tests. Exclude dialogs and file flows.
- Out of scope: unrelated refactors not required for "Audit keyboard and focus behavior on connected formatting controls".

## Plan

Inspect shared formatting interactions, correct confirmed keyboard and focus issues in existing controls, verify with targeted tests and record residual limits. Exclude dialogs and file workflows.

## Verify Steps

1. Compare connected formatting controls with vendored toolbox and popup handlers.
2. Reproduce discrepancies and verify selection, dismissal and focus with targeted component or browser tests for affected controls.
3. Check office types, scoped ESLint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
