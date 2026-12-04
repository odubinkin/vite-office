---
id: "202612040032-TSPRKW"
title: "Port Calc column storage for vertical structural edits"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on:
  - "202612040022-5DFMKD"
tags:
  - "calc"
  - "core"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T00:33:20.172Z"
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
    at: "2026-12-04T00:33:28.321Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-04T00:33:28.321Z"
doc_updated_by: "CODER"
description: "Port native attribute run inheritance and vertical row insertion and deletion across the Calc column block stores and refresh physical formula positions and groups at that ownership boundary. Establish the storage prerequisite for document reference orchestration and area-link resize."
sections:
  Summary: |-
    Port Calc column storage for vertical structural edits

    Port native attribute run inheritance and vertical row insertion and deletion across the Calc column block stores and refresh physical formula positions and groups at that ownership boundary. Establish the storage prerequisite for document reference orchestration and area-link resize.
  Scope: "Port ScAttrArray::InsertRow/DeleteRow and the storage bodies of ScColumn::InsertRow/DeleteRow for the represented stores. Preserve compressed canonical formatting runs, column ownership, moved notes and broadcaster identities, and the native deletion boundary for formula positions and group rejoining. Document reference updates, table geometry, horizontal transfer, and browser routing follow at their existing owners."
  Plan: "Port the pinned attribute endpoint transformations and merge-flag repair. Wire the canonical mdds stores with fixed row capacity and the native formula position and group contract. Verify owned stores, row-zero and bottom-edge formatting, and adjacent group boundaries with focused Calc tests. Record source provenance and any remaining integration preconditions."
  Verify Steps: |-
    1. Run focused Calc attribute, structural column, reference shift and shared formula tests. Cover row-zero inheritance, edge deletion, note/formula identity and text/broadcaster alignment, and native formula grouping at row deletion.
    2. Run application typecheck and scoped lint, formatting, provenance, module boundary and diff checks.
    3. Compare native ownership/order against attarray.cxx, column.cxx and column3.cxx, record represented stores and caller preconditions, and verify clean tracked state after closeout.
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

Port Calc column storage for vertical structural edits

Port native attribute run inheritance and vertical row insertion and deletion across the Calc column block stores and refresh physical formula positions and groups at that ownership boundary. Establish the storage prerequisite for document reference orchestration and area-link resize.

## Scope

Port ScAttrArray::InsertRow/DeleteRow and the storage bodies of ScColumn::InsertRow/DeleteRow for the represented stores. Preserve compressed canonical formatting runs, column ownership, moved notes and broadcaster identities, and the native deletion boundary for formula positions and group rejoining. Document reference updates, table geometry, horizontal transfer, and browser routing follow at their existing owners.

## Plan

Port the pinned attribute endpoint transformations and merge-flag repair. Wire the canonical mdds stores with fixed row capacity and the native formula position and group contract. Verify owned stores, row-zero and bottom-edge formatting, and adjacent group boundaries with focused Calc tests. Record source provenance and any remaining integration preconditions.

## Verify Steps

1. Run focused Calc attribute, structural column, reference shift and shared formula tests. Cover row-zero inheritance, edge deletion, note/formula identity and text/broadcaster alignment, and native formula grouping at row deletion.
2. Run application typecheck and scoped lint, formatting, provenance, module boundary and diff checks.
3. Compare native ownership/order against attarray.cxx, column.cxx and column3.cxx, record represented stores and caller preconditions, and verify clean tracked state after closeout.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
