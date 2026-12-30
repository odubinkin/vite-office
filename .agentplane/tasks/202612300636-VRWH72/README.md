---
id: "202612300636-VRWH72"
title: "Align Writer table sizing dialogs with native controls"
result_summary: "Align Writer table size dialog controls and keyboard responses"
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
  updated_at: "2026-12-30T06:38:02.776Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T06:43:53.762Z"
  updated_by: "CODER"
  note: "Passed 31 targeted Writer tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T06:43:54.486Z"
  updated_by: "EVALUATOR"
  note: "Align Writer table size dialog controls and keyboard responses"
  evaluated_sha: "6b9a2556990fd4f78708a6aa475c8d669db8bed1"
  blueprint_digest: "dae1b1344283ee6ed7d56ee0c9a93226cb2c4022ccbcb74f0ce9f04cf5dc464f"
  evidence_refs:
    - ".agentplane/tasks/202612300636-VRWH72/README.md"
    - ".agentplane/tasks/202612300636-VRWH72/quality/20261230-064354486-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300636-VRWH72/quality/20261230-064354486-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300636-VRWH72/quality/20261230-064354486-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300636-VRWH72/blueprint/resolved-snapshot.json"
    - "6b9a2556990fd4f78708a6aa475c8d669db8bed1"
  findings:
    - "Passed 31 targeted Writer tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "6b9a2556990fd4f78708a6aa475c8d669db8bed1"
  message: "🐛 VRWH72 code: Align Writer table size dialog controls and keyboard responses"
comments:
  -
    author: "CODER"
    body: "Start: match native sizing dialog responses and check modal focus, geometry and edits."
  -
    author: "CODER"
    body: "Verified: Passed 31 targeted Writer tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T06:38:03.164Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: match native sizing dialog responses and check modal focus, geometry and edits."
  -
    type: "verify"
    at: "2026-12-30T06:43:53.762Z"
    author: "CODER"
    state: "ok"
    note: "Passed 31 targeted Writer tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T06:45:20.763Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 31 targeted Writer tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T06:45:20.764Z"
doc_updated_by: "CODER"
description: "Compare existing Row Height and Column Width dialogs against pinned Writer sources and repair keyboard, size entry and layout discrepancies with targeted regression coverage."
sections:
  Summary: |-
    Align Writer table sizing dialogs with native controls

    Compare existing Row Height and Column Width dialogs against pinned Writer sources and repair keyboard, size entry and layout discrepancies with targeted regression coverage.
  Scope: |-
    - In scope: Compare existing Row Height and Column Width dialogs against pinned Writer sources and repair keyboard, size entry and layout discrepancies with targeted regression coverage.
    - Out of scope: unrelated refactors not required for "Align Writer table sizing dialogs with native controls".
  Plan: "1. CODER compare native row and column sizing responses and metric handling. 2. Unify the two Writer sizing forms with stock button mnemonics, held key disarming, focused responses and compact layout. Preserve draft limits and history. 3. Verify keyboard, size, undo and scroll behavior with targeted tests and static checks."
  Verify Steps: "Check pinned rowheight.ui, columnwidth.ui, rowht.cxx, colwd.cxx and VCL dialog control. Run targeted Writer sizing component tests, Chrome sizing and viewport checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T06:43:53.762Z — VERIFY — ok

    By: CODER

    Note: Passed 31 targeted Writer tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T06:43:52.856Z, excerpt_hash=sha256:62f6657b0711365ebe0f7b1a020e91da3d22102ee355b417635dab49a7013195

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300636-VRWH72/blueprint/resolved-snapshot.json
    - old_digest: dae1b1344283ee6ed7d56ee0c9a93226cb2c4022ccbcb74f0ce9f04cf5dc464f
    - current_digest: dae1b1344283ee6ed7d56ee0c9a93226cb2c4022ccbcb74f0ce9f04cf5dc464f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300636-VRWH72

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300636-VRWH72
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.VRWH72.config.ts --project writer --workers=1 --timeout=25000 writer-viewport.spec.ts -g "Writer table metric responses"
    Result: both failed before edits because Enter dismissed the form on keydown.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.VRWH72.config.ts --project writer --workers=1 --timeout=25000 writer-viewport.spec.ts writer-column-width-dialog.spec.ts writer-native-row-height-dialog.spec.ts -g "Writer table metric|Native Column Width dialog|Writer native row height dialog"
    Command: cd apps/office && npm run test:writer -- native-row-height-dialog.test native-column-width-dialog.test native-row-height-owner-history.test --maxWorkers=2
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/WriterTableSizeDialog.tsx apps/office/src/sw/browser/presentation/WriterColumnWidthDialog.tsx apps/office/src/sw/browser/presentation/WriterRowHeightDialog.tsx apps/office/src/sw/browser/presentation/native-column-width-dialog.test.tsx apps/office/src/sw/browser/presentation/native-row-height-dialog.test.tsx apps/office/e2e/writer-viewport.spec.ts apps/office/e2e/writer-column-width-dialog.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterTableSizeDialog.tsx apps/office/src/sw/browser/presentation/WriterColumnWidthDialog.tsx apps/office/src/sw/browser/presentation/WriterRowHeightDialog.tsx apps/office/src/sw/browser/presentation/native-column-width-dialog.test.tsx apps/office/src/sw/browser/presentation/native-row-height-dialog.test.tsx apps/office/e2e/writer-viewport.spec.ts apps/office/e2e/writer-column-width-dialog.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/WriterTableSizeDialog.tsx apps/office/src/sw/browser/presentation/WriterColumnWidthDialog.tsx apps/office/src/sw/browser/presentation/WriterRowHeightDialog.tsx apps/office/src/sw/browser/presentation/native-column-width-dialog.test.tsx apps/office/src/sw/browser/presentation/native-row-height-dialog.test.tsx apps/office/e2e/writer-viewport.spec.ts apps/office/e2e/writer-column-width-dialog.spec.ts
    Result: pass. Both compact sizing dialogs now defer button activation, support disarming and stock mnemonics and keep inline help reachable. The first combined run exposed an overflow menu race during viewport expansion in both new tests. Waiting for the visible Table root before reopening fixed the test timing. Reran all 13 scenarios successfully. Verified field edges on 390px and 1280px screens, metric and inch sizing, history and viewport. Corrected an initial lint finding for non-null assertion.
    Evidence: pinned sw/uiconfig/swriter/ui/columnwidth.ui and rowheight.ui, sw/source/ui/table/colwd.cxx and rowht.cxx, and VCL dlgctrl.cxx.
    Scope: Existing Writer row and column sizing only. Compared pinned sources without native execution. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Align Writer table sizing dialogs with native controls

