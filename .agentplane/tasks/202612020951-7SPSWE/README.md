---
id: "202612020951-7SPSWE"
title: "Connect Calc sheet direction to menus, grid and history"
result_summary: "Connected native grouped sheet direction, mirrored the worksheet grid, tab strip and known overlays, and validated history, browser scrolling and ODS persistence."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on:
  - "202611291148-1HCBQE"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T09:51:28.323Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T10:07:21.709Z"
  updated_by: "CODER"
  note: "17 affected files passed on the full scoped run and the final corrected sheet-direction suite passed all three cases. Chromium verified mirrored layout and a stationary frozen column. Office types, scope style, routing, dependencies, file size and pinned Calc registry passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T10:07:22.999Z"
  updated_by: "EVALUATOR"
  note: "Native sheet direction works through Calc menus, grouped history and mirrored browser geometry."
  evaluated_sha: "6e808b63005351773f7c00b8f1e90fa69b2516b3"
  blueprint_digest: "bc9c1da1edc364cd0f1608994a163c7edde598086c8c32aa304a741247b7211b"
  evidence_refs:
    - ".agentplane/tasks/202612020951-7SPSWE/README.md"
    - ".agentplane/tasks/202612020951-7SPSWE/quality/20261202-100722999-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612020951-7SPSWE/quality/20261202-100722999-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612020951-7SPSWE/quality/20261202-100722999-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612020951-7SPSWE/blueprint/resolved-snapshot.json"
    - "18 affected Vitest files, final targeted run and fixture rerun; Chromium geometry; Office types, style, routing, dependencies, file size, pinned provenance and inventory"
  findings:
    - "The full affected selection passed after the grouped fixture was isolated and rerun. The Chromium smoke confirmed both the rendered direction and fixed column behavior. ODS and adjacent scenarios passed."
commit:
  hash: "6e808b63005351773f7c00b8f1e90fa69b2516b3"
  message: "🧩 7SPSWE code: connect Calc sheet direction and mirrored grid"
comments:
  -
    author: "CODER"
    body: "Start: bind sheet direction, layout and selected-sheet history."
  -
    author: "CODER"
    body: "Verified: 18 affected suites across the scoped run and corrected fixture rerun. Chromium confirmed right-to-left cell layout and the stationary frozen column. Static checks and pinned Calc inventory passed."
events:
  -
    type: "status"
    at: "2026-12-02T09:51:28.912Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: bind sheet direction, layout and selected-sheet history."
  -
    type: "verify"
    at: "2026-12-02T10:07:21.709Z"
    author: "CODER"
    state: "ok"
    note: "17 affected files passed on the full scoped run and the final corrected sheet-direction suite passed all three cases. Chromium verified mirrored layout and a stationary frozen column. Office types, scope style, routing, dependencies, file size and pinned Calc registry passed."
  -
    type: "status"
    at: "2026-12-02T10:08:53.081Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 18 affected suites across the scoped run and corrected fixture rerun. Chromium confirmed right-to-left cell layout and the stationary frozen column. Static checks and pinned Calc inventory passed."
