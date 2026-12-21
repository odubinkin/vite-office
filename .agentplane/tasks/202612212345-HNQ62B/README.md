---
id: "202612212345-HNQ62B"
title: "Audit Writer cross-page table selection and repeated headings"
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
  updated_at: "2026-12-21T23:45:57.849Z"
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
    body: "Start: inspect Writer table mouse selection across pages with repeated headings."
events:
  -
    type: "status"
    at: "2026-12-21T23:45:58.207Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table mouse selection across pages with repeated headings."
doc_version: 3
doc_updated_at: "2026-12-21T23:45:58.207Z"
doc_updated_by: "CODER"
description: "Compare connected Writer table drag selection and viewport tracking across rendered pages and repeated headers with upstream. Repair mismatches and verify focused regressions."
sections:
  Summary: |-
    Audit Writer cross-page table selection and repeated headings

    Compare connected Writer table drag selection and viewport tracking across rendered pages and repeated headers with upstream. Repair mismatches and verify focused regressions.
  Scope: |-
    - In scope: Compare connected Writer table drag selection and viewport tracking across rendered pages and repeated headers with upstream. Repair mismatches and verify focused regressions.
    - Out of scope: unrelated refactors not required for "Audit Writer cross-page table selection and repeated headings".
  Plan: "Check Writer table mouse selection across pages with repeated headings against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer table mouse movement, heading selection and viewport tracking. Run targeted Writer table selection unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer cross-page table selection and repeated headings

Compare connected Writer table drag selection and viewport tracking across rendered pages and repeated headers with upstream. Repair mismatches and verify focused regressions.

## Scope

- In scope: Compare connected Writer table drag selection and viewport tracking across rendered pages and repeated headers with upstream. Repair mismatches and verify focused regressions.
- Out of scope: unrelated refactors not required for "Audit Writer cross-page table selection and repeated headings".

## Plan

Check Writer table mouse selection across pages with repeated headings against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer table mouse movement, heading selection and viewport tracking. Run targeted Writer table selection unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
