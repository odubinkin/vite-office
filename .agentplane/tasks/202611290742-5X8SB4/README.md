---
id: "202611290742-5X8SB4"
title: "Connect Calc AutoFilter headers, value checklist and filter history"
result_summary: "Connected Calc AutoFilter header controls, checklist, drop-down conditions, query history and ODS persistence"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T07:43:13.524Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T08:16:39.143Z"
  updated_by: "CODER"
  note: "Passed 85 affected Calc tests in 14 files with one worker, Office types, scoped format/lint/JSDoc, routing, dependencies, file size, Calc parity inventory and scoped provenance. Recorded original header outcomes and bounded evaluator coverage in Findings."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T08:16:50.936Z"
  updated_by: "EVALUATOR"
  note: "Calc AutoFilter headers, checklist conditions, and query history verified in the represented in-place scope."
  evaluated_sha: "b429d7a9fa7b894ee9adc8ec5ecd0e101a5ffc11"
  blueprint_digest: "a941328e88d610ecb0c9d32ee0931092296e5dda61c0aca50785b54ee472dca7"
  evidence_refs:
    - ".agentplane/tasks/202611290742-5X8SB4/README.md"
    - ".agentplane/tasks/202611290742-5X8SB4/quality/20261129-081650936-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290742-5X8SB4/quality/20261129-081650936-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290742-5X8SB4/quality/20261129-081650936-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290742-5X8SB4/blueprint/resolved-snapshot.json"
    - "85 affected Calc tests in 14 files and completed static checks recorded in the task Findings"
  findings:
    - "Confirmed original header detection and No outcome, protected sheet policy, multi-column filtering, Undo and ODS descriptor persistence."
commit:
  hash: "b429d7a9fa7b894ee9adc8ec5ecd0e101a5ffc11"
  message: "🧩 5X8SB4 code: connect Calc AutoFilter headers and checklist"
comments:
  -
    author: "CODER"
    body: "Start: project native database AutoFilter flags and in-place value filtering into the Calc grid."
  -
    author: "CODER"
    body: "Verified: native Calc AutoFilter headers, checklist and query history are connected and passed the affected test and provenance checks."
events:
  -
    type: "status"
    at: "2026-11-29T07:43:13.892Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: project native database AutoFilter flags and in-place value filtering into the Calc grid."
  -
    type: "verify"
    at: "2026-11-29T08:16:39.143Z"
    author: "CODER"
    state: "ok"
    note: "Passed 85 affected Calc tests in 14 files with one worker, Office types, scoped format/lint/JSDoc, routing, dependencies, file size, Calc parity inventory and scoped provenance. Recorded original header outcomes and bounded evaluator coverage in Findings."
  -
    type: "status"
    at: "2026-11-29T08:18:23.319Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native Calc AutoFilter headers, checklist and query history are connected and passed the affected test and provenance checks."
