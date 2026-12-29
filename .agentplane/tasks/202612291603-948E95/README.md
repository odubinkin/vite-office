---
id: "202612291603-948E95"
title: "Align Calc statistical dialog reference fields and compact layout"
result_summary: "Align Calc statistics dialog reference activation, icons and compact layout"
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
  updated_at: "2026-12-29T16:03:14.401Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T16:08:12.477Z"
  updated_by: "CODER"
  note: "Passed 36 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T16:08:13.042Z"
  updated_by: "EVALUATOR"
  note: "Align Calc statistics dialog reference activation, icons and compact layout"
  evaluated_sha: "de9122f3c7ee09e60fa72174b213cf006dcdfab6"
  blueprint_digest: "a8d9f575361220f7527a59d5a3c45c5488fadd8e04243aa5757c54f13f680abd"
  evidence_refs:
    - ".agentplane/tasks/202612291603-948E95/README.md"
    - ".agentplane/tasks/202612291603-948E95/quality/20261229-160813042-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291603-948E95/quality/20261229-160813042-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291603-948E95/quality/20261229-160813042-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291603-948E95/blueprint/resolved-snapshot.json"
    - "de9122f3c7ee09e60fa72174b213cf006dcdfab6"
  findings:
    - "Passed 36 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "de9122f3c7ee09e60fa72174b213cf006dcdfab6"
  message: "🐛 948E95 code: Align Calc statistics dialog reference activation, icons and compact layout"
comments:
  -
    author: "CODER"
    body: "Start: Audit existing Calc statistical dialog reference picker surfaces, compact layout and keyboard navigation."
  -
    author: "CODER"
    body: "Verified: Passed 36 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T16:03:14.767Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing Calc statistical dialog reference picker surfaces, compact layout and keyboard navigation."
  -
    type: "verify"
    at: "2026-12-29T16:08:12.477Z"
    author: "CODER"
    state: "ok"
    note: "Passed 36 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T16:09:26.683Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 36 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T16:09:26.684Z"
doc_updated_by: "CODER"
description: "Audit existing statistical tools against pinned Calc. Repair confirmed discrepancies in field ownership, picker activation, dialog layout and keyboard behavior. Validate on targeted tests and Chrome."
sections:
  Summary: |-
    Align Calc statistical dialog reference fields and compact layout

    Audit existing statistical tools against pinned Calc. Repair confirmed discrepancies in field ownership, picker activation, dialog layout and keyboard behavior. Validate on targeted tests and Chrome.
  Scope: |-
    - In scope: Audit existing statistical tools against pinned Calc. Repair confirmed discrepancies in field ownership, picker activation, dialog layout and keyboard behavior. Validate on targeted tests and Chrome.
    - Out of scope: unrelated refactors not required for "Align Calc statistical dialog reference fields and compact layout".
  Plan: "Inspect Calc statistical dialog reference picker rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare Calc statistical dialog reference picker dialog with shared UI and pinned Calc reference handling.
    2. Run targeted browser scenarios for layout and keyboard travel.
    3. Check ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T16:08:12.477Z — VERIFY — ok

    By: CODER

    Note: Passed 36 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T16:08:11.796Z, excerpt_hash=sha256:c4b1535863e77caab9ffe159f99e945fece8b7b39fa22990b83f4a91700c6277

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291603-948E95/blueprint/resolved-snapshot.json
    - old_digest: a8d9f575361220f7527a59d5a3c45c5488fadd8e04243aa5757c54f13f680abd
    - current_digest: a8d9f575361220f7527a59d5a3c45c5488fadd8e04243aa5757c54f13f680abd
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291603-948E95

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291603-948E95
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
    Command: cd apps/office && npm run test:calc -- calc-descriptive-statistics calc-sampling calc-random-fill calc-two-variable-statistics calc-anova calc-matrix-comparison calc-series-statistics --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.948E95.config.ts --workers=1 --project=calc calc/dialog-surfaces.spec.ts -g "Calc statistics picker" --timeout=22000
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/ScRandomNumberGeneratorDialog.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/ScSamplingDialog.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/ScStatisticsInputOutputDialog.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/use-statistics-reference-fields.tsx apps/office/src/sc/browser/presentation/calc-descriptive-statistics.test.tsx apps/office/src/sc/browser/presentation/calc-random-fill.test.tsx apps/office/src/sc/browser/presentation/calc-sampling.test.tsx apps/office/src/sc/browser/presentation/calc-two-variable-statistics.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/ScRandomNumberGeneratorDialog.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/ScSamplingDialog.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/ScStatisticsInputOutputDialog.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/use-statistics-reference-fields.tsx apps/office/src/sc/browser/presentation/calc-descriptive-statistics.test.tsx apps/office/src/sc/browser/presentation/calc-random-fill.test.tsx apps/office/src/sc/browser/presentation/calc-sampling.test.tsx apps/office/src/sc/browser/presentation/calc-two-variable-statistics.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/ScRandomNumberGeneratorDialog.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/ScSamplingDialog.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/ScStatisticsInputOutputDialog.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/use-statistics-reference-fields.tsx apps/office/src/sc/browser/presentation/calc-descriptive-statistics.test.tsx apps/office/src/sc/browser/presentation/calc-random-fill.test.tsx apps/office/src/sc/browser/presentation/calc-sampling.test.tsx apps/office/src/sc/browser/presentation/calc-two-variable-statistics.test.tsx
    Result: pass
    Evidence: Chrome reproduced premature expansion in four representative dialogs. Compared SetReference and focus handlers in pinned StatisticsDialogs and CanInputDone in anyrefdg.hxx. Verified explicit picking, grid drag, focus via the reference button, SVG icons and compact controls through twelve live dialogs. Updated existing unit scenarios to explicitly expand the manual picker. Temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
    Scope: Existing Calc statistical tools, sampling, random number generator and shared reference buttons.
