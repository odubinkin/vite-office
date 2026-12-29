---
id: "202612292125-56ERQP"
title: "Align Calc arrow navigation across hidden and merged ranges"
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
  updated_at: "2026-12-29T21:28:29.957Z"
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
    body: "Start: align cursor anchors and viewport following for keyboard jumps to merged cells."
events:
  -
    type: "status"
    at: "2026-12-29T21:28:30.319Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align cursor anchors and viewport following for keyboard jumps to merged cells."
doc_version: 3
doc_updated_at: "2026-12-29T21:28:30.319Z"
doc_updated_by: "CODER"
description: "Compare existing Calc keyboard movement and selection across hidden and merged cells against pinned LibreOffice, correct confirmed discrepancies and cover with targeted tests."
sections:
  Summary: |-
    Align Calc arrow navigation across hidden and merged ranges

    Compare existing Calc keyboard movement and selection across hidden and merged cells against pinned LibreOffice, correct confirmed discrepancies and cover with targeted tests.
  Scope: |-
    - In scope: Compare existing Calc keyboard movement and selection across hidden and merged cells against pinned LibreOffice, correct confirmed discrepancies and cover with targeted tests.
    - Out of scope: unrelated refactors not required for "Align Calc arrow navigation across hidden and merged ranges".
  Plan: "Compare pinned Calc tabvwsh3 and tabview3 movement, reproduce keyboard differences in Chrome, correct the connected Name Box entry into merged cells, verify arrow navigation, selection and viewport alignment. No additional commands."
  Verify Steps: "Compare tabvwsh3.cxx and tabview3.cxx. Run targeted Calc name box and cursor unit and Chrome grid scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check."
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

Align Calc arrow navigation across hidden and merged ranges

Compare existing Calc keyboard movement and selection across hidden and merged cells against pinned LibreOffice, correct confirmed discrepancies and cover with targeted tests.

## Scope

- In scope: Compare existing Calc keyboard movement and selection across hidden and merged cells against pinned LibreOffice, correct confirmed discrepancies and cover with targeted tests.
- Out of scope: unrelated refactors not required for "Align Calc arrow navigation across hidden and merged ranges".

## Plan

Compare pinned Calc tabvwsh3 and tabview3 movement, reproduce keyboard differences in Chrome, correct the connected Name Box entry into merged cells, verify arrow navigation, selection and viewport alignment. No additional commands.

## Verify Steps

Compare tabvwsh3.cxx and tabview3.cxx. Run targeted Calc name box and cursor unit and Chrome grid scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
