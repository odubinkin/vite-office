---
id: "202612291655-GRVQMM"
title: "Align Writer insertion commands with protected cursor state"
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
  updated_at: "2026-12-29T16:55:38.566Z"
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
    body: "Start: Reproduce and correct Writer insert commands in protected table selections."
events:
  -
    type: "status"
    at: "2026-12-29T16:55:38.930Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Writer insert commands in protected table selections."
doc_version: 3
doc_updated_at: "2026-12-29T16:55:38.930Z"
doc_updated_by: "CODER"
description: "Audit connected Writer insertion commands against pinned LibreOffice, correct protected cell availability and verify recovery through targeted tests."
sections:
  Summary: |-
    Align Writer insertion commands with protected cursor state

    Audit connected Writer insertion commands against pinned LibreOffice, correct protected cell availability and verify recovery through targeted tests.
  Scope: |-
    - In scope: Audit connected Writer insertion commands against pinned LibreOffice, correct protected cell availability and verify recovery through targeted tests.
    - Out of scope: unrelated refactors not required for "Align Writer insertion commands with protected cursor state".
  Plan: "Compare Writer insert slots against upstream protection flags, reproduce incorrect availability, guard existing commands, test and close."
  Verify Steps: |-
    1. Compare insertion command state with pinned Writer source.
    2. Run targeted Writer unit and browser tests including protected cell travel.
    3. Check changed code with ESLint, Prettier and git diff --check.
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

Align Writer insertion commands with protected cursor state

Audit connected Writer insertion commands against pinned LibreOffice, correct protected cell availability and verify recovery through targeted tests.

## Scope

- In scope: Audit connected Writer insertion commands against pinned LibreOffice, correct protected cell availability and verify recovery through targeted tests.
- Out of scope: unrelated refactors not required for "Align Writer insertion commands with protected cursor state".

## Plan

Compare Writer insert slots against upstream protection flags, reproduce incorrect availability, guard existing commands, test and close.

## Verify Steps

1. Compare insertion command state with pinned Writer source.
2. Run targeted Writer unit and browser tests including protected cell travel.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
