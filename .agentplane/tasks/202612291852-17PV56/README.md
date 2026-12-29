---
id: "202612291852-17PV56"
title: "Match shared number format code editing and error handling"
result_summary: "Respect number format syntax offsets and preserve other Calc tab edits"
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
  updated_at: "2026-12-29T18:53:13.925Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T18:54:49.324Z"
  updated_by: "CODER"
  note: "Passed 21 targeted shared, Calc and Writer tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T18:54:49.835Z"
  updated_by: "EVALUATOR"
  note: "Respect number format syntax offsets and preserve other Calc tab edits"
  evaluated_sha: "42f426ff7a058e5868e4dd0b96553dc6a0abd440"
  blueprint_digest: "51b6f977356e720480937d85c548d345b30b53a15b1f966fdc0e521795ca6f44"
  evidence_refs:
    - ".agentplane/tasks/202612291852-17PV56/README.md"
    - ".agentplane/tasks/202612291852-17PV56/quality/20261229-185449835-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291852-17PV56/quality/20261229-185449835-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291852-17PV56/quality/20261229-185449835-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291852-17PV56/blueprint/resolved-snapshot.json"
    - "42f426ff7a058e5868e4dd0b96553dc6a0abd440"
  findings:
    - "Passed 21 targeted shared, Calc and Writer tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "42f426ff7a058e5868e4dd0b96553dc6a0abd440"
  message: "🐛 17PV56 code: Respect number format syntax offsets and preserve other Calc tab edits"
comments:
  -
    author: "CODER"
    body: "Start: Forward native syntax positions to the shared editor. Preserve unrelated Calc changes when a malformed number format is ignored. Verify Add, correction, OK and cancellation in the connected dialogs."
  -
    author: "CODER"
    body: "Verified: Passed 21 targeted shared, Calc and Writer tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T18:53:14.285Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Forward native syntax positions to the shared editor. Preserve unrelated Calc changes when a malformed number format is ignored. Verify Add, correction, OK and cancellation in the connected dialogs."
  -
    type: "verify"
    at: "2026-12-29T18:54:49.324Z"
    author: "CODER"
    state: "ok"
    note: "Passed 21 targeted shared, Calc and Writer tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T18:55:54.286Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 21 targeted shared, Calc and Writer tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T18:55:54.286Z"
doc_updated_by: "CODER"
description: "Compare connected Writer and Calc Numbers page editing, Add and acceptance with pinned CUI. Fix confirmed interaction mismatches and add focused regression checks."
sections:
  Summary: |-
    Match shared number format code editing and error handling

    Compare connected Writer and Calc Numbers page editing, Add and acceptance with pinned CUI. Fix confirmed interaction mismatches and add focused regression checks.
  Scope: |-
    - In scope: Compare connected Writer and Calc Numbers page editing, Add and acceptance with pinned CUI. Fix confirmed interaction mismatches and add focused regression checks.
    - Out of scope: unrelated refactors not required for "Match shared number format code editing and error handling".
  Plan: "Forward native syntax positions to the shared editor. Preserve unrelated Calc changes when a malformed number format is ignored. Verify Add, correction, OK and cancellation in the connected dialogs."
  Verify Steps: "Compare pinned AddFormat and FillItemSet paths. Verify syntax error selection and preservation of unrelated formats in targeted Calc and Writer tests and Chrome. Run scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T18:54:49.324Z — VERIFY — ok

    By: CODER

    Note: Passed 21 targeted shared, Calc and Writer tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T18:54:48.685Z, excerpt_hash=sha256:084846eeccfa043d9108569a0b106c057d82b5305b263cf7bffdc1842219e0a4

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291852-17PV56/blueprint/resolved-snapshot.json
    - old_digest: 51b6f977356e720480937d85c548d345b30b53a15b1f966fdc0e521795ca6f44
    - current_digest: 51b6f977356e720480937d85c548d345b30b53a15b1f966fdc0e521795ca6f44
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291852-17PV56

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291852-17PV56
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
    Command: cd apps/office && npm run test:shared -- numfmtsh.test.ts --maxWorkers=1 && npm run test:calc -- calc-format-cells.test.tsx -t "Numbers|spell-out|scientific|native Add|number format syntax|mixed untouched" --maxWorkers=1 --testTimeout=120000 && npm run test:writer -- WriterTableNumberFormatDialog.test.tsx WriterDocInfoPage.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.17PV56.config.ts --workers=1 writer-native-table-tab.spec.ts calc/cell-text-fit.spec.ts --timeout=35000 -g "number format gallery|number format syntax|red negative number"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-native-table-tab.spec.ts apps/office/src/cui/browser/tabpages/NumberFormatTabPage.tsx apps/office/src/sc/browser/presentation/attrdlg/ScAttrDlg.tsx apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx apps/office/src/svx/source/items/numfmtsh.test.ts apps/office/src/svx/source/items/numfmtsh.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-native-table-tab.spec.ts apps/office/src/cui/browser/tabpages/NumberFormatTabPage.tsx apps/office/src/sc/browser/presentation/attrdlg/ScAttrDlg.tsx apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx apps/office/src/svx/source/items/numfmtsh.test.ts apps/office/src/svx/source/items/numfmtsh.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-native-table-tab.spec.ts apps/office/src/cui/browser/tabpages/NumberFormatTabPage.tsx apps/office/src/sc/browser/presentation/attrdlg/ScAttrDlg.tsx apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx apps/office/src/svx/source/items/numfmtsh.test.ts apps/office/src/svx/source/items/numfmtsh.ts
    Result: pass
    Evidence: Compared pinned svx/source/items/numfmtsh.cxx AddFormat and cui/source/tabpages/numfmt.cxx Click_Impl, FillItemSet and DeactivatePage. Before correction Chrome selected the whole rejected code and Calc blocked unrelated formatting. Confirmed native offset 5, replacement of only the invalid suffix and formatting -42.00 in Writer. Calc preserved the previous number format and applied text wrapping. Temporary installed Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
    Scope: Shared format code error selection and Calc acceptance with an invalid draft. Calc unit checks filtered to number format cases.
