---
id: "202612300353-JG1VEC"
title: "Align Calc formula Home and End selection with native cursor travel"
result_summary: "Use Calc Home and End destinations for shifted formula references"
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
  updated_at: "2026-12-30T03:53:56.759Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T03:56:04.064Z"
  updated_by: "CODER"
  note: "Passed 3 targeted Chrome tests, 79 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T03:56:04.606Z"
  updated_by: "EVALUATOR"
  note: "Use Calc Home and End destinations for shifted formula references"
  evaluated_sha: "ab07b56cde4a2babccfd463b6a8a3f0568db9286"
  blueprint_digest: "e2caa018057ee7eac413afb246755b8766b2b3d3eb70ef762a65f27d2fb0f0ab"
  evidence_refs:
    - ".agentplane/tasks/202612300353-JG1VEC/README.md"
    - ".agentplane/tasks/202612300353-JG1VEC/quality/20261230-035604606-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300353-JG1VEC/quality/20261230-035604606-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300353-JG1VEC/quality/20261230-035604606-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300353-JG1VEC/blueprint/resolved-snapshot.json"
    - "ab07b56cde4a2babccfd463b6a8a3f0568db9286"
  findings:
    - "Passed 3 targeted Chrome tests, 79 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "ab07b56cde4a2babccfd463b6a8a3f0568db9286"
  message: "🐛 JG1VEC code: Use Calc Home and End destinations for shifted formula references"
comments:
  -
    author: "CODER"
    body: "Start: Check Calc formula endpoints on Home and End."
  -
    author: "CODER"
    body: "Verified: Passed 3 targeted Chrome tests, 79 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T03:53:57.129Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc formula endpoints on Home and End."
  -
    type: "verify"
    at: "2026-12-30T03:56:04.064Z"
    author: "CODER"
    state: "ok"
    note: "Passed 3 targeted Chrome tests, 79 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T03:57:00.235Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 3 targeted Chrome tests, 79 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T03:57:00.236Z"
doc_updated_by: "CODER"
description: "Check formula reference endpoints at worksheet boundaries and merges for Home and End commands with and without Shift. Repair differences in existing keyboard paths."
sections:
  Summary: |-
    Align Calc formula Home and End selection with native cursor travel

    Check formula reference endpoints at worksheet boundaries and merges for Home and End commands with and without Shift. Repair differences in existing keyboard paths.
  Scope: |-
    - In scope: Check formula reference endpoints at worksheet boundaries and merges for Home and End commands with and without Shift. Repair differences in existing keyboard paths.
    - Out of scope: unrelated refactors not required for "Align Calc formula Home and End selection with native cursor travel".
  Plan: "Trace Calc formula Home and End through merged ranges and hidden cells. Reproduce and repair discrepancies and cover boundary movements."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc cursor tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T03:56:04.064Z — VERIFY — ok

    By: CODER

    Note: Passed 3 targeted Chrome tests, 79 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T03:56:03.386Z, excerpt_hash=sha256:4a3cefc0eef9b081a0822a1b3156cfa79a8bdc7503f619b22368b6e9dcac3528

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300353-JG1VEC/blueprint/resolved-snapshot.json
    - old_digest: e2caa018057ee7eac413afb246755b8766b2b3d3eb70ef762a65f27d2fb0f0ab
    - current_digest: e2caa018057ee7eac413afb246755b8766b2b3d3eb70ef762a65f27d2fb0f0ab
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300353-JG1VEC

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300353-JG1VEC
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.JG1VEC.config.ts --project calc --workers=1 --timeout=30000 cell-selection.spec.ts -g "Shift Home and End|formula endpoint|reference at the sheet edge"
    Result: fail before fix. Shift+End returned =B3:D3 instead of =C3:D3 at a C3:C8 merge.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.JG1VEC.config.ts --project calc --workers=1 --timeout=30000 cell-selection.spec.ts -g "Shift Home and End|formula endpoint|reference at the sheet edge"
    Command: cd apps/office && npm run test:calc -- formula-pointing.test calc-page-cursor.test tabview2-protection.test table1.cursor.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/source/ui/view/cellsh4.cursor.ts apps/office/src/sc/browser/controller/calc-reference-input.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/source/ui/view/cellsh4.cursor.ts apps/office/src/sc/browser/controller/calc-reference-input.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/source/ui/view/cellsh4.cursor.ts apps/office/src/sc/browser/controller/calc-reference-input.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx
    Result: pass. 3 Chrome tests and 79 targeted Calc tests.
    Evidence: Pinned sc/source/ui/view/cellsh4.cxx ExecutePageSel delegates to ExecutePage and tabview3.cxx MoveCursorEnd calls MoveCursorRel with Shift. select.cxx updates the reference with the resolved target. The extra backward merge adjustment in tabview2.cxx moveRefByCell belongs to ExpandBlock.
    Scope: Formula input from the edit origin and an existing reference, reversal with Shift+Home, Ctrl+Shift+Home and unshifted replacement. Compared pinned sources without live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc formula Home and End selection with native cursor travel

