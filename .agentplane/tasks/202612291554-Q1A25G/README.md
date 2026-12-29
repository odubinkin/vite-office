---
id: "202612291554-Q1A25G"
title: "Align Calc print range editing and picker behavior"
result_summary: "Preserve Calc print range selection and apply the active print preset"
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
  updated_at: "2026-12-29T15:54:21.962Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T15:57:09.097Z"
  updated_by: "CODER"
  note: "Passed 6 targeted Calc tests, 2 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T15:57:09.612Z"
  updated_by: "EVALUATOR"
  note: "Preserve Calc print range selection and apply the active print preset"
  evaluated_sha: "37daa9094e87fce5da1bbb7ec31cf7be4f4da708"
  blueprint_digest: "ee7780fecd6564c57a0f3b58218684ca439f4d74c9a34e50d94cf94ff66e624f"
  evidence_refs:
    - ".agentplane/tasks/202612291554-Q1A25G/README.md"
    - ".agentplane/tasks/202612291554-Q1A25G/quality/20261229-155709612-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291554-Q1A25G/quality/20261229-155709612-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291554-Q1A25G/quality/20261229-155709612-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291554-Q1A25G/blueprint/resolved-snapshot.json"
    - "37daa9094e87fce5da1bbb7ec31cf7be4f4da708"
  findings:
    - "Passed 6 targeted Calc tests, 2 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "37daa9094e87fce5da1bbb7ec31cf7be4f4da708"
  message: "🐛 Q1A25G code: Preserve Calc print range selection and apply the active print preset"
comments:
  -
    author: "CODER"
    body: "Start: Audit existing Calc print range reference picker surfaces, compact layout and keyboard navigation."
  -
    author: "CODER"
    body: "Verified: Passed 6 targeted Calc tests, 2 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T15:54:22.320Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing Calc print range reference picker surfaces, compact layout and keyboard navigation."
  -
    type: "verify"
    at: "2026-12-29T15:57:09.097Z"
    author: "CODER"
    state: "ok"
    note: "Passed 6 targeted Calc tests, 2 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T15:58:13.557Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 6 targeted Calc tests, 2 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T15:58:13.558Z"
doc_updated_by: "CODER"
description: "Compare the connected print ranges dialog with pinned Calc, audit range replacement, keyboard focus, icon buttons and compact layout. Fix confirmed discrepancies and add targeted tests."
sections:
  Summary: |-
    Align Calc print range editing and picker behavior

    Compare the connected print ranges dialog with pinned Calc, audit range replacement, keyboard focus, icon buttons and compact layout. Fix confirmed discrepancies and add targeted tests.
  Scope: |-
    - In scope: Compare the connected print ranges dialog with pinned Calc, audit range replacement, keyboard focus, icon buttons and compact layout. Fix confirmed discrepancies and add targeted tests.
    - Out of scope: unrelated refactors not required for "Align Calc print range editing and picker behavior".
  Plan: "Inspect Calc print range reference picker rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare Calc print range reference picker dialog with shared UI and pinned Calc reference handling.
    2. Run targeted browser scenarios for layout and keyboard travel.
    3. Check ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T15:57:09.097Z — VERIFY — ok

    By: CODER

    Note: Passed 6 targeted Calc tests, 2 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T15:57:08.453Z, excerpt_hash=sha256:66fd5f252312814f4790b08fe66165bd8d9adac3a50356f64281344647c35032

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291554-Q1A25G/blueprint/resolved-snapshot.json
    - old_digest: ee7780fecd6564c57a0f3b58218684ca439f4d74c9a34e50d94cf94ff66e624f
    - current_digest: ee7780fecd6564c57a0f3b58218684ca439f4d74c9a34e50d94cf94ff66e624f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291554-Q1A25G

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291554-Q1A25G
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
    Command: cd apps/office && npm run test:calc -- calc-print-areas --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.Q1A25G.config.ts --workers=1 --project=calc calc/dialog-surfaces.spec.ts -g "Calc print range" --timeout=25000
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScPrintAreasDlg.tsx apps/office/src/sc/browser/presentation/calc-print-areas.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScPrintAreasDlg.tsx apps/office/src/sc/browser/presentation/calc-print-areas.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScPrintAreasDlg.tsx apps/office/src/sc/browser/presentation/calc-print-areas.test.tsx
    Result: pass
    Evidence: Chrome reproduced loss of adjacent areas and compact dialog overflow. A targeted document test reproduced stale entire-sheet printing after preset change. Compared with ScPrintAreasDlg::SetReference and Impl_BtnHdl in areasdlg.cxx and ToggleCollapsed in anyrefdg.cxx. Verified replacement offsets, row and column drag, focus and compact geometry. Temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
    Scope: Existing Calc Edit Print Ranges dialog.
id_source: "generated"
---
## Summary

Align Calc print range editing and picker behavior

Compare the connected print ranges dialog with pinned Calc, audit range replacement, keyboard focus, icon buttons and compact layout. Fix confirmed discrepancies and add targeted tests.

## Scope

- In scope: Compare the connected print ranges dialog with pinned Calc, audit range replacement, keyboard focus, icon buttons and compact layout. Fix confirmed discrepancies and add targeted tests.
- Out of scope: unrelated refactors not required for "Align Calc print range editing and picker behavior".

## Plan

Inspect Calc print range reference picker rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare Calc print range reference picker dialog with shared UI and pinned Calc reference handling.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T15:57:09.097Z — VERIFY — ok

By: CODER

Note: Passed 6 targeted Calc tests, 2 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T15:57:08.453Z, excerpt_hash=sha256:66fd5f252312814f4790b08fe66165bd8d9adac3a50356f64281344647c35032

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291554-Q1A25G/blueprint/resolved-snapshot.json
- old_digest: ee7780fecd6564c57a0f3b58218684ca439f4d74c9a34e50d94cf94ff66e624f
- current_digest: ee7780fecd6564c57a0f3b58218684ca439f4d74c9a34e50d94cf94ff66e624f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291554-Q1A25G

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291554-Q1A25G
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
Command: cd apps/office && npm run test:calc -- calc-print-areas --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.Q1A25G.config.ts --workers=1 --project=calc calc/dialog-surfaces.spec.ts -g "Calc print range" --timeout=25000
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScPrintAreasDlg.tsx apps/office/src/sc/browser/presentation/calc-print-areas.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScPrintAreasDlg.tsx apps/office/src/sc/browser/presentation/calc-print-areas.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScPrintAreasDlg.tsx apps/office/src/sc/browser/presentation/calc-print-areas.test.tsx
Result: pass
Evidence: Chrome reproduced loss of adjacent areas and compact dialog overflow. A targeted document test reproduced stale entire-sheet printing after preset change. Compared with ScPrintAreasDlg::SetReference and Impl_BtnHdl in areasdlg.cxx and ToggleCollapsed in anyrefdg.cxx. Verified replacement offsets, row and column drag, focus and compact geometry. Temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
Scope: Existing Calc Edit Print Ranges dialog.
