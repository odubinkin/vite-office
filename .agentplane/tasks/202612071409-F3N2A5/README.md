---
id: "202612071409-F3N2A5"
title: "Implement Calc Page Break Preview boundary dragging and print scaling"
result_summary: "Connected LibreOffice Page Break Preview dragging and the native Adjust Scale command; retained source behaviors CALC-1073 through CALC-1075."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "page-breaks"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-07T14:09:58.549Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-07T14:33:19.436Z"
  updated_by: "CODER"
  note: "43 targeted tests over nine suites, confirmed by final four browser and three core tests; typecheck, scoped lint and format, documentation, dependencies, resources, file size, source tree, provenance and whitespace passed. 17 modules, three capability records, 150 markers. No full run."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-07T14:33:38.261Z"
  updated_by: "EVALUATOR"
  note: "Native Page Break Preview gesture, marked print scaling and source history verified in the browser and Calc model."
  evaluated_sha: "4d29ae7ee1c2318a90ff75cf21d74220d1888503"
  blueprint_digest: "aed0e0332eefac2a0ca80b8b315471607eb70bbc993dd2df800f4af8105f9e69"
  evidence_refs:
    - ".agentplane/tasks/202612071409-F3N2A5/README.md"
    - ".agentplane/tasks/202612071409-F3N2A5/quality/20261207-143338261-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612071409-F3N2A5/quality/20261207-143338261-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612071409-F3N2A5/quality/20261207-143338261-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612071409-F3N2A5/blueprint/resolved-snapshot.json"
    - "43 targeted tests in nine suites and final browser/core reruns of 4 and 3 tests"
    - "17 runtime/provenance modules, three capability records, 150 resolved checks, TypeScript and all declared static guards"
  findings:
    - "Hit precedence and desktop mirrored coordinate behavior, release across fixed panes, outer range mutation and automatic-break hardening all retain source behavior."
    - "Growing a page moves the original break and stores physical print scaling in a compound action which replays through native Undo, Redo and Repeat."
commit:
  hash: "4d29ae7ee1c2318a90ff75cf21d74220d1888503"
  message: "✨ F3N2A5 calc: implement native Page Break Preview dragging"
comments:
  -
    author: "CODER"
    body: "Start: port the original page preview hit tests, range and break dragging, and native print scaling/history."
  -
    author: "CODER"
    body: "Verified: native page break drag, print range resizing, original scaling, grouped history and pane tracking. 43 targeted tests across nine suites and all declared checks passed."
events:
  -
    type: "status"
    at: "2026-12-07T14:10:06.436Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: port the original page preview hit tests, range and break dragging, and native print scaling/history."
  -
    type: "verify"
    at: "2026-12-07T14:33:19.436Z"
    author: "CODER"
    state: "ok"
    note: "43 targeted tests over nine suites, confirmed by final four browser and three core tests; typecheck, scoped lint and format, documentation, dependencies, resources, file size, source tree, provenance and whitespace passed. 17 modules, three capability records, 150 markers. No full run."
  -
    type: "status"
    at: "2026-12-07T14:35:12.170Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native page break drag, print range resizing, original scaling, grouped history and pane tracking. 43 targeted tests across nine suites and all declared checks passed."
