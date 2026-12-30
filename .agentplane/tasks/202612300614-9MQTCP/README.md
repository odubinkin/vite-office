---
id: "202612300614-9MQTCP"
title: "Align Calc sort and conditional format range warnings with upstream"
result_summary: "Align sort range and conditional format questions with Calc keyboard behavior"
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
  updated_at: "2026-12-30T06:14:52.436Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T06:19:07.206Z"
  updated_by: "CODER"
  note: "Passed 78 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T06:19:07.740Z"
  updated_by: "EVALUATOR"
  note: "Align sort range and conditional format questions with Calc keyboard behavior"
  evaluated_sha: "4ec9e0e25693e4b5f26591e90575d3aa0dc93a86"
  blueprint_digest: "2feef815c0067c9f611964b84a4f6de59e2aec407059fca51579ca511b2db302"
  evidence_refs:
    - ".agentplane/tasks/202612300614-9MQTCP/README.md"
    - ".agentplane/tasks/202612300614-9MQTCP/quality/20261230-061907740-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300614-9MQTCP/quality/20261230-061907740-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300614-9MQTCP/quality/20261230-061907740-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300614-9MQTCP/blueprint/resolved-snapshot.json"
    - "4ec9e0e25693e4b5f26591e90575d3aa0dc93a86"
  findings:
    - "Passed 78 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "4ec9e0e25693e4b5f26591e90575d3aa0dc93a86"
  message: "🐛 9MQTCP code: Align sort range and conditional format questions with Calc keyboard behavior"
comments:
  -
    author: "CODER"
    body: "Start: fix the connected Calc sort and overlapping format dialogs and verify keyboard responses and compact presentation."
  -
    author: "CODER"
    body: "Verified: Passed 78 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T06:14:52.957Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: fix the connected Calc sort and overlapping format dialogs and verify keyboard responses and compact presentation."
  -
    type: "verify"
    at: "2026-12-30T06:19:07.206Z"
    author: "CODER"
    state: "ok"
    note: "Passed 78 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T06:20:15.490Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 78 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T06:20:15.491Z"
doc_updated_by: "CODER"
description: "Audit existing Calc sort selection and conditional formatting overlap dialogs against pinned resources. Correct modal presentation and keyboard response routing and cover outcomes."
sections:
  Summary: |-
    Align Calc sort and conditional format range warnings with upstream

    Audit existing Calc sort selection and conditional formatting overlap dialogs against pinned resources. Correct modal presentation and keyboard response routing and cover outcomes.
  Scope: |-
    - In scope: Audit existing Calc sort selection and conditional formatting overlap dialogs against pinned resources. Correct modal presentation and keyboard response routing and cover outcomes.
    - Out of scope: unrelated refactors not required for "Align Calc sort and conditional format range warnings with upstream".
  Plan: "1. CODER compare sort and overlap choices to resource definitions. 2. Apply Calc modal styles, keyboard routing, focused response and held key cancellation, retaining all existing output routes. 3. Exercise range outcomes and keyboard behavior in targeted component and browser tests and run static checks."
  Verify Steps: "Compare pinned sortwarning.ui and Calc slot sources. Run targeted sort and conditional format component tests, compact Chrome checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T06:19:07.206Z — VERIFY — ok

    By: CODER

    Note: Passed 78 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T06:19:06.526Z, excerpt_hash=sha256:7e9b3aa57675cd0c34558fb2404c3f9ee2c869c384537d3fe50bef14bcb72845

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300614-9MQTCP/blueprint/resolved-snapshot.json
    - old_digest: 2feef815c0067c9f611964b84a4f6de59e2aec407059fca51579ca511b2db302
    - current_digest: 2feef815c0067c9f611964b84a4f6de59e2aec407059fca51579ca511b2db302
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300614-9MQTCP

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300614-9MQTCP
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.9MQTCP.config.ts --project calc --workers=1 --timeout=30000 calc/dialog-surfaces.spec.ts -g "Calc sort range warning"
    Result: failed before fix. At 320x260 actions were outside the viewport.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.9MQTCP.config.ts --project calc --workers=1 --timeout=30000 calc/dialog-surfaces.spec.ts -g "Calc sort range warning|Calc sheet question|Calc conditional formatting picker|Calc keeps Consolidate|Calc paste confirmation|Calc range picker keeps"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.9MQTCP.config.ts --project calc --workers=1 --timeout=30000 calc/dialog-surfaces.spec.ts --trace on -g "Calc sort range warning"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.9MQTCP.config.ts --project calc --workers=1 --timeout=30000 calc/range-9MQTCP.spec.ts -g "Calc sort range warning"
    Command: cd apps/office && npm run test:calc -- calc-quick-sort.test calc-conditional-format.test calc-sheet-delete.test calc-scenarios.test calc-subtotals.test calc-duplicate-records.test calc-table-op.test calc-goal-seek.test --maxWorkers=2
    Command: cd apps/office && npm run test:calc -- calc-quick-sort.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/dbgui/ScSortWarningDlg.tsx apps/office/src/sc/browser/presentation/condformat/ScCondFormatOverlapDlg.tsx apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/ScWarningDlg.tsx apps/office/src/sc/browser/presentation/useMessageActions.ts apps/office/src/sc/browser/presentation/calc-conditional-format.test.tsx apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-quick-sort.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/dbgui/ScSortWarningDlg.tsx apps/office/src/sc/browser/presentation/condformat/ScCondFormatOverlapDlg.tsx apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/ScWarningDlg.tsx apps/office/src/sc/browser/presentation/useMessageActions.ts apps/office/src/sc/browser/presentation/calc-conditional-format.test.tsx apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-quick-sort.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/dbgui/ScSortWarningDlg.tsx apps/office/src/sc/browser/presentation/condformat/ScCondFormatOverlapDlg.tsx apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/ScWarningDlg.tsx apps/office/src/sc/browser/presentation/useMessageActions.ts apps/office/src/sc/browser/presentation/calc-conditional-format.test.tsx apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-quick-sort.test.tsx
    Result: pass. 78 tests across eight files. Reran all 25 quick sort tests after adding Alt+E while focused on Current. Ten Chrome scenarios passed. A separate screenshot replay of the sort test confirmed the main message and all three actions remain visible above a scrollable tip. The first lint pass identified missing JSDoc, corrected before rerun.
    Evidence: pinned sortwarning.ui, dbgui/sortdlg.cxx, view/cellsh2.cxx and cellsh1.cxx, vcl/source/window/dialog.cxx and dlgctrl.cxx. Pinned sources compared without native execution.
    Scope: Connected sort and conditional format questions and shared Escape dispatch. Temporary Chrome config and screenshot-only spec copy removed.
