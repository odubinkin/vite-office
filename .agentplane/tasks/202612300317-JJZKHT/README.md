---
id: "202612300317-JJZKHT"
title: "Align Calc range validation alerts with native dialogs"
result_summary: "Use modal Calc warnings for invalid label and database ranges"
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
  updated_at: "2026-12-30T03:17:18.846Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T03:20:48.142Z"
  updated_by: "CODER"
  note: "Passed 8 targeted Chrome scenarios, 17 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T03:20:48.672Z"
  updated_by: "EVALUATOR"
  note: "Use modal Calc warnings for invalid label and database ranges"
  evaluated_sha: "8b872970ead326478c4630a1e246becff9be73cc"
  blueprint_digest: "04494f015916187feedd7c145c72a42671954dd707d1c5cb4952dd20aa848f5f"
  evidence_refs:
    - ".agentplane/tasks/202612300317-JJZKHT/README.md"
    - ".agentplane/tasks/202612300317-JJZKHT/quality/20261230-032048672-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300317-JJZKHT/quality/20261230-032048672-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300317-JJZKHT/quality/20261230-032048672-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300317-JJZKHT/blueprint/resolved-snapshot.json"
    - "8b872970ead326478c4630a1e246becff9be73cc"
  findings:
    - "Passed 8 targeted Chrome scenarios, 17 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "8b872970ead326478c4630a1e246becff9be73cc"
  message: "🐛 JJZKHT code: Use modal Calc warnings for invalid label and database ranges"
comments:
  -
    author: "CODER"
    body: "Start: Check Calc range validation dialogs."
  -
    author: "CODER"
    body: "Verified: Passed 8 targeted Chrome scenarios, 17 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T03:17:19.205Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc range validation dialogs."
  -
    type: "verify"
    at: "2026-12-30T03:20:48.142Z"
    author: "CODER"
    state: "ok"
    note: "Passed 8 targeted Chrome scenarios, 17 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T03:21:54.993Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 8 targeted Chrome scenarios, 17 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T03:21:54.994Z"
doc_updated_by: "CODER"
description: "Check existing database and label range validation against pinned Calc. Correct modal presentation, focus and response handling and verify invalid drafts in Chrome and unit tests."
sections:
  Summary: |-
    Align Calc range validation alerts with native dialogs

    Check existing database and label range validation against pinned Calc. Correct modal presentation, focus and response handling and verify invalid drafts in Chrome and unit tests.
  Scope: |-
    - In scope: Check existing database and label range validation against pinned Calc. Correct modal presentation, focus and response handling and verify invalid drafts in Chrome and unit tests.
    - Out of scope: unrelated refactors not required for "Align Calc range validation alerts with native dialogs".
  Plan: "Compare label and database range errors with Calc. Fix existing warning presentation and response handling including keyboard dismissal and draft ownership."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc range unit tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T03:20:48.142Z — VERIFY — ok

    By: CODER

    Note: Passed 8 targeted Chrome scenarios, 17 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T03:20:47.481Z, excerpt_hash=sha256:fb71b6249f9e9ac0b0fe275ea678fadfa2a341bd034d473c4c337bd9e2ae58df

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300317-JJZKHT/blueprint/resolved-snapshot.json
    - old_digest: 04494f015916187feedd7c145c72a42671954dd707d1c5cb4952dd20aa848f5f
    - current_digest: 04494f015916187feedd7c145c72a42671954dd707d1c5cb4952dd20aa848f5f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300317-JJZKHT

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300317-JJZKHT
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.JJZKHT.config.ts --project calc --workers=1 --timeout=30000 dialog-surfaces.spec.ts -g "Calc (invalid database|name dialogs)"
    Result: fail before correction. Label validation used an inline warning and database validation used text with no warning dialog.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.JJZKHT.config.ts --project calc --workers=1 --timeout=30000 dialog-surfaces.spec.ts -g "Calc (invalid database|long|database range|name dialogs|reference picker|compact deletion)"
    Command: cd apps/office && npm run test:calc -- calc-database-range calc-label-ranges calc-sheet-rename calc-sheet-insert --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScWarningDlg.tsx apps/office/src/sc/browser/presentation/ScRenameSheetDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScColRowNameRangesDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScDbNameDlg.tsx apps/office/src/sc/browser/presentation/calc-database-range.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScWarningDlg.tsx apps/office/src/sc/browser/presentation/ScRenameSheetDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScColRowNameRangesDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScDbNameDlg.tsx apps/office/src/sc/browser/presentation/calc-database-range.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScWarningDlg.tsx apps/office/src/sc/browser/presentation/ScRenameSheetDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScColRowNameRangesDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScDbNameDlg.tsx apps/office/src/sc/browser/presentation/calc-database-range.test.tsx
    Result: pass. 8 Chrome scenarios and 17 unit tests.
    Evidence: Pinned sc/source/ui/dbgui/dbnamdlg.cxx AddBtnHdl selects the invalid field after ERRORBOX and bInvalid prevents closing. sc/source/ui/miscdlgs/crnrdlg.cxx uses STR_INVALIDTABNAME even for range errors, then OkBtnHdl commits the previously valid pairs. Reopened the label editor in Chrome and verified only D1:F1 persisted. Checked input selection, Escape, Enter and compact warning geometry.
    Scope: Existing Calc warning presentation and two range editors. Compared pinned sources with Chrome without live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc range validation alerts with native dialogs

