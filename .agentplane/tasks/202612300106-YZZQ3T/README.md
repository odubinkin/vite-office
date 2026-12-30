---
id: "202612300106-YZZQ3T"
title: "Align Calc clipboard Text Import controls with upstream"
result_summary: "Match Calc text import preview column selection and format assignment"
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
  updated_at: "2026-12-30T01:07:43.013Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T01:12:20.426Z"
  updated_by: "CODER"
  note: "Passed 32 targeted Calc unit tests, 9 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T01:12:20.947Z"
  updated_by: "EVALUATOR"
  note: "Match Calc text import preview column selection and format assignment"
  evaluated_sha: "00bf5ebe4467eb2b8c2d52b1a74431fed8cb870d"
  blueprint_digest: "5df949c5c4847b525efe8cf18c9500a1bcfdaff1582e782dbe5d15065645f8dc"
  evidence_refs:
    - ".agentplane/tasks/202612300106-YZZQ3T/README.md"
    - ".agentplane/tasks/202612300106-YZZQ3T/quality/20261230-011220947-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300106-YZZQ3T/quality/20261230-011220947-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300106-YZZQ3T/quality/20261230-011220947-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300106-YZZQ3T/blueprint/resolved-snapshot.json"
    - "00bf5ebe4467eb2b8c2d52b1a74431fed8cb870d"
  findings:
    - "Passed 32 targeted Calc unit tests, 9 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "00bf5ebe4467eb2b8c2d52b1a74431fed8cb870d"
  message: "🐛 YZZQ3T code: Match Calc text import preview column selection and format assignment"
comments:
  -
    author: "CODER"
    body: "Start: Match CSV preview column selection and typing with Calc and verify resulting cells in Chrome."
  -
    author: "CODER"
    body: "Verified: Passed 32 targeted Calc unit tests, 9 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T01:07:43.370Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Match CSV preview column selection and typing with Calc and verify resulting cells in Chrome."
  -
    type: "verify"
    at: "2026-12-30T01:12:20.426Z"
    author: "CODER"
    state: "ok"
    note: "Passed 32 targeted Calc unit tests, 9 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T01:13:26.441Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 32 targeted Calc unit tests, 9 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T01:13:26.441Z"
doc_updated_by: "CODER"
description: "Review separator, column and keyboard behavior in the connected clipboard Text Import dialog. Check effects on sheet data in Chrome."
sections:
  Summary: |-
    Align Calc clipboard Text Import controls with upstream

    Review separator, column and keyboard behavior in the connected clipboard Text Import dialog. Check effects on sheet data in Chrome.
  Scope: "Connected ScImportAsciiDlg preview, separator and column controls, selection helper and targeted clipboard tests. Preserve document open and save paths. Include shared Text to Columns regression coverage."
  Plan: "Match preview selection and focus using pointer and keyboard, type assignment to selected columns, empty and mixed states and existing separator controls. Check column formats in the actual pasted values and undo."
  Verify Steps: "Compare pinned csvgrid.cxx, csvcontrol.cxx, scuiasciiopt.cxx and textimportcsv.ui. Run focused Calc Chrome paste scenarios, clipboard and Text to Columns unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T01:12:20.426Z — VERIFY — ok

    By: CODER

    Note: Passed 32 targeted Calc unit tests, 9 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T01:12:19.764Z, excerpt_hash=sha256:8eb0115125d0051453c05704be4b5d491def3debb1d66208f2acacb2da7b88f4

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300106-YZZQ3T/blueprint/resolved-snapshot.json
    - old_digest: 5df949c5c4847b525efe8cf18c9500a1bcfdaff1582e782dbe5d15065645f8dc
    - current_digest: 5df949c5c4847b525efe8cf18c9500a1bcfdaff1582e782dbe5d15065645f8dc
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300106-YZZQ3T

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300106-YZZQ3T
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.YZZQ3T.config.ts --project calc --workers=1 --timeout=45000 dialog-surfaces.spec.ts -g "Calc text import preview"
    Result: Failed before implementation because Column type was active without a selection. Passed after the fix.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.YZZQ3T.config.ts --project calc --workers=1 --timeout=45000 dialog-surfaces.spec.ts -g "Calc clipboard format|Calc paste confirmation|Calc Paste Special|Text Import|text import|modified group arrows"
    Command: cd apps/office && npm run test:calc -- calc-cell-clipboard calc-clipboard-text-import calc-text-to-columns --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx apps/office/src/sc/browser/presentation/use-csv-selection.ts apps/office/src/sc/browser/presentation/calc-clipboard-text-import.test.tsx apps/office/src/sc/browser/presentation/calc-cell-clipboard.test.tsx apps/office/e2e/calc/dialog-surfaces.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx apps/office/src/sc/browser/presentation/use-csv-selection.ts apps/office/src/sc/browser/presentation/calc-clipboard-text-import.test.tsx apps/office/src/sc/browser/presentation/calc-cell-clipboard.test.tsx apps/office/e2e/calc/dialog-surfaces.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx apps/office/src/sc/browser/presentation/use-csv-selection.ts apps/office/src/sc/browser/presentation/calc-clipboard-text-import.test.tsx apps/office/src/sc/browser/presentation/calc-cell-clipboard.test.tsx apps/office/e2e/calc/dialog-surfaces.spec.ts
    Result: pass after explicit accessible header labels resolved two unit failures and removing unsupported exact options from Testing Library queries.
    Evidence: sc/source/ui/dbgui/csvgrid.cxx DoSelectAction, KeyInput, GetSelColumnType and type headers, csvcontrol.cxx direction rules, scuiasciiopt.cxx ColTypeHdl and SeparatorHdl, textimportcsv.ui mnemonics. Chrome verified contiguous and disjoint selection, mixed type, custom separator, Text and Hide assignments, leading zero preservation, numeric conversion and undo. Existing fixed width and clipboard tests now select the first column before applying a type.
    Scope: Existing clipboard and Text to Columns preview. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc clipboard Text Import controls with upstream