id_source: "generated"
---
## Summary

Align Calc sort and conditional format range warnings with upstream

Audit existing Calc sort selection and conditional formatting overlap dialogs against pinned resources. Correct modal presentation and keyboard response routing and cover outcomes.

## Scope

- In scope: Audit existing Calc sort selection and conditional formatting overlap dialogs against pinned resources. Correct modal presentation and keyboard response routing and cover outcomes.
- Out of scope: unrelated refactors not required for "Align Calc sort and conditional format range warnings with upstream".

## Plan

1. CODER compare sort and overlap choices to resource definitions. 2. Apply Calc modal styles, keyboard routing, focused response and held key cancellation, retaining all existing output routes. 3. Exercise range outcomes and keyboard behavior in targeted component and browser tests and run static checks.

## Verify Steps

Compare pinned sortwarning.ui and Calc slot sources. Run targeted sort and conditional format component tests, compact Chrome checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T06:19:07.206Z — VERIFY — ok

By: CODER

Note: Passed 78 targeted Calc tests, 10 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T06:19:06.526Z, excerpt_hash=sha256:7e9b3aa57675cd0c34558fb2404c3f9ee2c869c384537d3fe50bef14bcb72845

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300614-9MQTCP/blueprint/resolved-snapshot.json
- old_digest: 2feef815c0067c9f611964b84a4f6de59e2aec407059fca51579ca511b2db302
- current_digest: 2feef815c0067c9f611964b84a4f6de59e2aec407059fca51579ca511b2db302
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300614-9MQTCP

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300614-9MQTCP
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.9MQTCP.config.ts --project calc --workers=1 --timeout=30000 calc/dialog-surfaces.spec.ts -g "Calc sort range warning"
Result: failed before fix. At 320x260 actions were outside the viewport.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.9MQTCP.config.ts --project calc --workers=1 --timeout=30000 calc/dialog-surfaces.spec.ts -g "Calc sort range warning|Calc sheet question|Calc conditional formatting picker|Calc keeps Consolidate|Calc paste confirmation|Calc range picker keeps"
Command: node_modules/.bin/playwright test --config apps/office/playwright.9MQTCP.config.ts --project calc --workers=1 --timeout=30000 calc/dialog-surfaces.spec.ts --trace on -g "Calc sort range warning"
Command: node_modules/.bin/playwright test --config apps/office/playwright.9MQTCP.config.ts --project calc --workers=1 --timeout=30000 calc/range-9MQTCP.spec.ts -g "Calc sort range warning"
Command: cd apps/office && npm run test:calc -- calc-quick-sort.test calc-conditional-format.test calc-sheet-delete.test calc-scenarios.test calc-subtotals.test calc-duplicate-records.test calc-table-op.test calc-goal-seek.test --maxWorkers=2
Command: cd apps/office && npm run test:calc -- calc-quick-sort.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/dbgui/ScSortWarningDlg.tsx apps/office/src/sc/browser/presentation/condformat/ScCondFormatOverlapDlg.tsx apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/ScWarningDlg.tsx apps/office/src/sc/browser/presentation/useMessageActions.ts apps/office/src/sc/browser/presentation/calc-conditional-format.test.tsx apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-quick-sort.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/dbgui/ScSortWarningDlg.tsx apps/office/src/sc/browser/presentation/condformat/ScCondFormatOverlapDlg.tsx apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/ScWarningDlg.tsx apps/office/src/sc/browser/presentation/useMessageActions.ts apps/office/src/sc/browser/presentation/calc-conditional-format.test.tsx apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-quick-sort.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/dbgui/ScSortWarningDlg.tsx apps/office/src/sc/browser/presentation/condformat/ScCondFormatOverlapDlg.tsx apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/ScWarningDlg.tsx apps/office/src/sc/browser/presentation/useMessageActions.ts apps/office/src/sc/browser/presentation/calc-conditional-format.test.tsx apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-quick-sort.test.tsx
Result: pass. 78 tests across eight files. Reran all 25 quick sort tests after adding Alt+E while focused on Current. Ten Chrome scenarios passed. A separate screenshot replay of the sort test confirmed the main message and all three actions remain visible above a scrollable tip. The first lint pass identified missing JSDoc, corrected before rerun.
Evidence: pinned sortwarning.ui, dbgui/sortdlg.cxx, view/cellsh2.cxx and cellsh1.cxx, vcl/source/window/dialog.cxx and dlgctrl.cxx. Pinned sources compared without native execution.
Scope: Connected sort and conditional format questions and shared Escape dispatch. Temporary Chrome config and screenshot-only spec copy removed.
