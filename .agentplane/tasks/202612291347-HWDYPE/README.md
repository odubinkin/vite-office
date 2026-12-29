---
id: "202612291347-HWDYPE"
title: "Audit Calc toolbar controls and popup presentation"
result_summary: "Align Calc symbol popup and shared character history keyboard travel with VCL"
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
  updated_at: "2026-12-29T13:48:13.764Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T13:53:57.873Z"
  updated_by: "CODER"
  note: "Passed 9 targeted Calc and Writer tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T13:53:58.416Z"
  updated_by: "EVALUATOR"
  note: "Align Calc symbol popup and shared character history keyboard travel with VCL"
  evaluated_sha: "cf458374e88d6fbe832ee7fd38fc0c2dded4c4e6"
  blueprint_digest: "d2f0e65216805cb6e8ba2b9d9ff76bfd78a9320f05195acf634c9d592035aba7"
  evidence_refs:
    - ".agentplane/tasks/202612291347-HWDYPE/README.md"
    - ".agentplane/tasks/202612291347-HWDYPE/quality/20261229-135358416-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291347-HWDYPE/quality/20261229-135358416-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291347-HWDYPE/quality/20261229-135358416-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291347-HWDYPE/blueprint/resolved-snapshot.json"
    - "cf458374e88d6fbe832ee7fd38fc0c2dded4c4e6"
  findings:
    - "Passed 9 targeted Calc and Writer tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "cf458374e88d6fbe832ee7fd38fc0c2dded4c4e6"
  message: "🐛 HWDYPE code: Align Calc symbol popup and shared character history keyboard travel with VCL"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct Calc toolbar presentation and popup issues."
  -
    author: "CODER"
    body: "Verified: Passed 9 targeted Calc and Writer tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T13:48:14.167Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Calc toolbar presentation and popup issues."
  -
    type: "verify"
    at: "2026-12-29T13:53:57.873Z"
    author: "CODER"
    state: "ok"
    note: "Passed 9 targeted Calc and Writer tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T13:55:06.205Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 9 targeted Calc and Writer tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T13:55:06.205Z"
doc_updated_by: "CODER"
description: "Compare connected toolbar controls and popup behavior to pinned Calc sources, fix confirmed presentation and interaction issues and verify with targeted tests."
sections:
  Summary: |-
    Audit Calc toolbar controls and popup presentation

    Compare connected toolbar controls and popup behavior to pinned Calc sources, fix confirmed presentation and interaction issues and verify with targeted tests.
  Scope: |-
    - In scope: Compare connected toolbar controls and popup behavior to pinned Calc sources, fix confirmed presentation and interaction issues and verify with targeted tests.
    - Out of scope: unrelated refactors not required for "Audit Calc toolbar controls and popup presentation".
  Plan: "Compare Calc toolbar controls to pinned LibreOffice, reproduce discrepancies in targeted tests, fix existing toolbar behavior and layout, run targeted checks and close."
  Verify Steps: |-
    1. Compare toolbar controls and popups with pinned LibreOffice resources.
    2. Run targeted Calc toolbar tests including browser coverage.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T13:53:57.873Z — VERIFY — ok

    By: CODER

    Note: Passed 9 targeted Calc and Writer tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T13:53:57.143Z, excerpt_hash=sha256:377a9c4c2026d05f105e83a9954640bf48a16145db6f046a4ca54d6e4feae1eb

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291347-HWDYPE/blueprint/resolved-snapshot.json
    - old_digest: d2f0e65216805cb6e8ba2b9d9ff76bfd78a9320f05195acf634c9d592035aba7
    - current_digest: d2f0e65216805cb6e8ba2b9d9ff76bfd78a9320f05195acf634c9d592035aba7
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291347-HWDYPE

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291347-HWDYPE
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.HWDYPE.config.ts --workers=1 --project=calc calc/standard-toolbar.spec.ts
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/sc/browser/presentation/CalcStandardToolbar.tsx apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx apps/office/src/svx/browser/dialog/character-map.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/sc/browser/presentation/CalcStandardToolbar.tsx apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx apps/office/src/svx/browser/dialog/character-map.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/sc/browser/presentation/CalcStandardToolbar.tsx apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx apps/office/src/svx/browser/dialog/character-map.ts
    Result: pass
    Evidence: Pinned sfx2/uiconfig/ui/charmapcontrol.ui uses six columns and cui/uiconfig/ui/specialcharacters.ui uses sixteen. VCL iconviewimpl.cxx moves across visible entries and clamps incomplete rows. SfxCharmapContainer restores each group cursor on focus and shares character info text between tooltip and popup. Before this change ArrowDown did not reach the seventh entry. Verified keyboard insertion into A1, Tab and Shift+Tab between groups, partial rows, Unicode tooltips, full picker layout and all 19 connected icon buttons at 1280 and 390 pixels. Chrome used a temporary copy of .agentplane/tmp/playwright.local.config.ts removed after testing.
    Scope: Existing Calc Symbol toolbar control and shared character history groups in Calc and Writer. No additional commands.
