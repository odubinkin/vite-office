---
id: "202612292152-XQE1F3"
title: "Audit Writer comment keyboard navigation and selection"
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
  updated_at: "2026-12-29T21:52:59.896Z"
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
    body: "Start: Compare keyboard behavior of existing Writer comment editor with pinned EditEngine and test in Chrome."
events:
  -
    type: "status"
    at: "2026-12-29T21:53:00.252Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare keyboard behavior of existing Writer comment editor with pinned EditEngine and test in Chrome."
doc_version: 3
doc_updated_at: "2026-12-29T21:53:00.252Z"
doc_updated_by: "CODER"
description: "Compare existing multi-line annotation editing with pinned EditEngine, correct confirmed keyboard navigation or selection discrepancies and cover them in targeted tests."
sections:
  Summary: |-
    Audit Writer comment keyboard navigation and selection

    Compare existing multi-line annotation editing with pinned EditEngine, correct confirmed keyboard navigation or selection discrepancies and cover them in targeted tests.
  Scope: |-
    - In scope: Compare existing multi-line annotation editing with pinned EditEngine, correct confirmed keyboard navigation or selection discrepancies and cover them in targeted tests.
    - Out of scope: unrelated refactors not required for "Audit Writer comment keyboard navigation and selection".
  Plan: "Compare navigation and selection against pinned EditEngine. Reproduce differences in the Writer sidebar. Correct existing editing behavior and add regression coverage."
  Verify Steps: "Inspect pinned source. Run targeted Writer sidebar unit tests and comment Chrome scenarios, scoped ESLint, Prettier and git diff --check."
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

Audit Writer comment keyboard navigation and selection

Compare existing multi-line annotation editing with pinned EditEngine, correct confirmed keyboard navigation or selection discrepancies and cover them in targeted tests.

## Scope

- In scope: Compare existing multi-line annotation editing with pinned EditEngine, correct confirmed keyboard navigation or selection discrepancies and cover them in targeted tests.
- Out of scope: unrelated refactors not required for "Audit Writer comment keyboard navigation and selection".

## Plan

Compare navigation and selection against pinned EditEngine. Reproduce differences in the Writer sidebar. Correct existing editing behavior and add regression coverage.

## Verify Steps

Inspect pinned source. Run targeted Writer sidebar unit tests and comment Chrome scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
