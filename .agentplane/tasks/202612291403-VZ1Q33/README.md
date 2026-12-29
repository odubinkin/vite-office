---
id: "202612291403-VZ1Q33"
title: "Align recent and favorite character interactions with LibreOffice"
result_summary: "Separate character history preview and document activation"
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
  updated_at: "2026-12-29T14:04:43.942Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T14:07:21.537Z"
  updated_by: "CODER"
  note: "Passed 10 targeted Calc and Writer tests, 7 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T14:07:22.045Z"
  updated_by: "EVALUATOR"
  note: "Separate character history preview and document activation"
  evaluated_sha: "97e6894dae733298ef2023ec734cbd177d43e844"
  blueprint_digest: "62544e5a03dfe9937d9845b6cd53071b1c08cbb1bc5c09986c3727a1e60d088f"
  evidence_refs:
    - ".agentplane/tasks/202612291403-VZ1Q33/README.md"
    - ".agentplane/tasks/202612291403-VZ1Q33/quality/20261229-140722045-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291403-VZ1Q33/quality/20261229-140722045-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291403-VZ1Q33/quality/20261229-140722045-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291403-VZ1Q33/blueprint/resolved-snapshot.json"
    - "97e6894dae733298ef2023ec734cbd177d43e844"
  findings:
    - "Passed 10 targeted Calc and Writer tests, 7 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "97e6894dae733298ef2023ec734cbd177d43e844"
  message: "🐛 VZ1Q33 code: Separate character history preview and document activation"
comments:
  -
    author: "CODER"
    body: "Start: Align history preview and frame activation in the existing character dialog with pinned LibreOffice."
  -
    author: "CODER"
    body: "Verified: Passed 10 targeted Calc and Writer tests, 7 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T14:04:44.306Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Align history preview and frame activation in the existing character dialog with pinned LibreOffice."
  -
    type: "verify"
    at: "2026-12-29T14:07:21.537Z"
    author: "CODER"
    state: "ok"
    note: "Passed 10 targeted Calc and Writer tests, 7 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T14:08:13.072Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 10 targeted Calc and Writer tests, 7 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T14:08:13.073Z"
doc_updated_by: "CODER"
description: "Audit the existing character history controls in Calc and Writer, correct selection and activation mismatches and verify with focused tests."
sections:
  Summary: |-
    Align recent and favorite character interactions with LibreOffice

    Audit the existing character history controls in Calc and Writer, correct selection and activation mismatches and verify with focused tests.
  Scope: |-
    - In scope: Audit the existing character history controls in Calc and Writer, correct selection and activation mismatches and verify with focused tests.
    - Out of scope: unrelated refactors not required for "Align recent and favorite character interactions with LibreOffice".
  Plan: "Compare Sfx icon view selection, focus and activation in the full picker and toolbar. Separate preview from dispatch and cover Calc frame and Writer chooser with regressions. Verify targeted behavior and close."
  Verify Steps: |-
    1. Compare pinned SfxCharmapContainer, SvxCharacterMap and IconView with the shared controls.
    2. Run focused Calc and Writer picker tests plus Calc standard toolbar in Chrome.
    3. Run ESLint, Prettier and git diff --check on changes.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T14:07:21.537Z — VERIFY — ok

    By: CODER

    Note: Passed 10 targeted Calc and Writer tests, 7 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T14:07:20.850Z, excerpt_hash=sha256:611eeee8133a34477b8ed08288c25d2e270fd558f770ba43f4b911209b54562a

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291403-VZ1Q33/blueprint/resolved-snapshot.json
    - old_digest: 62544e5a03dfe9937d9845b6cd53071b1c08cbb1bc5c09986c3727a1e60d088f
    - current_digest: 62544e5a03dfe9937d9845b6cd53071b1c08cbb1bc5c09986c3727a1e60d088f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291403-VZ1Q33

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291403-VZ1Q33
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.VZ1Q33.config.ts --workers=1 --project=calc calc/standard-toolbar.spec.ts
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/sc/browser/presentation/CalcStandardToolbar.tsx apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchTwoLinesPage.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/sc/browser/presentation/CalcStandardToolbar.tsx apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchTwoLinesPage.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/sc/browser/presentation/CalcStandardToolbar.tsx apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchTwoLinesPage.test.tsx
    Result: pass
    Evidence: Compared sfx2/source/control/charmapcontainer.cxx, svx/source/dialog/cuicharmap.cxx, vcl/source/treelist/iconviewimpl.cxx and the activation settings in specialcharacters.ui and charmapcontrol.ui. The new Chrome test initially received 20AC after moving to yen. Verified A5 and decimal 165 on focus, context Escape, hover isolation, repeated activation, retained recent order and final A¥£©A text. Writer selection remained local. Temporary Playwright configuration used installed Chrome and was removed.
    Scope: Existing history views in Calc symbol popup and shared special character picker.
id_source: "generated"
---
## Summary

Align recent and favorite character interactions with LibreOffice

Audit the existing character history controls in Calc and Writer, correct selection and activation mismatches and verify with focused tests.

## Scope

- In scope: Audit the existing character history controls in Calc and Writer, correct selection and activation mismatches and verify with focused tests.
- Out of scope: unrelated refactors not required for "Align recent and favorite character interactions with LibreOffice".

## Plan

Compare Sfx icon view selection, focus and activation in the full picker and toolbar. Separate preview from dispatch and cover Calc frame and Writer chooser with regressions. Verify targeted behavior and close.

## Verify Steps

1. Compare pinned SfxCharmapContainer, SvxCharacterMap and IconView with the shared controls.
2. Run focused Calc and Writer picker tests plus Calc standard toolbar in Chrome.
3. Run ESLint, Prettier and git diff --check on changes.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T14:07:21.537Z — VERIFY — ok

By: CODER

Note: Passed 10 targeted Calc and Writer tests, 7 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T14:07:20.850Z, excerpt_hash=sha256:611eeee8133a34477b8ed08288c25d2e270fd558f770ba43f4b911209b54562a

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291403-VZ1Q33/blueprint/resolved-snapshot.json
- old_digest: 62544e5a03dfe9937d9845b6cd53071b1c08cbb1bc5c09986c3727a1e60d088f
- current_digest: 62544e5a03dfe9937d9845b6cd53071b1c08cbb1bc5c09986c3727a1e60d088f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291403-VZ1Q33

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291403-VZ1Q33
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
Command: node_modules/.bin/playwright test --config apps/office/playwright.VZ1Q33.config.ts --workers=1 --project=calc calc/standard-toolbar.spec.ts
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/sc/browser/presentation/CalcStandardToolbar.tsx apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchTwoLinesPage.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/sc/browser/presentation/CalcStandardToolbar.tsx apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchTwoLinesPage.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/standard-toolbar.spec.ts apps/office/src/sc/browser/presentation/CalcStandardToolbar.tsx apps/office/src/svx/browser/dialog/SpecialCharacterDialog.tsx apps/office/src/sw/browser/presentation/WriterSearchTwoLinesPage.test.tsx
Result: pass
Evidence: Compared sfx2/source/control/charmapcontainer.cxx, svx/source/dialog/cuicharmap.cxx, vcl/source/treelist/iconviewimpl.cxx and the activation settings in specialcharacters.ui and charmapcontrol.ui. The new Chrome test initially received 20AC after moving to yen. Verified A5 and decimal 165 on focus, context Escape, hover isolation, repeated activation, retained recent order and final A¥£©A text. Writer selection remained local. Temporary Playwright configuration used installed Chrome and was removed.
Scope: Existing history views in Calc symbol popup and shared special character picker.
