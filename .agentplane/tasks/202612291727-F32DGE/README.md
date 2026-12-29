---
id: "202612291727-F32DGE"
title: "Restore Calc filter reference input keyboard and focus behavior"
result_summary: "Preserve manual Calc filter range picking and restore focus on completion"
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
  updated_at: "2026-12-29T17:27:31.982Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T17:33:16.369Z"
  updated_by: "CODER"
  note: "Passed 11 Calc tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T17:33:16.885Z"
  updated_by: "EVALUATOR"
  note: "Preserve manual Calc filter range picking and restore focus on completion"
  evaluated_sha: "8a878a5b9bd473094db09ab732a627313823056c"
  blueprint_digest: "772af44196e61bb7f9e182c75d9ae43f22406cb1a8b215877f2b113a1804fd9c"
  evidence_refs:
    - ".agentplane/tasks/202612291727-F32DGE/README.md"
    - ".agentplane/tasks/202612291727-F32DGE/quality/20261229-173316885-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291727-F32DGE/quality/20261229-173316885-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291727-F32DGE/quality/20261229-173316885-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291727-F32DGE/blueprint/resolved-snapshot.json"
    - "8a878a5b9bd473094db09ab732a627313823056c"
  findings:
    - "Passed 11 Calc tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "8a878a5b9bd473094db09ab732a627313823056c"
  message: "🐛 F32DGE code: Preserve manual Calc filter range picking and restore focus on completion"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct Calc filter reference picking."
  -
    author: "CODER"
    body: "Verified: Passed 11 Calc tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T17:27:32.346Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Calc filter reference picking."
  -
    type: "verify"
    at: "2026-12-29T17:33:16.369Z"
    author: "CODER"
    state: "ok"
    note: "Passed 11 Calc tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T17:34:24.749Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 11 Calc tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T17:34:24.750Z"
doc_updated_by: "CODER"
description: "Align connected Standard Filter and Advanced Filter range picking with pinned LibreOffice, preserving drafts, selection and keyboard focus."
sections:
  Summary: |-
    Restore Calc filter reference input keyboard and focus behavior

    Align connected Standard Filter and Advanced Filter range picking with pinned LibreOffice, preserving drafts, selection and keyboard focus.
  Scope: |-
    - In scope: Align connected Standard Filter and Advanced Filter range picking with pinned LibreOffice, preserving drafts, selection and keyboard focus.
    - Out of scope: unrelated refactors not required for "Restore Calc filter reference input keyboard and focus behavior".
  Plan: "Compare Calc filter reference behavior to upstream, reproduce incorrect focus or keyboard handling, correct existing controls, test and close."
  Verify Steps: |-
    1. Compare filter range picking with pinned Calc source.
    2. Run targeted Calc unit and browser tests including filter picker focus and keyboard.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T17:33:16.369Z — VERIFY — ok

    By: CODER

    Note: Passed 11 Calc tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T17:33:15.650Z, excerpt_hash=sha256:f2ad39aee8b7e28f0e59935fff28a0d7fc59b0abf769bb6499e09998425ec5a9

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291727-F32DGE/blueprint/resolved-snapshot.json
    - old_digest: 772af44196e61bb7f9e182c75d9ae43f22406cb1a8b215877f2b113a1804fd9c
    - current_digest: 772af44196e61bb7f9e182c75d9ae43f22406cb1a8b215877f2b113a1804fd9c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291727-F32DGE

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291727-F32DGE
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
    Command: cd apps/office && npm run test:calc -- calc-query-copy calc-advanced-filter calc-standard-filter --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.F32DGE.config.ts --workers=1 --project=calc dialog-surfaces.spec.ts --timeout=60000 -g "filter reference|keeps Standard Filter|keeps Advanced Filter|range picker keeps the worksheet"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-advanced-filter.test.tsx apps/office/src/sc/browser/presentation/calc-query-copy.test.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDestination.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScSpecialFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/use-filter-reference.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-advanced-filter.test.tsx apps/office/src/sc/browser/presentation/calc-query-copy.test.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDestination.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScSpecialFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/use-filter-reference.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-advanced-filter.test.tsx apps/office/src/sc/browser/presentation/calc-query-copy.test.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDestination.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScSpecialFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/use-filter-reference.ts
    Result: pass
    Evidence: Compared pinned ScFilterDlg and ScSpecialFilterDlg SetReference and SetActive, ScFormulaReferenceHelper::CanInputDone and ActivateHdl, formula RefEdit and RefButton keyboard handling. Both dialogs initially failed focus assertions. Standard Filter also intercepted D4 while picking. Confirmed compact picker access, retained manual selection after mouse up, Enter and Escape recovery, temporary reverse drags and cross-sheet results. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
    Scope: Connected Standard Filter and Advanced Filter range and destination edits, shared reference handler and tests.
id_source: "generated"
---
## Summary

Restore Calc filter reference input keyboard and focus behavior

Align connected Standard Filter and Advanced Filter range picking with pinned LibreOffice, preserving drafts, selection and keyboard focus.

## Scope

- In scope: Align connected Standard Filter and Advanced Filter range picking with pinned LibreOffice, preserving drafts, selection and keyboard focus.
- Out of scope: unrelated refactors not required for "Restore Calc filter reference input keyboard and focus behavior".

## Plan

Compare Calc filter reference behavior to upstream, reproduce incorrect focus or keyboard handling, correct existing controls, test and close.

## Verify Steps

1. Compare filter range picking with pinned Calc source.
2. Run targeted Calc unit and browser tests including filter picker focus and keyboard.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T17:33:16.369Z — VERIFY — ok

By: CODER

Note: Passed 11 Calc tests, 5 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T17:33:15.650Z, excerpt_hash=sha256:f2ad39aee8b7e28f0e59935fff28a0d7fc59b0abf769bb6499e09998425ec5a9

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291727-F32DGE/blueprint/resolved-snapshot.json
- old_digest: 772af44196e61bb7f9e182c75d9ae43f22406cb1a8b215877f2b113a1804fd9c
- current_digest: 772af44196e61bb7f9e182c75d9ae43f22406cb1a8b215877f2b113a1804fd9c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291727-F32DGE

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291727-F32DGE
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
Command: cd apps/office && npm run test:calc -- calc-query-copy calc-advanced-filter calc-standard-filter --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.F32DGE.config.ts --workers=1 --project=calc dialog-surfaces.spec.ts --timeout=60000 -g "filter reference|keeps Standard Filter|keeps Advanced Filter|range picker keeps the worksheet"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-advanced-filter.test.tsx apps/office/src/sc/browser/presentation/calc-query-copy.test.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDestination.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScSpecialFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/use-filter-reference.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-advanced-filter.test.tsx apps/office/src/sc/browser/presentation/calc-query-copy.test.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDestination.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScSpecialFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/use-filter-reference.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/calc-advanced-filter.test.tsx apps/office/src/sc/browser/presentation/calc-query-copy.test.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDestination.tsx apps/office/src/sc/browser/presentation/dbgui/ScFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScSpecialFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/use-filter-reference.ts
Result: pass
Evidence: Compared pinned ScFilterDlg and ScSpecialFilterDlg SetReference and SetActive, ScFormulaReferenceHelper::CanInputDone and ActivateHdl, formula RefEdit and RefButton keyboard handling. Both dialogs initially failed focus assertions. Standard Filter also intercepted D4 while picking. Confirmed compact picker access, retained manual selection after mouse up, Enter and Escape recovery, temporary reverse drags and cross-sheet results. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
Scope: Connected Standard Filter and Advanced Filter range and destination edits, shared reference handler and tests.