Compare existing Row Height and Column Width dialogs against pinned Writer sources and repair keyboard, size entry and layout discrepancies with targeted regression coverage.

## Scope

- In scope: Compare existing Row Height and Column Width dialogs against pinned Writer sources and repair keyboard, size entry and layout discrepancies with targeted regression coverage.
- Out of scope: unrelated refactors not required for "Align Writer table sizing dialogs with native controls".

## Plan

1. CODER compare native row and column sizing responses and metric handling. 2. Unify the two Writer sizing forms with stock button mnemonics, held key disarming, focused responses and compact layout. Preserve draft limits and history. 3. Verify keyboard, size, undo and scroll behavior with targeted tests and static checks.

## Verify Steps

Check pinned rowheight.ui, columnwidth.ui, rowht.cxx, colwd.cxx and VCL dialog control. Run targeted Writer sizing component tests, Chrome sizing and viewport checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T06:43:53.762Z — VERIFY — ok

By: CODER

Note: Passed 31 targeted Writer tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T06:43:52.856Z, excerpt_hash=sha256:62f6657b0711365ebe0f7b1a020e91da3d22102ee355b417635dab49a7013195

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300636-VRWH72/blueprint/resolved-snapshot.json
- old_digest: dae1b1344283ee6ed7d56ee0c9a93226cb2c4022ccbcb74f0ce9f04cf5dc464f
- current_digest: dae1b1344283ee6ed7d56ee0c9a93226cb2c4022ccbcb74f0ce9f04cf5dc464f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300636-VRWH72

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300636-VRWH72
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.VRWH72.config.ts --project writer --workers=1 --timeout=25000 writer-viewport.spec.ts -g "Writer table metric responses"
Result: both failed before edits because Enter dismissed the form on keydown.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.VRWH72.config.ts --project writer --workers=1 --timeout=25000 writer-viewport.spec.ts writer-column-width-dialog.spec.ts writer-native-row-height-dialog.spec.ts -g "Writer table metric|Native Column Width dialog|Writer native row height dialog"
Command: cd apps/office && npm run test:writer -- native-row-height-dialog.test native-column-width-dialog.test native-row-height-owner-history.test --maxWorkers=2
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/WriterTableSizeDialog.tsx apps/office/src/sw/browser/presentation/WriterColumnWidthDialog.tsx apps/office/src/sw/browser/presentation/WriterRowHeightDialog.tsx apps/office/src/sw/browser/presentation/native-column-width-dialog.test.tsx apps/office/src/sw/browser/presentation/native-row-height-dialog.test.tsx apps/office/e2e/writer-viewport.spec.ts apps/office/e2e/writer-column-width-dialog.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterTableSizeDialog.tsx apps/office/src/sw/browser/presentation/WriterColumnWidthDialog.tsx apps/office/src/sw/browser/presentation/WriterRowHeightDialog.tsx apps/office/src/sw/browser/presentation/native-column-width-dialog.test.tsx apps/office/src/sw/browser/presentation/native-row-height-dialog.test.tsx apps/office/e2e/writer-viewport.spec.ts apps/office/e2e/writer-column-width-dialog.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/WriterTableSizeDialog.tsx apps/office/src/sw/browser/presentation/WriterColumnWidthDialog.tsx apps/office/src/sw/browser/presentation/WriterRowHeightDialog.tsx apps/office/src/sw/browser/presentation/native-column-width-dialog.test.tsx apps/office/src/sw/browser/presentation/native-row-height-dialog.test.tsx apps/office/e2e/writer-viewport.spec.ts apps/office/e2e/writer-column-width-dialog.spec.ts
Result: pass. Both compact sizing dialogs now defer button activation, support disarming and stock mnemonics and keep inline help reachable. The first combined run exposed an overflow menu race during viewport expansion in both new tests. Waiting for the visible Table root before reopening fixed the test timing. Reran all 13 scenarios successfully. Verified field edges on 390px and 1280px screens, metric and inch sizing, history and viewport. Corrected an initial lint finding for non-null assertion.
Evidence: pinned sw/uiconfig/swriter/ui/columnwidth.ui and rowheight.ui, sw/source/ui/table/colwd.cxx and rowht.cxx, and VCL dlgctrl.cxx.
Scope: Existing Writer row and column sizing only. Compared pinned sources without native execution. Temporary Chrome config removed.
