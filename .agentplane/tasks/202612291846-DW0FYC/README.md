---
id: "202612291846-DW0FYC"
title: "Align Writer number format dialog presentation and activation"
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
  updated_at: "2026-12-29T18:46:51.419Z"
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
    body: "Start: Align Writer Format Number with shared panels and repair the shared Numbers gallery layout and activation used in Writer and Calc. Keep existing format validation, model and submission paths."
events:
  -
    type: "status"
    at: "2026-12-29T18:46:51.782Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Align Writer Format Number with shared panels and repair the shared Numbers gallery layout and activation used in Writer and Calc. Keep existing format validation, model and submission paths."
doc_version: 3
doc_updated_at: "2026-12-29T18:46:51.782Z"
doc_updated_by: "CODER"
description: "Review the connected Writer number format dialog, correct inconsistent styling, layout and keyboard behavior and validate existing callers."
sections:
  Summary: |-
    Align Writer number format dialog presentation and activation

    Review the connected Writer number format dialog, correct inconsistent styling, layout and keyboard behavior and validate existing callers.
  Scope: |-
    - In scope: Review the connected Writer number format dialog, correct inconsistent styling, layout and keyboard behavior and validate existing callers.
    - Out of scope: unrelated refactors not required for "Align Writer number format dialog presentation and activation".
  Plan: "Align Writer Format Number with shared panels and repair the shared Numbers gallery layout and activation used in Writer and Calc. Keep existing format validation, model and submission paths."
  Verify Steps: "Compare pinned CUI format activation. Run focused Writer and Calc format tests plus Chrome checks for layout, activation and table formatting, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Writer number format dialog presentation and activation

Review the connected Writer number format dialog, correct inconsistent styling, layout and keyboard behavior and validate existing callers.

## Scope

- In scope: Review the connected Writer number format dialog, correct inconsistent styling, layout and keyboard behavior and validate existing callers.
- Out of scope: unrelated refactors not required for "Align Writer number format dialog presentation and activation".

## Plan

Align Writer Format Number with shared panels and repair the shared Numbers gallery layout and activation used in Writer and Calc. Keep existing format validation, model and submission paths.

## Verify Steps

Compare pinned CUI format activation. Run focused Writer and Calc format tests plus Chrome checks for layout, activation and table formatting, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
