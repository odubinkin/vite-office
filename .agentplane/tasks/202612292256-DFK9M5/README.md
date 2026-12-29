---
id: "202612292256-DFK9M5"
title: "Audit Writer sentence selection across paragraph and cell edges"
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
  updated_at: "2026-12-29T22:57:40.491Z"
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
    body: "Start: Check triple clicks, word and sentence drag boundaries and visible deletions."
events:
  -
    type: "status"
    at: "2026-12-29T22:57:40.852Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check triple clicks, word and sentence drag boundaries and visible deletions."
doc_version: 3
doc_updated_at: "2026-12-29T22:57:40.852Z"
doc_updated_by: "CODER"
description: "Compare connected triple click and sentence drag behavior against pinned Writer. Correct verified differences in existing mouse selection and test body and table cases."
sections:
  Summary: |-
    Audit Writer sentence selection across paragraph and cell edges

    Compare connected triple click and sentence drag behavior against pinned Writer. Correct verified differences in existing mouse selection and test body and table cases.
  Scope: |-
    - In scope: Compare connected triple click and sentence drag behavior against pinned Writer. Correct verified differences in existing mouse selection and test body and table cases.
    - Out of scope: unrelated refactors not required for "Audit Writer sentence selection across paragraph and cell edges".
  Plan: "Compare SelSentence and ExtSelLn with Writer geometry. Align triple-click selection and drag with existing sentence iterator, paragraph language and tracked deletion masking. Cover body and cell selection."
  Verify Steps: "Inspect pinned Writer selection, sentence and redline logic. Run targeted Writer geometry and language units, Chrome repeated-click scenarios, scoped ESLint, Prettier and git diff --check."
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

Audit Writer sentence selection across paragraph and cell edges

Compare connected triple click and sentence drag behavior against pinned Writer. Correct verified differences in existing mouse selection and test body and table cases.

## Scope

- In scope: Compare connected triple click and sentence drag behavior against pinned Writer. Correct verified differences in existing mouse selection and test body and table cases.
- Out of scope: unrelated refactors not required for "Audit Writer sentence selection across paragraph and cell edges".

## Plan

Compare SelSentence and ExtSelLn with Writer geometry. Align triple-click selection and drag with existing sentence iterator, paragraph language and tracked deletion masking. Cover body and cell selection.

## Verify Steps

Inspect pinned Writer selection, sentence and redline logic. Run targeted Writer geometry and language units, Chrome repeated-click scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
