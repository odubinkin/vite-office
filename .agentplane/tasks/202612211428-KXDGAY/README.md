---
id: "202612211428-KXDGAY"
title: "Review Calc page and edge keyboard navigation"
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
  updated_at: "2026-12-21T14:28:17.391Z"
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
    body: "Start: inspect Calc keyboard navigation and viewport alignment."
events:
  -
    type: "status"
    at: "2026-12-21T14:28:17.750Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc keyboard navigation and viewport alignment."
doc_version: 3
doc_updated_at: "2026-12-21T14:28:17.750Z"
doc_updated_by: "CODER"
description: "Compare connected Calc Home, End and page key movement, selection and view alignment with upstream Calc. Correct observed differences without extending UI."
sections:
  Summary: |-
    Review Calc page and edge keyboard navigation

    Compare connected Calc Home, End and page key movement, selection and view alignment with upstream Calc. Correct observed differences without extending UI.
  Scope: |-
    - In scope: Compare connected Calc Home, End and page key movement, selection and view alignment with upstream Calc. Correct observed differences without extending UI.
    - Out of scope: unrelated refactors not required for "Review Calc page and edge keyboard navigation".
  Plan: "Check Home, End and page keyboard movement and selection against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc cursor and view handlers. Run targeted Calc unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Review Calc page and edge keyboard navigation

Compare connected Calc Home, End and page key movement, selection and view alignment with upstream Calc. Correct observed differences without extending UI.

## Scope

- In scope: Compare connected Calc Home, End and page key movement, selection and view alignment with upstream Calc. Correct observed differences without extending UI.
- Out of scope: unrelated refactors not required for "Review Calc page and edge keyboard navigation".

## Plan

Check Home, End and page keyboard movement and selection against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc cursor and view handlers. Run targeted Calc unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
