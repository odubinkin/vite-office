---
id: "202612291547-HPMPMH"
title: "Align Calc Consolidate and database range reference controls"
result_summary: "Align Calc consolidation and database range picking and deletion confirmation"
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
  updated_at: "2026-12-29T15:48:00.295Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T15:52:40.566Z"
  updated_by: "CODER"
  note: "Passed 23 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T15:52:41.077Z"
  updated_by: "EVALUATOR"
  note: "Align Calc consolidation and database range picking and deletion confirmation"
  evaluated_sha: "5859f4a12da5a9b2e4188d4d607c7b2a64de4e54"
  blueprint_digest: "8ebd9794606e8637d0c2fe6f4e6d858d937b836e8bc70632f1ee2e9f8c3cda48"
  evidence_refs:
    - ".agentplane/tasks/202612291547-HPMPMH/README.md"
    - ".agentplane/tasks/202612291547-HPMPMH/quality/20261229-155241077-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291547-HPMPMH/quality/20261229-155241077-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291547-HPMPMH/quality/20261229-155241077-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291547-HPMPMH/blueprint/resolved-snapshot.json"
    - "5859f4a12da5a9b2e4188d4d607c7b2a64de4e54"
  findings:
    - "Passed 23 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "5859f4a12da5a9b2e4188d4d607c7b2a64de4e54"
  message: "🐛 HPMPMH code: Align Calc consolidation and database range picking and deletion confirmation"
comments:
  -
    author: "CODER"
    body: "Start: Audit existing Calc consolidation and database range reference picker surfaces, compact layout and keyboard navigation."
  -
    author: "CODER"
    body: "Verified: Passed 23 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T15:48:00.654Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing Calc consolidation and database range reference picker surfaces, compact layout and keyboard navigation."
  -
    type: "verify"
    at: "2026-12-29T15:52:40.566Z"
    author: "CODER"
    state: "ok"
    note: "Passed 23 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T15:53:45.583Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 23 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T15:53:45.584Z"
doc_updated_by: "CODER"
description: "Audit existing database range and consolidation dialogs for native picker activation, focus, icon consistency and compact geometry. Verify through targeted Calc browser and unit tests."
sections:
  Summary: |-
    Align Calc Consolidate and database range reference controls

    Audit existing database range and consolidation dialogs for native picker activation, focus, icon consistency and compact geometry. Verify through targeted Calc browser and unit tests.
  Scope: |-
    - In scope: Audit existing database range and consolidation dialogs for native picker activation, focus, icon consistency and compact geometry. Verify through targeted Calc browser and unit tests.
    - Out of scope: unrelated refactors not required for "Align Calc Consolidate and database range reference controls".
  Plan: "Inspect Calc consolidation and database range reference picker rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare Calc consolidation and database range reference picker dialog with shared UI and pinned Calc reference handling.
    2. Run targeted browser scenarios for layout and keyboard travel.
    3. Check ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T15:52:40.566Z — VERIFY — ok

    By: CODER

    Note: Passed 23 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T15:52:39.927Z, excerpt_hash=sha256:6ba7bda91398b224c68a8e262de2ff684c4f3d3093a621614defddeca15da43c

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291547-HPMPMH/blueprint/resolved-snapshot.json
    - old_digest: 8ebd9794606e8637d0c2fe6f4e6d858d937b836e8bc70632f1ee2e9f8c3cda48
    - current_digest: 8ebd9794606e8637d0c2fe6f4e6d858d937b836e8bc70632f1ee2e9f8c3cda48
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291547-HPMPMH

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291547-HPMPMH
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
    Command: cd apps/office && npm run test:calc -- calc-database-range calc-consolidation calc-named-ranges calc-label-ranges calc-validity-dialog --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.HPMPMH.config.ts --workers=1 --project=calc calc/dialog-surfaces.spec.ts -g "Calc keeps Consolidate|Calc name dialogs|Calc keeps Validity|Calc reference picker|Calc database range|Calc consolidation picker" --timeout=27000
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/calc-database-range.test.tsx apps/office/src/sc/browser/presentation/dbgui/ScConsolidateDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScDbNameDlg.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/calc-database-range.test.tsx apps/office/src/sc/browser/presentation/dbgui/ScConsolidateDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScDbNameDlg.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/calc-database-range.test.tsx apps/office/src/sc/browser/presentation/dbgui/ScConsolidateDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScDbNameDlg.tsx
    Result: pass
    Evidence: Chrome reproduced Enter leaving both reference pickers collapsed. Verified RefEdit and RefButton activation against funcutl.cxx and anyrefdg.cxx, reverse drag source and destination against consdlg.cxx, deletion default and name focus against dbnamdlg.cxx. Checked draft preservation, opaque shared confirmation and compact geometry. Temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
    Scope: Existing Calc database range and consolidation dialogs and shared reference control.
id_source: "generated"
---
## Summary

Align Calc Consolidate and database range reference controls

Audit existing database range and consolidation dialogs for native picker activation, focus, icon consistency and compact geometry. Verify through targeted Calc browser and unit tests.

## Scope

- In scope: Audit existing database range and consolidation dialogs for native picker activation, focus, icon consistency and compact geometry. Verify through targeted Calc browser and unit tests.
- Out of scope: unrelated refactors not required for "Align Calc Consolidate and database range reference controls".

## Plan

Inspect Calc consolidation and database range reference picker rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare Calc consolidation and database range reference picker dialog with shared UI and pinned Calc reference handling.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T15:52:40.566Z — VERIFY — ok

By: CODER

Note: Passed 23 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T15:52:39.927Z, excerpt_hash=sha256:6ba7bda91398b224c68a8e262de2ff684c4f3d3093a621614defddeca15da43c

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291547-HPMPMH/blueprint/resolved-snapshot.json
- old_digest: 8ebd9794606e8637d0c2fe6f4e6d858d937b836e8bc70632f1ee2e9f8c3cda48
- current_digest: 8ebd9794606e8637d0c2fe6f4e6d858d937b836e8bc70632f1ee2e9f8c3cda48
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291547-HPMPMH

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291547-HPMPMH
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
Command: cd apps/office && npm run test:calc -- calc-database-range calc-consolidation calc-named-ranges calc-label-ranges calc-validity-dialog --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.HPMPMH.config.ts --workers=1 --project=calc calc/dialog-surfaces.spec.ts -g "Calc keeps Consolidate|Calc name dialogs|Calc keeps Validity|Calc reference picker|Calc database range|Calc consolidation picker" --timeout=27000
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/calc-database-range.test.tsx apps/office/src/sc/browser/presentation/dbgui/ScConsolidateDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScDbNameDlg.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/calc-database-range.test.tsx apps/office/src/sc/browser/presentation/dbgui/ScConsolidateDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScDbNameDlg.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/calc-database-range.test.tsx apps/office/src/sc/browser/presentation/dbgui/ScConsolidateDlg.tsx apps/office/src/sc/browser/presentation/dbgui/ScDbNameDlg.tsx
Result: pass
Evidence: Chrome reproduced Enter leaving both reference pickers collapsed. Verified RefEdit and RefButton activation against funcutl.cxx and anyrefdg.cxx, reverse drag source and destination against consdlg.cxx, deletion default and name focus against dbnamdlg.cxx. Checked draft preservation, opaque shared confirmation and compact geometry. Temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
Scope: Existing Calc database range and consolidation dialogs and shared reference control.
