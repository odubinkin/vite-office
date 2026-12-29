---
id: "202612291355-SKHF3C"
title: "Align special character grid navigation and compact layout with LibreOffice"
result_summary: "Align special character grid navigation and repeat insertion with LibreOffice"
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
  updated_at: "2026-12-29T13:55:50.198Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T14:02:13.026Z"
  updated_by: "CODER"
  note: "Passed 10 targeted Calc and Writer tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T14:02:13.679Z"
  updated_by: "EVALUATOR"
  note: "Align special character grid navigation and repeat insertion with LibreOffice"
  evaluated_sha: "8a43f545dffd46f5574f3ae8bf3acb4fdd16f30a"
  blueprint_digest: "176a5680cf9246e2cc64b6fac0639779988b68537d79fb5df1a15ed342d735c8"
  evidence_refs:
    - ".agentplane/tasks/202612291355-SKHF3C/README.md"
    - ".agentplane/tasks/202612291355-SKHF3C/quality/20261229-140213679-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291355-SKHF3C/quality/20261229-140213679-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291355-SKHF3C/quality/20261229-140213679-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291355-SKHF3C/blueprint/resolved-snapshot.json"
    - "8a43f545dffd46f5574f3ae8bf3acb4fdd16f30a"
  findings:
    - "Passed 10 targeted Calc and Writer tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "8a43f545dffd46f5574f3ae8bf3acb4fdd16f30a"
  message: "🐛 SKHF3C code: Align special character grid navigation and repeat insertion with LibreOffice"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct character grid navigation and layout issues."
  -
    author: "CODER"
    body: "Verified: Passed 10 targeted Calc and Writer tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T13:55:50.563Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct character grid navigation and layout issues."
  -
    type: "verify"
    at: "2026-12-29T14:02:13.026Z"
    author: "CODER"
    state: "ok"
    note: "Passed 10 targeted Calc and Writer tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T14:03:24.372Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 10 targeted Calc and Writer tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T14:03:24.372Z"
doc_updated_by: "CODER"
description: "Verify main and filtered character grid keyboard selection, insertion and viewport behavior in the connected shared picker. Correct confirmed differences and add targeted coverage."
sections:
  Summary: |-
    Align special character grid navigation and compact layout with LibreOffice

    Verify main and filtered character grid keyboard selection, insertion and viewport behavior in the connected shared picker. Correct confirmed differences and add targeted coverage.
  Scope: |-
    - In scope: Verify main and filtered character grid keyboard selection, insertion and viewport behavior in the connected shared picker. Correct confirmed differences and add targeted coverage.
    - Out of scope: unrelated refactors not required for "Align special character grid navigation and compact layout with LibreOffice".
  Plan: "Compare character grid controls to pinned LibreOffice, reproduce discrepancies in targeted tests, fix existing grid travel and layout, run targeted checks and close."
  Verify Steps: |-
    1. Compare character grid navigation with pinned LibreOffice character map source.
    2. Run targeted Calc and Writer picker tests including browser navigation.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T14:02:13.026Z — VERIFY — ok

    By: CODER

    Note: Passed 10 targeted Calc and Writer tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T14:02:12.355Z, excerpt_hash=sha256:99fa890c8c4d26c852cfb2b1bcfc32051abe369612fd4d52b77c4e3429015ca1

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291355-SKHF3C/blueprint/resolved-snapshot.json
    - old_digest: 176a5680cf9246e2cc64b6fac0639779988b68537d79fb5df1a15ed342d735c8
    - current_digest: 176a5680cf9246e2cc64b6fac0639779988b68537d79fb5df1a15ed342d735c8
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291355-SKHF3C

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291355-SKHF3C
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
    Command: cd apps/office && npm run test:calc -- calc-character-map --maxWorkers=1 --testTimeout=120000 && npm run test:writer -- WriterSearchTwoLinesPage --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.SKHF3C.config.ts --workers=1 --project=calc calc/standard-toolbar.spec.ts
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/sc/browser/presentation/CalcSheetDialogs.tsx apps/office/src/sc/browser/presentation/calc-character-map.test.tsx apps/office/src/sc/browser/workflows/calc-character-map-workflow.ts apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/sc/browser/presentation/CalcSheetDialogs.tsx apps/office/src/sc/browser/presentation/calc-character-map.test.tsx apps/office/src/sc/browser/workflows/calc-character-map-workflow.ts apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/sc/browser/presentation/CalcSheetDialogs.tsx apps/office/src/sc/browser/presentation/calc-character-map.test.tsx apps/office/src/sc/browser/workflows/calc-character-map-workflow.ts apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx
    Result: pass
    Evidence: Compared svx/charmap.hxx, charmap.cxx, searchcharmap.cxx and cuicharmap.cxx with Calc cellsh1.cxx. ArrowDown initially stayed on A. It now reaches Q in a 16 by 8 grid. Checked paging, search, focus visibility at 640x360 and 320x600, Space, double click, Enter, rich selection and restarted edit rejection. The temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
    Scope: Existing Calc and Writer character picker and Calc document insertion only.
