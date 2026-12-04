---
id: "202612040532-6SE87B"
title: "Connect native Calc quick sort and row reordering"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "data"
  - "sort"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T05:32:25.998Z"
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
    body: "Start: connect pinned Calc quick sort actions, row order and history."
events:
  -
    type: "status"
    at: "2026-12-04T05:32:26.669Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect pinned Calc quick sort actions, row order and history."
doc_version: 3
doc_updated_at: "2026-12-04T05:32:26.669Z"
doc_updated_by: "CODER"
description: "Implement the native worksheet Sort Ascending and Sort Descending commands and extension confirmation, reusing DB range and ScSortParam ownership. Port the source in-place row sort, stable comparison, cell permutation and undo path. Run only affected Calc tests."
sections:
  Summary: |-
    Connect native Calc quick sort and row reordering

    Implement the native worksheet Sort Ascending and Sort Descending commands and extension confirmation, reusing DB range and ScSortParam ownership. Port the source in-place row sort, stable comparison, cell permutation and undo path. Run only affected Calc tests.
  Scope: |-
    - In scope: Implement the native worksheet Sort Ascending and Sort Descending commands and extension confirmation, reusing DB range and ScSortParam ownership. Port the source in-place row sort, stable comparison, cell permutation and undo path. Run only affected Calc tests.
    - Out of scope: unrelated refactors not required for "Connect native Calc quick sort and row reordering".
  Plan: "Connect the native Sort Ascending and Sort Descending worksheet slots and their Extend Selection confirmation, reusing ScSortParam, ScDBData and native data range discovery. Port the stable typed cell comparison and original in-place row permutation with the pinned default reference policy. Keep the workbook model, attributes and history native. The multikey interactive Sort dialog and its independent advanced options follow the quick command block. Preserve and document demonstrated source issues. Run only affected Calc tests."
  Verify Steps: "Replay pinned ascending and descending stableSorting.ods scenarios, plus original Sort Warning choices. Verify named range and cursor discovery, header detection, stable typed comparison and custom collation, notes, formats, formulas and reference admission, protection, Undo and Redo. Run affected Calc database, formula and worksheet sort suites only. Check typecheck, scoped lint, format, JSDoc, Calc resources, module boundaries, size, provenance and whitespace."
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

Connect native Calc quick sort and row reordering

Implement the native worksheet Sort Ascending and Sort Descending commands and extension confirmation, reusing DB range and ScSortParam ownership. Port the source in-place row sort, stable comparison, cell permutation and undo path. Run only affected Calc tests.

## Scope

- In scope: Implement the native worksheet Sort Ascending and Sort Descending commands and extension confirmation, reusing DB range and ScSortParam ownership. Port the source in-place row sort, stable comparison, cell permutation and undo path. Run only affected Calc tests.
- Out of scope: unrelated refactors not required for "Connect native Calc quick sort and row reordering".

## Plan

Connect the native Sort Ascending and Sort Descending worksheet slots and their Extend Selection confirmation, reusing ScSortParam, ScDBData and native data range discovery. Port the stable typed cell comparison and original in-place row permutation with the pinned default reference policy. Keep the workbook model, attributes and history native. The multikey interactive Sort dialog and its independent advanced options follow the quick command block. Preserve and document demonstrated source issues. Run only affected Calc tests.

## Verify Steps

Replay pinned ascending and descending stableSorting.ods scenarios, plus original Sort Warning choices. Verify named range and cursor discovery, header detection, stable typed comparison and custom collation, notes, formats, formulas and reference admission, protection, Undo and Redo. Run affected Calc database, formula and worksheet sort suites only. Check typecheck, scoped lint, format, JSDoc, Calc resources, module boundaries, size, provenance and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
