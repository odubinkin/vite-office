---
id: "202612292220-375F4P"
title: "Match Calc input line and cell edit selection feedback"
result_summary: "Mirror Calc formula line selection in the active cell and reveal the selected text"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-29T22:20:48.657Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T22:25:05.722Z"
  updated_by: "CODER"
  note: "Passed 68 targeted Calc tests, 27 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T22:25:06.237Z"
  updated_by: "EVALUATOR"
  note: "Mirror Calc formula line selection in the active cell and reveal the selected text"
  evaluated_sha: "a3927d057b463dd1efa4a00b290c300d5c536529"
  blueprint_digest: "d06df2bd0eff2686429cb23eeb7b6c0a782b701dec5fd28d1bc142a417124223"
  evidence_refs:
    - ".agentplane/tasks/202612292220-375F4P/README.md"
    - ".agentplane/tasks/202612292220-375F4P/quality/20261229-222506237-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292220-375F4P/quality/20261229-222506237-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292220-375F4P/quality/20261229-222506237-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292220-375F4P/blueprint/resolved-snapshot.json"
    - "a3927d057b463dd1efa4a00b290c300d5c536529"
  findings:
    - "Passed 68 targeted Calc tests, 27 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "a3927d057b463dd1efa4a00b290c300d5c536529"
  message: "🐛 375F4P code: Mirror Calc formula line selection in the active cell and reveal the selected text"
comments:
  -
    author: "CODER"
    body: "Start: Compare keyboard behavior of existing Calc grid with pinned ScInputHandler and EditView and test in Chrome."
  -
    author: "CODER"
    body: "Verified: Passed 68 targeted Calc tests, 27 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T22:20:49.017Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare keyboard behavior of existing Calc grid with pinned ScInputHandler and EditView and test in Chrome."
  -
    type: "verify"
    at: "2026-12-29T22:25:05.722Z"
    author: "CODER"
    state: "ok"
    note: "Passed 68 targeted Calc tests, 27 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T22:26:11.034Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 68 targeted Calc tests, 27 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T22:26:11.035Z"
doc_updated_by: "CODER"
description: "Compare existing Calc input line and grid editing selection, scroll and visible range feedback with pinned input handler and EditView. Repair confirmed mismatches and verify in targeted browser and unit tests."
sections:
  Summary: |-
    Match Calc input line and cell edit selection feedback

    Compare existing Calc input line and grid editing selection, scroll and visible range feedback with pinned input handler and EditView. Repair confirmed mismatches and verify in targeted browser and unit tests.
  Scope: |-
    - In scope: Compare existing Calc input line and grid editing selection, scroll and visible range feedback with pinned input handler and EditView. Repair confirmed mismatches and verify in targeted browser and unit tests.
    - Out of scope: unrelated refactors not required for "Match Calc input line and cell edit selection feedback".
  Plan: "Compare navigation and selection against pinned ScInputHandler and EditView. Reproduce differences in the Calc edit selection. Correct existing editing behavior and add regression coverage."
  Verify Steps: "Inspect pinned source. Run targeted Calc edit selection unit tests and Calc edit selection Chrome scenarios, scoped ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T22:25:05.722Z — VERIFY — ok

    By: CODER

    Note: Passed 68 targeted Calc tests, 27 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T22:25:05.068Z, excerpt_hash=sha256:ced4f5144a7cfbf89e59ba77139750ef72963ea2302856737cd460081ef08973

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292220-375F4P/blueprint/resolved-snapshot.json
    - old_digest: d06df2bd0eff2686429cb23eeb7b6c0a782b701dec5fd28d1bc142a417124223
    - current_digest: d06df2bd0eff2686429cb23eeb7b6c0a782b701dec5fd28d1bc142a417124223
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292220-375F4P

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292220-375F4P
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.375F4P.config.ts --workers=1 --timeout=45000 formula-bar-resize.spec.ts -g "Calc mirrors input line"
    Result: fail before implementation for both long single and multiline selections. A synthetic setSelectionRange in an intermediate test did not publish a React selection event. Verified the real keyboard path using select all, arrow and Shift+arrow instead.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-input-mode.test.tsx calc-input-traversal.test.tsx calc-page-cursor.test.tsx calc-character-format.test.tsx calc-formula-pointing.test.tsx calc-pane-commands.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.375F4P.config.ts --workers=1 --timeout=45000 formula-bar-resize.spec.ts xlsx-split-grid.spec.ts cell-selection.spec.ts -g "live draft|Formula bar|input line|top editor|worksheet limit|blank paragraphs|edit line boundaries|soft-wrapped|mirrors the cell cursor|edit caret"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/src/sc/browser/presentation/ScCellInput.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/e2e/calc/formula-bar-resize.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/src/sc/browser/presentation/ScCellInput.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/vcl/browser/styles.css apps/office/e2e/calc/formula-bar-resize.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/src/sc/browser/presentation/ScCellInput.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/e2e/calc/formula-bar-resize.spec.ts
    Result: pass
    Evidence: Pinned sc/source/ui/app/inputhdl.cxx InputSelection, SyncViews and lcl_SetTopSelection forward the formula selection to the active table view. editeng/source/editeng/editview.cxx SetSelection paints the selection and follows it. Verified local scrolling, Unicode, multiple paragraphs, colored formula runs, cleanup and focus in Chrome.
    Scope: Existing Calc draft selection. Highlight rendering depends on CSS Custom Highlight support. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Match Calc input line and cell edit selection feedback

