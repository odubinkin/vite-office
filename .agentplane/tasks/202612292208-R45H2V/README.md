---
id: "202612292208-R45H2V"
title: "Audit Calc split pane cursor and selection visibility"
result_summary: "Paint the Calc cell cursor in all visible panes with distinct active focus"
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
  updated_at: "2026-12-29T22:08:46.262Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T22:12:27.435Z"
  updated_by: "CODER"
  note: "Passed 74 targeted Calc tests, 17 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T22:12:27.952Z"
  updated_by: "EVALUATOR"
  note: "Paint the Calc cell cursor in all visible panes with distinct active focus"
  evaluated_sha: "4b01d52b09a3ae0cb6132356dab0aaf8cd290097"
  blueprint_digest: "b429257d33e12169ed3f1f73cbd94fafdb69dd6b71baff9d3e0f696d5f50bf41"
  evidence_refs:
    - ".agentplane/tasks/202612292208-R45H2V/README.md"
    - ".agentplane/tasks/202612292208-R45H2V/quality/20261229-221227952-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292208-R45H2V/quality/20261229-221227952-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292208-R45H2V/quality/20261229-221227952-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292208-R45H2V/blueprint/resolved-snapshot.json"
    - "4b01d52b09a3ae0cb6132356dab0aaf8cd290097"
  findings:
    - "Passed 74 targeted Calc tests, 17 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "4b01d52b09a3ae0cb6132356dab0aaf8cd290097"
  message: "🐛 R45H2V code: Paint the Calc cell cursor in all visible panes with distinct active focus"
comments:
  -
    author: "CODER"
    body: "Start: Compare keyboard behavior of existing Calc grid with pinned ScTabView and test in Chrome."
  -
    author: "CODER"
    body: "Verified: Passed 74 targeted Calc tests, 17 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T22:08:46.620Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare keyboard behavior of existing Calc grid with pinned ScTabView and test in Chrome."
  -
    type: "verify"
    at: "2026-12-29T22:12:27.435Z"
    author: "CODER"
    state: "ok"
    note: "Passed 74 targeted Calc tests, 17 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T22:13:19.295Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 74 targeted Calc tests, 17 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T22:13:19.296Z"
doc_updated_by: "CODER"
description: "Trace connected grid keyboard travel, active pane changes and cursor reveal in split windows against pinned LibreOffice. Repair confirmed mismatches and add focused tests."
sections:
  Summary: |-
    Audit Calc split pane cursor and selection visibility

    Trace connected grid keyboard travel, active pane changes and cursor reveal in split windows against pinned LibreOffice. Repair confirmed mismatches and add focused tests.
  Scope: |-
    - In scope: Trace connected grid keyboard travel, active pane changes and cursor reveal in split windows against pinned LibreOffice. Repair confirmed mismatches and add focused tests.
    - Out of scope: unrelated refactors not required for "Audit Calc split pane cursor and selection visibility".
  Plan: "Compare navigation and selection against pinned ScTabView. Reproduce differences in the Calc split pane navigation. Correct existing editing behavior and add regression coverage."
  Verify Steps: "Inspect pinned source. Run targeted Calc split pane navigation unit tests and Calc split pane navigation Chrome scenarios, scoped ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T22:12:27.435Z — VERIFY — ok

    By: CODER

    Note: Passed 74 targeted Calc tests, 17 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T22:12:26.795Z, excerpt_hash=sha256:caabdb2d8fa902bd219ba5a917809f5566f92691859020d532302e6f858dd4f7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292208-R45H2V/blueprint/resolved-snapshot.json
    - old_digest: b429257d33e12169ed3f1f73cbd94fafdb69dd6b71baff9d3e0f696d5f50bf41
    - current_digest: b429257d33e12169ed3f1f73cbd94fafdb69dd6b71baff9d3e0f696d5f50bf41
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292208-R45H2V

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292208-R45H2V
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.R45H2V.config.ts --workers=1 --timeout=45000 xlsx-split-grid.spec.ts -g "mirrors the cell cursor"
    Result: fail before implementation. Only one of four visible copies of C4 indicated the single-cell selection.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-page-cursor.test.tsx calc-pane-commands.test.tsx tabview2-protection.test.ts formula-pointing.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.R45H2V.config.ts --workers=1 --timeout=45000 xlsx-split-grid.spec.ts xlsx-frozen-grid.spec.ts
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/e2e/calc/xlsx-split-grid.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/e2e/calc/xlsx-split-grid.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/e2e/calc/xlsx-split-grid.spec.ts
    Result: pass
    Evidence: Pinned sc/source/ui/view/tabview3.cxx ShowAllCursors and gridwin.cxx UpdateCursorOverlay paint visible copies including merged portions, using CALCPAGEBREAKAUTOMATIC for non-active windows. Matched the existing automatic break and fill handle colors. Confirmed selection movement, distinct active focus and single F2 editor in Chrome.
    Scope: Calc cursor in overlapping panes. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit Calc split pane cursor and selection visibility

Trace connected grid keyboard travel, active pane changes and cursor reveal in split windows against pinned LibreOffice. Repair confirmed mismatches and add focused tests.

## Scope

- In scope: Trace connected grid keyboard travel, active pane changes and cursor reveal in split windows against pinned LibreOffice. Repair confirmed mismatches and add focused tests.
- Out of scope: unrelated refactors not required for "Audit Calc split pane cursor and selection visibility".

## Plan

Compare navigation and selection against pinned ScTabView. Reproduce differences in the Calc split pane navigation. Correct existing editing behavior and add regression coverage.

## Verify Steps

Inspect pinned source. Run targeted Calc split pane navigation unit tests and Calc split pane navigation Chrome scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T22:12:27.435Z — VERIFY — ok

By: CODER

Note: Passed 74 targeted Calc tests, 17 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T22:12:26.795Z, excerpt_hash=sha256:caabdb2d8fa902bd219ba5a917809f5566f92691859020d532302e6f858dd4f7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292208-R45H2V/blueprint/resolved-snapshot.json
- old_digest: b429257d33e12169ed3f1f73cbd94fafdb69dd6b71baff9d3e0f696d5f50bf41
- current_digest: b429257d33e12169ed3f1f73cbd94fafdb69dd6b71baff9d3e0f696d5f50bf41
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292208-R45H2V

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292208-R45H2V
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.R45H2V.config.ts --workers=1 --timeout=45000 xlsx-split-grid.spec.ts -g "mirrors the cell cursor"
Result: fail before implementation. Only one of four visible copies of C4 indicated the single-cell selection.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-page-cursor.test.tsx calc-pane-commands.test.tsx tabview2-protection.test.ts formula-pointing.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.R45H2V.config.ts --workers=1 --timeout=45000 xlsx-split-grid.spec.ts xlsx-frozen-grid.spec.ts
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/e2e/calc/xlsx-split-grid.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/e2e/calc/xlsx-split-grid.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/e2e/calc/xlsx-split-grid.spec.ts
Result: pass
Evidence: Pinned sc/source/ui/view/tabview3.cxx ShowAllCursors and gridwin.cxx UpdateCursorOverlay paint visible copies including merged portions, using CALCPAGEBREAKAUTOMATIC for non-active windows. Matched the existing automatic break and fill handle colors. Confirmed selection movement, distinct active focus and single F2 editor in Chrome.
Scope: Calc cursor in overlapping panes. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
