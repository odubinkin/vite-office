---
id: "202612291541-1FK4E9"
title: "Audit Calc reference picking in validation and named ranges"
result_summary: "Restore Calc name and validation picker focus and activation with shared icon buttons"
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
  updated_at: "2026-12-29T15:41:53.753Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T15:46:18.708Z"
  updated_by: "CODER"
  note: "Passed 13 targeted Calc tests, 3 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T15:46:19.216Z"
  updated_by: "EVALUATOR"
  note: "Restore Calc name and validation picker focus and activation with shared icon buttons"
  evaluated_sha: "eb5f185395ada36b2afeaf600e874e2a3795dd33"
  blueprint_digest: "3f004a159f4091bb00455f6d25120064b49257bf4794fdd418f582007f1167c4"
  evidence_refs:
    - ".agentplane/tasks/202612291541-1FK4E9/README.md"
    - ".agentplane/tasks/202612291541-1FK4E9/quality/20261229-154619216-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291541-1FK4E9/quality/20261229-154619216-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291541-1FK4E9/quality/20261229-154619216-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291541-1FK4E9/blueprint/resolved-snapshot.json"
    - "eb5f185395ada36b2afeaf600e874e2a3795dd33"
  findings:
    - "Passed 13 targeted Calc tests, 3 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "eb5f185395ada36b2afeaf600e874e2a3795dd33"
  message: "🐛 1FK4E9 code: Restore Calc name and validation picker focus and activation with shared icon buttons"
comments:
  -
    author: "CODER"
    body: "Start: Audit existing Calc validation and name reference picker surfaces, compact layout and keyboard navigation."
  -
    author: "CODER"
    body: "Verified: Passed 13 targeted Calc tests, 3 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T15:41:54.108Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing Calc validation and name reference picker surfaces, compact layout and keyboard navigation."
  -
    type: "verify"
    at: "2026-12-29T15:46:18.708Z"
    author: "CODER"
    state: "ok"
    note: "Passed 13 targeted Calc tests, 3 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T15:47:24.099Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 13 targeted Calc tests, 3 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T15:47:24.099Z"
doc_updated_by: "CODER"
description: "Compare existing validation and name dialog reference picking, focus, selection and collapse behavior with pinned Calc. Repair demonstrated discrepancies and add targeted coverage."
sections:
  Summary: |-
    Audit Calc reference picking in validation and named ranges

    Compare existing validation and name dialog reference picking, focus, selection and collapse behavior with pinned Calc. Repair demonstrated discrepancies and add targeted coverage.
  Scope: |-
    - In scope: Compare existing validation and name dialog reference picking, focus, selection and collapse behavior with pinned Calc. Repair demonstrated discrepancies and add targeted coverage.
    - Out of scope: unrelated refactors not required for "Audit Calc reference picking in validation and named ranges".
  Plan: "Inspect Calc validation and name reference picker rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare Calc validation and name reference picker dialog with shared UI and pinned Calc reference handling.
    2. Run targeted browser scenarios for layout and keyboard travel.
    3. Check ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T15:46:18.708Z — VERIFY — ok

    By: CODER

    Note: Passed 13 targeted Calc tests, 3 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T15:46:18.070Z, excerpt_hash=sha256:822753ce799c1d1f37b16a1b511151a16ce3c018ef449bb130c03e12aea1a28a

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291541-1FK4E9/blueprint/resolved-snapshot.json
    - old_digest: 3f004a159f4091bb00455f6d25120064b49257bf4794fdd418f582007f1167c4
    - current_digest: 3f004a159f4091bb00455f6d25120064b49257bf4794fdd418f582007f1167c4
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291541-1FK4E9

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291541-1FK4E9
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
    Command: cd apps/office && npm run test:calc -- calc-named-ranges calc-label-ranges calc-validity-dialog --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.1FK4E9.config.ts --workers=1 --project=calc calc/dialog-surfaces.spec.ts -g "Calc name dialogs|Calc keeps Validity|Calc reference picker" --timeout=30000
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/dbgui/ScValidationDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScColRowNameRangesDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScNameDefDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScNameDialogs.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/dbgui/ScValidationDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScColRowNameRangesDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScNameDefDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScNameDialogs.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/dbgui/ScValidationDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScColRowNameRangesDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScNameDefDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScNameDialogs.tsx
    Result: pass
    Evidence: Chrome reproduced Escape losing the name draft and Enter failing to expand Validity. RefEdit and RefButton activation in funcutl.cxx and ActivateHdl in anyrefdg.cxx restore the editor and end picking. Verified both key paths, SVG controls, absolute reference formatting and restoration of the second label range editor without remount autofocus. Temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
    Scope: Existing Calc Define Name, Manage Names, Define Label Range and Validity reference fields.
id_source: "generated"
---
## Summary

Audit Calc reference picking in validation and named ranges

Compare existing validation and name dialog reference picking, focus, selection and collapse behavior with pinned Calc. Repair demonstrated discrepancies and add targeted coverage.

## Scope

- In scope: Compare existing validation and name dialog reference picking, focus, selection and collapse behavior with pinned Calc. Repair demonstrated discrepancies and add targeted coverage.
- Out of scope: unrelated refactors not required for "Audit Calc reference picking in validation and named ranges".

## Plan

Inspect Calc validation and name reference picker rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare Calc validation and name reference picker dialog with shared UI and pinned Calc reference handling.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T15:46:18.708Z — VERIFY — ok

By: CODER

Note: Passed 13 targeted Calc tests, 3 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T15:46:18.070Z, excerpt_hash=sha256:822753ce799c1d1f37b16a1b511151a16ce3c018ef449bb130c03e12aea1a28a

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291541-1FK4E9/blueprint/resolved-snapshot.json
- old_digest: 3f004a159f4091bb00455f6d25120064b49257bf4794fdd418f582007f1167c4
- current_digest: 3f004a159f4091bb00455f6d25120064b49257bf4794fdd418f582007f1167c4
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291541-1FK4E9

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291541-1FK4E9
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
Command: cd apps/office && npm run test:calc -- calc-named-ranges calc-label-ranges calc-validity-dialog --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.1FK4E9.config.ts --workers=1 --project=calc calc/dialog-surfaces.spec.ts -g "Calc name dialogs|Calc keeps Validity|Calc reference picker" --timeout=30000
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/dbgui/ScValidationDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScColRowNameRangesDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScNameDefDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScNameDialogs.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/dbgui/ScValidationDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScColRowNameRangesDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScNameDefDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScNameDialogs.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/ScReferenceRow.tsx apps/office/src/sc/browser/presentation/dbgui/ScValidationDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScColRowNameRangesDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScNameDefDlg.tsx apps/office/src/sc/browser/presentation/namedlg/ScNameDialogs.tsx
Result: pass
Evidence: Chrome reproduced Escape losing the name draft and Enter failing to expand Validity. RefEdit and RefButton activation in funcutl.cxx and ActivateHdl in anyrefdg.cxx restore the editor and end picking. Verified both key paths, SVG controls, absolute reference formatting and restoration of the second label range editor without remount autofocus. Temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
Scope: Existing Calc Define Name, Manage Names, Define Label Range and Validity reference fields.
