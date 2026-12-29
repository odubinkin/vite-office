---
id: "202612292302-CBSEDF"
title: "Audit Calc edit mode word movement and selection"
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
  updated_at: "2026-12-29T23:03:47.778Z"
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
    body: "Start: Reproduce Calc word travel and deletion in both edit surfaces."
events:
  -
    type: "status"
    at: "2026-12-29T23:03:48.134Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce Calc word travel and deletion in both edit surfaces."
doc_version: 3
doc_updated_at: "2026-12-29T23:03:48.134Z"
doc_updated_by: "CODER"
description: "Compare word travel and editing in the existing in-cell editor and input line against pinned EditEngine. Repair confirmed mismatches without adding UI commands and verify keyboard behavior."
sections:
  Summary: |-
    Audit Calc edit mode word movement and selection

    Compare word travel and editing in the existing in-cell editor and input line against pinned EditEngine. Repair confirmed mismatches without adding UI commands and verify keyboard behavior.
  Scope: |-
    - In scope: Compare word travel and editing in the existing in-cell editor and input line against pinned EditEngine. Repair confirmed mismatches without adding UI commands and verify keyboard behavior.
    - Out of scope: unrelated refactors not required for "Audit Calc edit mode word movement and selection".
  Plan: "Compare existing Calc draft word arrows and deletion with pinned ImpEditEngine. Use the Calc draft engine for language-sensitive stops and paragraph transitions. Preserve grid and IME handling. Cover cell and formula-line edits."
  Verify Steps: "Inspect pinned EditEngine movement and deletion. Run targeted Calc input unit tests and Chrome cell and formula-line scenarios, scoped ESLint, Prettier and git diff --check."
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

Audit Calc edit mode word movement and selection

Compare word travel and editing in the existing in-cell editor and input line against pinned EditEngine. Repair confirmed mismatches without adding UI commands and verify keyboard behavior.

## Scope

- In scope: Compare word travel and editing in the existing in-cell editor and input line against pinned EditEngine. Repair confirmed mismatches without adding UI commands and verify keyboard behavior.
- Out of scope: unrelated refactors not required for "Audit Calc edit mode word movement and selection".

## Plan

Compare existing Calc draft word arrows and deletion with pinned ImpEditEngine. Use the Calc draft engine for language-sensitive stops and paragraph transitions. Preserve grid and IME handling. Cover cell and formula-line edits.

## Verify Steps

Inspect pinned EditEngine movement and deletion. Run targeted Calc input unit tests and Chrome cell and formula-line scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
