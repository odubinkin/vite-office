---
id: "202612300549-839VAC"
title: "Audit Calc sheet deletion confirmation and native response feedback"
result_summary: "Align Calc question highlighting with the focused response and restore native cues"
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
  updated_at: "2026-12-30T05:52:04.662Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T05:58:27.453Z"
  updated_by: "CODER"
  note: "Passed Colibre comparison, 45 targeted Calc tests, 25 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T05:58:28.027Z"
  updated_by: "EVALUATOR"
  note: "Align Calc question highlighting with the focused response and restore native cues"
  evaluated_sha: "72fcb9136897f1eac604f633201a8d2e32468079"
  blueprint_digest: "1bb75dd788d34d3732c37177daaba974089fe5a1b9689266461d06f9e93b9016"
  evidence_refs:
    - ".agentplane/tasks/202612300549-839VAC/README.md"
    - ".agentplane/tasks/202612300549-839VAC/quality/20261230-055828027-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300549-839VAC/quality/20261230-055828027-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300549-839VAC/quality/20261230-055828027-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300549-839VAC/blueprint/resolved-snapshot.json"
    - "72fcb9136897f1eac604f633201a8d2e32468079"
  findings:
    - "Passed Colibre comparison, 45 targeted Calc tests, 25 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "72fcb9136897f1eac604f633201a8d2e32468079"
  message: "🐛 839VAC code: Align Calc question highlighting with the focused response and restore native cues"
comments:
  -
    author: "CODER"
    body: "Start: synchronize shared Calc question visuals with the actual focused answer and restore the VCL query image and accelerator hints."
  -
    author: "CODER"
    body: "Verified: Passed Colibre comparison, 45 targeted Calc tests, 25 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T05:52:05.033Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: synchronize shared Calc question visuals with the actual focused answer and restore the VCL query image and accelerator hints."
  -
    type: "verify"
    at: "2026-12-30T05:58:27.453Z"
    author: "CODER"
    state: "ok"
    note: "Passed Colibre comparison, 45 targeted Calc tests, 25 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T05:59:38.328Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed Colibre comparison, 45 targeted Calc tests, 25 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T05:59:38.328Z"
doc_updated_by: "CODER"
description: "Compare connected sheet deletion with upstream question behavior, keyboard response and return to the worksheet. Fix confirmed differences only."
sections:
  Summary: |-
    Audit Calc sheet deletion confirmation and native response feedback

    Compare connected sheet deletion with upstream question behavior, keyboard response and return to the worksheet. Fix confirmed differences only.
  Scope: |-
    - In scope: Compare connected sheet deletion with upstream question behavior, keyboard response and return to the worksheet. Fix confirmed differences only.
    - Out of scope: unrelated refactors not required for "Audit Calc sheet deletion confirmation and native response feedback".
  Plan: "1. CODER compare native sheet deletion and shared Yes/No response feedback. 2. Align highlighted answer with keyboard focus, restore question glyph and Alt cues using existing actions. 3. Check confirmation, cancellation, focus restoration and short viewport behavior with targeted tests."
  Verify Steps: "Compare pinned sheet deletion, VCL question layout, Colibre asset and default focus behavior. Run targeted Calc sheet and shared question tests, Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T05:58:27.453Z — VERIFY — ok

    By: CODER

    Note: Passed Colibre comparison, 45 targeted Calc tests, 25 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T05:58:26.757Z, excerpt_hash=sha256:b5dd059e26e889b79f09e276d2f8503c27b6cd3cdc5ddd43fb05548ff3183136

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300549-839VAC/blueprint/resolved-snapshot.json
    - old_digest: 1bb75dd788d34d3732c37177daaba974089fe5a1b9689266461d06f9e93b9016
    - current_digest: 1bb75dd788d34d3732c37177daaba974089fe5a1b9689266461d06f9e93b9016
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300549-839VAC

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300549-839VAC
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.839VAC.config.ts --project calc --workers=1 --timeout=30000 calc/dialog-surfaces.spec.ts -g "sheet question moves"
    Result: fail before fix. No remained white with keyboard focus while Yes still looked primary.
    Command: cmp vendor/libreoffice-reference/icon-themes/colibre_svg/vcl/res/querybox.svg apps/office/src/icon-themes/colibre_svg/vcl/res/querybox.svg
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.839VAC.config.ts --project calc --workers=1 --timeout=30000 calc/dialog-surfaces.spec.ts -g "Calc delete|Calc sheet question|Calc compact deletion|Calc deletion dialogs|range deletion keeps|Calc Goal Seek"
    Command: cd apps/office && npm run test:calc -- calc-sheet-delete.test calc-label-ranges.test calc-scenarios.test calc-links.test calc-sheet-tab-dialogs.test calc-database-range.test calc-goal-seek.test calc-clear-contents.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx apps/office/src/vcl/browser/dialog-mnemonics.tsx apps/office/src/sc/browser/presentation/calc-goal-seek.test.tsx apps/office/e2e/calc/dialog-surfaces.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx apps/office/src/vcl/browser/dialog-mnemonics.tsx apps/office/src/sc/browser/presentation/calc-goal-seek.test.tsx apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/vcl/browser/styles.css && node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx apps/office/src/vcl/browser/dialog-mnemonics.tsx apps/office/src/sc/browser/presentation/calc-goal-seek.test.tsx apps/office/e2e/calc/dialog-surfaces.spec.ts
    Result: pass. Initial compact question overflow of 6px resolved by reducing vertical content padding on short screens. Final repeat passed 25 Chrome scenarios and 45 Calc tests covering focused answers, No default for Goal Seek, keyboard responses, undo, long names and both deletion layouts.
    Evidence: Pinned tabvwshf.cxx sets Yes for ordinary sheet deletion. viewfun2.cxx sets No for Goal Seek. VCL dlgctrl.cxx ImplDlgCtrlUpdateDefButton follows focus, layout.cxx and stdtext.cxx use querybox, and syswin.cxx toggles mnemonics with Mod2.
    Scope: Shared Calc sheet question and matching Delete Contents accelerator labels. Compared pinned sources without desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit Calc sheet deletion confirmation and native response feedback

