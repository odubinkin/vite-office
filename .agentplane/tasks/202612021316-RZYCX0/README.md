---
id: "202612021316-RZYCX0"
title: "Connect Calc active-axis highlighting and hidden-axis markers"
result_summary: "Connected Calc row/column highlighting and hidden-axis markers to their View commands, application profiles and pane geometry."
status: "DONE"
priority: "high"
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
  updated_at: "2026-12-02T13:17:19.594Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T13:43:50.700Z"
  updated_by: "CODER"
  note: "67 tests in 10 focused Calc suites, including View state and profile, worksheet geometry, frozen/split/RTL behavior and persisted view-state regressions. Office, registry, Calc resources and source gates passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T13:43:52.221Z"
  updated_by: "EVALUATOR"
  note: "Both worksheet visual-aid slots and the native Calc View checkbox use the correct application-owned profile and real pane geometry."
  evaluated_sha: "8fa699d4b07bfc6670fbf13415bc4f633928c11c"
  blueprint_digest: "fa01459f43ccfb908bfba1f19da73b9d695e18dd918bd5e205d9a40fec015410"
  evidence_refs:
    - ".agentplane/tasks/202612021316-RZYCX0/README.md"
    - ".agentplane/tasks/202612021316-RZYCX0/quality/20261202-134352221-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021316-RZYCX0/quality/20261202-134352221-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021316-RZYCX0/quality/20261202-134352221-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021316-RZYCX0/blueprint/resolved-snapshot.json"
    - "67 focused scenarios in 10 suites; Office typecheck, scoped JSDoc/provenance, Calc/shared inventories, module boundaries, resources and routing."
  findings:
    - "Mounted scenarios cover defaults, adjacent hidden cells, split and frozen panes, RTL, resize and profile persistence. The final one-worker targeted run agrees with existing view and ODF tests. Browser accent color is the platform presentation adapter."
commit:
  hash: "8fa699d4b07bfc6670fbf13415bc4f633928c11c"
  message: "🧩 RZYCX0 code: connect Calc worksheet axis visual aids"
comments:
  -
    author: "CODER"
    body: "Start: connect Calc active row and column highlighting and hidden-axis markers to their source commands and profile."
  -
    author: "CODER"
    body: "Verified: 67 Calc tests across 10 focused suites plus office, provenance, inventory and resource checks."
events:
  -
    type: "status"
    at: "2026-12-02T13:17:22.156Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect Calc active row and column highlighting and hidden-axis markers to their source commands and profile."
  -
    type: "verify"
    at: "2026-12-02T13:43:50.700Z"
    author: "CODER"
    state: "ok"
    note: "67 tests in 10 focused Calc suites, including View state and profile, worksheet geometry, frozen/split/RTL behavior and persisted view-state regressions. Office, registry, Calc resources and source gates passed."
  -
    type: "status"
    at: "2026-12-02T13:45:51.071Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 67 Calc tests across 10 focused suites plus office, provenance, inventory and resource checks."