doc_version: 3
doc_updated_at: "2026-12-07T14:35:12.171Z"
doc_updated_by: "CODER"
description: "Implement native hit testing, pointer tracking, print range resizing, manual page-break moves and source print-scale adjustments and history in Calc Page Break Preview."
sections:
  Summary: |-
    Implement Calc Page Break Preview boundary dragging and print scaling

    Implement native hit testing, pointer tracking, print range resizing, manual page-break moves and source print-scale adjustments and history in Calc Page Break Preview.
  Scope: |-
    - In scope: Implement native hit testing, pointer tracking, print range resizing, manual page-break moves and source print-scale adjustments and history in Calc Page Break Preview.
    - Out of scope: unrelated refactors not required for "Implement Calc Page Break Preview boundary dragging and print scaling".
  Plan: |-
    1. Port the native ScGridWindow hit priority, edge and corner tolerance, snap-before-cell tracking, replace/remove transitions and live page-preview drag geometry. Integrate the original pointer types, capture lifecycle, Escape, and scrolling at a pane edge with current measured browser grid coordinates.
    2. Apply accepted range border changes through the original print-range transaction. Move computed and manual boundaries through the original insert/delete APIs, harden the preceding source boundary when a page grows, and group the resulting break and scale history. Keep the preview's text and document drawing data separate from drag state.
    3. Port ScDocShell::AdjustPrintZoom and ScPrintFunc::GetScaleData for the original paper-size calculations over repeat rows/columns, hidden geometry and configured header/footer extents. Preserve normal page style, application zoom and print scaling semantics.
    4. Exercise real pane geometry and both drag axes, cancel and outside drops, labels and live tracking, computed-to-manual moves, print-range resizing and grouped undo/redo. Record confirmed suspicious upstream behavior in the native parity notes. Use existing page and viewport tests with one worker and run the standard scoped checks.
  Verify Steps: |-
    1. Verify source hit tolerance and edge/corner priority, cross-pane and snapped coordinates, read-only hover, Escape and unchanged drop, print-range editing, manual and computed break moves, scaling and source Undo/Redo/Repeat. Verify the native max-row residual rule if confirmed.
    2. Run affected Page Break Preview, page boundary, print-range/scale and pointer/pane suites with one Vitest worker. Check TypeScript, scoped ESLint/Prettier, docs, resources, dependencies, file size, provenance and whitespace. Run affected tests only.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-07T14:33:19.436Z — VERIFY — ok

    By: CODER

    Note: 43 targeted tests over nine suites, confirmed by final four browser and three core tests; typecheck, scoped lint and format, documentation, dependencies, resources, file size, source tree, provenance and whitespace passed. 17 modules, three capability records, 150 markers. No full run.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T14:33:18.779Z, excerpt_hash=sha256:97e28dc3b8a3120530650871e8bbcf69160e9e299f580e793ad121220335dbae

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071409-F3N2A5/blueprint/resolved-snapshot.json
    - old_digest: aed0e0332eefac2a0ca80b8b315471607eb70bbc993dd2df800f4af8105f9e69
    - current_digest: aed0e0332eefac2a0ca80b8b315471607eb70bbc993dd2df800f4af8105f9e69
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612071409-F3N2A5

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612071409-F3N2A5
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
    - Command: `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-page-break-drag,calc-page-break-preview,calc-print-areas,calc-page-style,calc-pane-commands,calc-pointer-selection,calc-zoom}.test.tsx src/sc/source/core/data/table5.page-breaks.test.ts src/sc/source/ui/view/gridwin2.page-break.test.ts`.
      Result: pass. Evidence: 43 tests in nine affected suites. Scope: original hit priority, snap and range resizing, manual and computed breaks, moving and hardening automatic boundaries, page-style fit, fixed panes, hover, cancellation, history and saved preview settings. The wider run was followed by clean single-suite reruns of the final browser and core drag tests (four and three tests).
    - Command: `npm run typecheck`, `xargs node_modules/.bin/eslint --max-warnings 0 < output/calc-next/pagebreakdrag-source-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/pagebreakdrag-source-paths.txt`, `node_modules/.bin/prettier --check docs/program/calc-upstream-suspected-issues.md`, `git diff --check`.
      Result: pass. Scope: changed implementation, tests and documentation.
    - Command: `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:source-tree`, `node_modules/.bin/tsx output/calc-next/pagebreakdrag-provenance.ts`.
      Result: pass. Evidence: 520 generated commands, 17 runtime and provenance modules, three affected capability records, 150 resolved markers and zero semantic violations.
    - Upstream observations: CALC-1073 retains the final computed row break with multiple print ranges, CALC-1074 keeps whole-sheet mode after the preview edge is resized, and CALC-1075 uses the desktop's physical inequalities for mirrored boundary hit testing. Their source behavior is retained and tested. The pinned sheet UNO page-break fixture remains covered by the related test set.
    - Scope: browser window tracking and clipping correspond to the native grid view. The print scale uses the represented paper and configured header/footer extents. Dynamic printer text layout and drawing-layer print extents remain outside this slice. The full test suite was excluded under the active user's verification instruction.
id_source: "generated"
---
## Summary

Implement Calc Page Break Preview boundary dragging and print scaling

Implement native hit testing, pointer tracking, print range resizing, manual page-break moves and source print-scale adjustments and history in Calc Page Break Preview.

## Scope

- In scope: Implement native hit testing, pointer tracking, print range resizing, manual page-break moves and source print-scale adjustments and history in Calc Page Break Preview.
- Out of scope: unrelated refactors not required for "Implement Calc Page Break Preview boundary dragging and print scaling".

