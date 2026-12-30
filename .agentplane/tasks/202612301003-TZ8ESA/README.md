---
id: "202612301003-TZ8ESA"
title: "Align border padding and shadow distance controls with CUI"
result_summary: "Align border distance units and synchronize Calc margins before rounding"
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
  updated_at: "2026-12-30T10:04:20.721Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T10:10:03.041Z"
  updated_by: "CODER"
  note: "Passed 115 focused tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T10:10:03.583Z"
  updated_by: "EVALUATOR"
  note: "Align border distance units and synchronize Calc margins before rounding"
  evaluated_sha: "93186854ee4aced6c53eaf3be792adf3d8b70dd2"
  blueprint_digest: "2807f43bc98c27a83ba547165c681c63a221f560acc53ea3ad74fdc608612e0a"
  evidence_refs:
    - ".agentplane/tasks/202612301003-TZ8ESA/README.md"
    - ".agentplane/tasks/202612301003-TZ8ESA/quality/20261230-101003583-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612301003-TZ8ESA/quality/20261230-101003583-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612301003-TZ8ESA/quality/20261230-101003583-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612301003-TZ8ESA/blueprint/resolved-snapshot.json"
    - "93186854ee4aced6c53eaf3be792adf3d8b70dd2"
  findings:
    - "Passed 115 focused tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "93186854ee4aced6c53eaf3be792adf3d8b70dd2"
  message: "🐛 TZ8ESA code: Align border distance units and synchronize Calc margins before rounding"
comments:
  -
    author: "CODER"
    body: "Start: Check native border distance fields across units and applications."
  -
    author: "CODER"
    body: "Verified: Passed 115 focused tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T10:04:21.087Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check native border distance fields across units and applications."
  -
    type: "verify"
    at: "2026-12-30T10:10:03.041Z"
    author: "CODER"
    state: "ok"
    note: "Passed 115 focused tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T10:11:14.613Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 115 focused tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T10:11:14.614Z"
doc_updated_by: "CODER"
description: "Compare the existing distance fields, limits and synchronized editing in Writer and Calc border pages with upstream. Correct verified discrepancies and test round trips."
sections:
  Summary: |-
    Align border padding and shadow distance controls with CUI

    Compare the existing distance fields, limits and synchronized editing in Writer and Calc border pages with upstream. Correct verified discrepancies and test round trips.
  Scope: |-
    - In scope: Compare the existing distance fields, limits and synchronized editing in Writer and Calc border pages with upstream. Correct verified discrepancies and test round trips.
    - Out of scope: unrelated refactors not required for "Align border padding and shadow distance controls with CUI".
  Plan: "Compare CUI distance units, precision and limits. Correct existing padding and shadow inputs in both applications and verify synchronization, edited and unchanged values."
  Verify Steps: "Compare pinned CUI and SVTools sources. Run targeted shared, Writer and Calc border tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T10:10:03.041Z — VERIFY — ok

    By: CODER

    Note: Passed 115 focused tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T10:10:02.164Z, excerpt_hash=sha256:f0dc57d38f4f2794f154e13584ac370b2b6aff8a82c9130f31fa19425bc85348

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612301003-TZ8ESA/blueprint/resolved-snapshot.json
    - old_digest: 2807f43bc98c27a83ba547165c681c63a221f560acc53ea3ad74fdc608612e0a
    - current_digest: 2807f43bc98c27a83ba547165c681c63a221f560acc53ea3ad74fdc608612e0a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612301003-TZ8ESA

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612301003-TZ8ESA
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
    Compared pinned cui/uiconfig/ui/borderpage.ui adjustments 2 through 6, cui/source/tabpages/border.cxx (margin mode, lcl_SetDecimalDigitsTo1, ModifyDistanceHdl_Impl and ShadowControlsWrapper), svtools/source/misc/unitconv.cxx and vcl/source/weld/MetricSpinButton.cxx. Source comparison without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.TZ8ESA.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.TZ8ESA.config.ts --project writer calc --workers=1 --timeout=120000 writer-page-borders.spec.ts calc/cell-text-fit.spec.ts -g "Writer Page Style paints|shadow position"
    Result: failed before fix. Writer accepted a zero shadow distance. Calc used inch units instead of points.
    Command: cd apps/office && npm run test:calc -- calc-format-cells.test.tsx -t 'synchronized millimetre' --maxWorkers=1 --testTimeout=120000
    Result: first metric run reproduced 0.49 mm for a linked field after entering 0.50 mm. Passed after preserving normalized edits until item conversion.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.TZ8ESA.config.ts --project writer calc --workers=1 --timeout=120000 writer-page-borders.spec.ts calc/cell-text-fit.spec.ts writer-paragraph-borders.spec.ts writer-native-border-page.spec.ts writer-frame-properties.spec.ts writer-table-border-common-state.spec.ts writer-native-collapsing-borders.spec.ts -g "native common border input|Calc custom border thickness|native coupled border|native empty-hit|Calc border preview|native six-line|Writer applies real paragraph borders|border preset images|frame.*borders|Writer Page Style paints|shadow position"
    Command: cd apps/office && npm run test:shared -- MetricSpinButton.test native-border-page.test.ts --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:writer -- native-border-page.test native-collapsing-table-borders.test --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:calc -- calc-borders.test.tsx calc-format-cells.test.tsx calc-page-style.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/cui/source/tabpages/border.ts apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sc/browser/presentation/attrdlg/CellBordersTabPage.tsx apps/office/src/sw/browser/presentation/WriterFrameBorderPage.tsx apps/office/src/sw/browser/presentation/native-border-page.test.tsx apps/office/e2e/writer-page-borders.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/cui/source/tabpages/border.ts apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sc/browser/presentation/attrdlg/CellBordersTabPage.tsx apps/office/src/sw/browser/presentation/WriterFrameBorderPage.tsx apps/office/src/sw/browser/presentation/native-border-page.test.tsx apps/office/e2e/writer-page-borders.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/cui/source/tabpages/border.ts apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sc/browser/presentation/attrdlg/CellBordersTabPage.tsx apps/office/src/sw/browser/presentation/WriterFrameBorderPage.tsx apps/office/src/sw/browser/presentation/native-border-page.test.tsx apps/office/e2e/writer-page-borders.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx
    Result: passed. Checked synchronized margins, mixed cells, arrow steps, shadow bounds, persistence after reopen and history. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Align border padding and shadow distance controls with CUI