Check existing database and label range validation against pinned Calc. Correct modal presentation, focus and response handling and verify invalid drafts in Chrome and unit tests.

## Scope

- In scope: Check existing database and label range validation against pinned Calc. Correct modal presentation, focus and response handling and verify invalid drafts in Chrome and unit tests.
- Out of scope: unrelated refactors not required for "Align Calc range validation alerts with native dialogs".

## Plan

Compare label and database range errors with Calc. Fix existing warning presentation and response handling including keyboard dismissal and draft ownership.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc range unit tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T03:20:48.142Z — VERIFY — ok

By: CODER

Note: Passed 8 targeted Chrome scenarios, 17 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T03:20:47.481Z, excerpt_hash=sha256:fb71b6249f9e9ac0b0fe275ea678fadfa2a341bd034d473c4c337bd9e2ae58df

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300317-JJZKHT/blueprint/resolved-snapshot.json
- old_digest: 04494f015916187feedd7c145c72a42671954dd707d1c5cb4952dd20aa848f5f
- current_digest: 04494f015916187feedd7c145c72a42671954dd707d1c5cb4952dd20aa848f5f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300317-JJZKHT

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300317-JJZKHT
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.JJZKHT.config.ts --project calc --workers=1 --timeout=30000 dialog-surfaces.spec.ts -g "Calc (invalid database|name dialogs)"
Result: fail before correction. Label validation used an inline warning and database validation used text with no warning dialog.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.JJZKHT.config.ts --project calc --workers=1 --timeout=30000 dialog-surfaces.spec.ts -g "Calc (invalid database|long|database range|name dialogs|reference picker|compact deletion)"
Command: cd apps/office && npm run test:calc -- calc-database-range calc-label-ranges calc-sheet-rename calc-sheet-insert --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScWarningDlg.tsx apps/office/src/sc/browser/presentation/ScRenameSheetDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScColRowNameRangesDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScDbNameDlg.tsx apps/office/src/sc/browser/presentation/calc-database-range.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScWarningDlg.tsx apps/office/src/sc/browser/presentation/ScRenameSheetDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScColRowNameRangesDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScDbNameDlg.tsx apps/office/src/sc/browser/presentation/calc-database-range.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScWarningDlg.tsx apps/office/src/sc/browser/presentation/ScRenameSheetDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScColRowNameRangesDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScDbNameDlg.tsx apps/office/src/sc/browser/presentation/calc-database-range.test.tsx
Result: pass. 8 Chrome scenarios and 17 unit tests.
Evidence: Pinned sc/source/ui/dbgui/dbnamdlg.cxx AddBtnHdl selects the invalid field after ERRORBOX and bInvalid prevents closing. sc/source/ui/miscdlgs/crnrdlg.cxx uses STR_INVALIDTABNAME even for range errors, then OkBtnHdl commits the previously valid pairs. Reopened the label editor in Chrome and verified only D1:F1 persisted. Checked input selection, Escape, Enter and compact warning geometry.
Scope: Existing Calc warning presentation and two range editors. Compared pinned sources with Chrome without live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.