Check formula reference endpoints at worksheet boundaries and merges for Home and End commands with and without Shift. Repair differences in existing keyboard paths.

## Scope

- In scope: Check formula reference endpoints at worksheet boundaries and merges for Home and End commands with and without Shift. Repair differences in existing keyboard paths.
- Out of scope: unrelated refactors not required for "Align Calc formula Home and End selection with native cursor travel".

## Plan

Trace Calc formula Home and End through merged ranges and hidden cells. Reproduce and repair discrepancies and cover boundary movements.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc cursor tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T03:56:04.064Z — VERIFY — ok

By: CODER

Note: Passed 3 targeted Chrome tests, 79 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T03:56:03.386Z, excerpt_hash=sha256:4a3cefc0eef9b081a0822a1b3156cfa79a8bdc7503f619b22368b6e9dcac3528

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300353-JG1VEC/blueprint/resolved-snapshot.json
- old_digest: e2caa018057ee7eac413afb246755b8766b2b3d3eb70ef762a65f27d2fb0f0ab
- current_digest: e2caa018057ee7eac413afb246755b8766b2b3d3eb70ef762a65f27d2fb0f0ab
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300353-JG1VEC

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300353-JG1VEC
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.JG1VEC.config.ts --project calc --workers=1 --timeout=30000 cell-selection.spec.ts -g "Shift Home and End|formula endpoint|reference at the sheet edge"
Result: fail before fix. Shift+End returned =B3:D3 instead of =C3:D3 at a C3:C8 merge.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.JG1VEC.config.ts --project calc --workers=1 --timeout=30000 cell-selection.spec.ts -g "Shift Home and End|formula endpoint|reference at the sheet edge"
Command: cd apps/office && npm run test:calc -- formula-pointing.test calc-page-cursor.test tabview2-protection.test table1.cursor.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/source/ui/view/cellsh4.cursor.ts apps/office/src/sc/browser/controller/calc-reference-input.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/source/ui/view/cellsh4.cursor.ts apps/office/src/sc/browser/controller/calc-reference-input.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/source/ui/view/cellsh4.cursor.ts apps/office/src/sc/browser/controller/calc-reference-input.ts apps/office/src/sc/browser/controller/calc-view-controller.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx
Result: pass. 3 Chrome tests and 79 targeted Calc tests.
Evidence: Pinned sc/source/ui/view/cellsh4.cxx ExecutePageSel delegates to ExecutePage and tabview3.cxx MoveCursorEnd calls MoveCursorRel with Shift. select.cxx updates the reference with the resolved target. The extra backward merge adjustment in tabview2.cxx moveRefByCell belongs to ExpandBlock.
Scope: Formula input from the edit origin and an existing reference, reversal with Shift+Home, Ctrl+Shift+Home and unshifted replacement. Compared pinned sources without live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.
