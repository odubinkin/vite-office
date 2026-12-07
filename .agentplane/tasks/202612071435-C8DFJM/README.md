---
id: "202612071435-C8DFJM"
title: "Connect Calc native AutoFill handle, direct command and matrix resize"
result_summary: "Connected native Calc AutoFill and fixed matrix resize; retained native behavior CALC-1076 through CALC-1078."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "ui"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-07T14:37:01.043Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-07T15:17:56.235Z"
  updated_by: "CODER"
  note: "75 targeted tests in 13 related suites, 39 tests after native quick help integration and 25 final tests after source ownership adjustments. Seven source ODS fixture comparisons and the native XCellSeries directions passed. TypeScript, scoped lint and format, resources, docs, dependencies, file size, source tree, whitespace and scoped provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-07T15:18:18.075Z"
  updated_by: "EVALUATOR"
  note: "The native AutoFill handle, source worksheet operation, typed Sfx command, quick help, shrinking and matrix resize are verified against browser behavior and pinned Calc fixtures."
  evaluated_sha: "222395235a81e74dbcbd66a68c6a15aa3203178a"
  blueprint_digest: "234e986ead511b1ed98129627e12c13befdeaf068b82f8ef9ea0646cb282bddf"
  evidence_refs:
    - ".agentplane/tasks/202612071435-C8DFJM/README.md"
    - ".agentplane/tasks/202612071435-C8DFJM/quality/20261207-151818075-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612071435-C8DFJM/quality/20261207-151818075-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612071435-C8DFJM/quality/20261207-151818075-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612071435-C8DFJM/blueprint/resolved-snapshot.json"
    - "Final scoped browser/core 25 pass, quick-help regression 39 pass, broader related 75 pass"
    - "25 runtime/provenance modules, 75 resolved markers, no semantic violations and all declared static checks"
  findings:
    - "Twenty-five final focused tests and related pointer, print preview, matrix, fill and pane suites passed. Seven original ODS comparisons run through the new native operation."
    - "The shared source modifier, legacy merged preview and partial merge transfer behaviors are retained and documented."
commit:
  hash: "222395235a81e74dbcbd66a68c6a15aa3203178a"
  message: "✨ C8DFJM calc: connect native AutoFill and matrix dragging"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: native AutoFill handle, Sfx command, matrix resize, live quick help, seven source ODS fixtures and all declared focused checks."
events:
  -
    type: "status"
    at: "2026-12-07T14:37:22.778Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-07T15:17:56.235Z"
    author: "CODER"
    state: "ok"
    note: "75 targeted tests in 13 related suites, 39 tests after native quick help integration and 25 final tests after source ownership adjustments. Seven source ODS fixture comparisons and the native XCellSeries directions passed. TypeScript, scoped lint and format, resources, docs, dependencies, file size, source tree, whitespace and scoped provenance passed."
  -
    type: "status"
    at: "2026-12-07T15:19:21.471Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native AutoFill handle, Sfx command, matrix resize, live quick help, seven source ODS fixtures and all declared focused checks."
