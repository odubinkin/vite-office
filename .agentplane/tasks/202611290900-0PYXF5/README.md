---
id: "202611290900-0PYXF5"
title: "Connect Calc Standard Filter Copy Results destination and query history"
result_summary: "Connected Calc Standard Filter destination selection, fixed query copy and native history"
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
  updated_at: "2026-11-29T09:01:17.631Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T09:17:38.583Z"
  updated_by: "CODER"
  note: "86 affected Calc tests in 10 files with one worker plus Office types, formatting, scoped ESLint and JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance passed. CALC-917 and CALC-918 are covered in isolated fixtures."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T09:17:53.867Z"
  updated_by: "EVALUATOR"
  note: "The Standard Filter modeless child can copy represented fixed-range query results through original workbook cell and descriptor owners."
  evaluated_sha: "79378eeb4a26630b7248d5ccde0e590817f3cdf5"
  blueprint_digest: "c073371389c2acf2cbb2e4028f112a7e18fba4291addb3f6859c8f0faae41e2c"
  evidence_refs:
    - ".agentplane/tasks/202611290900-0PYXF5/README.md"
    - ".agentplane/tasks/202611290900-0PYXF5/quality/20261129-091753867-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290900-0PYXF5/quality/20261129-091753867-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290900-0PYXF5/quality/20261129-091753867-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290900-0PYXF5/blueprint/resolved-snapshot.json"
    - "86 affected Calc cases in 10 files and successful Office type, static, registry and source provenance checks"
  findings:
    - "Verified same-sheet and cross-sheet output, formulas, formatting, named and picked ranges, persistence, Undo and Redo, and isolated tests for the two pinned anomalies."
commit:
  hash: "79378eeb4a26630b7248d5ccde0e590817f3cdf5"
  message: "🧩 0PYXF5 code: connect Calc Standard Filter copy results"
comments:
  -
    author: "CODER"
    body: "Start: connect original Standard Filter output address, query operation and copied destination history."
  -
    author: "CODER"
    body: "Verified: Calc Standard Filter copies query results to fixed destinations and passes affected worksheet, history and ODS checks."
events:
  -
    type: "status"
    at: "2026-11-29T09:01:17.992Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect original Standard Filter output address, query operation and copied destination history."
  -
    type: "verify"
    at: "2026-11-29T09:17:38.583Z"
    author: "CODER"
    state: "ok"
    note: "86 affected Calc tests in 10 files with one worker plus Office types, formatting, scoped ESLint and JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance passed. CALC-917 and CALC-918 are covered in isolated fixtures."
  -
    type: "status"
    at: "2026-11-29T09:19:26.262Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc Standard Filter copies query results to fixed destinations and passes affected worksheet, history and ODS checks."
doc_version: 3
doc_updated_at: "2026-11-29T09:19:26.263Z"
doc_updated_by: "CODER"
description: "Bind native Standard Filter destination address and picker, original source cursor restoration and copied row QueryOperation using represented Calc cell/range owners. Cover same-sheet and cross-sheet results, destination attributes and named range state, persistence and Undo. Verify affected modules only."
sections:
  Summary: |-
    Connect Calc Standard Filter Copy Results destination and query history

    Bind native Standard Filter destination address and picker, original source cursor restoration and copied row QueryOperation using represented Calc cell/range owners. Cover same-sheet and cross-sheet results, destination attributes and named range state, persistence and Undo. Verify affected modules only.
  Scope: "Implement Standard Filter Copy results to, named destination choices, original reference picking and Keep filter criteria. Use QueryOperation and original row copying for editable fixed destinations, including same-sheet and cross-sheet ranges, existing destination formatting policy, query metadata, result selection and native history. Addressable range shifts for destinations configured to resize remain with the structural FitBlock owner. Scope covers relevant Calc query, range, view and dialog modules, affected tests, Calc registry and suspected upstream findings."
  Plan: "Read reference dialog and query operation owners; share row evaluation and native CopyData; capture destination and descriptor history; bind destination options and reference input; verify in-place and fixed query results through actual workbook commands."
  Verify Steps: "Compare pinned QueryOperation, table2/table3, filtdlg/foptmgr, undo and native Standard Filter copy result tests. Test same-sheet and next-sheet results, names and reference picking, header, relative formula and formatting transport, named destination and existing output clearing, persistent query and Undo/Redo. Run affected modules only with one worker plus Office types, scoped lint/format/JSDoc, dependencies, size, routing, Calc parity inventory and provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T09:17:38.583Z — VERIFY — ok

    By: CODER

    Note: 86 affected Calc tests in 10 files with one worker plus Office types, formatting, scoped ESLint and JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance passed. CALC-917 and CALC-918 are covered in isolated fixtures.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T09:17:30.426Z, excerpt_hash=sha256:42fce07b3a51ab5aad8c48a0b0be58d08f3963df9e0ac2b25ef3d023d65145b7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290900-0PYXF5/blueprint/resolved-snapshot.json
    - old_digest: c073371389c2acf2cbb2e4028f112a7e18fba4291addb3f6859c8f0faae41e2c
    - current_digest: c073371389c2acf2cbb2e4028f112a7e18fba4291addb3f6859c8f0faae41e2c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290900-0PYXF5

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290900-0PYXF5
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
    Standard Filter can copy the original header and retained rows to a fixed editable address on the same or another sheet. It uses the original named destination list, the existing grid reference channel and Keep filter criteria. The query operation shares existing row predicates, copies native cell types, relocates formula references and updates destination patterns and database bounds. Existing target filters and formats follow the represented fixed-destination rules. Undo restores destination cells and source database state, and Redo reruns the query and selects copied output.

    CALC-917 records the address-range text fallback and CALC-918 records the same-origin native Undo snapshot rule. Both are covered in isolated worksheet tests. Automatic structural block resizing and original drawing-layer snapshots remain outside this fixed-destination task. Existing date, rank, AutoFilter and clipboard cases were included in affected module checks. Only affected Calc modules were tested with one worker.

    - Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-query-copy,calc-autofilter,calc-database-range,calc-workbench,calc-cell-clipboard,calc-sheet-protection}.test.tsx src/sc/source/filter/xml/{ods-database-ranges,ods-database-descriptors}.test.ts src/sc/source/core/data/{formula-copy,clipboard-resources}.test.ts
      Result: pass. Evidence: 86 tests in 10 files. Scope: original fixed query destination, workbook UI, query and clipboard copy owners, protection, formula references and descriptor persistence.
    - Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped eslint, prettier --check, JSDoc, source provenance and semantics, git diff --check.
      Result: pass. Evidence: 18 authored sources passed scoped JSDoc, 17 source provenance records checked, and zero Calc inventory semantic violations. Scope: implementation, policy route and Calc registry.
