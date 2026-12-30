---
id: "202612300646-WTBCXB"
title: "Align Writer Insert Table dialog with native sizing and response behavior"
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
  updated_at: "2026-12-30T06:46:56.429Z"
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
    body: "Start: restore native Writer insertion field dependencies and response keys with targeted regression checks."
events:
  -
    type: "status"
    at: "2026-12-30T06:46:56.846Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: restore native Writer insertion field dependencies and response keys with targeted regression checks."
doc_version: 3
doc_updated_at: "2026-12-30T06:46:56.846Z"
doc_updated_by: "CODER"
description: "Audit existing Writer table insertion fields, warnings and modal keyboard handling against pinned LibreOffice. Repair confirmed discrepancies and test insertion and cancellation."
sections:
  Summary: |-
    Align Writer Insert Table dialog with native sizing and response behavior

    Audit existing Writer table insertion fields, warnings and modal keyboard handling against pinned LibreOffice. Repair confirmed discrepancies and test insertion and cancellation.
  Scope: |-
    - In scope: Audit existing Writer table insertion fields, warnings and modal keyboard handling against pinned LibreOffice. Repair confirmed discrepancies and test insertion and cancellation.
    - Out of scope: unrelated refactors not required for "Align Writer Insert Table dialog with native sizing and response behavior".
  Plan: "1. CODER compare connected insertion controls to pinned resources. 2. Align empty row editing and repeat limits, spin boundary keys, mnemonics, held responses, compact warning visibility and focus. Preserve existing names, options and accepted geometry. 3. Verify targeted tests for insertion, cancellation, limits and keyboard travel plus static checks."
  Verify Steps: "Compare pinned instable.cxx, inserttable.ui, VCL spin and keyboard handlers. Run targeted Writer Insert Table component and Chrome scenarios, production build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Writer Insert Table dialog with native sizing and response behavior

Audit existing Writer table insertion fields, warnings and modal keyboard handling against pinned LibreOffice. Repair confirmed discrepancies and test insertion and cancellation.

## Scope

- In scope: Audit existing Writer table insertion fields, warnings and modal keyboard handling against pinned LibreOffice. Repair confirmed discrepancies and test insertion and cancellation.
- Out of scope: unrelated refactors not required for "Align Writer Insert Table dialog with native sizing and response behavior".

## Plan

1. CODER compare connected insertion controls to pinned resources. 2. Align empty row editing and repeat limits, spin boundary keys, mnemonics, held responses, compact warning visibility and focus. Preserve existing names, options and accepted geometry. 3. Verify targeted tests for insertion, cancellation, limits and keyboard travel plus static checks.

## Verify Steps

Compare pinned instable.cxx, inserttable.ui, VCL spin and keyboard handlers. Run targeted Writer Insert Table component and Chrome scenarios, production build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
