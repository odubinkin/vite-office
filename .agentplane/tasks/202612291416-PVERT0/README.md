---
id: "202612291416-PVERT0"
title: "Audit remaining office dialog surfaces and compact layout"
result_summary: "Keep office confirmations and contour controls visible on compact screens"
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
  updated_at: "2026-12-29T14:17:31.121Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T14:23:58.056Z"
  updated_by: "CODER"
  note: "Passed 13 targeted Writer and Calc tests, 8 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T14:23:58.603Z"
  updated_by: "EVALUATOR"
  note: "Keep office confirmations and contour controls visible on compact screens"
  evaluated_sha: "46a50e44c93aae5dc1dd077b6f91197c597077af"
  blueprint_digest: "1a5c82c0d8178d5bcb9e13a27fe55e0114523aac76aa524f5fefd62085e18c06"
  evidence_refs:
    - ".agentplane/tasks/202612291416-PVERT0/README.md"
    - ".agentplane/tasks/202612291416-PVERT0/quality/20261229-142358603-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291416-PVERT0/quality/20261229-142358603-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291416-PVERT0/quality/20261229-142358603-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291416-PVERT0/blueprint/resolved-snapshot.json"
    - "46a50e44c93aae5dc1dd077b6f91197c597077af"
  findings:
    - "Passed 13 targeted Writer and Calc tests, 8 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "46a50e44c93aae5dc1dd077b6f91197c597077af"
  message: "🐛 PVERT0 code: Keep office confirmations and contour controls visible on compact screens"
comments:
  -
    author: "CODER"
    body: "Start: Inspect standalone office surfaces and fix verified dialog visibility and layout problems."
  -
    author: "CODER"
    body: "Verified: Passed 13 targeted Writer and Calc tests, 8 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T14:17:31.478Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect standalone office surfaces and fix verified dialog visibility and layout problems."
  -
    type: "verify"
    at: "2026-12-29T14:23:58.056Z"
    author: "CODER"
    state: "ok"
    note: "Passed 13 targeted Writer and Calc tests, 8 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T14:25:09.853Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 13 targeted Writer and Calc tests, 8 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T14:25:09.854Z"
doc_updated_by: "CODER"
description: "Inspect connected Calc and Writer dialog surfaces against shared app styles. Repair confirmed background, clipping and action layout issues and cover the affected dialogs without altering file workflows."
sections:
  Summary: |-
    Audit remaining office dialog surfaces and compact layout

    Inspect connected Calc and Writer dialog surfaces against shared app styles. Repair confirmed background, clipping and action layout issues and cover the affected dialogs without altering file workflows.
  Scope: |-
    - In scope: Inspect connected Calc and Writer dialog surfaces against shared app styles. Repair confirmed background, clipping and action layout issues and cover the affected dialogs without altering file workflows.
    - Out of scope: unrelated refactors not required for "Audit remaining office dialog surfaces and compact layout".
  Plan: "Inventory standalone dialog panels in Calc and Writer. Exercise the contour editor and confirmation surfaces on compact screens, align affected controls with common dialog styles, and preserve their native actions."
  Verify Steps: |-
    1. Inspect modal markup against office dialog styles and existing action contracts.
    2. Run targeted dialog component and Chrome checks including compact geometry.
    3. Run ESLint, Prettier and git diff --check on changes.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T14:23:58.056Z — VERIFY — ok

    By: CODER

    Note: Passed 13 targeted Writer and Calc tests, 8 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T14:23:57.396Z, excerpt_hash=sha256:189e06c68c8a9258200345c43585bd0f61a2d0ac11b6e63be90cbb68a499de64

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291416-PVERT0/blueprint/resolved-snapshot.json
    - old_digest: 1a5c82c0d8178d5bcb9e13a27fe55e0114523aac76aa524f5fefd62085e18c06
    - current_digest: 1a5c82c0d8178d5bcb9e13a27fe55e0114523aac76aa524f5fefd62085e18c06
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291416-PVERT0

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291416-PVERT0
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
    Command: cd apps/office && npm run test:writer -- WriterPageStoriesDialog WriterContourEditor --maxWorkers=1 --testTimeout=120000 && npm run test:writer -- WriterSearchRanges -t "toggles Field Names" --maxWorkers=1 --testTimeout=120000 && npm run test:calc -- calc-paste-options --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.PVERT0.config.ts --workers=1 writer-two-sided-graphic-wrap.spec.ts writer-dialog-layout.spec.ts writer-page-stories.spec.ts calc/dialog-surfaces.spec.ts -g "contour toolbar|Field Names confirmation|Page Style enables both|paste confirmation|Calc delete dialogs"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/e2e/writer-dialog-layout.spec.ts apps/office/e2e/writer-page-stories.spec.ts apps/office/e2e/writer-two-sided-graphic-wrap.spec.ts apps/office/src/sc/browser/presentation/ScPasteConfirmationDlg.tsx apps/office/src/svx/browser/ContourEditor.tsx apps/office/src/svx/browser/ContourWindow.tsx apps/office/src/svx/browser/dialog/HeaderFooterTabPage.tsx apps/office/src/sw/browser/presentation/WriterDialogPresenter.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/e2e/writer-dialog-layout.spec.ts apps/office/e2e/writer-page-stories.spec.ts apps/office/e2e/writer-two-sided-graphic-wrap.spec.ts apps/office/src/sc/browser/presentation/ScPasteConfirmationDlg.tsx apps/office/src/svx/browser/ContourEditor.tsx apps/office/src/svx/browser/ContourWindow.tsx apps/office/src/svx/browser/dialog/HeaderFooterTabPage.tsx apps/office/src/sw/browser/presentation/WriterDialogPresenter.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/e2e/writer-dialog-layout.spec.ts apps/office/e2e/writer-page-stories.spec.ts apps/office/e2e/writer-two-sided-graphic-wrap.spec.ts apps/office/src/sc/browser/presentation/ScPasteConfirmationDlg.tsx apps/office/src/svx/browser/ContourEditor.tsx apps/office/src/svx/browser/ContourWindow.tsx apps/office/src/svx/browser/dialog/HeaderFooterTabPage.tsx apps/office/src/sw/browser/presentation/WriterDialogPresenter.tsx
    Result: pass
    Evidence: Reviewed office dialog styles, svx/source/dialog/_contdlg.cxx, query contour UI definitions and vcl/source/window/layout.cxx YesNo default. Before repair the contour Cancel at 640x360 and Field Names No at 360x280 had viewport ratio zero. Verified compact geometry, contour drawing, negative answers and keyboard focus, header removal and undo, paste rejection, and both supplied Calc delete scenarios at four viewport sizes. Temporary Playwright configuration used installed Chrome and was removed.
    Scope: Native confirmation surfaces and the existing contour workspace. File workflows unchanged.
