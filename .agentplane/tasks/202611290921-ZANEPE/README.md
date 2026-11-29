---
id: "202611290921-ZANEPE"
title: "Connect Calc Advanced Filter criteria ranges and query history"
result_summary: "Connected Calc Advanced Filter criteria ranges, filter output and original query history."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "filter"
  - "ui"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T09:21:36.887Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T09:36:46.068Z"
  updated_by: "CODER"
  note: "50 affected Calc tests passed in 9 files with one worker. Office types, scoped lint, formatting, JSDoc, module boundaries, file sizes, routing, Calc inventory and provenance passed. Findings document the pinned fixture projection and CALC-919."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T09:36:47.234Z"
  updated_by: "EVALUATOR"
  note: "Advanced Filter criteria parsing, UI references, metadata and query execution match the approved scope."
  evaluated_sha: "97db7f9d02fd695a7def77aa4e49ed232d0176a9"
  blueprint_digest: "cc4fe13e38914f83db3acc4beccf36de14fdca237c80fb7ef3d3d7b329208329"
  evidence_refs:
    - ".agentplane/tasks/202611290921-ZANEPE/README.md"
    - ".agentplane/tasks/202611290921-ZANEPE/quality/20261129-093647234-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290921-ZANEPE/quality/20261129-093647234-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290921-ZANEPE/quality/20261129-093647234-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290921-ZANEPE/blueprint/resolved-snapshot.json"
    - "50 focused Calc tests passed in 9 files and 13 runtime owners passed scoped source provenance"
  findings:
    - "Pinned tdf147830 in-range assertions, both criteria forms, reference selection, empty-string comparison, ODS, and Undo/Redo passed. Findings record the embedded form projection and the trailing row discrepancy."
commit:
  hash: "97db7f9d02fd695a7def77aa4e49ed232d0176a9"
  message: "🧩 ZANEPE code: connect Calc Advanced Filter criteria ranges"
comments:
  -
    author: "CODER"
    body: "Start: connect Calc Advanced Filter criteria range and output to native query and history."
  -
    author: "CODER"
    body: "Verified: Calc Advanced Filter criteria references, both criteria layouts, fixed copied output and query history passed 50 scoped tests and static checks."
events:
  -
    type: "status"
    at: "2026-11-29T09:21:37.300Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect Calc Advanced Filter criteria range and output to native query and history."
  -
    type: "verify"
    at: "2026-11-29T09:36:46.068Z"
    author: "CODER"
    state: "ok"
    note: "50 affected Calc tests passed in 9 files with one worker. Office types, scoped lint, formatting, JSDoc, module boundaries, file sizes, routing, Calc inventory and provenance passed. Findings document the pinned fixture projection and CALC-919."
  -
    type: "status"
    at: "2026-11-29T09:37:54.653Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc Advanced Filter criteria references, both criteria layouts, fixed copied output and query history passed 50 scoped tests and static checks."
doc_version: 3
doc_updated_at: "2026-11-29T09:37:54.654Z"
doc_updated_by: "CODER"
description: "Port ScSpecialFilterDlg, native criteria table parsing and original query source ownership for in-place and fixed copied filtered output. Verify affected modules only with one worker."
sections:
  Summary: |-
    Connect Calc Advanced Filter criteria ranges and query history

    Port ScSpecialFilterDlg, native criteria table parsing and original query source ownership for in-place and fixed copied filtered output. Verify affected modules only with one worker.
  Scope: "Connect the native Advanced Filter modeless child, typed or picked criteria ranges and named criteria choices, two worksheet criteria layouts, native query options, fixed copy output, persistent source metadata and Undo/Redo. Share criteria parser with the existing database formula owner while retaining its evaluator. Scope includes Calc query and modeless reference modules, affected tests, registry and related pinned observations."
  Plan: "Read pinned ScSpecialFilterDlg, CreateQueryParam and query operation source; share native criteria area and filter options owners; bind sheet commands and output; preserve original criteria pointer, query history and round trip."
  Verify Steps: "Check pinned ScSpecialFilterDlg, CreateStarQuery/CreateExcelQuery and tdf147830. Verify named and picked references, invalid areas, AND/OR semantics and formatting types, fixed copied results, source pointer on reopen and ODS, Undo/Redo, and affected existing database formula cases. Run affected tests only with one worker plus Office types, scoped formatting/lint/JSDoc, file size, module boundaries, routing, Calc inventory and scoped provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T09:36:46.068Z — VERIFY — ok

    By: CODER

    Note: 50 affected Calc tests passed in 9 files with one worker. Office types, scoped lint, formatting, JSDoc, module boundaries, file sizes, routing, Calc inventory and provenance passed. Findings document the pinned fixture projection and CALC-919.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T09:36:32.427Z, excerpt_hash=sha256:cb8c5d681edac598e70a84eb017229da49fe21762b33b83c1057b5271e7f96b2

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290921-ZANEPE/blueprint/resolved-snapshot.json
    - old_digest: cc4fe13e38914f83db3acc4beccf36de14fdca237c80fb7ef3d3d7b329208329
    - current_digest: cc4fe13e38914f83db3acc4beccf36de14fdca237c80fb7ef3d3d7b329208329
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290921-ZANEPE

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290921-ZANEPE
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    Advanced Filter accepts worksheet criteria by saved name, typed reference, or a picked cell rectangle, with the original source and destination fields and header constraint. The shared criteria reader handles StarOffice connector rows and Excel header grids and retains the original input-line comparisons. Advanced Filter keeps authored empty operands as string queries. The formula owner keeps its existing interpreter evaluator. The source database area extends downward through appended contiguous data when appropriate. In-place and fixed copied queries persist the selected criteria reference through the database descriptor, ODS, and Undo/Redo as applicable.

    The tdf147830 test projection removes the embedded form subtree that the ODS importer cannot read. It uses the original worksheet cells, criteria ranges and in-range row expectations. CALC-919 records the pinned assertion beyond the fixture's stored database area. The browser picker covers cell rectangles, and copy results use the existing fixed destination behavior.

    - Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-advanced-filter,calc-query-copy,calc-autofilter,calc-database-range,calc-workbench}.test.tsx src/sc/source/filter/xml/{ods-database-ranges,ods-database-descriptors}.test.ts src/sc/source/core/{data/queryiter.lookup,tool/lookup-formula}.test.ts
      Result: pass. Evidence: 50 tests in 9 files. Scope: Advanced Filter, existing filter and database UI, descriptor persistence, query iteration and lookup.
    - Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped ESLint, Prettier, JSDoc, source provenance and semantics, git diff --check.
      Result: pass. Evidence: 14 authored sources passed scoped JSDoc, 13 runtime owners passed provenance, and Calc inventory reported zero semantic violations.
