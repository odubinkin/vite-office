---
id: "202612021113-FBNVT3"
title: "Connect Calc standard, extending and adding selection modes"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202612021059-DPDSN7"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T11:13:58.672Z"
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
    body: "Start: wire the source status selection modes and independent sheet selection locks."
events:
  -
    type: "status"
    at: "2026-12-02T11:13:59.254Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: wire the source status selection modes and independent sheet selection locks."
doc_version: 3
doc_updated_at: "2026-12-02T11:13:59.254Z"
doc_updated_by: "CODER"
description: "Connect native status mode slots and F8 accelerators to the grid/header lock and worksheet keyboard selection. Reuse real ScTabView and ScMarkData geometry, preserve source mode lifetime through sheet and reference operations and test the status control through the Calc frame."
sections:
  Summary: |-
    Connect Calc standard, extending and adding selection modes

    Connect native status mode slots and F8 accelerators to the grid/header lock and worksheet keyboard selection. Reuse real ScTabView and ScMarkData geometry, preserve source mode lifetime through sheet and reference operations and test the status control through the Calc frame.
  Scope: |-
    - In scope: Connect native status mode slots and F8 accelerators to the grid/header lock and worksheet keyboard selection. Reuse real ScTabView and ScMarkData geometry, preserve source mode lifetime through sheet and reference operations and test the status control through the Calc frame.
    - Out of scope: unrelated refactors not required for "Connect Calc standard, extending and adding selection modes".
  Plan: "Implement the native selection modifier lock at the existing ScTabView and browser selection boundary. Expose selection status and toggle slots through Sfx and mount the original three-choice Calc status controller. Preserve selected block geometry, protection and formula reference semantics, documenting upstream asymmetries and verifying affected modules."
  Verify Steps: "Verify original mode ordinals, native no-argument cycling and exact UInt16 arguments, F8/Shift+F8, worksheet pointer and keyboard use of locks, ordinary selection and formula reference boundaries, and native sheet switch reset. Run focused Calc selection, reference and status tests plus scoped static and registry validation."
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

Connect Calc standard, extending and adding selection modes

Connect native status mode slots and F8 accelerators to the grid/header lock and worksheet keyboard selection. Reuse real ScTabView and ScMarkData geometry, preserve source mode lifetime through sheet and reference operations and test the status control through the Calc frame.

## Scope

- In scope: Connect native status mode slots and F8 accelerators to the grid/header lock and worksheet keyboard selection. Reuse real ScTabView and ScMarkData geometry, preserve source mode lifetime through sheet and reference operations and test the status control through the Calc frame.
- Out of scope: unrelated refactors not required for "Connect Calc standard, extending and adding selection modes".

## Plan

Implement the native selection modifier lock at the existing ScTabView and browser selection boundary. Expose selection status and toggle slots through Sfx and mount the original three-choice Calc status controller. Preserve selected block geometry, protection and formula reference semantics, documenting upstream asymmetries and verifying affected modules.

## Verify Steps

Verify original mode ordinals, native no-argument cycling and exact UInt16 arguments, F8/Shift+F8, worksheet pointer and keyboard use of locks, ordinary selection and formula reference boundaries, and native sheet switch reset. Run focused Calc selection, reference and status tests plus scoped static and registry validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