doc_version: 3
doc_updated_at: "2026-12-07T15:19:21.472Z"
doc_updated_by: "CODER"
description: "Wire the native worksheet corner to AutoFill and matrix dragging. Port original pointer admission, visible drag and shrink previews, directional series and Copy behavior, double-click fill, original FID_FILL_AUTO arguments, destination validation and grouping through source document operations. Preserve established print gesture ordering and use only targeted tests."
sections:
  Summary: |-
    Connect Calc native AutoFill handle, direct command and matrix resize

    Wire the native worksheet corner to AutoFill and matrix dragging. Port original pointer admission, visible drag and shrink previews, directional series and Copy behavior, double-click fill, original FID_FILL_AUTO arguments, destination validation and grouping through source document operations. Preserve established print gesture ordering and use only targeted tests.
  Scope: |-
    - In scope: Wire the native worksheet corner to AutoFill and matrix dragging. Port original pointer admission, visible drag and shrink previews, directional series and Copy behavior, double-click fill, original FID_FILL_AUTO arguments, destination validation and grouping through source document operations. Preserve established print gesture ordering and use only targeted tests.
    - Out of scope: unrelated refactors not required for "Connect Calc native AutoFill handle, direct command and matrix resize".
  Plan: |-
    1. Bind the source grid fill marker and its original mouse precedence, hit geometry, captured source and reference state, midpoint and visibility behavior, directional extent, live expansion/shrink preview, fixed pane/autoscroll behavior and Escape. Show the handle for the original eligible simple range and verify ordinary selection, formula references and Page Break Preview cooperate.
    2. Port the native direct AutoFill cell slot and view operation from cellsh1.cxx and viewfun2.cxx. Use its original EndCell and Copy item identities, keyboard modifier, destination bounds and source-only operation. Port original double-click adjacent-data and overwrite paths. Route selection shrinking through existing DeleteContents.
    3. Port the missing FillAutoOperation and reuse the existing source-model Fill, protection checks, history snapshot, sparse cell geometry, attributes, fill sequence and custom list owners. Preserve source Copy/series behavior, redo/repeat and fixed matrix resize through native DeleteContents and EnterMatrix grouping. Keep database-range resizing a distinct database operation.
    4. Port comparable pinned source tests and add critical browser and document cases for both axes, series/copy, adjacent double-click, shrink, native command, matrix resize, cancellation, protection and Undo/Redo. Record confirmed source quirks and run only affected suites with one worker and static/provenance checks.
  Verify Steps: |-
    1. Verify live mounted worksheet AutoFill in both axes, midpoint snapping and visibility, Ctrl/primary modifier copy, double-click with neighboring and populated columns, shrink deletion, cancellation, anchored pane geometry, protection and competing pointer gestures. Verify the original direct Sfx slot and arguments, matrix resize and grouped history.
    2. Run targeted AutoFill/Fill Series, matrix, grid-pointer, pane, page-break and underlying fill model tests with one Vitest worker. Run TypeScript, scoped ESLint/Prettier, docs, resources, dependency, file-size, source-tree, provenance and whitespace checks. Do not run the full suite.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-07T15:17:56.235Z — VERIFY — ok

    By: CODER

    Note: 75 targeted tests in 13 related suites, 39 tests after native quick help integration and 25 final tests after source ownership adjustments. Seven source ODS fixture comparisons and the native XCellSeries directions passed. TypeScript, scoped lint and format, resources, docs, dependencies, file size, source tree, whitespace and scoped provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T15:17:55.652Z, excerpt_hash=sha256:854742e3748f3beaf4338dd552892c39e5ebc39c8f2198eaa03b71255f966342

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071435-C8DFJM/blueprint/resolved-snapshot.json
    - old_digest: 234e986ead511b1ed98129627e12c13befdeaf068b82f8ef9ea0646cb282bddf
    - current_digest: 234e986ead511b1ed98129627e12c13befdeaf068b82f8ef9ea0646cb282bddf
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612071435-C8DFJM

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612071435-C8DFJM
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
    - Command: `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-auto-fill,calc-fill-simple,calc-fill-series,calc-matrix-entry,calc-matrix-selection,calc-matrix-clipboard,calc-sort-lists,calc-page-break-drag,calc-page-break-preview,calc-pointer-selection,calc-pane-commands}.test.tsx src/sc/source/core/data/{table4.fill-auto,table1.cursor}.test.ts`.
      Result: pass. Evidence: 75 tests in 13 affected suites. Scope: mounted AutoFill, active Sfx command, source fixture outputs, matrix and pointer view, directional fill and pane interactions.
    - Command: `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-auto-fill,calc-pointer-selection,calc-fill-series,calc-page-break-drag}.test.tsx src/sc/source/core/data/table4.fill-auto.test.ts`.
      Result: pass. Evidence: 39 tests in five suites after adding native quick help and shared view reference lifecycle, including source-compatible merged preview and committed-value divergence.
    - Command: `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-auto-fill,calc-fill-series}.test.tsx src/sc/source/core/data/table4.fill-auto.test.ts`.
      Result: pass. Evidence: 25 tests in the final source modules and mounted feature suites. Scope: final primary-modifier boundary and target column style application.
    - Command: `npm run typecheck`, `xargs node_modules/.bin/eslint --max-warnings 0 < output/calc-next/fillhandle-source-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/fillhandle-source-paths.txt`, `node_modules/.bin/prettier --check docs/program/calc-upstream-suspected-issues.md`, and `git diff --check`.
      Result: pass. Scope: actual changed production modules, tests and documentation.
    - Command: `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:source-tree`, and `node_modules/.bin/tsx output/calc-next/fillhandle-provenance.ts`.
      Result: pass. Evidence: 520 original generated commands, 25 runtime and provenance modules, one capability record, 75 resolved markers and zero semantic violations.
    - The seven original ODS regression workbooks from copy_paste_test.cxx and the original XCellSeries directional contract pass. Original empty-overlap analysis, pattern transfer and source fill-mode behavior are retained. CALC-1076 through CALC-1078 record native Copy redo, partial merge extent and legacy quick-help comparison.
    - Scope: default worksheet panes, regular and merged series, fixed arrays, explicit Sfx dispatch and existing worksheet protection. Alternate sheet view synchronization, database table resize, LibreOfficeKit post-fill menu, and platform-specific desktop paint/spell services are separate concerns. The full test suite was excluded per active user instruction.
id_source: "generated"
---
## Summary

Connect Calc native AutoFill handle, direct command and matrix resize

Wire the native worksheet corner to AutoFill and matrix dragging. Port original pointer admission, visible drag and shrink previews, directional series and Copy behavior, double-click fill, original FID_FILL_AUTO arguments, destination validation and grouping through source document operations. Preserve established print gesture ordering and use only targeted tests.

## Scope

- In scope: Wire the native worksheet corner to AutoFill and matrix dragging. Port original pointer admission, visible drag and shrink previews, directional series and Copy behavior, double-click fill, original FID_FILL_AUTO arguments, destination validation and grouping through source document operations. Preserve established print gesture ordering and use only targeted tests.
- Out of scope: unrelated refactors not required for "Connect Calc native AutoFill handle, direct command and matrix resize".

