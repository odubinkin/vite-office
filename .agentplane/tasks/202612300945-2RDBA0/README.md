---
id: "202612300945-2RDBA0"
title: "Align existing Writer and Calc border line style and width edits"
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
  updated_at: "2026-12-30T09:46:46.109Z"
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
    body: "Start: Check custom border thickness, stepping and style transitions."
events:
  -
    type: "status"
    at: "2026-12-30T09:46:46.764Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check custom border thickness, stepping and style transitions."
doc_version: 3
doc_updated_at: "2026-12-30T09:46:46.764Z"
doc_updated_by: "CODER"
description: "Compare shared CUI line controls, selection and width behavior to pinned sources. Repair existing input and preview discrepancies with targeted tests."
sections:
  Summary: |-
    Align existing Writer and Calc border line style and width edits

    Compare shared CUI line controls, selection and width behavior to pinned sources. Repair existing input and preview discrepancies with targeted tests.
  Scope: |-
    - In scope: Compare shared CUI line controls, selection and width behavior to pinned sources. Repair existing input and preview discrepancies with targeted tests.
    - Out of scope: unrelated refactors not required for "Align existing Writer and Calc border line style and width edits".
  Plan: "Compare native border width and style transitions, restore the normalized point spinner with keyboard, pointer, text and locale behavior in both connected applications."
  Verify Steps: "Compare pinned CUI sources. Run targeted shared and application border and metric tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align existing Writer and Calc border line style and width edits

Compare shared CUI line controls, selection and width behavior to pinned sources. Repair existing input and preview discrepancies with targeted tests.

## Scope

- In scope: Compare shared CUI line controls, selection and width behavior to pinned sources. Repair existing input and preview discrepancies with targeted tests.
- Out of scope: unrelated refactors not required for "Align existing Writer and Calc border line style and width edits".

## Plan

Compare native border width and style transitions, restore the normalized point spinner with keyboard, pointer, text and locale behavior in both connected applications.

## Verify Steps

Compare pinned CUI sources. Run targeted shared and application border and metric tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