id_source: "generated"
---
## Summary

Connect Calc Advanced Filter criteria ranges and query history

Port ScSpecialFilterDlg, native criteria table parsing and original query source ownership for in-place and fixed copied filtered output. Verify affected modules only with one worker.

## Scope

Connect the native Advanced Filter modeless child, typed or picked criteria ranges and named criteria choices, two worksheet criteria layouts, native query options, fixed copy output, persistent source metadata and Undo/Redo. Share criteria parser with the existing database formula owner while retaining its evaluator. Scope includes Calc query and modeless reference modules, affected tests, registry and related pinned observations.

## Plan

Read pinned ScSpecialFilterDlg, CreateQueryParam and query operation source; share native criteria area and filter options owners; bind sheet commands and output; preserve original criteria pointer, query history and round trip.

## Verify Steps

Check pinned ScSpecialFilterDlg, CreateStarQuery/CreateExcelQuery and tdf147830. Verify named and picked references, invalid areas, AND/OR semantics and formatting types, fixed copied results, source pointer on reopen and ODS, Undo/Redo, and affected existing database formula cases. Run affected tests only with one worker plus Office types, scoped formatting/lint/JSDoc, file size, module boundaries, routing, Calc inventory and scoped provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T09:36:46.068Z — VERIFY — ok

By: CODER

Note: 50 affected Calc tests passed in 9 files with one worker. Office types, scoped lint, formatting, JSDoc, module boundaries, file sizes, routing, Calc inventory and provenance passed. Findings document the pinned fixture projection and CALC-919.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T09:36:32.427Z, excerpt_hash=sha256:cb8c5d681edac598e70a84eb017229da49fe21762b33b83c1057b5271e7f96b2

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290921-ZANEPE/blueprint/resolved-snapshot.json
- old_digest: cc4fe13e38914f83db3acc4beccf36de14fdca237c80fb7ef3d3d7b329208329
- current_digest: cc4fe13e38914f83db3acc4beccf36de14fdca237c80fb7ef3d3d7b329208329
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290921-ZANEPE

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290921-ZANEPE
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

Advanced Filter accepts worksheet criteria by saved name, typed reference, or a picked cell rectangle, with the original source and destination fields and header constraint. The shared criteria reader handles StarOffice connector rows and Excel header grids and retains the original input-line comparisons. Advanced Filter keeps authored empty operands as string queries. The formula owner keeps its existing interpreter evaluator. The source database area extends downward through appended contiguous data when appropriate. In-place and fixed copied queries persist the selected criteria reference through the database descriptor, ODS, and Undo/Redo as applicable.

The tdf147830 test projection removes the embedded form subtree that the ODS importer cannot read. It uses the original worksheet cells, criteria ranges and in-range row expectations. CALC-919 records the pinned assertion beyond the fixture's stored database area. The browser picker covers cell rectangles, and copy results use the existing fixed destination behavior.

- Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-advanced-filter,calc-query-copy,calc-autofilter,calc-database-range,calc-workbench}.test.tsx src/sc/source/filter/xml/{ods-database-ranges,ods-database-descriptors}.test.ts src/sc/source/core/{data/queryiter.lookup,tool/lookup-formula}.test.ts
  Result: pass. Evidence: 50 tests in 9 files. Scope: Advanced Filter, existing filter and database UI, descriptor persistence, query iteration and lookup.
- Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped ESLint, Prettier, JSDoc, source provenance and semantics, git diff --check.
  Result: pass. Evidence: 14 authored sources passed scoped JSDoc, 13 runtime owners passed provenance, and Calc inventory reported zero semantic violations.