## Plan

1. Bind the source grid fill marker and its original mouse precedence, hit geometry, captured source and reference state, midpoint and visibility behavior, directional extent, live expansion/shrink preview, fixed pane/autoscroll behavior and Escape. Show the handle for the original eligible simple range and verify ordinary selection, formula references and Page Break Preview cooperate.
2. Port the native direct AutoFill cell slot and view operation from cellsh1.cxx and viewfun2.cxx. Use its original EndCell and Copy item identities, keyboard modifier, destination bounds and source-only operation. Port original double-click adjacent-data and overwrite paths. Route selection shrinking through existing DeleteContents.
3. Port the missing FillAutoOperation and reuse the existing source-model Fill, protection checks, history snapshot, sparse cell geometry, attributes, fill sequence and custom list owners. Preserve source Copy/series behavior, redo/repeat and fixed matrix resize through native DeleteContents and EnterMatrix grouping. Keep database-range resizing a distinct database operation.
4. Port comparable pinned source tests and add critical browser and document cases for both axes, series/copy, adjacent double-click, shrink, native command, matrix resize, cancellation, protection and Undo/Redo. Record confirmed source quirks and run only affected suites with one worker and static/provenance checks.

## Verify Steps

1. Verify live mounted worksheet AutoFill in both axes, midpoint snapping and visibility, Ctrl/primary modifier copy, double-click with neighboring and populated columns, shrink deletion, cancellation, anchored pane geometry, protection and competing pointer gestures. Verify the original direct Sfx slot and arguments, matrix resize and grouped history.
2. Run targeted AutoFill/Fill Series, matrix, grid-pointer, pane, page-break and underlying fill model tests with one Vitest worker. Run TypeScript, scoped ESLint/Prettier, docs, resources, dependency, file-size, source-tree, provenance and whitespace checks. Do not run the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-07T15:17:56.235Z — VERIFY — ok

By: CODER

Note: 75 targeted tests in 13 related suites, 39 tests after native quick help integration and 25 final tests after source ownership adjustments. Seven source ODS fixture comparisons and the native XCellSeries directions passed. TypeScript, scoped lint and format, resources, docs, dependencies, file size, source tree, whitespace and scoped provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T15:17:55.652Z, excerpt_hash=sha256:854742e3748f3beaf4338dd552892c39e5ebc39c8f2198eaa03b71255f966342

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071435-C8DFJM/blueprint/resolved-snapshot.json
- old_digest: 234e986ead511b1ed98129627e12c13befdeaf068b82f8ef9ea0646cb282bddf
- current_digest: 234e986ead511b1ed98129627e12c13befdeaf068b82f8ef9ea0646cb282bddf
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612071435-C8DFJM

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612071435-C8DFJM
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

- Command: `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-auto-fill,calc-fill-simple,calc-fill-series,calc-matrix-entry,calc-matrix-selection,calc-matrix-clipboard,calc-sort-lists,calc-page-break-drag,calc-page-break-preview,calc-pointer-selection,calc-pane-commands}.test.tsx src/sc/source/core/data/{table4.fill-auto,table1.cursor}.test.ts`.
  Result: pass. Evidence: 75 tests in 13 affected suites. Scope: mounted AutoFill, active Sfx command, source fixture outputs, matrix and pointer view, directional fill and pane interactions.
- Command: `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-auto-fill,calc-pointer-selection,calc-fill-series,calc-page-break-drag}.test.tsx src/sc/source/core/data/table4.fill-auto.test.ts`.
  Result: pass. Evidence: 39 tests in five suites after adding native quick help and shared view reference lifecycle, including source-compatible merged preview and committed-value divergence.
- Command: `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-auto-fill,calc-fill-series}.test.tsx src/sc/source/core/data/table4.fill-auto.test.ts`.
  Result: pass. Evidence: 25 tests in the final source modules and mounted feature suites. Scope: final primary-modifier boundary and target column style application.
- Command: `npm run typecheck`, `xargs node_modules/.bin/eslint --max-warnings 0 < output/calc-next/fillhandle-source-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/fillhandle-source-paths.txt`, `node_modules/.bin/prettier --check docs/program/calc-upstream-suspected-issues.md`, and `git diff --check`.
  Result: pass. Scope: actual changed production modules, tests and documentation.
- Command: `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:source-tree`, and `node_modules/.bin/tsx output/calc-next/fillhandle-provenance.ts`.
  Result: pass. Evidence: 520 original generated commands, 25 runtime and provenance modules, one capability record, 75 resolved markers and zero semantic violations.
- The seven original ODS regression workbooks from copy_paste_test.cxx and the original XCellSeries directional contract pass. Original empty-overlap analysis, pattern transfer and source fill-mode behavior are retained. CALC-1076 through CALC-1078 record native Copy redo, partial merge extent and legacy quick-help comparison.
- Scope: default worksheet panes, regular and merged series, fixed arrays, explicit Sfx dispatch and existing worksheet protection. Alternate sheet view synchronization, database table resize, LibreOfficeKit post-fill menu, and platform-specific desktop paint/spell services are separate concerns. The full test suite was excluded per active user instruction.
