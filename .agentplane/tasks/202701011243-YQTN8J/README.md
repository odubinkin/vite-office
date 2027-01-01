---
id: "202701011243-YQTN8J"
title: "Audit Calc Escape during grid and header gestures"
result_summary: "cancel pending Calc grid gestures before opening context menus"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2027-01-01T12:44:19.904Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T12:47:49.629Z"
  updated_by: "CODER"
  note: "Passed 65 targeted unit tests and 23 Chrome scenarios including both regressions, scoped TypeScript, ESLint, Prettier, diff and Vite build. Rechecked both menu cases after the final build."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T12:47:50.167Z"
  updated_by: "EVALUATOR"
  note: "cancel pending Calc grid gestures before opening context menus"
  evaluated_sha: "ce76ba16a54cb01d4ba60e526135d49f8b927b4b"
  blueprint_digest: "174b86f55e8baabfbd6848c923a7510c398ca3053b1b1a5627e1408ecf092aec"
  evidence_refs:
    - ".agentplane/tasks/202701011243-YQTN8J/README.md"
    - ".agentplane/tasks/202701011243-YQTN8J/quality/20270101-124750167-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011243-YQTN8J/quality/20270101-124750167-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011243-YQTN8J/quality/20270101-124750167-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011243-YQTN8J/blueprint/resolved-snapshot.json"
    - "ce76ba16a54cb01d4ba60e526135d49f8b927b4b"
  findings:
    - "Passed 65 targeted unit tests and 23 Chrome scenarios including both regressions, scoped TypeScript, ESLint, Prettier, diff and Vite build. Rechecked both menu cases after the final build."
commit:
  hash: "ce76ba16a54cb01d4ba60e526135d49f8b927b4b"
  message: "🐛 YQTN8J code: cancel pending Calc grid gestures before opening context menus"
comments:
  -
    author: "CODER"
    body: "Start: compare header context cancellation and Escape against native tracking and verify in Chromium."
  -
    author: "CODER"
    body: "Verified: Passed 65 targeted unit tests and 23 Chrome scenarios including both regressions, scoped TypeScript, ESLint, Prettier, diff and Vite build. Rechecked both menu cases after the final build."
events:
  -
    type: "status"
    at: "2027-01-01T12:44:20.259Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare header context cancellation and Escape against native tracking and verify in Chromium."
  -
    type: "verify"
    at: "2027-01-01T12:47:49.629Z"
    author: "CODER"
    state: "ok"
    note: "Passed 65 targeted unit tests and 23 Chrome scenarios including both regressions, scoped TypeScript, ESLint, Prettier, diff and Vite build. Rechecked both menu cases after the final build."
  -
    type: "status"
    at: "2027-01-01T12:48:57.839Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 65 targeted unit tests and 23 Chrome scenarios including both regressions, scoped TypeScript, ESLint, Prettier, diff and Vite build. Rechecked both menu cases after the final build."
doc_version: 3
doc_updated_at: "2027-01-01T12:48:57.842Z"
doc_updated_by: "CODER"
description: "Compare existing Calc pointer interactions against pinned upstream cancellation behavior and fix confirmed discrepancies with targeted tests."
sections:
  Summary: |-
    Audit Calc Escape during grid and header gestures

    Compare existing Calc pointer interactions against pinned upstream cancellation behavior and fix confirmed discrepancies with targeted tests.
  Scope: "Audit existing Calc grid and header gesture interruption including Escape and header context requests. Limit fixes to confirmed mismatches with native StopMarking and tracking. Exclude dialogs, file operations and new commands."
  Plan: "Trace native tracking cancellation and browser header menu ordering. Add regression coverage for overlapping header interaction, fix termination at the existing owner, check Escape and subsequent input with targeted tests only."
  Verify Steps: "Compare pinned gridwin.cxx and hdrcont.cxx. Reproduce header menu interruption in Chromium, verify Escape, release, selection and resizing with focused browser and unit cases. Check changed files with TypeScript, ESLint, Prettier and git diff, build office."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T12:47:49.629Z — VERIFY — ok

    By: CODER

    Note: Passed 65 targeted unit tests and 23 Chrome scenarios including both regressions, scoped TypeScript, ESLint, Prettier, diff and Vite build. Rechecked both menu cases after the final build.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T12:47:48.931Z, excerpt_hash=sha256:8ae029f6235ea75fc168224dd43f21477475f96f5944dd615e02fd22da4742da

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011243-YQTN8J/blueprint/resolved-snapshot.json
    - old_digest: 174b86f55e8baabfbd6848c923a7510c398ca3053b1b1a5627e1408ecf092aec
    - current_digest: 174b86f55e8baabfbd6848c923a7510c398ca3053b1b1a5627e1408ecf092aec
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011243-YQTN8J

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011243-YQTN8J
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
    Scope: ScGridWindow::Command and ScHeaderControl::Command stop marking before mouse context handling in pinned gridwin.cxx and hdrcont.cxx. Compared source, no native desktop run. Tested Calc gestures and shared tracking containment only.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.YQTN8J.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.YQTN8J.config.ts --project calc --workers=1 --timeout=30000 interrupted-tracking.spec.ts -g "header menu"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.YQTN8J.config.ts --project calc --workers=1 --timeout=30000 interrupted-tracking.spec.ts -g "cell menu"
    Result: fail before fix. Evidence: guide remained and column B changed from 85 to 123 pixels. Fill preview remained and B5 was no longer empty after release.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:shared -- use-window-tracking.test.tsx --maxWorkers=1 && npm run test:calc -- ScHeaderResizeHandle.test.tsx calc-auto-fill.test.tsx calc-pointer-selection.test.tsx calc-header-sizing.test.tsx calc-block-drag.test.tsx calc-page-break-drag.test.tsx calc-range-finder.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.YQTN8J.config.ts --project calc --workers=1 --timeout=30000 interrupted-tracking.spec.ts header-gestures.spec.ts auto-fill.spec.ts -g "interrupted-tracking|header-gestures|fill on Escape|fill with Enter|commits the displayed fill|stationary fill"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/vcl/browser/use-window-tracking.ts apps/office/src/vcl/browser/use-window-tracking.test.tsx apps/office/src/sc/browser/presentation/CalcCellContextMenu.tsx apps/office/e2e/calc/interrupted-tracking.spec.ts && node_modules/.bin/prettier --check apps/office/src/vcl/browser/use-window-tracking.ts apps/office/src/vcl/browser/use-window-tracking.test.tsx apps/office/src/sc/browser/presentation/CalcCellContextMenu.tsx apps/office/e2e/calc/interrupted-tracking.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/vcl/browser/use-window-tracking.ts apps/office/src/vcl/browser/use-window-tracking.test.tsx apps/office/src/sc/browser/presentation/CalcCellContextMenu.tsx apps/office/e2e/calc/interrupted-tracking.spec.ts
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.YQTN8J.config.ts --project calc --workers=1 --timeout=30000 interrupted-tracking.spec.ts -g "header menu|cell menu"
    Result: pass. Evidence: 3 shared and 62 Calc unit tests, 23 Chrome scenarios, 2 Chrome repeats after final TypeScript narrowing, clean scoped diagnostics and formatting. Vite build succeeded with chunk size warning. Removed temporary config.
