---
id: "202612291740-GVFRXR"
title: "Align worksheet corner behavior across Calc reference dialogs"
result_summary: "Preserve Calc dialog references at the sheet corner and expand header ranges"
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
  updated_at: "2026-12-29T17:40:27.535Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T17:43:49.736Z"
  updated_by: "CODER"
  note: "Passed 30 targeted Calc tests, 8 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T17:43:50.297Z"
  updated_by: "EVALUATOR"
  note: "Preserve Calc dialog references at the sheet corner and expand header ranges"
  evaluated_sha: "5b4d406168db51467aa0ecde15010d66140367b4"
  blueprint_digest: "d08216250fe031f6eb711de543df767fe60c5146919af7504d96b8fd59485ec1"
  evidence_refs:
    - ".agentplane/tasks/202612291740-GVFRXR/README.md"
    - ".agentplane/tasks/202612291740-GVFRXR/quality/20261229-174350297-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291740-GVFRXR/quality/20261229-174350297-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291740-GVFRXR/quality/20261229-174350297-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291740-GVFRXR/blueprint/resolved-snapshot.json"
    - "5b4d406168db51467aa0ecde15010d66140367b4"
  findings:
    - "Passed 30 targeted Calc tests, 8 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "5b4d406168db51467aa0ecde15010d66140367b4"
  message: "🐛 GVFRXR code: Preserve Calc dialog references at the sheet corner and expand header ranges"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct sheet corner handling for existing Calc reference dialogs."
  -
    author: "CODER"
    body: "Verified: Passed 30 targeted Calc tests, 8 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T17:40:27.898Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct sheet corner handling for existing Calc reference dialogs."
  -
    type: "verify"
    at: "2026-12-29T17:43:49.736Z"
    author: "CODER"
    state: "ok"
    note: "Passed 30 targeted Calc tests, 8 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T17:44:56.178Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 30 targeted Calc tests, 8 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T17:44:56.179Z"
doc_updated_by: "CODER"
description: "Audit existing Calc sheet reference inputs and match upstream header and sheet corner behavior while preserving normal selections."
sections:
  Summary: |-
    Align worksheet corner behavior across Calc reference dialogs

    Audit existing Calc sheet reference inputs and match upstream header and sheet corner behavior while preserving normal selections.
  Scope: |-
    - In scope: Audit existing Calc sheet reference inputs and match upstream header and sheet corner behavior while preserving normal selections.
    - Out of scope: unrelated refactors not required for "Align worksheet corner behavior across Calc reference dialogs".
  Plan: "Compare header gestures to pinned Calc, reproduce discrepancies in targeted tests, fix existing dialog reference routing, run targeted checks and close."
  Verify Steps: |-
    1. Compare header and corner actions with pinned Calc grid source.
    2. Run targeted Calc reference and header tests including a sheet corner regression.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T17:43:49.736Z — VERIFY — ok

    By: CODER

    Note: Passed 30 targeted Calc tests, 8 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T17:43:49.033Z, excerpt_hash=sha256:3977b902ef4d24ce9c3fadb620013cdb868188b23011ade0cb707152d7df48ff

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291740-GVFRXR/blueprint/resolved-snapshot.json
    - old_digest: d08216250fe031f6eb711de543df767fe60c5146919af7504d96b8fd59485ec1
    - current_digest: d08216250fe031f6eb711de543df767fe60c5146919af7504d96b8fd59485ec1
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291740-GVFRXR

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291740-GVFRXR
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
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-function-wizard calc-show-changes calc-pointer-selection calc-print-areas calc-descriptive-statistics --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.GVFRXR.config.ts --workers=1 --project=calc dialog-surfaces.spec.ts header-gestures.spec.ts --timeout=60000 -g "corner|print range picker|range picker keeps the worksheet|extends and toggles whole|filter reference"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/use-statistics-reference-input.ts apps/office/src/sc/browser/presentation/calc-function-wizard.test.tsx apps/office/src/sc/browser/presentation/calc-show-changes.test.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScHighlightChgDlg.tsx apps/office/src/sc/browser/presentation/reference-range.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/use-statistics-reference-input.ts apps/office/src/sc/browser/presentation/calc-function-wizard.test.tsx apps/office/src/sc/browser/presentation/calc-show-changes.test.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScHighlightChgDlg.tsx apps/office/src/sc/browser/presentation/reference-range.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/use-statistics-reference-input.ts apps/office/src/sc/browser/presentation/calc-function-wizard.test.tsx apps/office/src/sc/browser/presentation/calc-show-changes.test.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScHighlightChgDlg.tsx apps/office/src/sc/browser/presentation/reference-range.ts
    Result: pass
    Evidence: Compared pinned ScCornerButton, ScHeaderControl and SetReference in formula.cxx and highred.cxx. Chrome reproduced a whole sheet replacing B2 in print ranges. Mounted tests showed A2 and B1 alone for wizard rows and change filter columns before correction. Verified preservation of the current print range and focus, ordinary select all, formula input and both axis extents. Replaced unsupported regex in value assertion with exact workbook reference. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
    Scope: Existing Calc grid corner and reference inputs for Function Wizard, Show Changes and statistics.
