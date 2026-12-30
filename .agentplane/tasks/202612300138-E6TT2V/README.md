---
id: "202612300138-E6TT2V"
title: "Align Calc validity dropdown and AutoFilter date tree controls"
result_summary: "Align Calc validity button geometry and activation and restore date tree icons"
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
  updated_at: "2026-12-30T01:38:32.509Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T01:42:19.283Z"
  updated_by: "CODER"
  note: "Passed 30 targeted Calc tests, six Chrome scenarios, pinned Colibre comparisons, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T01:42:19.808Z"
  updated_by: "EVALUATOR"
  note: "Align Calc validity button geometry and activation and restore date tree icons"
  evaluated_sha: "13adab16c084910e864bb3cf404619f61a8fa89f"
  blueprint_digest: "0f18790fc68a1dd0f02d835457d734e32b845151c046208599d05d6039074165"
  evidence_refs:
    - ".agentplane/tasks/202612300138-E6TT2V/README.md"
    - ".agentplane/tasks/202612300138-E6TT2V/quality/20261230-014219808-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300138-E6TT2V/quality/20261230-014219808-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300138-E6TT2V/quality/20261230-014219808-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300138-E6TT2V/blueprint/resolved-snapshot.json"
    - "13adab16c084910e864bb3cf404619f61a8fa89f"
  findings:
    - "Passed 30 targeted Calc tests, six Chrome scenarios, pinned Colibre comparisons, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "13adab16c084910e864bb3cf404619f61a8fa89f"
  message: "🐛 E6TT2V code: Align Calc validity button geometry and activation and restore date tree icons"
comments:
  -
    author: "CODER"
    body: "Start: Compare Calc validity and filter tree buttons with upstream controls."
  -
    author: "CODER"
    body: "Verified: Passed 30 targeted Calc tests, six Chrome scenarios, pinned Colibre comparisons, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T01:38:32.868Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare Calc validity and filter tree buttons with upstream controls."
  -
    type: "verify"
    at: "2026-12-30T01:42:19.283Z"
    author: "CODER"
    state: "ok"
    note: "Passed 30 targeted Calc tests, six Chrome scenarios, pinned Colibre comparisons, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T01:43:25.071Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 30 targeted Calc tests, six Chrome scenarios, pinned Colibre comparisons, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T01:43:25.072Z"
doc_updated_by: "CODER"
description: "Compare existing list and tree buttons with pinned Calc controls, fix rendering and keyboard or mouse discrepancies and cover the affected interactions."
sections:
  Summary: |-
    Align Calc validity dropdown and AutoFilter date tree controls

    Compare existing list and tree buttons with pinned Calc controls, fix rendering and keyboard or mouse discrepancies and cover the affected interactions.
  Scope: |-
    - In scope: Compare existing list and tree buttons with pinned Calc controls, fix rendering and keyboard or mouse discrepancies and cover the affected interactions.
    - Out of scope: unrelated refactors not required for "Align Calc validity dropdown and AutoFilter date tree controls".
  Plan: "Trace validity button and date expanders to VCL and Calc sources. Replace font-dependent arrows, correct confirmed interaction or positioning differences and exercise existing commands."
  Verify Steps: "Inspect pinned Calc and VCL. Run targeted Calc validation and AutoFilter unit tests and Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T01:42:19.283Z — VERIFY — ok

    By: CODER

    Note: Passed 30 targeted Calc tests, six Chrome scenarios, pinned Colibre comparisons, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T01:42:18.624Z, excerpt_hash=sha256:737f5932b25d4baa93ac40a198963d3bb8c639f0f4d2d59ab81f960863fe71a7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300138-E6TT2V/blueprint/resolved-snapshot.json
    - old_digest: 0f18790fc68a1dd0f02d835457d734e32b845151c046208599d05d6039074165
    - current_digest: 0f18790fc68a1dd0f02d835457d734e32b845151c046208599d05d6039074165
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300138-E6TT2V

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300138-E6TT2V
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.E6TT2V.config.ts --project calc --workers=1 --timeout=45000 autofilter-button.spec.ts validation-button.spec.ts cell-selection.spec.ts -g "validity dropdown|AutoFilter date keys"
    Result: fail before fix. Missing date tree image. The wrapped Allow field required a combobox role locator before the geometry test could run.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.E6TT2V.config.ts --project calc --workers=1 --timeout=45000 autofilter-button.spec.ts validation-button.spec.ts cell-selection.spec.ts -g "AutoFilter|validity dropdown|data selection list"
    Command: cd apps/office && npm run test:calc -- calc-validation calc-validity-dialog calc-autofilter --maxWorkers=1 --testTimeout=120000
    Command: for name in plus minus; do cmp apps/office/src/icon-themes/colibre_svg/res/$name.svg vendor/libreoffice-reference/icon-themes/colibre_svg/res/$name.svg || exit 1; done
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/ScAutoFilterDates.tsx apps/office/src/sc/browser/presentation/calc-autofilter.test.tsx apps/office/src/sc/browser/presentation/calc-validation.test.tsx apps/office/e2e/calc/autofilter-button.spec.ts apps/office/e2e/calc/validation-button.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/ScAutoFilterDates.tsx apps/office/src/sc/browser/presentation/calc-autofilter.test.tsx apps/office/src/sc/browser/presentation/calc-validation.test.tsx apps/office/e2e/calc/autofilter-button.spec.ts apps/office/e2e/calc/validation-button.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/ScAutoFilterDates.tsx apps/office/src/sc/browser/presentation/calc-autofilter.test.tsx apps/office/src/sc/browser/presentation/calc-validation.test.tsx apps/office/e2e/calc/autofilter-button.spec.ts apps/office/e2e/calc/validation-button.spec.ts
    Result: pass
    Evidence: gridwin4.cxx GetListValButtonRect uses first row height and next visible column after a merge. gridwin.cxx launches on press. cbuttonw.cxx draws a shaft and triangle. VCL svimpbox.cxx and bitmaps.hlst reference plus and minus. Verified real Chrome press before release, Escape, Enter, list commit, date mouse and keyboard disclosure and preserved checks. Unit coverage includes narrow geometry after a hidden column.
    Scope: existing buttons only. Browser size cap retained at 20 CSS pixels in place of platform font and scrollbar metrics. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc validity dropdown and AutoFilter date tree controls

