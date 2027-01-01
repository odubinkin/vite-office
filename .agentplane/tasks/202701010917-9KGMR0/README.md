---
id: "202701010917-9KGMR0"
title: "Respect nested row sizes when measuring enclosing Writer cells"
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
  updated_at: "2027-01-01T09:17:24.639Z"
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
    body: "Start: Reproduce incorrect outer sizing after resizing a nested row, align parent measurement with displayed minimum and fixed row heights, verify natural child sizing and history."
events:
  -
    type: "status"
    at: "2027-01-01T09:17:25.003Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce incorrect outer sizing after resizing a nested row, align parent measurement with displayed minimum and fixed row heights, verify natural child sizing and history."
doc_version: 3
doc_updated_at: "2027-01-01T09:17:25.003Z"
doc_updated_by: "CODER"
description: "Keep each table's own content measurement independent of its row settings while including nested minimum and fixed heights in parent layout, keyboard steps and undo."
sections:
  Summary: |-
    Respect nested row sizes when measuring enclosing Writer cells

    Keep each table's own content measurement independent of its row settings while including nested minimum and fixed heights in parent layout, keyboard steps and undo.
  Scope: |-
    - In scope: Keep each table's own content measurement independent of its row settings while including nested minimum and fixed heights in parent layout, keyboard steps and undo.
    - Out of scope: unrelated refactors not required for "Respect nested row sizes when measuring enclosing Writer cells".
  Plan: "Reproduce incorrect outer sizing after resizing a nested row, align parent measurement with displayed minimum and fixed row heights, verify natural child sizing and history."
  Verify Steps: "Check parent keyboard resize and undo with constrained child rows in Chrome, focused measurement and layout tests, build, scoped types, lint and formatting."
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

Respect nested row sizes when measuring enclosing Writer cells

Keep each table's own content measurement independent of its row settings while including nested minimum and fixed heights in parent layout, keyboard steps and undo.

## Scope

- In scope: Keep each table's own content measurement independent of its row settings while including nested minimum and fixed heights in parent layout, keyboard steps and undo.
- Out of scope: unrelated refactors not required for "Respect nested row sizes when measuring enclosing Writer cells".

## Plan

Reproduce incorrect outer sizing after resizing a nested row, align parent measurement with displayed minimum and fixed row heights, verify natural child sizing and history.

## Verify Steps

Check parent keyboard resize and undo with constrained child rows in Chrome, focused measurement and layout tests, build, scoped types, lint and formatting.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
