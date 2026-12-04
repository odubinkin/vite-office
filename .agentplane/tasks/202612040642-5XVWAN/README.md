---
id: "202612040642-5XVWAN"
title: "Connect Calc Shuffle and Refresh Range for worksheet database operations"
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
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T06:43:09.438Z"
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
    at: "2026-12-04T06:43:22.355Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-04T06:43:22.355Z"
doc_updated_by: "CODER"
description: "Connect the original Data Shuffle and Refresh Range slots to native worksheet database descriptors, selection and history. Use the existing sort permutation, query and subtotal services, preserve original operation order and show the original range confirmation. Limit Refresh to the current local worksheet data sources and verify targeted regressions."
sections:
  Summary: |-
    Connect Calc Shuffle and Refresh Range for worksheet database operations

    Connect the original Data Shuffle and Refresh Range slots to native worksheet database descriptors, selection and history. Use the existing sort permutation, query and subtotal services, preserve original operation order and show the original range confirmation. Limit Refresh to the current local worksheet data sources and verify targeted regressions.
  Scope: |-
    - In scope: Connect the original Data Shuffle and Refresh Range slots to native worksheet database descriptors, selection and history. Use the existing sort permutation, query and subtotal services, preserve original operation order and show the original range confirmation. Limit Refresh to the current local worksheet data sources and verify targeted regressions.
    - Out of scope: unrelated refactors not required for "Connect Calc Shuffle and Refresh Range for worksheet database operations".
  Plan: |-
    1. Map the two pinned dispatcher routes, source database lookup and reordering and repeat-DB owners. Reuse the original structured parameters, shared sort-range confirmation, and real query/subtotal implementations.
    2. Connect Shuffle through the ordinary worksheet sort operation with a typed random permutation. Preserve native header detection, whole-row movement inside the range, destination settings, retained descriptor, and deterministic replay of the actual permuted rows through Undo/Redo.
    3. Connect Refresh Range to existing worksheet database ranges including native eligibility, range marking and the documented order of subtotal removal, sort, live query criteria and subtotal regeneration. Restore the saved source area and native document database metadata through a single Refresh Range action. Preserve native copied query behavior for supported local sources. External data import and pivot mechanisms remain outside this worksheet block.
    4. Replay pinned source branches with real workbook tests, capture suspicious source behavior if demonstrated, and validate target tests and scoped provenance before closing.
  Verify Steps: "Check the pinned cellsh2.cxx, table3.cxx, SortOperation.cxx, dbfunc3.cxx and undodat.cxx routes and original command labels. Exercise the shared range warning and Cancel, row integrity, original header determination, native formats and hidden row movement, Shuffle descriptor and Undo/Redo, Refresh Range disabled and enabled states, reapplication of stored sort, regular and advanced filter criteria and subtotals in native order, copy destinations and single-action native history. Use affected Calc browser, reordering, query, subtotal and ODS database suites with one worker. Run TypeScript, scoped ESLint, Prettier, JSDoc, resources, module boundaries, file size, provenance and whitespace checks. Record source gaps and approved omissions."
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

Connect Calc Shuffle and Refresh Range for worksheet database operations

Connect the original Data Shuffle and Refresh Range slots to native worksheet database descriptors, selection and history. Use the existing sort permutation, query and subtotal services, preserve original operation order and show the original range confirmation. Limit Refresh to the current local worksheet data sources and verify targeted regressions.

## Scope

- In scope: Connect the original Data Shuffle and Refresh Range slots to native worksheet database descriptors, selection and history. Use the existing sort permutation, query and subtotal services, preserve original operation order and show the original range confirmation. Limit Refresh to the current local worksheet data sources and verify targeted regressions.
- Out of scope: unrelated refactors not required for "Connect Calc Shuffle and Refresh Range for worksheet database operations".

## Plan

1. Map the two pinned dispatcher routes, source database lookup and reordering and repeat-DB owners. Reuse the original structured parameters, shared sort-range confirmation, and real query/subtotal implementations.
2. Connect Shuffle through the ordinary worksheet sort operation with a typed random permutation. Preserve native header detection, whole-row movement inside the range, destination settings, retained descriptor, and deterministic replay of the actual permuted rows through Undo/Redo.
3. Connect Refresh Range to existing worksheet database ranges including native eligibility, range marking and the documented order of subtotal removal, sort, live query criteria and subtotal regeneration. Restore the saved source area and native document database metadata through a single Refresh Range action. Preserve native copied query behavior for supported local sources. External data import and pivot mechanisms remain outside this worksheet block.
4. Replay pinned source branches with real workbook tests, capture suspicious source behavior if demonstrated, and validate target tests and scoped provenance before closing.

## Verify Steps

Check the pinned cellsh2.cxx, table3.cxx, SortOperation.cxx, dbfunc3.cxx and undodat.cxx routes and original command labels. Exercise the shared range warning and Cancel, row integrity, original header determination, native formats and hidden row movement, Shuffle descriptor and Undo/Redo, Refresh Range disabled and enabled states, reapplication of stored sort, regular and advanced filter criteria and subtotals in native order, copy destinations and single-action native history. Use affected Calc browser, reordering, query, subtotal and ODS database suites with one worker. Run TypeScript, scoped ESLint, Prettier, JSDoc, resources, module boundaries, file size, provenance and whitespace checks. Record source gaps and approved omissions.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
