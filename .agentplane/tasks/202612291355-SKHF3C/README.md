---
id: "202612291355-SKHF3C"
title: "Align special character grid navigation and compact layout with LibreOffice"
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
  updated_at: "2026-12-29T13:55:50.198Z"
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
    body: "Start: Reproduce and correct character grid navigation and layout issues."
events:
  -
    type: "status"
    at: "2026-12-29T13:55:50.563Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct character grid navigation and layout issues."
doc_version: 3
doc_updated_at: "2026-12-29T13:55:50.563Z"
doc_updated_by: "CODER"
description: "Verify main and filtered character grid keyboard selection, insertion and viewport behavior in the connected shared picker. Correct confirmed differences and add targeted coverage."
sections:
  Summary: |-
    Align special character grid navigation and compact layout with LibreOffice

    Verify main and filtered character grid keyboard selection, insertion and viewport behavior in the connected shared picker. Correct confirmed differences and add targeted coverage.
  Scope: |-
    - In scope: Verify main and filtered character grid keyboard selection, insertion and viewport behavior in the connected shared picker. Correct confirmed differences and add targeted coverage.
    - Out of scope: unrelated refactors not required for "Align special character grid navigation and compact layout with LibreOffice".
  Plan: "Compare character grid controls to pinned LibreOffice, reproduce discrepancies in targeted tests, fix existing grid travel and layout, run targeted checks and close."
  Verify Steps: |-
    1. Compare character grid navigation with pinned LibreOffice character map source.
    2. Run targeted Calc and Writer picker tests including browser navigation.
    3. Check changed code with ESLint, Prettier and git diff --check.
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

Align special character grid navigation and compact layout with LibreOffice

Verify main and filtered character grid keyboard selection, insertion and viewport behavior in the connected shared picker. Correct confirmed differences and add targeted coverage.

## Scope

- In scope: Verify main and filtered character grid keyboard selection, insertion and viewport behavior in the connected shared picker. Correct confirmed differences and add targeted coverage.
- Out of scope: unrelated refactors not required for "Align special character grid navigation and compact layout with LibreOffice".

## Plan

Compare character grid controls to pinned LibreOffice, reproduce discrepancies in targeted tests, fix existing grid travel and layout, run targeted checks and close.

## Verify Steps

1. Compare character grid navigation with pinned LibreOffice character map source.
2. Run targeted Calc and Writer picker tests including browser navigation.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