id_source: "generated"
---
## Summary

Audit remaining office dialog surfaces and compact layout

Inspect connected Calc and Writer dialog surfaces against shared app styles. Repair confirmed background, clipping and action layout issues and cover the affected dialogs without altering file workflows.

## Scope

- In scope: Inspect connected Calc and Writer dialog surfaces against shared app styles. Repair confirmed background, clipping and action layout issues and cover the affected dialogs without altering file workflows.
- Out of scope: unrelated refactors not required for "Audit remaining office dialog surfaces and compact layout".

## Plan

Inventory standalone dialog panels in Calc and Writer. Exercise the contour editor and confirmation surfaces on compact screens, align affected controls with common dialog styles, and preserve their native actions.

## Verify Steps

1. Inspect modal markup against office dialog styles and existing action contracts.
2. Run targeted dialog component and Chrome checks including compact geometry.
3. Run ESLint, Prettier and git diff --check on changes.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T14:23:58.056Z — VERIFY — ok

By: CODER

Note: Passed 13 targeted Writer and Calc tests, 8 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T14:23:57.396Z, excerpt_hash=sha256:189e06c68c8a9258200345c43585bd0f61a2d0ac11b6e63be90cbb68a499de64

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291416-PVERT0/blueprint/resolved-snapshot.json
- old_digest: 1a5c82c0d8178d5bcb9e13a27fe55e0114523aac76aa524f5fefd62085e18c06
- current_digest: 1a5c82c0d8178d5bcb9e13a27fe55e0114523aac76aa524f5fefd62085e18c06
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291416-PVERT0

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291416-PVERT0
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
Command: cd apps/office && npm run test:writer -- WriterPageStoriesDialog WriterContourEditor --maxWorkers=1 --testTimeout=120000 && npm run test:writer -- WriterSearchRanges -t "toggles Field Names" --maxWorkers=1 --testTimeout=120000 && npm run test:calc -- calc-paste-options --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.PVERT0.config.ts --workers=1 writer-two-sided-graphic-wrap.spec.ts writer-dialog-layout.spec.ts writer-page-stories.spec.ts calc/dialog-surfaces.spec.ts -g "contour toolbar|Field Names confirmation|Page Style enables both|paste confirmation|Calc delete dialogs"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/e2e/writer-dialog-layout.spec.ts apps/office/e2e/writer-page-stories.spec.ts apps/office/e2e/writer-two-sided-graphic-wrap.spec.ts apps/office/src/sc/browser/presentation/ScPasteConfirmationDlg.tsx apps/office/src/svx/browser/ContourEditor.tsx apps/office/src/svx/browser/ContourWindow.tsx apps/office/src/svx/browser/dialog/HeaderFooterTabPage.tsx apps/office/src/sw/browser/presentation/WriterDialogPresenter.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/e2e/writer-dialog-layout.spec.ts apps/office/e2e/writer-page-stories.spec.ts apps/office/e2e/writer-two-sided-graphic-wrap.spec.ts apps/office/src/sc/browser/presentation/ScPasteConfirmationDlg.tsx apps/office/src/svx/browser/ContourEditor.tsx apps/office/src/svx/browser/ContourWindow.tsx apps/office/src/svx/browser/dialog/HeaderFooterTabPage.tsx apps/office/src/sw/browser/presentation/WriterDialogPresenter.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/e2e/writer-dialog-layout.spec.ts apps/office/e2e/writer-page-stories.spec.ts apps/office/e2e/writer-two-sided-graphic-wrap.spec.ts apps/office/src/sc/browser/presentation/ScPasteConfirmationDlg.tsx apps/office/src/svx/browser/ContourEditor.tsx apps/office/src/svx/browser/ContourWindow.tsx apps/office/src/svx/browser/dialog/HeaderFooterTabPage.tsx apps/office/src/sw/browser/presentation/WriterDialogPresenter.tsx
Result: pass
Evidence: Reviewed office dialog styles, svx/source/dialog/_contdlg.cxx, query contour UI definitions and vcl/source/window/layout.cxx YesNo default. Before repair the contour Cancel at 640x360 and Field Names No at 360x280 had viewport ratio zero. Verified compact geometry, contour drawing, negative answers and keyboard focus, header removal and undo, paste rejection, and both supplied Calc delete scenarios at four viewport sizes. Temporary Playwright configuration used installed Chrome and was removed.
Scope: Native confirmation surfaces and the existing contour workspace. File workflows unchanged.
