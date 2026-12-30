---
id: "202612300629-H95QEE"
title: "Align Writer text and table conversion dialog controls with LibreOffice"
result_summary: "Restore Writer conversion dialog keyboard travel and separator defaults"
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
  updated_at: "2026-12-30T06:31:03.627Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T06:35:03.464Z"
  updated_by: "CODER"
  note: "Passed 15 targeted Writer tests, four Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T06:35:04.032Z"
  updated_by: "EVALUATOR"
  note: "Restore Writer conversion dialog keyboard travel and separator defaults"
  evaluated_sha: "60a29ef1b1040874dbed915c84e125195e6185de"
  blueprint_digest: "1cba051191b3c2ef8fa83e6ac58be7336efab6fe5af330d30612b17411ab1d7e"
  evidence_refs:
    - ".agentplane/tasks/202612300629-H95QEE/README.md"
    - ".agentplane/tasks/202612300629-H95QEE/quality/20261230-063504032-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300629-H95QEE/quality/20261230-063504032-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300629-H95QEE/quality/20261230-063504032-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300629-H95QEE/blueprint/resolved-snapshot.json"
    - "60a29ef1b1040874dbed915c84e125195e6185de"
  findings:
    - "Passed 15 targeted Writer tests, four Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "60a29ef1b1040874dbed915c84e125195e6185de"
  message: "🐛 H95QEE code: Restore Writer conversion dialog keyboard travel and separator defaults"
comments:
  -
    author: "CODER"
    body: "Start: match existing Writer conversion dialog behavior and verify both directions through the table menu."
  -
    author: "CODER"
    body: "Verified: Passed 15 targeted Writer tests, four Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T06:31:03.986Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: match existing Writer conversion dialog behavior and verify both directions through the table menu."
  -
    type: "verify"
    at: "2026-12-30T06:35:03.464Z"
    author: "CODER"
    state: "ok"
    note: "Passed 15 targeted Writer tests, four Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T06:36:19.901Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 15 targeted Writer tests, four Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T06:36:19.902Z"
doc_updated_by: "CODER"
description: "Audit both connected directions of Writer table conversion against pinned UI and handlers. Correct separator behavior, dialog layout and keyboard routing with targeted regression tests."
sections:
  Summary: |-
    Align Writer text and table conversion dialog controls with LibreOffice

    Audit both connected directions of Writer table conversion against pinned UI and handlers. Correct separator behavior, dialog layout and keyboard routing with targeted regression tests.
  Scope: |-
    - In scope: Audit both connected directions of Writer table conversion against pinned UI and handlers. Correct separator behavior, dialog layout and keyboard routing with targeted regression tests.
    - Out of scope: unrelated refactors not required for "Align Writer text and table conversion dialog controls with LibreOffice".
  Plan: "1. CODER check pinned separator state and keyboard interaction. 2. Correct retained delimiter and equal-width settings, modal keyboard routing, stock shortcuts and compact rendering for both directions. 3. Exercise both real conversions, accepted, cancelled and undone states, with targeted browser, component and static checks."
  Verify Steps: "Compare convert.cxx and converttexttable.ui. Run targeted Writer conversion tests and Chrome checks for both directions, undo and compact modal behavior, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T06:35:03.464Z — VERIFY — ok

    By: CODER

    Note: Passed 15 targeted Writer tests, four Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T06:35:02.611Z, excerpt_hash=sha256:ca0fdc76cecc3f5a5c3d13dcd1b90e4ae95a4361e73a5d6c50a4ce02b0b111aa

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300629-H95QEE/blueprint/resolved-snapshot.json
    - old_digest: 1cba051191b3c2ef8fa83e6ac58be7336efab6fe5af330d30612b17411ab1d7e
    - current_digest: 1cba051191b3c2ef8fa83e6ac58be7336efab6fe5af330d30612b17411ab1d7e
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300629-H95QEE

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300629-H95QEE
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
    Command: cd apps/office && npm run test:writer -- native-conversion-state.test
    Command: node_modules/.bin/playwright test --config apps/office/playwright.H95QEE.config.ts --project writer --workers=1 --timeout=25000 writer-table-dialog-controls.spec.ts -g "Writer converts text"
    Result: failed before fixes. Both retained inactive settings and modified radio travel differed from the native dialog.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.H95QEE.config.ts --project writer --workers=1 --timeout=25000 writer-table-dialog-controls.spec.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.H95QEE.config.ts --project writer --workers=1 --timeout=25000 writer-convert-visual-H95QEE.spec.ts -g "Writer converts text"
    Command: cd apps/office && npm run test:writer -- native-text-to-table.test native-table-to-text.test native-conversion-state.test --maxWorkers=2
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/WriterConvertTextTableDialog.tsx apps/office/src/sw/source/ui/table/convert.ts apps/office/src/sw/source/ui/table/native-conversion-state.test.ts apps/office/e2e/writer-table-dialog-controls.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterConvertTextTableDialog.tsx apps/office/src/sw/source/ui/table/convert.ts apps/office/src/sw/source/ui/table/native-conversion-state.test.ts apps/office/e2e/writer-table-dialog-controls.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/WriterConvertTextTableDialog.tsx apps/office/src/sw/source/ui/table/convert.ts apps/office/src/sw/source/ui/table/native-conversion-state.test.ts apps/office/e2e/writer-table-dialog-controls.spec.ts
    Result: pass. Verified keyboard conversion from a custom delimiter to two cells and back to semicolon text, cancellation, two undo steps and linked controls. Reviewed desktop and compact screenshots. Corrected the clipped custom entry after Shift+Tab on 320x260 and repeated the visual check.
    Evidence: sw/source/ui/table/convert.cxx GetValues, constructor and BtnHdl, sw/uiconfig/swriter/ui/converttexttable.ui and shared VCL keyboard controls.
    Scope: Existing Writer text and table conversion only. Reviewed pinned sources without native execution. Temporary Chrome config and screenshot replay spec removed.
