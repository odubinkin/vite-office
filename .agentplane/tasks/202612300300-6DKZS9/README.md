---
id: "202612300300-6DKZS9"
title: "Align existing toolbar style completion and acceptance with LibreOffice"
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
  updated_at: "2026-12-30T03:00:23.237Z"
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
    body: "Start: Check style selector typing and keyboard acceptance."
events:
  -
    type: "status"
    at: "2026-12-30T03:00:23.596Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check style selector typing and keyboard acceptance."
doc_version: 3
doc_updated_at: "2026-12-30T03:00:23.596Z"
doc_updated_by: "CODER"
description: "Trace connected style selectors against pinned SvxStyleBox, correct prefix handling and acceptance, and verify keyboard behavior in targeted browser and unit tests."
sections:
  Summary: |-
    Align existing toolbar style completion and acceptance with LibreOffice

    Trace connected style selectors against pinned SvxStyleBox, correct prefix handling and acceptance, and verify keyboard behavior in targeted browser and unit tests.
  Scope: |-
    - In scope: Trace connected style selectors against pinned SvxStyleBox, correct prefix handling and acceptance, and verify keyboard behavior in targeted browser and unit tests.
    - Out of scope: unrelated refactors not required for "Align existing toolbar style completion and acceptance with LibreOffice".
  Plan: "Compare existing style selector keyboard behavior with SvxStyleBox. Correct completion and acceptance and cover tentative input, cancellation and dispatch."
  Verify Steps: "Compare pinned style control sources. Run targeted style control unit tests and Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align existing toolbar style completion and acceptance with LibreOffice

Trace connected style selectors against pinned SvxStyleBox, correct prefix handling and acceptance, and verify keyboard behavior in targeted browser and unit tests.

## Scope

- In scope: Trace connected style selectors against pinned SvxStyleBox, correct prefix handling and acceptance, and verify keyboard behavior in targeted browser and unit tests.
- Out of scope: unrelated refactors not required for "Align existing toolbar style completion and acceptance with LibreOffice".

## Plan

Compare existing style selector keyboard behavior with SvxStyleBox. Correct completion and acceptance and cover tentative input, cancellation and dispatch.

## Verify Steps

Compare pinned style control sources. Run targeted style control unit tests and Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
