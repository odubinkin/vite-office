---
id: "202612300322-FB1HDS"
title: "Align Calc What-If input warnings and focus with upstream"
result_summary: "Keep Calc what-if warning responses pending until key release"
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
  updated_at: "2026-12-30T03:22:34.888Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T03:25:15.022Z"
  updated_by: "CODER"
  note: "Passed 11 targeted Chrome scenarios, 23 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T03:25:15.560Z"
  updated_by: "EVALUATOR"
  note: "Keep Calc what-if warning responses pending until key release"
  evaluated_sha: "55f3fa1d69b32540dbb2784275ae6b7e48bada19"
  blueprint_digest: "2e498b8863fe008e238a8ac5dbbffd56a84bf428dd3b54329683d2cfc05303be"
  evidence_refs:
    - ".agentplane/tasks/202612300322-FB1HDS/README.md"
    - ".agentplane/tasks/202612300322-FB1HDS/quality/20261230-032515560-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300322-FB1HDS/quality/20261230-032515560-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300322-FB1HDS/quality/20261230-032515560-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300322-FB1HDS/blueprint/resolved-snapshot.json"
    - "55f3fa1d69b32540dbb2784275ae6b7e48bada19"
  findings:
    - "Passed 11 targeted Chrome scenarios, 23 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "55f3fa1d69b32540dbb2784275ae6b7e48bada19"
  message: "🐛 FB1HDS code: Keep Calc what-if warning responses pending until key release"
comments:
  -
    author: "CODER"
    body: "Start: Check Calc what-if input warnings."
  -
    author: "CODER"
    body: "Verified: Passed 11 targeted Chrome scenarios, 23 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T03:22:35.253Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc what-if input warnings."
  -
    type: "verify"
    at: "2026-12-30T03:25:15.022Z"
    author: "CODER"
    state: "ok"
    note: "Passed 11 targeted Chrome scenarios, 23 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T03:26:21.324Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 11 targeted Chrome scenarios, 23 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T03:26:21.325Z"
doc_updated_by: "CODER"
description: "Compare existing Goal Seek and Multiple Operations validation dialogs to pinned Calc. Fix confirmed modal, keyboard and correction focus differences and exercise both workflows."
sections:
  Summary: |-
    Align Calc What-If input warnings and focus with upstream

    Compare existing Goal Seek and Multiple Operations validation dialogs to pinned Calc. Fix confirmed modal, keyboard and correction focus differences and exercise both workflows.
  Scope: |-
    - In scope: Compare existing Goal Seek and Multiple Operations validation dialogs to pinned Calc. Fix confirmed modal, keyboard and correction focus differences and exercise both workflows.
    - Out of scope: unrelated refactors not required for "Align Calc What-If input warnings and focus with upstream".
  Plan: "Audit Goal Seek and Multiple Operations warnings. Correct existing error dialogs, focus restoration and draft handling."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc what-if unit tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T03:25:15.022Z — VERIFY — ok

    By: CODER

    Note: Passed 11 targeted Chrome scenarios, 23 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T03:25:14.362Z, excerpt_hash=sha256:9155b683973dfaa5d42c874126fe651c10d93424df6728a326b816009fb4c3ea

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300322-FB1HDS/blueprint/resolved-snapshot.json
    - old_digest: 2e498b8863fe008e238a8ac5dbbffd56a84bf428dd3b54329683d2cfc05303be
    - current_digest: 2e498b8863fe008e238a8ac5dbbffd56a84bf428dd3b54329683d2cfc05303be
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300322-FB1HDS

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300322-FB1HDS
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.FB1HDS.config.ts --project calc --workers=1 --timeout=30000 dialog-surfaces.spec.ts -g "Calc what-if"
    Result: fail before correction. Both warnings closed on Enter keydown and could not be disarmed.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.FB1HDS.config.ts --project calc --workers=1 --timeout=30000 dialog-surfaces.spec.ts -g "Calc (what-if|Goal Seek|range picker|sheet name|invalid database|name dialogs)"
    Command: cd apps/office && npm run test:calc -- calc-goal-seek calc-table-op calc-database-range calc-sheet-rename calc-sheet-insert calc-label-ranges --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScWarningDlg.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScTabOpDlg.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScSolverDlg.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScWarningDlg.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScTabOpDlg.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScSolverDlg.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScWarningDlg.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScTabOpDlg.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScSolverDlg.tsx
    Result: pass. 11 Chrome scenarios and 23 unit tests.
    Evidence: Pinned sc/source/ui/miscdlgs/solvrdlg.cxx RaiseError returns to target after OK. tabopdlg.cxx RaiseError uses OK and Cancel and focuses the field associated with the error. vcl/source/window/dlgctrl.cxx tracks the depressed response before release. Verified Enter repeat and disarm, arrow travel, Space, selected correction text and visibility at 320x280.
    Scope: Connected Calc input warnings and shared dialog keyboard handling. Compared pinned sources with Chrome without live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc What-If input warnings and focus with upstream

Compare existing Goal Seek and Multiple Operations validation dialogs to pinned Calc. Fix confirmed modal, keyboard and correction focus differences and exercise both workflows.

## Scope

- In scope: Compare existing Goal Seek and Multiple Operations validation dialogs to pinned Calc. Fix confirmed modal, keyboard and correction focus differences and exercise both workflows.
- Out of scope: unrelated refactors not required for "Align Calc What-If input warnings and focus with upstream".

## Plan

Audit Goal Seek and Multiple Operations warnings. Correct existing error dialogs, focus restoration and draft handling.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc what-if unit tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T03:25:15.022Z — VERIFY — ok

By: CODER

Note: Passed 11 targeted Chrome scenarios, 23 Calc unit tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T03:25:14.362Z, excerpt_hash=sha256:9155b683973dfaa5d42c874126fe651c10d93424df6728a326b816009fb4c3ea

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300322-FB1HDS/blueprint/resolved-snapshot.json
- old_digest: 2e498b8863fe008e238a8ac5dbbffd56a84bf428dd3b54329683d2cfc05303be
- current_digest: 2e498b8863fe008e238a8ac5dbbffd56a84bf428dd3b54329683d2cfc05303be
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300322-FB1HDS

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300322-FB1HDS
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.FB1HDS.config.ts --project calc --workers=1 --timeout=30000 dialog-surfaces.spec.ts -g "Calc what-if"
Result: fail before correction. Both warnings closed on Enter keydown and could not be disarmed.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.FB1HDS.config.ts --project calc --workers=1 --timeout=30000 dialog-surfaces.spec.ts -g "Calc (what-if|Goal Seek|range picker|sheet name|invalid database|name dialogs)"
Command: cd apps/office && npm run test:calc -- calc-goal-seek calc-table-op calc-database-range calc-sheet-rename calc-sheet-insert calc-label-ranges --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScWarningDlg.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScTabOpDlg.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScSolverDlg.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScWarningDlg.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScTabOpDlg.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScSolverDlg.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScWarningDlg.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScTabOpDlg.tsx apps/office/src/sc/browser/presentation/miscdlgs/ScSolverDlg.tsx
Result: pass. 11 Chrome scenarios and 23 unit tests.
Evidence: Pinned sc/source/ui/miscdlgs/solvrdlg.cxx RaiseError returns to target after OK. tabopdlg.cxx RaiseError uses OK and Cancel and focuses the field associated with the error. vcl/source/window/dlgctrl.cxx tracks the depressed response before release. Verified Enter repeat and disarm, arrow travel, Space, selected correction text and visibility at 320x280.
Scope: Connected Calc input warnings and shared dialog keyboard handling. Compared pinned sources with Chrome without live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.
