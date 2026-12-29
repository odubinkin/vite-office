---
id: "202612291905-WDWC0W"
title: "Audit number format catalog changes on dialog cancellation and reset"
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
  updated_at: "2026-12-29T19:05:43.658Z"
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
    body: "Start: Recreate the Calc Numbers page shell on Reset using the document formatter and original sample. Preserve the shared native cancel rules and edits from unrelated tabs. Test catalog state and browser rendering after OK."
events:
  -
    type: "status"
    at: "2026-12-29T19:05:44.018Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Recreate the Calc Numbers page shell on Reset using the document formatter and original sample. Preserve the shared native cancel rules and edits from unrelated tabs. Test catalog state and browser rendering after OK."
doc_version: 3
doc_updated_at: "2026-12-29T19:05:44.018Z"
doc_updated_by: "CODER"
description: "Compare lifecycle of existing format controls with pinned SVX and CUI, correct unintended catalog mutations and verify format selection in Calc and Writer."
sections:
  Summary: |-
    Audit number format catalog changes on dialog cancellation and reset

    Compare lifecycle of existing format controls with pinned SVX and CUI, correct unintended catalog mutations and verify format selection in Calc and Writer.
  Scope: |-
    - In scope: Compare lifecycle of existing format controls with pinned SVX and CUI, correct unintended catalog mutations and verify format selection in Calc and Writer.
    - Out of scope: unrelated refactors not required for "Audit number format catalog changes on dialog cancellation and reset".
  Plan: "Recreate the Calc Numbers page shell on Reset using the document formatter and original sample. Preserve the shared native cancel rules and edits from unrelated tabs. Test catalog state and browser rendering after OK."
  Verify Steps: "Compare CUI Reset and SVX cancellation with the existing shell. Verify pending deletion and addition reset, page isolation and accepted format in Calc and Chrome. Run targeted shared and Writer lifecycle coverage, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit number format catalog changes on dialog cancellation and reset

Compare lifecycle of existing format controls with pinned SVX and CUI, correct unintended catalog mutations and verify format selection in Calc and Writer.

## Scope

- In scope: Compare lifecycle of existing format controls with pinned SVX and CUI, correct unintended catalog mutations and verify format selection in Calc and Writer.
- Out of scope: unrelated refactors not required for "Audit number format catalog changes on dialog cancellation and reset".

## Plan

Recreate the Calc Numbers page shell on Reset using the document formatter and original sample. Preserve the shared native cancel rules and edits from unrelated tabs. Test catalog state and browser rendering after OK.

## Verify Steps

Compare CUI Reset and SVX cancellation with the existing shell. Verify pending deletion and addition reset, page isolation and accepted format in Calc and Chrome. Run targeted shared and Writer lifecycle coverage, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
