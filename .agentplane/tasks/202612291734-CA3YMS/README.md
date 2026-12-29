---
id: "202612291734-CA3YMS"
title: "Align Calc filter header reference selection with full worksheet ranges"
result_summary: "Handle full row and column references in Calc filters"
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
  updated_at: "2026-12-29T17:35:00.353Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T17:38:44.233Z"
  updated_by: "CODER"
  note: "Passed 11 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T17:38:44.747Z"
  updated_by: "EVALUATOR"
  note: "Handle full row and column references in Calc filters"
  evaluated_sha: "8111fb88c84e0579d542e5a23cbb2e636da2f03f"
  blueprint_digest: "2121ca547696a0889e6f39d570cf39b71b5ac13830f8bd873b819e5246478f05"
  evidence_refs:
    - ".agentplane/tasks/202612291734-CA3YMS/README.md"
    - ".agentplane/tasks/202612291734-CA3YMS/quality/20261229-173844747-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291734-CA3YMS/quality/20261229-173844747-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291734-CA3YMS/quality/20261229-173844747-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291734-CA3YMS/blueprint/resolved-snapshot.json"
    - "8111fb88c84e0579d542e5a23cbb2e636da2f03f"
  findings:
    - "Passed 11 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "8111fb88c84e0579d542e5a23cbb2e636da2f03f"
  message: "🐛 CA3YMS code: Handle full row and column references in Calc filters"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct Calc filter reference selection on worksheet headers."
  -
    author: "CODER"
    body: "Verified: Passed 11 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T17:35:00.715Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Calc filter reference selection on worksheet headers."
  -
    type: "verify"
    at: "2026-12-29T17:38:44.233Z"
    author: "CODER"
    state: "ok"
    note: "Passed 11 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T17:39:50.055Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 11 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T17:39:50.056Z"
doc_updated_by: "CODER"
description: "Check existing worksheet row, column and corner gestures in Calc filter pickers against upstream. Fix incorrect range interpretation and verify criteria, destination and focus with targeted tests."
sections:
  Summary: |-
    Align Calc filter header reference selection with full worksheet ranges

    Check existing worksheet row, column and corner gestures in Calc filter pickers against upstream. Fix incorrect range interpretation and verify criteria, destination and focus with targeted tests.
  Scope: |-
    - In scope: Check existing worksheet row, column and corner gestures in Calc filter pickers against upstream. Fix incorrect range interpretation and verify criteria, destination and focus with targeted tests.
    - Out of scope: unrelated refactors not required for "Align Calc filter header reference selection with full worksheet ranges".
  Plan: "Compare Calc filter header selections with pinned reference input, reproduce and fix range mismatches, verify existing pickers and close."
  Verify Steps: |-
    1. Compare worksheet header reference selection with pinned Calc source.
    2. Run targeted Calc unit and browser tests including header drags in filter dialogs.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T17:38:44.233Z — VERIFY — ok

    By: CODER

    Note: Passed 11 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T17:38:43.585Z, excerpt_hash=sha256:26a7fe1cdda174d541143f0b5e424dfe522507eb2777cb4135e61fce1ff79c04

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291734-CA3YMS/blueprint/resolved-snapshot.json
    - old_digest: 2121ca547696a0889e6f39d570cf39b71b5ac13830f8bd873b819e5246478f05
    - current_digest: 2121ca547696a0889e6f39d570cf39b71b5ac13830f8bd873b819e5246478f05
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291734-CA3YMS

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291734-CA3YMS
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.CA3YMS.config.ts --workers=1 --project=calc dialog-surfaces.spec.ts --timeout=60000 -g "filter reference|keeps Standard Filter|keeps Advanced Filter|range picker keeps the worksheet"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScFilterDestination.tsx apps/office/src/sc/browser/presentation/dbgui/ScSpecialFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/use-filter-reference.ts apps/office/src/sc/source/ui/dbgui/foptmgr.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScFilterDestination.tsx apps/office/src/sc/browser/presentation/dbgui/ScSpecialFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/use-filter-reference.ts apps/office/src/sc/source/ui/dbgui/foptmgr.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScFilterDestination.tsx apps/office/src/sc/browser/presentation/dbgui/ScSpecialFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/use-filter-reference.ts apps/office/src/sc/source/ui/dbgui/foptmgr.ts
    Result: pass
    Evidence: Compared pinned ScHeaderControl, ScCornerButton, ScModule::IsFormulaMode and filter SetReference. Chrome reproduced B1 alone for column B before the fix. Verified full column, reverse column and row gestures, temporary collapse, focus recovery and ignored corner presses for copy destinations. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
    Scope: Existing Calc Standard and Advanced Filter reference pickers and tests.
id_source: "generated"
---
## Summary

Align Calc filter header reference selection with full worksheet ranges

Check existing worksheet row, column and corner gestures in Calc filter pickers against upstream. Fix incorrect range interpretation and verify criteria, destination and focus with targeted tests.

## Scope

- In scope: Check existing worksheet row, column and corner gestures in Calc filter pickers against upstream. Fix incorrect range interpretation and verify criteria, destination and focus with targeted tests.
- Out of scope: unrelated refactors not required for "Align Calc filter header reference selection with full worksheet ranges".

## Plan

Compare Calc filter header selections with pinned reference input, reproduce and fix range mismatches, verify existing pickers and close.

## Verify Steps

1. Compare worksheet header reference selection with pinned Calc source.
2. Run targeted Calc unit and browser tests including header drags in filter dialogs.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T17:38:44.233Z — VERIFY — ok

By: CODER

Note: Passed 11 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T17:38:43.585Z, excerpt_hash=sha256:26a7fe1cdda174d541143f0b5e424dfe522507eb2777cb4135e61fce1ff79c04

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291734-CA3YMS/blueprint/resolved-snapshot.json
- old_digest: 2121ca547696a0889e6f39d570cf39b71b5ac13830f8bd873b819e5246478f05
- current_digest: 2121ca547696a0889e6f39d570cf39b71b5ac13830f8bd873b819e5246478f05
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291734-CA3YMS

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291734-CA3YMS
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
Command: node_modules/.bin/playwright test --config apps/office/playwright.CA3YMS.config.ts --workers=1 --project=calc dialog-surfaces.spec.ts --timeout=60000 -g "filter reference|keeps Standard Filter|keeps Advanced Filter|range picker keeps the worksheet"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScFilterDestination.tsx apps/office/src/sc/browser/presentation/dbgui/ScSpecialFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/use-filter-reference.ts apps/office/src/sc/source/ui/dbgui/foptmgr.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScFilterDestination.tsx apps/office/src/sc/browser/presentation/dbgui/ScSpecialFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/use-filter-reference.ts apps/office/src/sc/source/ui/dbgui/foptmgr.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/dialog-surfaces.spec.ts apps/office/src/sc/browser/presentation/dbgui/ScFilterDestination.tsx apps/office/src/sc/browser/presentation/dbgui/ScSpecialFilterDlg.tsx apps/office/src/sc/browser/presentation/dbgui/use-filter-reference.ts apps/office/src/sc/source/ui/dbgui/foptmgr.ts
Result: pass
Evidence: Compared pinned ScHeaderControl, ScCornerButton, ScModule::IsFormulaMode and filter SetReference. Chrome reproduced B1 alone for column B before the fix. Verified full column, reverse column and row gestures, temporary collapse, focus recovery and ignored corner presses for copy destinations. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
Scope: Existing Calc Standard and Advanced Filter reference pickers and tests.