Compare the existing distance fields, limits and synchronized editing in Writer and Calc border pages with upstream. Correct verified discrepancies and test round trips.

## Scope

- In scope: Compare the existing distance fields, limits and synchronized editing in Writer and Calc border pages with upstream. Correct verified discrepancies and test round trips.
- Out of scope: unrelated refactors not required for "Align border padding and shadow distance controls with CUI".

## Plan

Compare CUI distance units, precision and limits. Correct existing padding and shadow inputs in both applications and verify synchronization, edited and unchanged values.

## Verify Steps

Compare pinned CUI and SVTools sources. Run targeted shared, Writer and Calc border tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T10:10:03.041Z — VERIFY — ok

By: CODER

Note: Passed 115 focused tests and 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T10:10:02.164Z, excerpt_hash=sha256:f0dc57d38f4f2794f154e13584ac370b2b6aff8a82c9130f31fa19425bc85348

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612301003-TZ8ESA/blueprint/resolved-snapshot.json
- old_digest: 2807f43bc98c27a83ba547165c681c63a221f560acc53ea3ad74fdc608612e0a
- current_digest: 2807f43bc98c27a83ba547165c681c63a221f560acc53ea3ad74fdc608612e0a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612301003-TZ8ESA

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612301003-TZ8ESA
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

Compared pinned cui/uiconfig/ui/borderpage.ui adjustments 2 through 6, cui/source/tabpages/border.cxx (margin mode, lcl_SetDecimalDigitsTo1, ModifyDistanceHdl_Impl and ShadowControlsWrapper), svtools/source/misc/unitconv.cxx and vcl/source/weld/MetricSpinButton.cxx. Source comparison without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.TZ8ESA.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.TZ8ESA.config.ts --project writer calc --workers=1 --timeout=120000 writer-page-borders.spec.ts calc/cell-text-fit.spec.ts -g "Writer Page Style paints|shadow position"
Result: failed before fix. Writer accepted a zero shadow distance. Calc used inch units instead of points.
Command: cd apps/office && npm run test:calc -- calc-format-cells.test.tsx -t 'synchronized millimetre' --maxWorkers=1 --testTimeout=120000
Result: first metric run reproduced 0.49 mm for a linked field after entering 0.50 mm. Passed after preserving normalized edits until item conversion.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.TZ8ESA.config.ts --project writer calc --workers=1 --timeout=120000 writer-page-borders.spec.ts calc/cell-text-fit.spec.ts writer-paragraph-borders.spec.ts writer-native-border-page.spec.ts writer-frame-properties.spec.ts writer-table-border-common-state.spec.ts writer-native-collapsing-borders.spec.ts -g "native common border input|Calc custom border thickness|native coupled border|native empty-hit|Calc border preview|native six-line|Writer applies real paragraph borders|border preset images|frame.*borders|Writer Page Style paints|shadow position"
Command: cd apps/office && npm run test:shared -- MetricSpinButton.test native-border-page.test.ts --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:writer -- native-border-page.test native-collapsing-table-borders.test --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:calc -- calc-borders.test.tsx calc-format-cells.test.tsx calc-page-style.test.tsx --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/cui/source/tabpages/border.ts apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sc/browser/presentation/attrdlg/CellBordersTabPage.tsx apps/office/src/sw/browser/presentation/WriterFrameBorderPage.tsx apps/office/src/sw/browser/presentation/native-border-page.test.tsx apps/office/e2e/writer-page-borders.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/cui/source/tabpages/border.ts apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sc/browser/presentation/attrdlg/CellBordersTabPage.tsx apps/office/src/sw/browser/presentation/WriterFrameBorderPage.tsx apps/office/src/sw/browser/presentation/native-border-page.test.tsx apps/office/e2e/writer-page-borders.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/cui/source/tabpages/border.ts apps/office/src/cui/browser/tabpages/BorderTabPage.tsx apps/office/src/sc/browser/presentation/attrdlg/CellBordersTabPage.tsx apps/office/src/sw/browser/presentation/WriterFrameBorderPage.tsx apps/office/src/sw/browser/presentation/native-border-page.test.tsx apps/office/e2e/writer-page-borders.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts apps/office/src/sc/browser/presentation/calc-format-cells.test.tsx
Result: passed. Checked synchronized margins, mixed cells, arrow steps, shadow bounds, persistence after reopen and history. Temporary Chrome config removed.