id_source: "generated"
---
## Summary

Align special character grid navigation and compact layout with LibreOffice

Verify main and filtered character grid keyboard selection, insertion and viewport behavior in the connected shared picker. Correct confirmed differences and add targeted coverage.

## Scope

- In scope: Verify main and filtered character grid keyboard selection, insertion and viewport behavior in the connected shared picker. Correct confirmed differences and add targeted coverage.
- Out of scope: unrelated refactors not required for "Align special character grid navigation and compact layout with LibreOffice".

## Plan

Compare character grid controls to pinned LibreOffice, reproduce discrepancies in targeted tests, fix existing grid travel and layout, run targeted checks and close.

## Verify Steps

1. Compare character grid navigation with pinned LibreOffice character map source.
2. Run targeted Calc and Writer picker tests including browser navigation.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T14:02:13.026Z — VERIFY — ok

By: CODER

Note: Passed 10 targeted Calc and Writer tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T14:02:12.355Z, excerpt_hash=sha256:99fa890c8c4d26c852cfb2b1bcfc32051abe369612fd4d52b77c4e3429015ca1

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291355-SKHF3C/blueprint/resolved-snapshot.json
- old_digest: 176a5680cf9246e2cc64b6fac0639779988b68537d79fb5df1a15ed342d735c8
- current_digest: 176a5680cf9246e2cc64b6fac0639779988b68537d79fb5df1a15ed342d735c8
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291355-SKHF3C

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291355-SKHF3C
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
Command: cd apps/office && npm run test:calc -- calc-character-map --maxWorkers=1 --testTimeout=120000 && npm run test:writer -- WriterSearchTwoLinesPage --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.SKHF3C.config.ts --workers=1 --project=calc calc/standard-toolbar.spec.ts
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/sc/browser/presentation/CalcSheetDialogs.tsx apps/office/src/sc/browser/presentation/calc-character-map.test.tsx apps/office/src/sc/browser/workflows/calc-character-map-workflow.ts apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/sc/browser/presentation/CalcSheetDialogs.tsx apps/office/src/sc/browser/presentation/calc-character-map.test.tsx apps/office/src/sc/browser/workflows/calc-character-map-workflow.ts apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/sc/browser/presentation/CalcSheetDialogs.tsx apps/office/src/sc/browser/presentation/calc-character-map.test.tsx apps/office/src/sc/browser/workflows/calc-character-map-workflow.ts apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx
Result: pass
Evidence: Compared svx/charmap.hxx, charmap.cxx, searchcharmap.cxx and cuicharmap.cxx with Calc cellsh1.cxx. ArrowDown initially stayed on A. It now reaches Q in a 16 by 8 grid. Checked paging, search, focus visibility at 640x360 and 320x600, Space, double click, Enter, rich selection and restarted edit rejection. The temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
Scope: Existing Calc and Writer character picker and Calc document insertion only.
