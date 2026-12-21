---
id: "202612212326-EW0XB1"
title: "Audit Writer Find and Replace viewport and selection retention"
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
  updated_at: "2026-12-21T23:27:03.685Z"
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
    body: "Start: inspect Writer Find and Replace selection and viewport retention when editing long documents."
events:
  -
    type: "status"
    at: "2026-12-21T23:27:04.052Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer Find and Replace selection and viewport retention when editing long documents."
doc_version: 3
doc_updated_at: "2026-12-21T23:27:04.052Z"
doc_updated_by: "CODER"
description: "Compare connected Writer search replacement commands with upstream text, selection and viewport behavior on long documents. Preserve dialog design and file workflows."
sections:
  Summary: |-
    Audit Writer Find and Replace viewport and selection retention

    Compare connected Writer search replacement commands with upstream text, selection and viewport behavior on long documents. Preserve dialog design and file workflows.
  Scope: |-
    - In scope: Compare connected Writer search replacement commands with upstream text, selection and viewport behavior on long documents. Preserve dialog design and file workflows.
    - Out of scope: unrelated refactors not required for "Audit Writer Find and Replace viewport and selection retention".
  Plan: "Check Writer Find and Replace selection and viewport retention when editing long documents against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer search and replacement handlers in upstream and browser. Run targeted Writer search unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer Find and Replace viewport and selection retention

Compare connected Writer search replacement commands with upstream text, selection and viewport behavior on long documents. Preserve dialog design and file workflows.

## Scope

- In scope: Compare connected Writer search replacement commands with upstream text, selection and viewport behavior on long documents. Preserve dialog design and file workflows.
- Out of scope: unrelated refactors not required for "Audit Writer Find and Replace viewport and selection retention".

## Plan

Check Writer Find and Replace selection and viewport retention when editing long documents against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer search and replacement handlers in upstream and browser. Run targeted Writer search unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
