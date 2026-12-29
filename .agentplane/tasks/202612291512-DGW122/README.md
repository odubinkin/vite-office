---
id: "202612291512-DGW122"
title: "Audit Calc delete dialog keyboard and selection behavior"
result_summary: "Align Calc deletion dialog focus travel, mnemonics and default actions"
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
  updated_at: "2026-12-29T15:12:32.753Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T15:16:20.404Z"
  updated_by: "CODER"
  note: "Passed 33 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T15:16:20.990Z"
  updated_by: "EVALUATOR"
  note: "Align Calc deletion dialog focus travel, mnemonics and default actions"
  evaluated_sha: "d440dc54165eaefaf77f615e7f705a7d168e9d48"
  blueprint_digest: "48790afb690a9eb1eb50bdce88b7668c638f21cda84bba94bfe2d42bf617e5f6"
  evidence_refs:
    - ".agentplane/tasks/202612291512-DGW122/README.md"
    - ".agentplane/tasks/202612291512-DGW122/quality/20261229-151620990-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291512-DGW122/quality/20261229-151620990-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291512-DGW122/quality/20261229-151620990-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291512-DGW122/blueprint/resolved-snapshot.json"
    - "d440dc54165eaefaf77f615e7f705a7d168e9d48"
  findings:
    - "Passed 33 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "d440dc54165eaefaf77f615e7f705a7d168e9d48"
  message: "🐛 DGW122 code: Align Calc deletion dialog focus travel, mnemonics and default actions"
comments:
  -
    author: "CODER"
    body: "Start: Review Calc deletion dialog keyboard and retained state against pinned sources."
  -
    author: "CODER"
    body: "Verified: Passed 33 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T15:12:33.265Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Review Calc deletion dialog keyboard and retained state against pinned sources."
  -
    type: "verify"
    at: "2026-12-29T15:16:20.404Z"
    author: "CODER"
    state: "ok"
    note: "Passed 33 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T15:17:53.059Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 33 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T15:17:53.060Z"
doc_updated_by: "CODER"
description: "Verify existing Delete Contents and Delete Sheet actions against pinned Calc, including keyboard ownership, options, cancellation and focus. Repair confirmed discrepancies."
sections:
  Summary: |-
    Audit Calc delete dialog keyboard and selection behavior

    Verify existing Delete Contents and Delete Sheet actions against pinned Calc, including keyboard ownership, options, cancellation and focus. Repair confirmed discrepancies.
  Scope: |-
    - In scope: Verify existing Delete Contents and Delete Sheet actions against pinned Calc, including keyboard ownership, options, cancellation and focus. Repair confirmed discrepancies.
    - Out of scope: unrelated refactors not required for "Audit Calc delete dialog keyboard and selection behavior".
  Plan: "Compare Calc delete dialogs and selection state with pinned sources. Reproduce mismatches in Chrome, fix existing paths and verify keyboard actions, focus, cancellation, and retained state."
  Verify Steps: |-
    1. Compare upstream delete dialog decisions and browser implementation.
    2. Run focused Calc tests and Chrome checks for delete dialogs.
    3. Run ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T15:16:20.404Z — VERIFY — ok

    By: CODER

    Note: Passed 33 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T15:16:19.729Z, excerpt_hash=sha256:de2bb96cd7138bb4e12e5b0f16aa4d7ab1693b36068824b922b36954bc1d8d64

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291512-DGW122/blueprint/resolved-snapshot.json
    - old_digest: 48790afb690a9eb1eb50bdce88b7668c638f21cda84bba94bfe2d42bf617e5f6
    - current_digest: 48790afb690a9eb1eb50bdce88b7668c638f21cda84bba94bfe2d42bf617e5f6
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291512-DGW122

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291512-DGW122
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
    Command: cd apps/office && npm run test:calc -- calc-clear-contents calc-sheet-delete calc-deselect calc-auto-fill --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.DGW122.config.ts --workers=1 --project=calc calc/dialog-surfaces.spec.ts -g "Calc delete|Calc sheet question"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/source/ui/miscdlgs/delcodlg.ts apps/office/src/vcl/browser/dialog-controls.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/source/ui/miscdlgs/delcodlg.ts apps/office/src/vcl/browser/dialog-controls.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/source/ui/miscdlgs/delcodlg.ts apps/office/src/vcl/browser/dialog-controls.ts
    Result: pass
    Evidence: Compared vcl/source/window/dlgctrl.cxx, vcl/inc/strings.hrc, deletecontents.ui, delcodlg.cxx and tabvwshf.cxx. Chrome reproduced lost keyboard travel from OK, ignored Alt+T and ignored ArrowLeft in the sheet question. Verified every category and master mnemonic, disabled controls, acceptance versus cancellation, sheet focus, Yes/No mnemonics and Ctrl+Z restoring sheet contents, plus opaque surfaces at four sizes. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
    Scope: Current Delete Contents and shared sheet question controls, focused keyboard and layout checks on ordinary sheets.