Compare existing Calc input line and grid editing selection, scroll and visible range feedback with pinned input handler and EditView. Repair confirmed mismatches and verify in targeted browser and unit tests.

## Scope

- In scope: Compare existing Calc input line and grid editing selection, scroll and visible range feedback with pinned input handler and EditView. Repair confirmed mismatches and verify in targeted browser and unit tests.
- Out of scope: unrelated refactors not required for "Match Calc input line and cell edit selection feedback".

## Plan

Compare navigation and selection against pinned ScInputHandler and EditView. Reproduce differences in the Calc edit selection. Correct existing editing behavior and add regression coverage.

## Verify Steps

Inspect pinned source. Run targeted Calc edit selection unit tests and Calc edit selection Chrome scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T22:25:05.722Z — VERIFY — ok

By: CODER

Note: Passed 68 targeted Calc tests, 27 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T22:25:05.068Z, excerpt_hash=sha256:ced4f5144a7cfbf89e59ba77139750ef72963ea2302856737cd460081ef08973

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292220-375F4P/blueprint/resolved-snapshot.json
- old_digest: d06df2bd0eff2686429cb23eeb7b6c0a782b701dec5fd28d1bc142a417124223
- current_digest: d06df2bd0eff2686429cb23eeb7b6c0a782b701dec5fd28d1bc142a417124223
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292220-375F4P

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292220-375F4P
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.375F4P.config.ts --workers=1 --timeout=45000 formula-bar-resize.spec.ts -g "Calc mirrors input line"
Result: fail before implementation for both long single and multiline selections. A synthetic setSelectionRange in an intermediate test did not publish a React selection event. Verified the real keyboard path using select all, arrow and Shift+arrow instead.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-input-mode.test.tsx calc-input-traversal.test.tsx calc-page-cursor.test.tsx calc-character-format.test.tsx calc-formula-pointing.test.tsx calc-pane-commands.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.375F4P.config.ts --workers=1 --timeout=45000 formula-bar-resize.spec.ts xlsx-split-grid.spec.ts cell-selection.spec.ts -g "live draft|Formula bar|input line|top editor|worksheet limit|blank paragraphs|edit line boundaries|soft-wrapped|mirrors the cell cursor|edit caret"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/src/sc/browser/presentation/ScCellInput.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/e2e/calc/formula-bar-resize.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/src/sc/browser/presentation/ScCellInput.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/vcl/browser/styles.css apps/office/e2e/calc/formula-bar-resize.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/src/sc/browser/presentation/ScCellInput.tsx apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/e2e/calc/formula-bar-resize.spec.ts
Result: pass
Evidence: Pinned sc/source/ui/app/inputhdl.cxx InputSelection, SyncViews and lcl_SetTopSelection forward the formula selection to the active table view. editeng/source/editeng/editview.cxx SetSelection paints the selection and follows it. Verified local scrolling, Unicode, multiple paragraphs, colored formula runs, cleanup and focus in Chrome.
Scope: Existing Calc draft selection. Highlight rendering depends on CSS Custom Highlight support. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