id_source: "generated"
---
## Summary

Match shared number format code editing and error handling

Compare connected Writer and Calc Numbers page editing, Add and acceptance with pinned CUI. Fix confirmed interaction mismatches and add focused regression checks.

## Scope

- In scope: Compare connected Writer and Calc Numbers page editing, Add and acceptance with pinned CUI. Fix confirmed interaction mismatches and add focused regression checks.
- Out of scope: unrelated refactors not required for "Match shared number format code editing and error handling".

## Plan

Forward native syntax positions to the shared editor. Preserve unrelated Calc changes when a malformed number format is ignored. Verify Add, correction, OK and cancellation in the connected dialogs.

## Verify Steps

Compare pinned AddFormat and FillItemSet paths. Verify syntax error selection and preservation of unrelated formats in targeted Calc and Writer tests and Chrome. Run scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T18:54:49.324Z — VERIFY — ok

By: CODER

Note: Passed 21 targeted shared, Calc and Writer tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T18:54:48.685Z, excerpt_hash=sha256:084846eeccfa043d9108569a0b106c057d82b5305b263cf7bffdc1842219e0a4

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291852-17PV56/blueprint/resolved-snapshot.json
- old_digest: 51b6f977356e720480937d85c548d345b30b53a15b1f966fdc0e521795ca6f44
- current_digest: 51b6f977356e720480937d85c548d345b30b53a15b1f966fdc0e521795ca6f44
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291852-17PV56

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291852-17PV56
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
Command: cd apps/office && npm run test:shared -- numfmtsh.test.ts --maxWorkers=1 && npm run test:calc -- calc-format-cells.test.tsx -t "Numbers|spell-out|scientific|native Add|number format syntax|mixed untouched" --maxWorkers=1 --testTimeout=120000 && npm run test:writer -- WriterTableNumberFormatDialog.test.tsx WriterDocInfoPage.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.17PV56.config.ts --workers=1 writer-native-table-tab.spec.ts calc/cell-text-fit.spec.ts --timeout=35000 -g "number format gallery|number format syntax|red negative number"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-native-table-tab.spec.ts apps/office/src/cui/browser/tabpages/NumberFormatTabPage.tsx apps/office/src/sc/browser/presentation/attrdlg/ScAttrDlg.tsx apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx apps/office/src/svx/source/items/numfmtsh.test.ts apps/office/src/svx/source/items/numfmtsh.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-native-table-tab.spec.ts apps/office/src/cui/browser/tabpages/NumberFormatTabPage.tsx apps/office/src/sc/browser/presentation/attrdlg/ScAttrDlg.tsx apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx apps/office/src/svx/source/items/numfmtsh.test.ts apps/office/src/svx/source/items/numfmtsh.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-native-table-tab.spec.ts apps/office/src/cui/browser/tabpages/NumberFormatTabPage.tsx apps/office/src/sc/browser/presentation/attrdlg/ScAttrDlg.tsx apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx apps/office/src/svx/source/items/numfmtsh.test.ts apps/office/src/svx/source/items/numfmtsh.ts
Result: pass
Evidence: Compared pinned svx/source/items/numfmtsh.cxx AddFormat and cui/source/tabpages/numfmt.cxx Click_Impl, FillItemSet and DeactivatePage. Before correction Chrome selected the whole rejected code and Calc blocked unrelated formatting. Confirmed native offset 5, replacement of only the invalid suffix and formatting -42.00 in Writer. Calc preserved the previous number format and applied text wrapping. Temporary installed Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
Scope: Shared format code error selection and Calc acceptance with an invalid draft. Calc unit checks filtered to number format cases.