doc_version: 3
doc_updated_at: "2026-12-02T13:45:51.073Z"
doc_updated_by: "CODER"
description: "Connect the native View commands and View options control to the real worksheet geometry and application profiles. Render highlight and hidden-axis indicators across normal, split and frozen panes."
sections:
  Summary: |-
    Connect Calc active-axis highlighting and hidden-axis markers

    Connect the native View commands and View options control to the real worksheet geometry and application profiles. Render highlight and hidden-axis indicators across normal, split and frozen panes.
  Scope: |-
    - In scope: Connect the native View commands and View options control to the real worksheet geometry and application profiles. Render highlight and hidden-axis indicators across normal, split and frozen panes.
    - Out of scope: unrelated refactors not required for "Connect Calc active-axis highlighting and hidden-axis markers".
  Plan: |-
    1. Trace native command, configuration, color defaults, and geometry paths. Extend Calc application layout configuration and the View options draft for the active-cell axis highlighter; introduce the consumed application color preference for hidden-axis markers, without adding workbook fields.
    2. Connect both View commands with original checked state and completion semantics. Paint the two original visual aids from real cursor and hidden-axis geometry using the existing normal/split/frozen pane projection, respecting clipping and RTL.
    3. Verify focused mounted view, pane, options and hidden-geometry checks, pinned test witnesses and static provenance gates. Finish through AgentPlane and Graphify.
  Verify Steps: "Run targeted Calc workbench, view/options, worksheet pane, cell selection and hidden geometry tests with one worker. Verify defaults, menu checked state and publication, draft Reset/Cancel/accept, persisted profile, cursor movement, hidden contiguous runs, freeze/split clipping, RTL orientation and separation from workbook changes. Run office typecheck, path lint/format/JSDoc, scoped pinned provenance/runtime semantics, Calc inventory and resources, module boundaries, file size and policy routing. Do not run the full suite."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T13:43:50.700Z — VERIFY — ok

    By: CODER

    Note: 67 tests in 10 focused Calc suites, including View state and profile, worksheet geometry, frozen/split/RTL behavior and persisted view-state regressions. Office, registry, Calc resources and source gates passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T13:43:49.905Z, excerpt_hash=sha256:f9da323da816d72a3152afd6b7e6b561727ec8d26bd0adbcd4f363b94bde7b08

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021316-RZYCX0/blueprint/resolved-snapshot.json
    - old_digest: fa01459f43ccfb908bfba1f19da73b9d695e18dd918bd5e205d9a40fec015410
    - current_digest: fa01459f43ccfb908bfba1f19da73b9d695e18dd918bd5e205d9a40fec015410
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021316-RZYCX0

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021316-RZYCX0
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
    Connected the native Column/Row Highlighting and Show Hidden Row/Column Indicator View commands. The Calc View options page stages the same Column/Row setting, with original Reset/Cancel behavior. Calc Content/Display and the application's automatic color scheme own these preferences. They leave workbook options, ODF and document history unchanged.

    The browser grid paints one highlighted union where the active axes cross and one dotted indicator where a hidden run reaches the next visible cell. Both use the actual measured pane axes and honor margin, clipped visible spans and RTL. The tint uses the browser platform accent color; the hidden indicator uses the pinned automatic scheme default unless the profile supplies a color. The new mounted tests exercise the resize repaint path noted in tdf#159348 (source only) and share geometry with the earlier tdf107994 port. No direct pinned UI test of the two toggles was found in sc/qa. A full test suite was not run.

    Verification evidence

    - Command: from apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 src/sc/browser/presentation/calc-worksheet-aids.test.tsx src/sc/browser/presentation/calc-view-options.test.tsx src/sc/browser/presentation/calc-options.test.tsx src/sc/browser/presentation/calc-pane-commands.test.tsx src/sc/browser/presentation/calc-sheet-direction.test.tsx src/sc/browser/presentation/calc-pointer-selection.test.tsx src/sc/browser/presentation/calc-workbench.test.tsx src/sc/browser/presentation/row-visibility.test.ts src/sc/source/core/tool/viewopti.test.ts src/sc/source/ui/view/viewdata.settings.test.ts`.
    - Result: pass, 67 tests in 10 focused Calc suites on final sources. The initial targeted run had one existing ODF/XLSX view-settings fixture exceed the default timeout while 66 passed. The final rerun allowed 120 seconds per test with one worker and passed all 67.
    - Command: `npm run typecheck -w @vite-office/office`, `xargs node_modules/.bin/eslint --max-warnings 0 < output/calc-next/RZYCX0-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/RZYCX0-paths.txt`, `node output/calc-next/RZYCX0-jsdoc.mjs`, `node_modules/.bin/tsx output/calc-next/RZYCX0-provenance.ts`, `node_modules/.bin/tsx output/calc-next/RZYCX0-semantics.ts`, `npm run inventory:parity:calc`, `npm run inventory:parity:shared`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:calc-resources`, `node .agentplane/policy/check-routing.mjs`, `git diff --cached --check`.
    - Result: pass. Evidence: JSDoc for 16 authored files, 15 runtime modules with pinned provenance and semantics, valid Calc/shared inventory, valid module boundary scan of 3468 runtime source files, and valid Calc resources with 489 commands and 11 menus.
id_source: "generated"
---
## Summary

Connect Calc active-axis highlighting and hidden-axis markers

Connect the native View commands and View options control to the real worksheet geometry and application profiles. Render highlight and hidden-axis indicators across normal, split and frozen panes.

## Scope

- In scope: Connect the native View commands and View options control to the real worksheet geometry and application profiles. Render highlight and hidden-axis indicators across normal, split and frozen panes.
- Out of scope: unrelated refactors not required for "Connect Calc active-axis highlighting and hidden-axis markers".

## Plan