Review separator, column and keyboard behavior in the connected clipboard Text Import dialog. Check effects on sheet data in Chrome.

## Scope

Connected ScImportAsciiDlg preview, separator and column controls, selection helper and targeted clipboard tests. Preserve document open and save paths. Include shared Text to Columns regression coverage.

## Plan

Match preview selection and focus using pointer and keyboard, type assignment to selected columns, empty and mixed states and existing separator controls. Check column formats in the actual pasted values and undo.

## Verify Steps

Compare pinned csvgrid.cxx, csvcontrol.cxx, scuiasciiopt.cxx and textimportcsv.ui. Run focused Calc Chrome paste scenarios, clipboard and Text to Columns unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T01:12:20.426Z — VERIFY — ok

By: CODER

Note: Passed 32 targeted Calc unit tests, 9 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T01:12:19.764Z, excerpt_hash=sha256:8eb0115125d0051453c05704be4b5d491def3debb1d66208f2acacb2da7b88f4

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300106-YZZQ3T/blueprint/resolved-snapshot.json
- old_digest: 5df949c5c4847b525efe8cf18c9500a1bcfdaff1582e782dbe5d15065645f8dc
- current_digest: 5df949c5c4847b525efe8cf18c9500a1bcfdaff1582e782dbe5d15065645f8dc
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300106-YZZQ3T

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300106-YZZQ3T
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.YZZQ3T.config.ts --project calc --workers=1 --timeout=45000 dialog-surfaces.spec.ts -g "Calc text import preview"
Result: Failed before implementation because Column type was active without a selection. Passed after the fix.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.YZZQ3T.config.ts --project calc --workers=1 --timeout=45000 dialog-surfaces.spec.ts -g "Calc clipboard format|Calc paste confirmation|Calc Paste Special|Text Import|text import|modified group arrows"
Command: cd apps/office && npm run test:calc -- calc-cell-clipboard calc-clipboard-text-import calc-text-to-columns --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx apps/office/src/sc/browser/presentation/use-csv-selection.ts apps/office/src/sc/browser/presentation/calc-clipboard-text-import.test.tsx apps/office/src/sc/browser/presentation/calc-cell-clipboard.test.tsx apps/office/e2e/calc/dialog-surfaces.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx apps/office/src/sc/browser/presentation/use-csv-selection.ts apps/office/src/sc/browser/presentation/calc-clipboard-text-import.test.tsx apps/office/src/sc/browser/presentation/calc-cell-clipboard.test.tsx apps/office/e2e/calc/dialog-surfaces.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScImportAsciiDlg.tsx apps/office/src/sc/browser/presentation/use-csv-selection.ts apps/office/src/sc/browser/presentation/calc-clipboard-text-import.test.tsx apps/office/src/sc/browser/presentation/calc-cell-clipboard.test.tsx apps/office/e2e/calc/dialog-surfaces.spec.ts
Result: pass after explicit accessible header labels resolved two unit failures and removing unsupported exact options from Testing Library queries.
Evidence: sc/source/ui/dbgui/csvgrid.cxx DoSelectAction, KeyInput, GetSelColumnType and type headers, csvcontrol.cxx direction rules, scuiasciiopt.cxx ColTypeHdl and SeparatorHdl, textimportcsv.ui mnemonics. Chrome verified contiguous and disjoint selection, mixed type, custom separator, Text and Hide assignments, leading zero preservation, numeric conversion and undo. Existing fixed width and clipboard tests now select the first column before applying a type.
Scope: Existing clipboard and Text to Columns preview. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
