---
id: "202612040617-QHBVCR"
title: "Connect Calc Subtotals dialog and native grouped worksheet results"
result_summary: "137 tests in 14 affected suites, 81 provenance markers and static checks passed"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "data"
  - "subtotals"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T06:18:11.879Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T06:40:36.558Z"
  updated_by: "CODER"
  note: "Passed 137 tests across 14 affected Calc suites, including all seven pinned Subtotals cases. Source provenance resolved 81 markers across 25 runtime modules with zero semantic violations. TypeScript, ESLint, Prettier, JSDoc, resources, dependencies, file size and whitespace checks passed. Preserved and documented CALC-1046."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T06:40:55.821Z"
  updated_by: "EVALUATOR"
  note: "Original grouped Subtotals command, tab dialog, range operations and history are verified in the native Calc worksheet."
  evaluated_sha: "f1e591be6afa2cea6527343c06fd11307f0892ab"
  blueprint_digest: "8c464faae8c20a9ee3cca6f2d42c81fcf8c8e2709c23e98b55262048d730acce"
  evidence_refs:
    - ".agentplane/tasks/202612040617-QHBVCR/README.md"
    - ".agentplane/tasks/202612040617-QHBVCR/quality/20261204-064055821-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040617-QHBVCR/quality/20261204-064055821-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040617-QHBVCR/quality/20261204-064055821-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040617-QHBVCR/blueprint/resolved-snapshot.json"
    - "137 tests in 14 affected suites"
    - "81 provenance markers and 25 runtime modules"
  findings:
    - "All seven pinned cases and critical subtotal regeneration, filtering, format propagation, page break and history regressions pass. CALC-1046 preserves the source redo asymmetry."
commit:
  hash: "f1e591be6afa2cea6527343c06fd11307f0892ab"
  message: "✨ QHBVCR calc: connect native Subtotals dialog and grouped worksheet results"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: native Data Subtotals, worksheet grouping, formatting, regeneration and source history behavior."
events:
  -
    type: "status"
    at: "2026-12-04T06:18:23.054Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-04T06:40:36.558Z"
    author: "CODER"
    state: "ok"
    note: "Passed 137 tests across 14 affected Calc suites, including all seven pinned Subtotals cases. Source provenance resolved 81 markers across 25 runtime modules with zero semantic violations. TypeScript, ESLint, Prettier, JSDoc, resources, dependencies, file size and whitespace checks passed. Preserved and documented CALC-1046."
  -
    type: "status"
    at: "2026-12-04T06:42:10.449Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native Data Subtotals, worksheet grouping, formatting, regeneration and source history behavior."
