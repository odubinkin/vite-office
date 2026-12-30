---
id: "202612301003-TZ8ESA"
title: "Align border padding and shadow distance controls with CUI"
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
  updated_at: "2026-12-30T10:04:20.721Z"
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
    body: "Start: Check native border distance fields across units and applications."
events:
  -
    type: "status"
    at: "2026-12-30T10:04:21.087Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check native border distance fields across units and applications."
doc_version: 3
doc_updated_at: "2026-12-30T10:04:21.087Z"
doc_updated_by: "CODER"
description: "Compare the existing distance fields, limits and synchronized editing in Writer and Calc border pages with upstream. Correct verified discrepancies and test round trips."
sections:
  Summary: |-
    Align border padding and shadow distance controls with CUI

    Compare the existing distance fields, limits and synchronized editing in Writer and Calc border pages with upstream. Correct verified discrepancies and test round trips.
  Scope: |-
    - In scope: Compare the existing distance fields, limits and synchronized editing in Writer and Calc border pages with upstream. Correct verified discrepancies and test round trips.
    - Out of scope: unrelated refactors not required for "Align border padding and shadow distance controls with CUI".
  Plan: "Compare CUI distance units, precision and limits. Correct existing padding and shadow inputs in both applications and verify synchronization, edited and unchanged values."
  Verify Steps: "Compare pinned CUI and SVTools sources. Run targeted shared, Writer and Calc border tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align border padding and shadow distance controls with CUI

Compare the existing distance fields, limits and synchronized editing in Writer and Calc border pages with upstream. Correct verified discrepancies and test round trips.

## Scope

- In scope: Compare the existing distance fields, limits and synchronized editing in Writer and Calc border pages with upstream. Correct verified discrepancies and test round trips.
- Out of scope: unrelated refactors not required for "Align border padding and shadow distance controls with CUI".

## Plan

Compare CUI distance units, precision and limits. Correct existing padding and shadow inputs in both applications and verify synchronization, edited and unchanged values.

## Verify Steps

Compare pinned CUI and SVTools sources. Run targeted shared, Writer and Calc border tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