id_source: "generated"
---
## Summary

Connect Calc Standard Filter Copy Results destination and query history

Bind native Standard Filter destination address and picker, original source cursor restoration and copied row QueryOperation using represented Calc cell/range owners. Cover same-sheet and cross-sheet results, destination attributes and named range state, persistence and Undo. Verify affected modules only.

## Scope

Implement Standard Filter Copy results to, named destination choices, original reference picking and Keep filter criteria. Use QueryOperation and original row copying for editable fixed destinations, including same-sheet and cross-sheet ranges, existing destination formatting policy, query metadata, result selection and native history. Addressable range shifts for destinations configured to resize remain with the structural FitBlock owner. Scope covers relevant Calc query, range, view and dialog modules, affected tests, Calc registry and suspected upstream findings.

## Plan

Read reference dialog and query operation owners; share row evaluation and native CopyData; capture destination and descriptor history; bind destination options and reference input; verify in-place and fixed query results through actual workbook commands.

## Verify Steps

Compare pinned QueryOperation, table2/table3, filtdlg/foptmgr, undo and native Standard Filter copy result tests. Test same-sheet and next-sheet results, names and reference picking, header, relative formula and formatting transport, named destination and existing output clearing, persistent query and Undo/Redo. Run affected modules only with one worker plus Office types, scoped lint/format/JSDoc, dependencies, size, routing, Calc parity inventory and provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T09:17:38.583Z — VERIFY — ok

By: CODER

Note: 86 affected Calc tests in 10 files with one worker plus Office types, formatting, scoped ESLint and JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance passed. CALC-917 and CALC-918 are covered in isolated fixtures.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T09:17:30.426Z, excerpt_hash=sha256:42fce07b3a51ab5aad8c48a0b0be58d08f3963df9e0ac2b25ef3d023d65145b7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290900-0PYXF5/blueprint/resolved-snapshot.json
- old_digest: c073371389c2acf2cbb2e4028f112a7e18fba4291addb3f6859c8f0faae41e2c
- current_digest: c073371389c2acf2cbb2e4028f112a7e18fba4291addb3f6859c8f0faae41e2c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290900-0PYXF5

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290900-0PYXF5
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

Standard Filter can copy the original header and retained rows to a fixed editable address on the same or another sheet. It uses the original named destination list, the existing grid reference channel and Keep filter criteria. The query operation shares existing row predicates, copies native cell types, relocates formula references and updates destination patterns and database bounds. Existing target filters and formats follow the represented fixed-destination rules. Undo restores destination cells and source database state, and Redo reruns the query and selects copied output.

CALC-917 records the address-range text fallback and CALC-918 records the same-origin native Undo snapshot rule. Both are covered in isolated worksheet tests. Automatic structural block resizing and original drawing-layer snapshots remain outside this fixed-destination task. Existing date, rank, AutoFilter and clipboard cases were included in affected module checks. Only affected Calc modules were tested with one worker.

- Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-query-copy,calc-autofilter,calc-database-range,calc-workbench,calc-cell-clipboard,calc-sheet-protection}.test.tsx src/sc/source/filter/xml/{ods-database-ranges,ods-database-descriptors}.test.ts src/sc/source/core/data/{formula-copy,clipboard-resources}.test.ts
  Result: pass. Evidence: 86 tests in 10 files. Scope: original fixed query destination, workbook UI, query and clipboard copy owners, protection, formula references and descriptor persistence.
- Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped eslint, prettier --check, JSDoc, source provenance and semantics, git diff --check.
  Result: pass. Evidence: 18 authored sources passed scoped JSDoc, 17 source provenance records checked, and zero Calc inventory semantic violations. Scope: implementation, policy route and Calc registry.