id_source: "generated"
---
## Summary

Audit Calc delete dialog keyboard and selection behavior

Verify existing Delete Contents and Delete Sheet actions against pinned Calc, including keyboard ownership, options, cancellation and focus. Repair confirmed discrepancies.

## Scope

- In scope: Verify existing Delete Contents and Delete Sheet actions against pinned Calc, including keyboard ownership, options, cancellation and focus. Repair confirmed discrepancies.
- Out of scope: unrelated refactors not required for "Audit Calc delete dialog keyboard and selection behavior".

## Plan

Compare Calc delete dialogs and selection state with pinned sources. Reproduce mismatches in Chrome, fix existing paths and verify keyboard actions, focus, cancellation, and retained state.

## Verify Steps

1. Compare upstream delete dialog decisions and browser implementation.
2. Run focused Calc tests and Chrome checks for delete dialogs.
3. Run ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T15:16:20.404Z — VERIFY — ok

By: CODER

Note: Passed 33 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T15:16:19.729Z, excerpt_hash=sha256:de2bb96cd7138bb4e12e5b0f16aa4d7ab1693b36068824b922b36954bc1d8d64

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291512-DGW122/blueprint/resolved-snapshot.json
- old_digest: 48790afb690a9eb1eb50bdce88b7668c638f21cda84bba94bfe2d42bf617e5f6
- current_digest: 48790afb690a9eb1eb50bdce88b7668c638f21cda84bba94bfe2d42bf617e5f6
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291512-DGW122

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291512-DGW122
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
Command: cd apps/office && npm run test:calc -- calc-clear-contents calc-sheet-delete calc-deselect calc-auto-fill --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.DGW122.config.ts --workers=1 --project=calc calc/dialog-surfaces.spec.ts -g "Calc delete|Calc sheet question"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/source/ui/miscdlgs/delcodlg.ts apps/office/src/vcl/browser/dialog-controls.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/source/ui/miscdlgs/delcodlg.ts apps/office/src/vcl/browser/dialog-controls.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScDeleteContentsDlg.tsx apps/office/src/sc/browser/presentation/ScSheetQuestionDlg.tsx apps/office/src/sc/source/ui/miscdlgs/delcodlg.ts apps/office/src/vcl/browser/dialog-controls.ts
Result: pass
Evidence: Compared vcl/source/window/dlgctrl.cxx, vcl/inc/strings.hrc, deletecontents.ui, delcodlg.cxx and tabvwshf.cxx. Chrome reproduced lost keyboard travel from OK, ignored Alt+T and ignored ArrowLeft in the sheet question. Verified every category and master mnemonic, disabled controls, acceptance versus cancellation, sheet focus, Yes/No mnemonics and Ctrl+Z restoring sheet contents, plus opaque surfaces at four sizes. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
Scope: Current Delete Contents and shared sheet question controls, focused keyboard and layout checks on ordinary sheets.