id_source: "generated"
---
## Summary

Audit Calc Escape during grid and header gestures

Compare existing Calc pointer interactions against pinned upstream cancellation behavior and fix confirmed discrepancies with targeted tests.

## Scope

Audit existing Calc grid and header gesture interruption including Escape and header context requests. Limit fixes to confirmed mismatches with native StopMarking and tracking. Exclude dialogs, file operations and new commands.

## Plan

Trace native tracking cancellation and browser header menu ordering. Add regression coverage for overlapping header interaction, fix termination at the existing owner, check Escape and subsequent input with targeted tests only.

## Verify Steps

Compare pinned gridwin.cxx and hdrcont.cxx. Reproduce header menu interruption in Chromium, verify Escape, release, selection and resizing with focused browser and unit cases. Check changed files with TypeScript, ESLint, Prettier and git diff, build office.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T12:47:49.629Z — VERIFY — ok

By: CODER

Note: Passed 65 targeted unit tests and 23 Chrome scenarios including both regressions, scoped TypeScript, ESLint, Prettier, diff and Vite build. Rechecked both menu cases after the final build.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T12:47:48.931Z, excerpt_hash=sha256:8ae029f6235ea75fc168224dd43f21477475f96f5944dd615e02fd22da4742da

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011243-YQTN8J/blueprint/resolved-snapshot.json
- old_digest: 174b86f55e8baabfbd6848c923a7510c398ca3053b1b1a5627e1408ecf092aec
- current_digest: 174b86f55e8baabfbd6848c923a7510c398ca3053b1b1a5627e1408ecf092aec
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011243-YQTN8J

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011243-YQTN8J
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

Scope: ScGridWindow::Command and ScHeaderControl::Command stop marking before mouse context handling in pinned gridwin.cxx and hdrcont.cxx. Compared source, no native desktop run. Tested Calc gestures and shared tracking containment only.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.YQTN8J.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.YQTN8J.config.ts --project calc --workers=1 --timeout=30000 interrupted-tracking.spec.ts -g "header menu"
Command: node_modules/.bin/playwright test --config apps/office/playwright.YQTN8J.config.ts --project calc --workers=1 --timeout=30000 interrupted-tracking.spec.ts -g "cell menu"
Result: fail before fix. Evidence: guide remained and column B changed from 85 to 123 pixels. Fill preview remained and B5 was no longer empty after release.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:shared -- use-window-tracking.test.tsx --maxWorkers=1 && npm run test:calc -- ScHeaderResizeHandle.test.tsx calc-auto-fill.test.tsx calc-pointer-selection.test.tsx calc-header-sizing.test.tsx calc-block-drag.test.tsx calc-page-break-drag.test.tsx calc-range-finder.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.YQTN8J.config.ts --project calc --workers=1 --timeout=30000 interrupted-tracking.spec.ts header-gestures.spec.ts auto-fill.spec.ts -g "interrupted-tracking|header-gestures|fill on Escape|fill with Enter|commits the displayed fill|stationary fill"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/vcl/browser/use-window-tracking.ts apps/office/src/vcl/browser/use-window-tracking.test.tsx apps/office/src/sc/browser/presentation/CalcCellContextMenu.tsx apps/office/e2e/calc/interrupted-tracking.spec.ts && node_modules/.bin/prettier --check apps/office/src/vcl/browser/use-window-tracking.ts apps/office/src/vcl/browser/use-window-tracking.test.tsx apps/office/src/sc/browser/presentation/CalcCellContextMenu.tsx apps/office/e2e/calc/interrupted-tracking.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/vcl/browser/use-window-tracking.ts apps/office/src/vcl/browser/use-window-tracking.test.tsx apps/office/src/sc/browser/presentation/CalcCellContextMenu.tsx apps/office/e2e/calc/interrupted-tracking.spec.ts
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.YQTN8J.config.ts --project calc --workers=1 --timeout=30000 interrupted-tracking.spec.ts -g "header menu|cell menu"
Result: pass. Evidence: 3 shared and 62 Calc unit tests, 23 Chrome scenarios, 2 Chrome repeats after final TypeScript narrowing, clean scoped diagnostics and formatting. Vite build succeeded with chunk size warning. Removed temporary config.
