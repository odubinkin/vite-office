---
id: "202612291320-Y90V8E"
title: "Audit remaining office dialog surfaces and compact layouts"
result_summary: "Keep Writer review and word count panels and Calc Consolidate usable on compact screens"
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
  updated_at: "2026-12-29T13:20:16.622Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T13:25:56.753Z"
  updated_by: "CODER"
  note: "Passed 24 targeted component tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T13:25:57.261Z"
  updated_by: "EVALUATOR"
  note: "Keep Writer review and word count panels and Calc Consolidate usable on compact screens"
  evaluated_sha: "df7452f7238e183efa3f671ed107316d80564147"
  blueprint_digest: "6d23911f392da5089aef43f146c566b01600fca6d0a288511acdf55fa62b9152"
  evidence_refs:
    - ".agentplane/tasks/202612291320-Y90V8E/README.md"
    - ".agentplane/tasks/202612291320-Y90V8E/quality/20261229-132557261-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291320-Y90V8E/quality/20261229-132557261-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291320-Y90V8E/quality/20261229-132557261-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291320-Y90V8E/blueprint/resolved-snapshot.json"
    - "df7452f7238e183efa3f671ed107316d80564147"
  findings:
    - "Passed 24 targeted component tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "df7452f7238e183efa3f671ed107316d80564147"
  message: "🐛 Y90V8E code: Keep Writer review and word count panels and Calc Consolidate usable on compact screens"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct existing office dialog layout issues."
  -
    author: "CODER"
    body: "Verified: Passed 24 targeted component tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T13:20:16.983Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct existing office dialog layout issues."
  -
    type: "verify"
    at: "2026-12-29T13:25:56.753Z"
    author: "CODER"
    state: "ok"
    note: "Passed 24 targeted component tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T13:27:05.409Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 24 targeted component tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T13:27:05.410Z"
doc_updated_by: "CODER"
description: "Inspect existing Calc and Writer dialog styling, reproduce clipping or transparency in browser, fix confirmed problems and add targeted coverage."
sections:
  Summary: |-
    Audit remaining office dialog surfaces and compact layouts

    Inspect existing Calc and Writer dialog styling, reproduce clipping or transparency in browser, fix confirmed problems and add targeted coverage.
  Scope: |-
    - In scope: Inspect existing Calc and Writer dialog styling, reproduce clipping or transparency in browser, fix confirmed problems and add targeted coverage.
    - Out of scope: unrelated refactors not required for "Audit remaining office dialog surfaces and compact layouts".
  Plan: "Compare Calc and Writer dialog layouts to shared app styles, reproduce discrepancies in targeted tests, fix existing dialog surfaces and compact layout, run targeted checks and close."
  Verify Steps: |-
    1. Compare existing dialog surfaces and layout rules with shared office styles.
    2. Run targeted browser tests including compact dialog geometry.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T13:25:56.753Z — VERIFY — ok

    By: CODER

    Note: Passed 24 targeted component tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T13:25:56.124Z, excerpt_hash=sha256:414a6d99dd08ce22abae02c6fbda13641622fb0bda8e5dd6471fc804ace998a4

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291320-Y90V8E/blueprint/resolved-snapshot.json
    - old_digest: 6d23911f392da5089aef43f146c566b01600fca6d0a288511acdf55fa62b9152
    - current_digest: 6d23911f392da5089aef43f146c566b01600fca6d0a288511acdf55fa62b9152
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291320-Y90V8E

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291320-Y90V8E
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
    Command: cd apps/office && npm run test:writer -- WriterWordCount WriterManageChangesDialog --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:calc -- calc-consolidation --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.Y90V8E.config.ts --workers=1 --project=calc calc/dialog-surfaces.spec.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.Y90V8E.config.ts --workers=1 --project=writer writer-modeless-layout.spec.ts writer-status-bar.spec.ts -g "compact screens|activates the words"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScConsolidateDlg.tsx apps/office/src/sw/browser/presentation/WriterManageChangesDialog.tsx apps/office/src/sw/browser/presentation/WriterRedlineFilter.tsx apps/office/src/sw/browser/presentation/WriterWordCount.tsx apps/office/e2e/writer-modeless-layout.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScConsolidateDlg.tsx apps/office/src/sw/browser/presentation/WriterManageChangesDialog.tsx apps/office/src/sw/browser/presentation/WriterRedlineFilter.tsx apps/office/src/sw/browser/presentation/WriterWordCount.tsx apps/office/e2e/writer-modeless-layout.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScConsolidateDlg.tsx apps/office/src/sw/browser/presentation/WriterManageChangesDialog.tsx apps/office/src/sw/browser/presentation/WriterRedlineFilter.tsx apps/office/src/sw/browser/presentation/WriterWordCount.tsx apps/office/e2e/writer-modeless-layout.spec.ts
    Result: pass
    Evidence: Before migration to the shared office-dialog-panel layout, both Writer Close buttons and the Calc Consolidate OK button had viewport ratio zero at 640 by 360. The workspace header intercepted the Filter tab after height correction. The shared panel with a higher stack level, scrollable content and responsive fields passed compact UI tests at 640 by 360 and 320 by 600. Invalid references return focus to the visible source. Chrome used a temporary copy of .agentplane/tmp/playwright.local.config.ts, removed after testing.
    Scope: Writer Word Count, Manage Changes with date filters and Calc Consolidate. Existing Calc surface coverage included Delete Contents and Delete Sheet. No new commands.