doc_version: 3
doc_updated_at: "2026-11-29T08:18:23.320Z"
doc_updated_by: "CODER"
description: "Wire the existing database descriptors and worksheet AutoFilter flags to native commands, header buttons, value and empty/nonempty selection, in-place filter evaluation, and Undo/Redo. Preserve workbook filter persistence and the distinction between hiding buttons and removing applied filters."
sections:
  Summary: |-
    Connect Calc AutoFilter headers, value checklist and filter history

    Wire the existing database descriptors and worksheet AutoFilter flags to native commands, header buttons, value and empty/nonempty selection, in-place filter evaluation, and Undo/Redo. Preserve workbook filter persistence and the distinction between hiding buttons and removing applied filters.
  Scope: |-
    - In scope: Wire the existing database descriptors and worksheet AutoFilter flags to native commands, header buttons, value and empty/nonempty selection, in-place filter evaluation, and Undo/Redo. Preserve workbook filter persistence and the distinction between hiding buttons and removing applied filters.
    - Out of scope: unrelated refactors not required for "Connect Calc AutoFilter headers, value checklist and filter history".
  Plan: "Port native AutoFilter, Hide AutoFilter, Remove Filter and Clear AutoFilter slots and header flags over the existing database range collection, including anonymous and named ranges, header detection and the Yes/No prompt. Render the existing header flags and single active checklist popup with the source search, selection, compatible filter condition actions and confirmation. Honor persisted normal value, comparison and empty criteria and preserve concurrent fields, totals and source row visibility with the native DBShowRows and history contracts. Reuse database query and row storage and keep ODS persistence. Present native popup menu structure with availability for the represented commands; sorting, color filters, date hierarchy, non-represented criteria, out-of-place filtering and standard-filter dialog are separate owners. Preserve upstream edge cases and document suspected issues."
  Verify Steps: "Read pinned dbfunc.cxx, cellsh2.cxx, gridwin.cxx, checklist resources, table2.cxx and table3.cxx, undo owners and AutoFilter UI tests. Verify header detection, native Yes/No behavior, selection with multiple columns and an empty choice, undo, clearing versus hiding, protection, existing persisted header and ODS round-trip and menu/grid rendering. Run affected tests only with one worker plus Office types, scoped lint/format/JSDoc, boundaries, file size, routing, Calc inventory and scoped provenance. Do not run a full test suite."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T08:16:39.143Z — VERIFY — ok

    By: CODER

    Note: Passed 85 affected Calc tests in 14 files with one worker, Office types, scoped format/lint/JSDoc, routing, dependencies, file size, Calc parity inventory and scoped provenance. Recorded original header outcomes and bounded evaluator coverage in Findings.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T08:16:29.358Z, excerpt_hash=sha256:5a890337f2d16e0b3542d5d22b771bfd0d0f5b3df2d7da15752ba8c25296f523

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290742-5X8SB4/blueprint/resolved-snapshot.json
    - old_digest: a941328e88d610ecb0c9d32ee0931092296e5dda61c0aca50785b54ee472dca7
    - current_digest: a941328e88d610ecb0c9d32ee0931092296e5dda61c0aca50785b54ee472dca7
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290742-5X8SB4

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290742-5X8SB4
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
    The Data menu routes AutoFilter, Hide AutoFilter, Remove Filter and Clear Filter to the native workbook slots. Grid buttons use the original header flags. A new anonymous range uses the pinned header inference and optional header question, and an existing named range uses its database descriptor. The anchored dropdown represents native search, member availability and selection, empty and nonempty conditions, and current-column clearing. The in-place query updates both row visibility flags and the cached query; separate native history owners restore the previous header flags, row state and condition descriptors. Existing ODS database filter support persists these descriptors.

    The pinned anonymous database header-retention axis behavior and the No response that still creates buttons are documented as CALC-912 and CALC-913. The Calc dropdown includes the original positions of sorting and additional condition controls. Sorting, date tree grouping, color and advanced/standard filtering beyond the represented operations, out-of-place queries and the native RefVisible subtotal special case have separate owners and remain outside this slice. Only named affected tests were executed with one worker.

    - Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --reporter verbose --testTimeout 180000 src/sc/browser/presentation/calc-autofilter.test.tsx
      Result: pass. Evidence: 4 tests in 1 file. Scope: original header detection and prompt, prevention of unchecked acceptance, worksheet query state and history, ODS, protected sheets and named ranges.
    - Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --reporter verbose --testTimeout 180000 src/sc/browser/presentation/calc-database-range.test.tsx src/sc/source/filter/xml/{ods-database-ranges,ods-database-descriptors}.test.ts src/sc/source/core/data/queryiter.lookup.test.ts src/sc/source/core/tool/lookup-formula.test.ts
      Result: pass. Evidence: 13 tests in 5 files. Scope: database dialog, descriptor storage, and shared lookup query evaluation.
    - Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --reporter verbose --testTimeout 180000 src/sc/browser/presentation/{calc-workbench,calc-sheet-protection,calc-clear-contents,calc-outline-window,calc-cut,calc-cell-clipboard}.test.tsx src/sc/source/core/data/{merge-refresh,conditional-copy}.test.ts
      Result: pass. Evidence: 68 tests in 8 files, including the workbench and sheet protection cases that previously exceeded the execution time limit. Scope: grid rendering, sheet access and neighboring cell commands.
    - Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped eslint, prettier --check, JSDoc, source provenance and semantics, git diff --check.
      Result: pass. Evidence: 19 authored source files passed JSDoc, 18 provenance records checked, no Calc semantic violations. Scope: implementation and runtime registry.
id_source: "generated"
---
## Summary

Connect Calc AutoFilter headers, value checklist and filter history

Wire the existing database descriptors and worksheet AutoFilter flags to native commands, header buttons, value and empty/nonempty selection, in-place filter evaluation, and Undo/Redo. Preserve workbook filter persistence and the distinction between hiding buttons and removing applied filters.

## Scope

- In scope: Wire the existing database descriptors and worksheet AutoFilter flags to native commands, header buttons, value and empty/nonempty selection, in-place filter evaluation, and Undo/Redo. Preserve workbook filter persistence and the distinction between hiding buttons and removing applied filters.
- Out of scope: unrelated refactors not required for "Connect Calc AutoFilter headers, value checklist and filter history".

