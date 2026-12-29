---
id: "202612291512-DGW122"
title: "Audit Calc delete dialog keyboard and selection behavior"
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
  updated_at: "2026-12-29T15:12:32.753Z"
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
    body: "Start: Review Calc deletion dialog keyboard and retained state against pinned sources."
events:
  -
    type: "status"
    at: "2026-12-29T15:12:33.265Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Review Calc deletion dialog keyboard and retained state against pinned sources."
doc_version: 3
doc_updated_at: "2026-12-29T15:12:33.265Z"
doc_updated_by: "CODER"
description: "Verify existing Delete Contents and Delete Sheet actions against pinned Calc, including keyboard ownership, options, cancellation and focus. Repair confirmed discrepancies."
sections:
  Summary: |-
    Audit Calc delete dialog keyboard and selection behavior

    Verify existing Delete Contents and Delete Sheet actions against pinned Calc, including keyboard ownership, options, cancellation and focus. Repair confirmed discrepancies.
  Scope: |-
    - In scope: Verify existing Delete Contents and Delete Sheet actions against pinned Calc, including keyboard ownership, options, cancellation and focus. Repair confirmed discrepancies.
    - Out of scope: unrelated refactors not required for "Audit Calc delete dialog keyboard and selection behavior".
  Plan: "Compare Calc delete dialogs and selection state with pinned sources. Reproduce mismatches in Chrome, fix existing paths and verify keyboard actions, focus, cancellation, and retained state."
  Verify Steps: |-
    1. Compare upstream delete dialog decisions and browser implementation.
    2. Run focused Calc tests and Chrome checks for delete dialogs.
    3. Run ESLint, Prettier and git diff --check.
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

Audit Calc delete dialog keyboard and selection behavior

Verify existing Delete Contents and Delete Sheet actions against pinned Calc, including keyboard ownership, options, cancellation and focus. Repair confirmed discrepancies.

## Scope

- In scope: Verify existing Delete Contents and Delete Sheet actions against pinned Calc, including keyboard ownership, options, cancellation and focus. Repair confirmed discrepancies.
- Out of scope: unrelated refactors not required for "Audit Calc delete dialog keyboard and selection behavior".

## Plan

Compare Calc delete dialogs and selection state with pinned sources. Reproduce mismatches in Chrome, fix existing paths and verify keyboard actions, focus, cancellation, and retained state.

## Verify Steps

1. Compare upstream delete dialog decisions and browser implementation.
2. Run focused Calc tests and Chrome checks for delete dialogs.
3. Run ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
