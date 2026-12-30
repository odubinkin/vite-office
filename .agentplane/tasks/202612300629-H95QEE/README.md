---
id: "202612300629-H95QEE"
title: "Align Writer text and table conversion dialog controls with LibreOffice"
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
  updated_at: "2026-12-30T06:31:03.627Z"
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
    body: "Start: match existing Writer conversion dialog behavior and verify both directions through the table menu."
events:
  -
    type: "status"
    at: "2026-12-30T06:31:03.986Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: match existing Writer conversion dialog behavior and verify both directions through the table menu."
doc_version: 3
doc_updated_at: "2026-12-30T06:31:03.986Z"
doc_updated_by: "CODER"
description: "Audit both connected directions of Writer table conversion against pinned UI and handlers. Correct separator behavior, dialog layout and keyboard routing with targeted regression tests."
sections:
  Summary: |-
    Align Writer text and table conversion dialog controls with LibreOffice

    Audit both connected directions of Writer table conversion against pinned UI and handlers. Correct separator behavior, dialog layout and keyboard routing with targeted regression tests.
  Scope: |-
    - In scope: Audit both connected directions of Writer table conversion against pinned UI and handlers. Correct separator behavior, dialog layout and keyboard routing with targeted regression tests.
    - Out of scope: unrelated refactors not required for "Align Writer text and table conversion dialog controls with LibreOffice".
  Plan: "1. CODER check pinned separator state and keyboard interaction. 2. Correct retained delimiter and equal-width settings, modal keyboard routing, stock shortcuts and compact rendering for both directions. 3. Exercise both real conversions, accepted, cancelled and undone states, with targeted browser, component and static checks."
  Verify Steps: "Compare convert.cxx and converttexttable.ui. Run targeted Writer conversion tests and Chrome checks for both directions, undo and compact modal behavior, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Writer text and table conversion dialog controls with LibreOffice

Audit both connected directions of Writer table conversion against pinned UI and handlers. Correct separator behavior, dialog layout and keyboard routing with targeted regression tests.

## Scope

- In scope: Audit both connected directions of Writer table conversion against pinned UI and handlers. Correct separator behavior, dialog layout and keyboard routing with targeted regression tests.
- Out of scope: unrelated refactors not required for "Align Writer text and table conversion dialog controls with LibreOffice".

## Plan

1. CODER check pinned separator state and keyboard interaction. 2. Correct retained delimiter and equal-width settings, modal keyboard routing, stock shortcuts and compact rendering for both directions. 3. Exercise both real conversions, accepted, cancelled and undone states, with targeted browser, component and static checks.

## Verify Steps

Compare convert.cxx and converttexttable.ui. Run targeted Writer conversion tests and Chrome checks for both directions, undo and compact modal behavior, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