doc_version: 3
doc_updated_at: "2026-12-02T10:08:53.082Z"
doc_updated_by: "CODER"
description: "Bind native SheetRightToLeft to selected sheets and their layout. Mirror the browser worksheet grid including headers, horizontal navigation and panes. Keep sheet-level layout in the existing document and ODS owners and retain original grouped undo."
sections:
  Summary: |-
    Connect Calc sheet direction to menus, grid and history

    Bind native SheetRightToLeft to selected sheets and their layout. Mirror the browser worksheet grid including headers, horizontal navigation and panes. Keep sheet-level layout in the existing document and ODS owners and retain original grouped undo.
  Scope: |-
    - In scope: Bind native SheetRightToLeft to selected sheets and their layout. Mirror the browser worksheet grid including headers, horizontal navigation and panes. Keep sheet-level layout in the existing document and ODS owners and retain original grouped undo.
    - Out of scope: unrelated refactors not required for "Connect Calc sheet direction to menus, grid and history".
  Plan: "Use the native view slot and document function for grouped SheetRightToLeft. Keep its pinned always-enabled CTL policy and record relevant upstream anomalies. Map the existing logical grid positions and visible panes to native browser RTL placement, scroll direction, hit testing and keyboard movement, including rendered notes, drawing overlays and other geometry consumers where present. Verify the existing ODS direction owner and preserve LTR behavior. Repair the local Graphify interpreter if needed for the required closeout."
  Verify Steps: "Verify the live menu and tab popup checkbox, differing selected sheet directions and one Flip sheet history entry, mirrored headers and cells, hit testing, horizontal key direction, scrolling and pane geometries, and ODS persistence with one-worker Calc tests. Run Office types, scoped formatting, lint and JSDoc, routing, dependencies, file size, Calc inventory and pinned provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T10:07:21.709Z — VERIFY — ok

    By: CODER

    Note: 17 affected files passed on the full scoped run and the final corrected sheet-direction suite passed all three cases. Chromium verified mirrored layout and a stationary frozen column. Office types, scope style, routing, dependencies, file size and pinned Calc registry passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T10:07:03.998Z, excerpt_hash=sha256:747c0f22aa37834e0295e3a718af5005203ae55623464ab92dfb2911a7a8261e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612020951-7SPSWE/blueprint/resolved-snapshot.json
    - old_digest: bc9c1da1edc364cd0f1608994a163c7edde598086c8c32aa304a741247b7211b
    - current_digest: bc9c1da1edc364cd0f1608994a163c7edde598086c8c32aa304a741247b7211b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612020951-7SPSWE

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612020951-7SPSWE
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
    - Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-sheet-direction,calc-sheet-popup,calc-pane-commands,calc-workbench,calc-boundary-controls,calc-column-width,calc-sheet-outline,calc-outline-window,calc-scenarios,calc-detective,calc-detective-traces,calc-validation-input,calc-validation,calc-presenters}.test.tsx src/sc/browser/controller/calc-view-controller.test.ts src/sc/source/ui/view/{viewdata.settings,tabview3}.test.ts src/sc/source/filter/xml/ods-what-if.test.ts`
      Result: initial run with one test fixture failure.
      Evidence: 92 passed and one fixture assertion failed in 18 affected files. The grouped selection fixture was corrected and the whole changed suite was rerun below.
      Scope: Sheet menus, grid geometry, scrolling, overlays, keyboard and sheet history and ODS.
    - Command: `npm run typecheck --workspace @vite-office/office`
      Result: pass.
      Evidence: Office TypeScript passed.
      Scope: Office workspace.
    - Command: `git diff --check && xargs node_modules/.bin/prettier --check < output/calc-next/7SPSWE-paths.txt && xargs node_modules/.bin/eslint < output/calc-next/7SPSWE-source-paths.txt && node output/calc-next/7SPSWE-jsdoc.mjs`
      Result: pass.
      Evidence: Diff check, formatting, lint and scoped JSDoc passed.
      Scope: Changed runtime, tests and Calc registry.
    - Command: `node .agentplane/policy/check-routing.mjs && npm run check:dependencies && npm run check:file-size`
      Result: pass.
      Evidence: Routing, package dependencies and source file-size checks passed.
      Scope: Repository policies and module boundaries.
    - Command: `node_modules/.bin/tsx output/calc-next/7SPSWE-provenance.ts && node_modules/.bin/tsx output/calc-next/7SPSWE-semantics.ts && npm run inventory:parity:calc`
      Result: pass.
      Evidence: Pinned provenance checked 20 modules, semantic inventory reported zero violations.
      Scope: Calc runtime and source registry.

    - Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/calc-sheet-direction.test.tsx`
      Result: pass.
      Evidence: All 3 cases passed after establishing the exact marked worksheet set in the grouped fixture. Selecting an already marked tab after marking all sheets changes the marks with the existing view behavior.
      Scope: Final menu state, mirrored draw and pane geometry, typed/protected grouped history and ODS.

    - Command: `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4174 --strictPort` with the Playwright CLI on `http://127.0.0.1:4174/calc`.
      Result: pass.
      Evidence: Chromium placed A at x=1111, B at x=1026 and the row header at x=1196. A stayed at x=1111 across a -230-pixel RTL scroll after freezing the first column.
      Scope: Actual rendered RTL direction and frozen pane geometry, captured in `output/playwright/7SPSWE/cli-geometry.log` and `cli-frozen-geometry.log`.

    CALC-937 records the source's declared bool and protection behavior. The live sheet flag and the represented cell-anchored drawing layers use the existing browser geometry instead of introducing a second document direction state. Additional native shape classes and object anchors are outside the verified browser model. The Graphify executable was restored locally with the pinned package release and an installed compatible Python 3.11 interpreter.
id_source: "generated"
---
## Summary

Connect Calc sheet direction to menus, grid and history

Bind native SheetRightToLeft to selected sheets and their layout. Mirror the browser worksheet grid including headers, horizontal navigation and panes. Keep sheet-level layout in the existing document and ODS owners and retain original grouped undo.

## Scope

- In scope: Bind native SheetRightToLeft to selected sheets and their layout. Mirror the browser worksheet grid including headers, horizontal navigation and panes. Keep sheet-level layout in the existing document and ODS owners and retain original grouped undo.
- Out of scope: unrelated refactors not required for "Connect Calc sheet direction to menus, grid and history".

## Plan

