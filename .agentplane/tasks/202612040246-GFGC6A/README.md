---
id: "202612040246-GFGC6A"
title: "Connect Calc linked-area refresh to native FitBlock"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 7
origin:
  system: "manual"
depends_on:
  - "202612040228-JG9075"
tags:
  - "area-links"
  - "calc"
  - "structural-editing"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T02:46:54.407Z"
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
    body: "Start: map native FitBlock execution and wire it to external area refresh and undo."
events:
  -
    type: "status"
    at: "2026-12-04T02:47:08.208Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: map native FitBlock execution and wire it to external area refresh and undo."
doc_version: 3
doc_updated_at: "2026-12-04T02:47:08.208Z"
doc_updated_by: "CODER"
description: "Complete the native FitBlock structural operation and connect area-link refresh, resized destination ownership and undo to the existing Calc links workflows and document stores."
sections:
  Summary: |-
    Connect Calc linked-area refresh to native FitBlock

    Complete the native FitBlock structural operation and connect area-link refresh, resized destination ownership and undo to the existing Calc links workflows and document stores.
  Scope: "Complete the native ScDocument FitBlock operation for linked external ranges. Route original area-link first import and subsequent refresh through their native structural versus non-structural paths, preserving destination bounds, neighboring cells, sparse formulas, overlaps and undo/redo. Reuse the current Calc external-data picker, transport and refresh route, and preserve the intentional browser file policy."
  Plan: "Compare native FitBlock interval execution and reference expansion, area-link ownership, first import, refresh and ScUndoUpdateAreaLink. Implement the bounded resize and connect the current refresh workflow and history. Preserve original mutation order and local file handling. Add focused document and workflow regressions and run the declared static checks."
  Verify Steps: "1. Run focused document FitBlock regressions for all resize directions, merged-range admission, original reference expansion and neighboring ranges. 2. Run Calc area-link insertion and refresh UI, registry, ODS loading, and undo/redo tests, including representative pinned native regressions. 3. Verify typecheck, scoped lint, Prettier, JSDoc, file size, boundaries, Calc resources, source provenance and diff, and record remaining services outside scope."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the implementation commit to restore the previous non-structural area-link refresh and existing CanFitBlock admission. No document migration or external publication is planned."
  Findings: ""
id_source: "generated"
---
## Summary

Connect Calc linked-area refresh to native FitBlock

Complete the native FitBlock structural operation and connect area-link refresh, resized destination ownership and undo to the existing Calc links workflows and document stores.

## Scope

Complete the native ScDocument FitBlock operation for linked external ranges. Route original area-link first import and subsequent refresh through their native structural versus non-structural paths, preserving destination bounds, neighboring cells, sparse formulas, overlaps and undo/redo. Reuse the current Calc external-data picker, transport and refresh route, and preserve the intentional browser file policy.

## Plan

Compare native FitBlock interval execution and reference expansion, area-link ownership, first import, refresh and ScUndoUpdateAreaLink. Implement the bounded resize and connect the current refresh workflow and history. Preserve original mutation order and local file handling. Add focused document and workflow regressions and run the declared static checks.

## Verify Steps

1. Run focused document FitBlock regressions for all resize directions, merged-range admission, original reference expansion and neighboring ranges. 2. Run Calc area-link insertion and refresh UI, registry, ODS loading, and undo/redo tests, including representative pinned native regressions. 3. Verify typecheck, scoped lint, Prettier, JSDoc, file size, boundaries, Calc resources, source provenance and diff, and record remaining services outside scope.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the implementation commit to restore the previous non-structural area-link refresh and existing CanFitBlock admission. No document migration or external publication is planned.

## Findings
