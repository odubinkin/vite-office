---
id: "202612040109-0YX5RV"
title: "Wire Calc document and sheet vertical structural edits"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on:
  - "202612040056-BSHF8T"
tags:
  - "calc"
  - "core"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T01:09:51.755Z"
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
    body: "Start: continue direct-mode task in current checkout."
events:
  -
    type: "status"
    at: "2026-12-04T01:10:11.014Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-04T01:10:11.014Z"
doc_updated_by: "CODER"
description: "Connect native row strip insertion/deletion at ScDocument and ScTable with admission, broadcasting, shared formula repair, visibility, outline, page breaks and conditional format growth. Verify real worksheet and cross-sheet editing via pinned core scenarios."
sections:
  Summary: |-
    Wire Calc document and sheet vertical structural edits

    Connect native row strip insertion/deletion at ScDocument and ScTable with admission, broadcasting, shared formula repair, visibility, outline, page breaks and conditional format growth. Verify real worksheet and cross-sheet editing via pinned core scenarios.
  Scope: "Connect document and table InsertRow/DeleteRow using existing admission, references, broadcasting and per-column storage. Port native row visibility and height, manual flags and breaks, outline updates, conditional range inheritance, shared group listener repair and final recalculation. Preserve the pinned row command contract for callers, including partial column strips, selected sheets and reference undo. Horizontal edit, FitBlock and browser command routing remain their follow-on owners."
  Plan: "Bind the vertical table operation to native metadata and column owners. Orchestrate reference and broadcast phases, selected sheet chunks and group repair at the document boundary. Verify realistic pinned formula and conditional tests and critical geometry and broadcast regressions."
  Verify Steps: |-
    1. Run the focused document row shift, column storage, shared and structural reference, conditional and outline suites. Cover original target formulas, retained and deleted subscriptions, terminal deletion, insertion admission and selected sheet geometry.
    2. Run application typecheck, scoped lint and formatting, JSDoc, file size, module boundaries, source provenance and diff checks.
    3. Compare actual broadcast, update and physical operation ordering to the pinned owners and record verified source edge cases.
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

Wire Calc document and sheet vertical structural edits

Connect native row strip insertion/deletion at ScDocument and ScTable with admission, broadcasting, shared formula repair, visibility, outline, page breaks and conditional format growth. Verify real worksheet and cross-sheet editing via pinned core scenarios.

## Scope

Connect document and table InsertRow/DeleteRow using existing admission, references, broadcasting and per-column storage. Port native row visibility and height, manual flags and breaks, outline updates, conditional range inheritance, shared group listener repair and final recalculation. Preserve the pinned row command contract for callers, including partial column strips, selected sheets and reference undo. Horizontal edit, FitBlock and browser command routing remain their follow-on owners.

## Plan

Bind the vertical table operation to native metadata and column owners. Orchestrate reference and broadcast phases, selected sheet chunks and group repair at the document boundary. Verify realistic pinned formula and conditional tests and critical geometry and broadcast regressions.

## Verify Steps

1. Run the focused document row shift, column storage, shared and structural reference, conditional and outline suites. Cover original target formulas, retained and deleted subscriptions, terminal deletion, insertion admission and selected sheet geometry.
2. Run application typecheck, scoped lint and formatting, JSDoc, file size, module boundaries, source provenance and diff checks.
3. Compare actual broadcast, update and physical operation ordering to the pinned owners and record verified source edge cases.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