Use the native view slot and document function for grouped SheetRightToLeft. Keep its pinned always-enabled CTL policy and record relevant upstream anomalies. Map the existing logical grid positions and visible panes to native browser RTL placement, scroll direction, hit testing and keyboard movement, including rendered notes, drawing overlays and other geometry consumers where present. Verify the existing ODS direction owner and preserve LTR behavior. Repair the local Graphify interpreter if needed for the required closeout.

## Verify Steps

Verify the live menu and tab popup checkbox, differing selected sheet directions and one Flip sheet history entry, mirrored headers and cells, hit testing, horizontal key direction, scrolling and pane geometries, and ODS persistence with one-worker Calc tests. Run Office types, scoped formatting, lint and JSDoc, routing, dependencies, file size, Calc inventory and pinned provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T10:07:21.709Z — VERIFY — ok

By: CODER

Note: 17 affected files passed on the full scoped run and the final corrected sheet-direction suite passed all three cases. Chromium verified mirrored layout and a stationary frozen column. Office types, scope style, routing, dependencies, file size and pinned Calc registry passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T10:07:03.998Z, excerpt_hash=sha256:747c0f22aa37834e0295e3a718af5005203ae55623464ab92dfb2911a7a8261e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612020951-7SPSWE/blueprint/resolved-snapshot.json
- old_digest: bc9c1da1edc364cd0f1608994a163c7edde598086c8c32aa304a741247b7211b
- current_digest: bc9c1da1edc364cd0f1608994a163c7edde598086c8c32aa304a741247b7211b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612020951-7SPSWE

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612020951-7SPSWE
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

- Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-sheet-direction,calc-sheet-popup,calc-pane-commands,calc-workbench,calc-boundary-controls,calc-column-width,calc-sheet-outline,calc-outline-window,calc-scenarios,calc-detective,calc-detective-traces,calc-validation-input,calc-validation,calc-presenters}.test.tsx src/sc/browser/controller/calc-view-controller.test.ts src/sc/source/ui/view/{viewdata.settings,tabview3}.test.ts src/sc/source/filter/xml/ods-what-if.test.ts`
  Result: initial run with one test fixture failure.
  Evidence: 92 passed and one fixture assertion failed in 18 affected files. The grouped selection fixture was corrected and the whole changed suite was rerun below.
  Scope: Sheet menus, grid geometry, scrolling, overlays, keyboard and sheet history and ODS.
- Command: `npm run typecheck --workspace @vite-office/office`
  Result: pass.
  Evidence: Office TypeScript passed.
  Scope: Office workspace.
- Command: `git diff --check && xargs node_modules/.bin/prettier --check < output/calc-next/7SPSWE-paths.txt && xargs node_modules/.bin/eslint < output/calc-next/7SPSWE-source-paths.txt && node output/calc-next/7SPSWE-jsdoc.mjs`
  Result: pass.
  Evidence: Diff check, formatting, lint and scoped JSDoc passed.
  Scope: Changed runtime, tests and Calc registry.
- Command: `node .agentplane/policy/check-routing.mjs && npm run check:dependencies && npm run check:file-size`
  Result: pass.
  Evidence: Routing, package dependencies and source file-size checks passed.
  Scope: Repository policies and module boundaries.
- Command: `node_modules/.bin/tsx output/calc-next/7SPSWE-provenance.ts && node_modules/.bin/tsx output/calc-next/7SPSWE-semantics.ts && npm run inventory:parity:calc`
  Result: pass.
  Evidence: Pinned provenance checked 20 modules, semantic inventory reported zero violations.
  Scope: Calc runtime and source registry.

- Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/calc-sheet-direction.test.tsx`
  Result: pass.
  Evidence: All 3 cases passed after establishing the exact marked worksheet set in the grouped fixture. Selecting an already marked tab after marking all sheets changes the marks with the existing view behavior.
  Scope: Final menu state, mirrored draw and pane geometry, typed/protected grouped history and ODS.

- Command: `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4174 --strictPort` with the Playwright CLI on `http://127.0.0.1:4174/calc`.
  Result: pass.
  Evidence: Chromium placed A at x=1111, B at x=1026 and the row header at x=1196. A stayed at x=1111 across a -230-pixel RTL scroll after freezing the first column.
  Scope: Actual rendered RTL direction and frozen pane geometry, captured in `output/playwright/7SPSWE/cli-geometry.log` and `cli-frozen-geometry.log`.

CALC-937 records the source's declared bool and protection behavior. The live sheet flag and the represented cell-anchored drawing layers use the existing browser geometry instead of introducing a second document direction state. Additional native shape classes and object anchors are outside the verified browser model. The Graphify executable was restored locally with the pinned package release and an installed compatible Python 3.11 interpreter.