id_source: "generated"
---
## Summary

Align worksheet corner behavior across Calc reference dialogs

Audit existing Calc sheet reference inputs and match upstream header and sheet corner behavior while preserving normal selections.

## Scope

- In scope: Audit existing Calc sheet reference inputs and match upstream header and sheet corner behavior while preserving normal selections.
- Out of scope: unrelated refactors not required for "Align worksheet corner behavior across Calc reference dialogs".

## Plan

Compare header gestures to pinned Calc, reproduce discrepancies in targeted tests, fix existing dialog reference routing, run targeted checks and close.

## Verify Steps

1. Compare header and corner actions with pinned Calc grid source.
2. Run targeted Calc reference and header tests including a sheet corner regression.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T17:43:49.736Z — VERIFY — ok

By: CODER

Note: Passed 30 targeted Calc tests, 8 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T17:43:49.033Z, excerpt_hash=sha256:3977b902ef4d24ce9c3fadb620013cdb868188b23011ade0cb707152d7df48ff

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291740-GVFRXR/blueprint/resolved-snapshot.json
- old_digest: d08216250fe031f6eb711de543df767fe60c5146919af7504d96b8fd59485ec1
- current_digest: d08216250fe031f6eb711de543df767fe60c5146919af7504d96b8fd59485ec1
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291740-GVFRXR

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291740-GVFRXR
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

Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-function-wizard calc-show-changes calc-pointer-selection calc-print-areas calc-descriptive-statistics --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.GVFRXR.config.ts --workers=1 --project=calc dialog-surfaces.spec.ts header-gestures.spec.ts --timeout=60000 -g "corner|print range picker|range picker keeps the worksheet|extends and toggles whole|filter reference"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/use-statistics-reference-input.ts apps/office/src/sc/browser/presentation/calc-function-wizard.test.tsx apps/office/src/sc/browser/presentation/calc-show-changes.test.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScHighlightChgDlg.tsx apps/office/src/sc/browser/presentation/reference-range.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/use-statistics-reference-input.ts apps/office/src/sc/browser/presentation/calc-function-wizard.test.tsx apps/office/src/sc/browser/presentation/calc-show-changes.test.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScHighlightChgDlg.tsx apps/office/src/sc/browser/presentation/reference-range.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/use-statistics-reference-input.ts apps/office/src/sc/browser/presentation/calc-function-wizard.test.tsx apps/office/src/sc/browser/presentation/calc-show-changes.test.tsx apps/office/src/sc/browser/presentation/formdlg/ScFormulaDialog.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScHighlightChgDlg.tsx apps/office/src/sc/browser/presentation/reference-range.ts
Result: pass
Evidence: Compared pinned ScCornerButton, ScHeaderControl and SetReference in formula.cxx and highred.cxx. Chrome reproduced a whole sheet replacing B2 in print ranges. Mounted tests showed A2 and B1 alone for wizard rows and change filter columns before correction. Verified preservation of the current print range and focus, ordinary select all, formula input and both axis extents. Replaced unsupported regex in value assertion with exact workbook reference. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
Scope: Existing Calc grid corner and reference inputs for Function Wizard, Show Changes and statistics.