doc_version: 3
doc_updated_at: "2026-12-04T06:42:10.449Z"
doc_updated_by: "CODER"
description: "Connect the original Data Subtotals workflow to the existing database and subtotal descriptor owners. Port grouped result rows, outline and sorting integration, removal and native history. Replay the pinned LibreOffice subtotal cases through the represented UI and core."
sections:
  Summary: |-
    Connect Calc Subtotals dialog and native grouped worksheet results

    Connect the original Data Subtotals workflow to the existing database and subtotal descriptor owners. Port grouped result rows, outline and sorting integration, removal and native history. Replay the pinned LibreOffice subtotal cases through the represented UI and core.
  Scope: |-
    - In scope: Connect the original Data Subtotals workflow to the existing database and subtotal descriptor owners. Port grouped result rows, outline and sorting integration, removal and native history. Replay the pinned LibreOffice subtotal cases through the represented UI and core.
    - Out of scope: unrelated refactors not required for "Connect Calc Subtotals dialog and native grouped worksheet results".
  Plan: "Connect the original Data Subtotals slot and three grouping pages plus Options. Reuse the native ScSubTotalParam descriptor, column selection, row and outline owners and original DB sort rather than a separate worksheet data representation. Port subgroup changes, aggregate and grand total formula rows, summary direction, filtering, breaks, removal, replacement and reusable native history for represented normal sheets. Route sorting over an active subtotal range through the original regeneration path. Confirm the original destructive-row warning when a subtotal row contains outside-range data. Verify with the pinned LibreOffice workbook scenarios and focused Calc suites."
  Verify Steps: "Replay the pinned calculations, formats, grouping and removal cases from subtotals.py and tdf107267_subtotal_calculation.py, tdf118638_subtotal_options.py and represented fixtures. Verify dialog defaults, option changes, nested groups, summary below and above, locale/function labels, page breaks, filtering, original sort regeneration and Cancel. Check original formula values, labels, formats, range descriptors, reference shifts and Undo/Redo. Run only the affected Calc subtotal, sort, ODS descriptor and structural row suites, then TypeScript, scoped ESLint, format and JSDoc, resources, module boundaries, file size, provenance and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T06:40:36.558Z — VERIFY — ok

    By: CODER

    Note: Passed 137 tests across 14 affected Calc suites, including all seven pinned Subtotals cases. Source provenance resolved 81 markers across 25 runtime modules with zero semantic violations. TypeScript, ESLint, Prettier, JSDoc, resources, dependencies, file size and whitespace checks passed. Preserved and documented CALC-1046.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T06:40:35.747Z, excerpt_hash=sha256:f5d0cf932fd725f1af2134b7a8c552aa77aee663a0814bf03c7bd9fc2d60e693

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040617-QHBVCR/blueprint/resolved-snapshot.json
    - old_digest: 8c464faae8c20a9ee3cca6f2d42c81fcf8c8e2709c23e98b55262048d730acce
    - current_digest: 8c464faae8c20a9ee3cca6f2d42c81fcf8c8e2709c23e98b55262048d730acce
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040617-QHBVCR

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040617-QHBVCR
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
    - Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-subtotals,calc-quick-sort,calc-autofilter}.test.tsx src/sc/source/core/data/{table3.subtotal,table3.sort,dociter,document.rows,document.reference-shift,column.shift,clipboard-undo-copy}.test.ts src/sc/source/core/tool/{statistical-aggregate-formula,range-formula}.test.ts src/sc/source/filter/xml/{ods-database-descriptors,ods-subtotal-autosum}.test.ts`.
    - Result: pass.
    - Evidence: 137 passed in 14 suites. The pinned Subtotals, tdf107267 and tdf118638 scenarios cover all seven source cases. Additional coverage includes above/below outlines, manual page breaks, filtered group rows, outside-range deletion confirmation, reference movement and regeneration through Sort and history.
    - Scope: worksheet Subtotals, sort, filter and affected structural, formula, clipboard and ODS paths. Full suite omitted as instructed.

    - Command: `npm run typecheck`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `xargs node_modules/.bin/eslint < output/calc-next/subtotals-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/subtotals-paths.txt`, `node output/calc-next/subtotals-jsdoc.mjs`, `node_modules/.bin/tsx output/calc-next/subtotals-provenance.ts` and `git diff --check`.
    - Result: pass.
    - Evidence: 27 scoped source files, 25 runtime modules, 81 checked evidence markers and zero runtime semantic violations.
    - Scope: native Subtotals modules and affected shared owners. Browser controls keep shared presentation and disabled Help. The represented function types are the original standard dialog choices.

    - Upstream finding: CALC-1046 records that native Redo rebuilds subtotals from the restored descriptor and may use the previous sort order. The implementation preserves and verifies this behavior.
id_source: "generated"
---
## Summary

Connect Calc Subtotals dialog and native grouped worksheet results

Connect the original Data Subtotals workflow to the existing database and subtotal descriptor owners. Port grouped result rows, outline and sorting integration, removal and native history. Replay the pinned LibreOffice subtotal cases through the represented UI and core.

## Scope

- In scope: Connect the original Data Subtotals workflow to the existing database and subtotal descriptor owners. Port grouped result rows, outline and sorting integration, removal and native history. Replay the pinned LibreOffice subtotal cases through the represented UI and core.
- Out of scope: unrelated refactors not required for "Connect Calc Subtotals dialog and native grouped worksheet results".

## Plan

Connect the original Data Subtotals slot and three grouping pages plus Options. Reuse the native ScSubTotalParam descriptor, column selection, row and outline owners and original DB sort rather than a separate worksheet data representation. Port subgroup changes, aggregate and grand total formula rows, summary direction, filtering, breaks, removal, replacement and reusable native history for represented normal sheets. Route sorting over an active subtotal range through the original regeneration path. Confirm the original destructive-row warning when a subtotal row contains outside-range data. Verify with the pinned LibreOffice workbook scenarios and focused Calc suites.

## Verify Steps

Replay the pinned calculations, formats, grouping and removal cases from subtotals.py and tdf107267_subtotal_calculation.py, tdf118638_subtotal_options.py and represented fixtures. Verify dialog defaults, option changes, nested groups, summary below and above, locale/function labels, page breaks, filtering, original sort regeneration and Cancel. Check original formula values, labels, formats, range descriptors, reference shifts and Undo/Redo. Run only the affected Calc subtotal, sort, ODS descriptor and structural row suites, then TypeScript, scoped ESLint, format and JSDoc, resources, module boundaries, file size, provenance and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T06:40:36.558Z — VERIFY — ok

By: CODER

Note: Passed 137 tests across 14 affected Calc suites, including all seven pinned Subtotals cases. Source provenance resolved 81 markers across 25 runtime modules with zero semantic violations. TypeScript, ESLint, Prettier, JSDoc, resources, dependencies, file size and whitespace checks passed. Preserved and documented CALC-1046.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T06:40:35.747Z, excerpt_hash=sha256:f5d0cf932fd725f1af2134b7a8c552aa77aee663a0814bf03c7bd9fc2d60e693

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040617-QHBVCR/blueprint/resolved-snapshot.json
- old_digest: 8c464faae8c20a9ee3cca6f2d42c81fcf8c8e2709c23e98b55262048d730acce
- current_digest: 8c464faae8c20a9ee3cca6f2d42c81fcf8c8e2709c23e98b55262048d730acce
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040617-QHBVCR

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040617-QHBVCR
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

- Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-subtotals,calc-quick-sort,calc-autofilter}.test.tsx src/sc/source/core/data/{table3.subtotal,table3.sort,dociter,document.rows,document.reference-shift,column.shift,clipboard-undo-copy}.test.ts src/sc/source/core/tool/{statistical-aggregate-formula,range-formula}.test.ts src/sc/source/filter/xml/{ods-database-descriptors,ods-subtotal-autosum}.test.ts`.
- Result: pass.
- Evidence: 137 passed in 14 suites. The pinned Subtotals, tdf107267 and tdf118638 scenarios cover all seven source cases. Additional coverage includes above/below outlines, manual page breaks, filtered group rows, outside-range deletion confirmation, reference movement and regeneration through Sort and history.
- Scope: worksheet Subtotals, sort, filter and affected structural, formula, clipboard and ODS paths. Full suite omitted as instructed.

- Command: `npm run typecheck`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `xargs node_modules/.bin/eslint < output/calc-next/subtotals-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/subtotals-paths.txt`, `node output/calc-next/subtotals-jsdoc.mjs`, `node_modules/.bin/tsx output/calc-next/subtotals-provenance.ts` and `git diff --check`.
- Result: pass.
- Evidence: 27 scoped source files, 25 runtime modules, 81 checked evidence markers and zero runtime semantic violations.
- Scope: native Subtotals modules and affected shared owners. Browser controls keep shared presentation and disabled Help. The represented function types are the original standard dialog choices.

- Upstream finding: CALC-1046 records that native Redo rebuilds subtotals from the restored descriptor and may use the previous sort order. The implementation preserves and verifies this behavior.