## Plan

1. Port the native ScGridWindow hit priority, edge and corner tolerance, snap-before-cell tracking, replace/remove transitions and live page-preview drag geometry. Integrate the original pointer types, capture lifecycle, Escape, and scrolling at a pane edge with current measured browser grid coordinates.
2. Apply accepted range border changes through the original print-range transaction. Move computed and manual boundaries through the original insert/delete APIs, harden the preceding source boundary when a page grows, and group the resulting break and scale history. Keep the preview's text and document drawing data separate from drag state.
3. Port ScDocShell::AdjustPrintZoom and ScPrintFunc::GetScaleData for the original paper-size calculations over repeat rows/columns, hidden geometry and configured header/footer extents. Preserve normal page style, application zoom and print scaling semantics.
4. Exercise real pane geometry and both drag axes, cancel and outside drops, labels and live tracking, computed-to-manual moves, print-range resizing and grouped undo/redo. Record confirmed suspicious upstream behavior in the native parity notes. Use existing page and viewport tests with one worker and run the standard scoped checks.

## Verify Steps

1. Verify source hit tolerance and edge/corner priority, cross-pane and snapped coordinates, read-only hover, Escape and unchanged drop, print-range editing, manual and computed break moves, scaling and source Undo/Redo/Repeat. Verify the native max-row residual rule if confirmed.
2. Run affected Page Break Preview, page boundary, print-range/scale and pointer/pane suites with one Vitest worker. Check TypeScript, scoped ESLint/Prettier, docs, resources, dependencies, file size, provenance and whitespace. Run affected tests only.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-07T14:33:19.436Z — VERIFY — ok

By: CODER

Note: 43 targeted tests over nine suites, confirmed by final four browser and three core tests; typecheck, scoped lint and format, documentation, dependencies, resources, file size, source tree, provenance and whitespace passed. 17 modules, three capability records, 150 markers. No full run.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T14:33:18.779Z, excerpt_hash=sha256:97e28dc3b8a3120530650871e8bbcf69160e9e299f580e793ad121220335dbae

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071409-F3N2A5/blueprint/resolved-snapshot.json
- old_digest: aed0e0332eefac2a0ca80b8b315471607eb70bbc993dd2df800f4af8105f9e69
- current_digest: aed0e0332eefac2a0ca80b8b315471607eb70bbc993dd2df800f4af8105f9e69
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612071409-F3N2A5

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612071409-F3N2A5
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

- Command: `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-page-break-drag,calc-page-break-preview,calc-print-areas,calc-page-style,calc-pane-commands,calc-pointer-selection,calc-zoom}.test.tsx src/sc/source/core/data/table5.page-breaks.test.ts src/sc/source/ui/view/gridwin2.page-break.test.ts`.
  Result: pass. Evidence: 43 tests in nine affected suites. Scope: original hit priority, snap and range resizing, manual and computed breaks, moving and hardening automatic boundaries, page-style fit, fixed panes, hover, cancellation, history and saved preview settings. The wider run was followed by clean single-suite reruns of the final browser and core drag tests (four and three tests).
- Command: `npm run typecheck`, `xargs node_modules/.bin/eslint --max-warnings 0 < output/calc-next/pagebreakdrag-source-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/pagebreakdrag-source-paths.txt`, `node_modules/.bin/prettier --check docs/program/calc-upstream-suspected-issues.md`, `git diff --check`.
  Result: pass. Scope: changed implementation, tests and documentation.
- Command: `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:source-tree`, `node_modules/.bin/tsx output/calc-next/pagebreakdrag-provenance.ts`.
  Result: pass. Evidence: 520 generated commands, 17 runtime and provenance modules, three affected capability records, 150 resolved markers and zero semantic violations.
- Upstream observations: CALC-1073 retains the final computed row break with multiple print ranges, CALC-1074 keeps whole-sheet mode after the preview edge is resized, and CALC-1075 uses the desktop's physical inequalities for mirrored boundary hit testing. Their source behavior is retained and tested. The pinned sheet UNO page-break fixture remains covered by the related test set.
- Scope: browser window tracking and clipping correspond to the native grid view. The print scale uses the represented paper and configured header/footer extents. Dynamic printer text layout and drawing-layer print extents remain outside this slice. The full test suite was excluded under the active user's verification instruction.