1. Trace native command, configuration, color defaults, and geometry paths. Extend Calc application layout configuration and the View options draft for the active-cell axis highlighter; introduce the consumed application color preference for hidden-axis markers, without adding workbook fields.
2. Connect both View commands with original checked state and completion semantics. Paint the two original visual aids from real cursor and hidden-axis geometry using the existing normal/split/frozen pane projection, respecting clipping and RTL.
3. Verify focused mounted view, pane, options and hidden-geometry checks, pinned test witnesses and static provenance gates. Finish through AgentPlane and Graphify.

## Verify Steps

Run targeted Calc workbench, view/options, worksheet pane, cell selection and hidden geometry tests with one worker. Verify defaults, menu checked state and publication, draft Reset/Cancel/accept, persisted profile, cursor movement, hidden contiguous runs, freeze/split clipping, RTL orientation and separation from workbook changes. Run office typecheck, path lint/format/JSDoc, scoped pinned provenance/runtime semantics, Calc inventory and resources, module boundaries, file size and policy routing. Do not run the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T13:43:50.700Z — VERIFY — ok

By: CODER

Note: 67 tests in 10 focused Calc suites, including View state and profile, worksheet geometry, frozen/split/RTL behavior and persisted view-state regressions. Office, registry, Calc resources and source gates passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T13:43:49.905Z, excerpt_hash=sha256:f9da323da816d72a3152afd6b7e6b561727ec8d26bd0adbcd4f363b94bde7b08

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021316-RZYCX0/blueprint/resolved-snapshot.json
- old_digest: fa01459f43ccfb908bfba1f19da73b9d695e18dd918bd5e205d9a40fec015410
- current_digest: fa01459f43ccfb908bfba1f19da73b9d695e18dd918bd5e205d9a40fec015410
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021316-RZYCX0

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021316-RZYCX0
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

Connected the native Column/Row Highlighting and Show Hidden Row/Column Indicator View commands. The Calc View options page stages the same Column/Row setting, with original Reset/Cancel behavior. Calc Content/Display and the application's automatic color scheme own these preferences. They leave workbook options, ODF and document history unchanged.

The browser grid paints one highlighted union where the active axes cross and one dotted indicator where a hidden run reaches the next visible cell. Both use the actual measured pane axes and honor margin, clipped visible spans and RTL. The tint uses the browser platform accent color; the hidden indicator uses the pinned automatic scheme default unless the profile supplies a color. The new mounted tests exercise the resize repaint path noted in tdf#159348 (source only) and share geometry with the earlier tdf107994 port. No direct pinned UI test of the two toggles was found in sc/qa. A full test suite was not run.

Verification evidence

- Command: from apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 src/sc/browser/presentation/calc-worksheet-aids.test.tsx src/sc/browser/presentation/calc-view-options.test.tsx src/sc/browser/presentation/calc-options.test.tsx src/sc/browser/presentation/calc-pane-commands.test.tsx src/sc/browser/presentation/calc-sheet-direction.test.tsx src/sc/browser/presentation/calc-pointer-selection.test.tsx src/sc/browser/presentation/calc-workbench.test.tsx src/sc/browser/presentation/row-visibility.test.ts src/sc/source/core/tool/viewopti.test.ts src/sc/source/ui/view/viewdata.settings.test.ts`.
- Result: pass, 67 tests in 10 focused Calc suites on final sources. The initial targeted run had one existing ODF/XLSX view-settings fixture exceed the default timeout while 66 passed. The final rerun allowed 120 seconds per test with one worker and passed all 67.
- Command: `npm run typecheck -w @vite-office/office`, `xargs node_modules/.bin/eslint --max-warnings 0 < output/calc-next/RZYCX0-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/RZYCX0-paths.txt`, `node output/calc-next/RZYCX0-jsdoc.mjs`, `node_modules/.bin/tsx output/calc-next/RZYCX0-provenance.ts`, `node_modules/.bin/tsx output/calc-next/RZYCX0-semantics.ts`, `npm run inventory:parity:calc`, `npm run inventory:parity:shared`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:calc-resources`, `node .agentplane/policy/check-routing.mjs`, `git diff --cached --check`.
- Result: pass. Evidence: JSDoc for 16 authored files, 15 runtime modules with pinned provenance and semantics, valid Calc/shared inventory, valid module boundary scan of 3468 runtime source files, and valid Calc resources with 489 commands and 11 menus.
