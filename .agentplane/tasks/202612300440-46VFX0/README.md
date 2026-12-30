---
id: "202612300440-46VFX0"
title: "Use selection scripts for Calc Bold and Italic toolbar state"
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
  updated_at: "2026-12-30T04:40:13.652Z"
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
    body: "Start: Check Calc script-specific Bold and Italic states."
events:
  -
    type: "status"
    at: "2026-12-30T04:40:14.026Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc script-specific Bold and Italic states."
doc_version: 3
doc_updated_at: "2026-12-30T04:40:14.026Z"
doc_updated_by: "CODER"
description: "Align connected Calc whole-cell emphasis state with pinned ScFormatShell for Latin, Asian, complex and mixed selections. Preserve the native all-script toggle and separate edit shell."
sections:
  Summary: |-
    Use selection scripts for Calc Bold and Italic toolbar state

    Align connected Calc whole-cell emphasis state with pinned ScFormatShell for Latin, Asian, complex and mixed selections. Preserve the native all-script toggle and separate edit shell.
  Scope: |-
    - In scope: Align connected Calc whole-cell emphasis state with pinned ScFormatShell for Latin, Asian, complex and mixed selections. Preserve the native all-script toggle and separate edit shell.
    - Out of scope: unrelated refactors not required for "Use selection scripts for Calc Bold and Italic toolbar state".
  Plan: "Compare Calc text attribute state with pinned sources, test script-dependent toolbar checks and mixed selections, and correct confirmed whole-cell discrepancies."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc toolbar and character formatting tests, Chrome formatting scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Use selection scripts for Calc Bold and Italic toolbar state

Align connected Calc whole-cell emphasis state with pinned ScFormatShell for Latin, Asian, complex and mixed selections. Preserve the native all-script toggle and separate edit shell.

## Scope

- In scope: Align connected Calc whole-cell emphasis state with pinned ScFormatShell for Latin, Asian, complex and mixed selections. Preserve the native all-script toggle and separate edit shell.
- Out of scope: unrelated refactors not required for "Use selection scripts for Calc Bold and Italic toolbar state".

## Plan

Compare Calc text attribute state with pinned sources, test script-dependent toolbar checks and mixed selections, and correct confirmed whole-cell discrepancies.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc toolbar and character formatting tests, Chrome formatting scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