Compare existing list and tree buttons with pinned Calc controls, fix rendering and keyboard or mouse discrepancies and cover the affected interactions.

## Scope

- In scope: Compare existing list and tree buttons with pinned Calc controls, fix rendering and keyboard or mouse discrepancies and cover the affected interactions.
- Out of scope: unrelated refactors not required for "Align Calc validity dropdown and AutoFilter date tree controls".

## Plan

Trace validity button and date expanders to VCL and Calc sources. Replace font-dependent arrows, correct confirmed interaction or positioning differences and exercise existing commands.

## Verify Steps

Inspect pinned Calc and VCL. Run targeted Calc validation and AutoFilter unit tests and Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T01:42:19.283Z — VERIFY — ok

By: CODER

Note: Passed 30 targeted Calc tests, six Chrome scenarios, pinned Colibre comparisons, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T01:42:18.624Z, excerpt_hash=sha256:737f5932b25d4baa93ac40a198963d3bb8c639f0f4d2d59ab81f960863fe71a7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300138-E6TT2V/blueprint/resolved-snapshot.json
- old_digest: 0f18790fc68a1dd0f02d835457d734e32b845151c046208599d05d6039074165
- current_digest: 0f18790fc68a1dd0f02d835457d734e32b845151c046208599d05d6039074165
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300138-E6TT2V

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300138-E6TT2V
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.E6TT2V.config.ts --project calc --workers=1 --timeout=45000 autofilter-button.spec.ts validation-button.spec.ts cell-selection.spec.ts -g "validity dropdown|AutoFilter date keys"
Result: fail before fix. Missing date tree image. The wrapped Allow field required a combobox role locator before the geometry test could run.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.E6TT2V.config.ts --project calc --workers=1 --timeout=45000 autofilter-button.spec.ts validation-button.spec.ts cell-selection.spec.ts -g "AutoFilter|validity dropdown|data selection list"
Command: cd apps/office && npm run test:calc -- calc-validation calc-validity-dialog calc-autofilter --maxWorkers=1 --testTimeout=120000
Command: for name in plus minus; do cmp apps/office/src/icon-themes/colibre_svg/res/$name.svg vendor/libreoffice-reference/icon-themes/colibre_svg/res/$name.svg || exit 1; done
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/ScAutoFilterDates.tsx apps/office/src/sc/browser/presentation/calc-autofilter.test.tsx apps/office/src/sc/browser/presentation/calc-validation.test.tsx apps/office/e2e/calc/autofilter-button.spec.ts apps/office/e2e/calc/validation-button.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/ScAutoFilterDates.tsx apps/office/src/sc/browser/presentation/calc-autofilter.test.tsx apps/office/src/sc/browser/presentation/calc-validation.test.tsx apps/office/e2e/calc/autofilter-button.spec.ts apps/office/e2e/calc/validation-button.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScGridWindow.tsx apps/office/src/sc/browser/presentation/ScValidationOverlay.tsx apps/office/src/sc/browser/presentation/ScAutoFilterDates.tsx apps/office/src/sc/browser/presentation/calc-autofilter.test.tsx apps/office/src/sc/browser/presentation/calc-validation.test.tsx apps/office/e2e/calc/autofilter-button.spec.ts apps/office/e2e/calc/validation-button.spec.ts
Result: pass
Evidence: gridwin4.cxx GetListValButtonRect uses first row height and next visible column after a merge. gridwin.cxx launches on press. cbuttonw.cxx draws a shaft and triangle. VCL svimpbox.cxx and bitmaps.hlst reference plus and minus. Verified real Chrome press before release, Escape, Enter, list commit, date mouse and keyboard disclosure and preserved checks. Unit coverage includes narrow geometry after a hidden column.
Scope: existing buttons only. Browser size cap retained at 20 CSS pixels in place of platform font and scrollbar metrics. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