id_source: "generated"
---
## Summary

Audit remaining office dialog surfaces and compact layouts

Inspect existing Calc and Writer dialog styling, reproduce clipping or transparency in browser, fix confirmed problems and add targeted coverage.

## Scope

- In scope: Inspect existing Calc and Writer dialog styling, reproduce clipping or transparency in browser, fix confirmed problems and add targeted coverage.
- Out of scope: unrelated refactors not required for "Audit remaining office dialog surfaces and compact layouts".

## Plan

Compare Calc and Writer dialog layouts to shared app styles, reproduce discrepancies in targeted tests, fix existing dialog surfaces and compact layout, run targeted checks and close.

## Verify Steps

1. Compare existing dialog surfaces and layout rules with shared office styles.
2. Run targeted browser tests including compact dialog geometry.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T13:25:56.753Z — VERIFY — ok

By: CODER

Note: Passed 24 targeted component tests, 13 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T13:25:56.124Z, excerpt_hash=sha256:414a6d99dd08ce22abae02c6fbda13641622fb0bda8e5dd6471fc804ace998a4

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291320-Y90V8E/blueprint/resolved-snapshot.json
- old_digest: 6d23911f392da5089aef43f146c566b01600fca6d0a288511acdf55fa62b9152
- current_digest: 6d23911f392da5089aef43f146c566b01600fca6d0a288511acdf55fa62b9152
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291320-Y90V8E

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291320-Y90V8E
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
Command: cd apps/office && npm run test:writer -- WriterWordCount WriterManageChangesDialog --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:calc -- calc-consolidation --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.Y90V8E.config.ts --workers=1 --project=calc calc/dialog-surfaces.spec.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.Y90V8E.config.ts --workers=1 --project=writer writer-modeless-layout.spec.ts writer-status-bar.spec.ts -g "compact screens|activates the words"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScConsolidateDlg.tsx apps/office/src/sw/browser/presentation/WriterManageChangesDialog.tsx apps/office/src/sw/browser/presentation/WriterRedlineFilter.tsx apps/office/src/sw/browser/presentation/WriterWordCount.tsx apps/office/e2e/writer-modeless-layout.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScConsolidateDlg.tsx apps/office/src/sw/browser/presentation/WriterManageChangesDialog.tsx apps/office/src/sw/browser/presentation/WriterRedlineFilter.tsx apps/office/src/sw/browser/presentation/WriterWordCount.tsx apps/office/e2e/writer-modeless-layout.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScConsolidateDlg.tsx apps/office/src/sw/browser/presentation/WriterManageChangesDialog.tsx apps/office/src/sw/browser/presentation/WriterRedlineFilter.tsx apps/office/src/sw/browser/presentation/WriterWordCount.tsx apps/office/e2e/writer-modeless-layout.spec.ts
Result: pass
Evidence: Before migration to the shared office-dialog-panel layout, both Writer Close buttons and the Calc Consolidate OK button had viewport ratio zero at 640 by 360. The workspace header intercepted the Filter tab after height correction. The shared panel with a higher stack level, scrollable content and responsive fields passed compact UI tests at 640 by 360 and 320 by 600. Invalid references return focus to the visible source. Chrome used a temporary copy of .agentplane/tmp/playwright.local.config.ts, removed after testing.
Scope: Writer Word Count, Manage Changes with date filters and Calc Consolidate. Existing Calc surface coverage included Delete Contents and Delete Sheet. No new commands.