id_source: "generated"
---
## Summary

Audit Calc toolbar controls and popup presentation

Compare connected toolbar controls and popup behavior to pinned Calc sources, fix confirmed presentation and interaction issues and verify with targeted tests.

## Scope

- In scope: Compare connected toolbar controls and popup behavior to pinned Calc sources, fix confirmed presentation and interaction issues and verify with targeted tests.
- Out of scope: unrelated refactors not required for "Audit Calc toolbar controls and popup presentation".

## Plan

Compare Calc toolbar controls to pinned LibreOffice, reproduce discrepancies in targeted tests, fix existing toolbar behavior and layout, run targeted checks and close.

## Verify Steps

1. Compare toolbar controls and popups with pinned LibreOffice resources.
2. Run targeted Calc toolbar tests including browser coverage.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T13:53:57.873Z — VERIFY — ok

By: CODER

Note: Passed 9 targeted Calc and Writer tests, 4 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T13:53:57.143Z, excerpt_hash=sha256:377a9c4c2026d05f105e83a9954640bf48a16145db6f046a4ca54d6e4feae1eb

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291347-HWDYPE/blueprint/resolved-snapshot.json
- old_digest: d2f0e65216805cb6e8ba2b9d9ff76bfd78a9320f05195acf634c9d592035aba7
- current_digest: d2f0e65216805cb6e8ba2b9d9ff76bfd78a9320f05195acf634c9d592035aba7
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291347-HWDYPE

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291347-HWDYPE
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
Command: node_modules/.bin/playwright test --config apps/office/playwright.HWDYPE.config.ts --workers=1 --project=calc calc/standard-toolbar.spec.ts
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/sc/browser/presentation/CalcStandardToolbar.tsx apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx apps/office/src/svx/browser/dialog/character-map.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/sc/browser/presentation/CalcStandardToolbar.tsx apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx apps/office/src/svx/browser/dialog/character-map.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/sc/browser/presentation/CalcStandardToolbar.tsx apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx apps/office/src/svx/browser/dialog/character-map.ts
Result: pass
Evidence: Pinned sfx2/uiconfig/ui/charmapcontrol.ui uses six columns and cui/uiconfig/ui/specialcharacters.ui uses sixteen. VCL iconviewimpl.cxx moves across visible entries and clamps incomplete rows. SfxCharmapContainer restores each group cursor on focus and shares character info text between tooltip and popup. Before this change ArrowDown did not reach the seventh entry. Verified keyboard insertion into A1, Tab and Shift+Tab between groups, partial rows, Unicode tooltips, full picker layout and all 19 connected icon buttons at 1280 and 390 pixels. Chrome used a temporary copy of .agentplane/tmp/playwright.local.config.ts removed after testing.
Scope: Existing Calc Symbol toolbar control and shared character history groups in Calc and Writer. No additional commands.