## Plan

Port native AutoFilter, Hide AutoFilter, Remove Filter and Clear AutoFilter slots and header flags over the existing database range collection, including anonymous and named ranges, header detection and the Yes/No prompt. Render the existing header flags and single active checklist popup with the source search, selection, compatible filter condition actions and confirmation. Honor persisted normal value, comparison and empty criteria and preserve concurrent fields, totals and source row visibility with the native DBShowRows and history contracts. Reuse database query and row storage and keep ODS persistence. Present native popup menu structure with availability for the represented commands; sorting, color filters, date hierarchy, non-represented criteria, out-of-place filtering and standard-filter dialog are separate owners. Preserve upstream edge cases and document suspected issues.

## Verify Steps

Read pinned dbfunc.cxx, cellsh2.cxx, gridwin.cxx, checklist resources, table2.cxx and table3.cxx, undo owners and AutoFilter UI tests. Verify header detection, native Yes/No behavior, selection with multiple columns and an empty choice, undo, clearing versus hiding, protection, existing persisted header and ODS round-trip and menu/grid rendering. Run affected tests only with one worker plus Office types, scoped lint/format/JSDoc, boundaries, file size, routing, Calc inventory and scoped provenance. Do not run a full test suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T08:16:39.143Z — VERIFY — ok

By: CODER

Note: Passed 85 affected Calc tests in 14 files with one worker, Office types, scoped format/lint/JSDoc, routing, dependencies, file size, Calc parity inventory and scoped provenance. Recorded original header outcomes and bounded evaluator coverage in Findings.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T08:16:29.358Z, excerpt_hash=sha256:5a890337f2d16e0b3542d5d22b771bfd0d0f5b3df2d7da15752ba8c25296f523

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290742-5X8SB4/blueprint/resolved-snapshot.json
- old_digest: a941328e88d610ecb0c9d32ee0931092296e5dda61c0aca50785b54ee472dca7
- current_digest: a941328e88d610ecb0c9d32ee0931092296e5dda61c0aca50785b54ee472dca7
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290742-5X8SB4

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290742-5X8SB4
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

The Data menu routes AutoFilter, Hide AutoFilter, Remove Filter and Clear Filter to the native workbook slots. Grid buttons use the original header flags. A new anonymous range uses the pinned header inference and optional header question, and an existing named range uses its database descriptor. The anchored dropdown represents native search, member availability and selection, empty and nonempty conditions, and current-column clearing. The in-place query updates both row visibility flags and the cached query; separate native history owners restore the previous header flags, row state and condition descriptors. Existing ODS database filter support persists these descriptors.

The pinned anonymous database header-retention axis behavior and the No response that still creates buttons are documented as CALC-912 and CALC-913. The Calc dropdown includes the original positions of sorting and additional condition controls. Sorting, date tree grouping, color and advanced/standard filtering beyond the represented operations, out-of-place queries and the native RefVisible subtotal special case have separate owners and remain outside this slice. Only named affected tests were executed with one worker.

- Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --reporter verbose --testTimeout 180000 src/sc/browser/presentation/calc-autofilter.test.tsx
  Result: pass. Evidence: 4 tests in 1 file. Scope: original header detection and prompt, prevention of unchecked acceptance, worksheet query state and history, ODS, protected sheets and named ranges.
- Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --reporter verbose --testTimeout 180000 src/sc/browser/presentation/calc-database-range.test.tsx src/sc/source/filter/xml/{ods-database-ranges,ods-database-descriptors}.test.ts src/sc/source/core/data/queryiter.lookup.test.ts src/sc/source/core/tool/lookup-formula.test.ts
  Result: pass. Evidence: 13 tests in 5 files. Scope: database dialog, descriptor storage, and shared lookup query evaluation.
- Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --reporter verbose --testTimeout 180000 src/sc/browser/presentation/{calc-workbench,calc-sheet-protection,calc-clear-contents,calc-outline-window,calc-cut,calc-cell-clipboard}.test.tsx src/sc/source/core/data/{merge-refresh,conditional-copy}.test.ts
  Result: pass. Evidence: 68 tests in 8 files, including the workbench and sheet protection cases that previously exceeded the execution time limit. Scope: grid rendering, sheet access and neighboring cell commands.
- Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped eslint, prettier --check, JSDoc, source provenance and semantics, git diff --check.
  Result: pass. Evidence: 19 authored source files passed JSDoc, 18 provenance records checked, no Calc semantic violations. Scope: implementation and runtime registry.