id_source: "generated"
---
## Summary

Align Calc statistical dialog reference fields and compact layout

Audit existing statistical tools against pinned Calc. Repair confirmed discrepancies in field ownership, picker activation, dialog layout and keyboard behavior. Validate on targeted tests and Chrome.

## Scope

- In scope: Audit existing statistical tools against pinned Calc. Repair confirmed discrepancies in field ownership, picker activation, dialog layout and keyboard behavior. Validate on targeted tests and Chrome.
- Out of scope: unrelated refactors not required for "Align Calc statistical dialog reference fields and compact layout".

## Plan

Inspect Calc statistical dialog reference picker rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare Calc statistical dialog reference picker dialog with shared UI and pinned Calc reference handling.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T16:08:12.477Z — VERIFY — ok

By: CODER

Note: Passed 36 targeted Calc tests, 12 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T16:08:11.796Z, excerpt_hash=sha256:c4b1535863e77caab9ffe159f99e945fece8b7b39fa22990b83f4a91700c6277

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291603-948E95/blueprint/resolved-snapshot.json
- old_digest: a8d9f575361220f7527a59d5a3c45c5488fadd8e04243aa5757c54f13f680abd
- current_digest: a8d9f575361220f7527a59d5a3c45c5488fadd8e04243aa5757c54f13f680abd
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291603-948E95

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291603-948E95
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
Command: cd apps/office && npm run test:calc -- calc-descriptive-statistics calc-sampling calc-random-fill calc-two-variable-statistics calc-anova calc-matrix-comparison calc-series-statistics --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.948E95.config.ts --workers=1 --project=calc calc/dialog-surfaces.spec.ts -g "Calc statistics picker" --timeout=22000
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/ScRandomNumberGeneratorDialog.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/ScSamplingDialog.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/ScStatisticsInputOutputDialog.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/use-statistics-reference-fields.tsx apps/office/src/sc/browser/presentation/calc-descriptive-statistics.test.tsx apps/office/src/sc/browser/presentation/calc-random-fill.test.tsx apps/office/src/sc/browser/presentation/calc-sampling.test.tsx apps/office/src/sc/browser/presentation/calc-two-variable-statistics.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/ScRandomNumberGeneratorDialog.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/ScSamplingDialog.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/ScStatisticsInputOutputDialog.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/use-statistics-reference-fields.tsx apps/office/src/sc/browser/presentation/calc-descriptive-statistics.test.tsx apps/office/src/sc/browser/presentation/calc-random-fill.test.tsx apps/office/src/sc/browser/presentation/calc-sampling.test.tsx apps/office/src/sc/browser/presentation/calc-two-variable-statistics.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/ScRandomNumberGeneratorDialog.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/ScSamplingDialog.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/ScStatisticsInputOutputDialog.tsx apps/office/src/sc/browser/presentation/StatisticsDialogs/use-statistics-reference-fields.tsx apps/office/src/sc/browser/presentation/calc-descriptive-statistics.test.tsx apps/office/src/sc/browser/presentation/calc-random-fill.test.tsx apps/office/src/sc/browser/presentation/calc-sampling.test.tsx apps/office/src/sc/browser/presentation/calc-two-variable-statistics.test.tsx
Result: pass
Evidence: Chrome reproduced premature expansion in four representative dialogs. Compared SetReference and focus handlers in pinned StatisticsDialogs and CanInputDone in anyrefdg.hxx. Verified explicit picking, grid drag, focus via the reference button, SVG icons and compact controls through twelve live dialogs. Updated existing unit scenarios to explicitly expand the manual picker. Temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
Scope: Existing Calc statistical tools, sampling, random number generator and shared reference buttons.