id_source: "generated"
---
## Summary

Align Writer text and table conversion dialog controls with LibreOffice

Audit both connected directions of Writer table conversion against pinned UI and handlers. Correct separator behavior, dialog layout and keyboard routing with targeted regression tests.

## Scope

- In scope: Audit both connected directions of Writer table conversion against pinned UI and handlers. Correct separator behavior, dialog layout and keyboard routing with targeted regression tests.
- Out of scope: unrelated refactors not required for "Align Writer text and table conversion dialog controls with LibreOffice".

## Plan

1. CODER check pinned separator state and keyboard interaction. 2. Correct retained delimiter and equal-width settings, modal keyboard routing, stock shortcuts and compact rendering for both directions. 3. Exercise both real conversions, accepted, cancelled and undone states, with targeted browser, component and static checks.

## Verify Steps

Compare convert.cxx and converttexttable.ui. Run targeted Writer conversion tests and Chrome checks for both directions, undo and compact modal behavior, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T06:35:03.464Z — VERIFY — ok

By: CODER

Note: Passed 15 targeted Writer tests, four Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T06:35:02.611Z, excerpt_hash=sha256:ca0fdc76cecc3f5a5c3d13dcd1b90e4ae95a4361e73a5d6c50a4ce02b0b111aa

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300629-H95QEE/blueprint/resolved-snapshot.json
- old_digest: 1cba051191b3c2ef8fa83e6ac58be7336efab6fe5af330d30612b17411ab1d7e
- current_digest: 1cba051191b3c2ef8fa83e6ac58be7336efab6fe5af330d30612b17411ab1d7e
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300629-H95QEE

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300629-H95QEE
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

Command: cd apps/office && npm run test:writer -- native-conversion-state.test
Command: node_modules/.bin/playwright test --config apps/office/playwright.H95QEE.config.ts --project writer --workers=1 --timeout=25000 writer-table-dialog-controls.spec.ts -g "Writer converts text"
Result: failed before fixes. Both retained inactive settings and modified radio travel differed from the native dialog.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.H95QEE.config.ts --project writer --workers=1 --timeout=25000 writer-table-dialog-controls.spec.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.H95QEE.config.ts --project writer --workers=1 --timeout=25000 writer-convert-visual-H95QEE.spec.ts -g "Writer converts text"
Command: cd apps/office && npm run test:writer -- native-text-to-table.test native-table-to-text.test native-conversion-state.test --maxWorkers=2
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/browser/presentation/WriterConvertTextTableDialog.tsx apps/office/src/sw/source/ui/table/convert.ts apps/office/src/sw/source/ui/table/native-conversion-state.test.ts apps/office/e2e/writer-table-dialog-controls.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterConvertTextTableDialog.tsx apps/office/src/sw/source/ui/table/convert.ts apps/office/src/sw/source/ui/table/native-conversion-state.test.ts apps/office/e2e/writer-table-dialog-controls.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/browser/presentation/WriterConvertTextTableDialog.tsx apps/office/src/sw/source/ui/table/convert.ts apps/office/src/sw/source/ui/table/native-conversion-state.test.ts apps/office/e2e/writer-table-dialog-controls.spec.ts
Result: pass. Verified keyboard conversion from a custom delimiter to two cells and back to semicolon text, cancellation, two undo steps and linked controls. Reviewed desktop and compact screenshots. Corrected the clipped custom entry after Shift+Tab on 320x260 and repeated the visual check.
Evidence: sw/source/ui/table/convert.cxx GetValues, constructor and BtnHdl, sw/uiconfig/swriter/ui/converttexttable.ui and shared VCL keyboard controls.
Scope: Existing Writer text and table conversion only. Reviewed pinned sources without native execution. Temporary Chrome config and screenshot replay spec removed.