Compare connected sheet deletion with upstream question behavior, keyboard response and return to the worksheet. Fix confirmed differences only.

## Scope

- In scope: Compare connected sheet deletion with upstream question behavior, keyboard response and return to the worksheet. Fix confirmed differences only.
- Out of scope: unrelated refactors not required for "Audit Calc sheet deletion confirmation and native response feedback".

## Plan

1. CODER compare native sheet deletion and shared Yes/No response feedback. 2. Align highlighted answer with keyboard focus, restore question glyph and Alt cues using existing actions. 3. Check confirmation, cancellation, focus restoration and short viewport behavior with targeted tests.

## Verify Steps

Compare pinned sheet deletion, VCL question layout, Colibre asset and default focus behavior. Run targeted Calc sheet and shared question tests, Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T05:58:27.453Z — VERIFY — ok

By: CODER

Note: Passed Colibre comparison, 45 targeted Calc tests, 25 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T05:58:26.757Z, excerpt_hash=sha256:b5dd059e26e889b79f09e276d2f8503c27b6cd3cdc5ddd43fb05548ff3183136

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300549-839VAC/blueprint/resolved-snapshot.json
- old_digest: 1bb75dd788d34d3732c37177daaba974089fe5a1b9689266461d06f9e93b9016
- current_digest: 1bb75dd788d34d3732c37177daaba974089fe5a1b9689266461d06f9e93b9016
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300549-839VAC

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300549-839VAC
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.839VAC.config.ts --project calc --workers=1 --timeout=30000 calc/dialog-surfaces.spec.ts -g "sheet question moves"
Result: fail before fix. No remained white with keyboard focus while Yes still looked primary.
Command: cmp vendor/libreoffice-reference/icon-themes/colibre_svg/vcl/res/querybox.svg apps/office/src/icon-themes/colibre_svg/vcl/res/querybox.svg
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.839VAC.config.ts --project calc --workers=1 --timeout=30000 calc/dialog-surfaces.spec.ts -g "Calc delete|Calc sheet question|Calc compact deletion|Calc deletion dialogs|range deletion keeps|Calc Goal Seek"
Command: cd apps/office && npm run test:calc -- calc-sheet-delete.test calc-label-ranges.test calc-scenarios.test calc-links.test calc-sheet-tab-dialogs.test calc-database-range.test calc-goal-seek.test calc-clear-contents.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx apps/office/src/vcl/browser/dialog-mnemonics.tsx apps/office/src/sc/browser/presentation/calc-goal-seek.test.tsx apps/office/e2e/calc/dialog-surfaces.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx apps/office/src/vcl/browser/dialog-mnemonics.tsx apps/office/src/sc/browser/presentation/calc-goal-seek.test.tsx apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/vcl/browser/styles.css && node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx apps/office/src/vcl/browser/dialog-mnemonics.tsx apps/office/src/sc/browser/presentation/calc-goal-seek.test.tsx apps/office/e2e/calc/dialog-surfaces.spec.ts
Result: pass. Initial compact question overflow of 6px resolved by reducing vertical content padding on short screens. Final repeat passed 25 Chrome scenarios and 45 Calc tests covering focused answers, No default for Goal Seek, keyboard responses, undo, long names and both deletion layouts.
Evidence: Pinned tabvwshf.cxx sets Yes for ordinary sheet deletion. viewfun2.cxx sets No for Goal Seek. VCL dlgctrl.cxx ImplDlgCtrlUpdateDefButton follows focus, layout.cxx and stdtext.cxx use querybox, and syswin.cxx toggles mnemonics with Mod2.
Scope: Shared Calc sheet question and matching Delete Contents accelerator labels. Compared pinned sources without desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
