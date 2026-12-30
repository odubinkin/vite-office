---
id: "202612300347-YZQ353"
title: "Check Calc keyboard travel across merged and hidden cells"
result_summary: "Collapse Calc formula references on repeated area movement at sheet edges"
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
  updated_at: "2026-12-30T03:48:13.148Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T03:52:03.028Z"
  updated_by: "CODER"
  note: "Passed 3 targeted Chrome tests, 78 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T03:52:03.562Z"
  updated_by: "EVALUATOR"
  note: "Collapse Calc formula references on repeated area movement at sheet edges"
  evaluated_sha: "ab39d6e1a20c8eb533e0d361385564692e93f846"
  blueprint_digest: "0cc1c0a06bd3e7735415c4a1676513ccb1d39a91f5378ecf626bba0af09ffaaf"
  evidence_refs:
    - ".agentplane/tasks/202612300347-YZQ353/README.md"
    - ".agentplane/tasks/202612300347-YZQ353/quality/20261230-035203562-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300347-YZQ353/quality/20261230-035203562-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300347-YZQ353/quality/20261230-035203562-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300347-YZQ353/blueprint/resolved-snapshot.json"
    - "ab39d6e1a20c8eb533e0d361385564692e93f846"
  findings:
    - "Passed 3 targeted Chrome tests, 78 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "ab39d6e1a20c8eb533e0d361385564692e93f846"
  message: "🐛 YZQ353 code: Collapse Calc formula references on repeated area movement at sheet edges"
comments:
  -
    author: "CODER"
    body: "Start: Check Calc keyboard movement through hidden and merged cells."
  -
    author: "CODER"
    body: "Verified: Passed 3 targeted Chrome tests, 78 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T03:48:13.507Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc keyboard movement through hidden and merged cells."
  -
    type: "verify"
    at: "2026-12-30T03:52:03.028Z"
    author: "CODER"
    state: "ok"
    note: "Passed 3 targeted Chrome tests, 78 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T03:53:15.734Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 3 targeted Chrome tests, 78 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T03:53:15.735Z"
doc_updated_by: "CODER"
description: "Compare arrow navigation through hidden rows and columns around merged ranges against pinned Calc and repair confirmed mismatches."
sections:
  Summary: |-
    Check Calc keyboard travel across merged and hidden cells

    Compare arrow navigation through hidden rows and columns around merged ranges against pinned Calc and repair confirmed mismatches.
  Scope: |-
    - In scope: Compare arrow navigation through hidden rows and columns around merged ranges against pinned Calc and repair confirmed mismatches.
    - Out of scope: unrelated refactors not required for "Check Calc keyboard travel across merged and hidden cells".
  Plan: "Trace Calc arrow movements through merged ranges with hidden rows or columns. Reproduce and repair discrepancies and cover boundary movements."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc cursor tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T03:52:03.028Z — VERIFY — ok

    By: CODER

    Note: Passed 3 targeted Chrome tests, 78 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T03:52:02.360Z, excerpt_hash=sha256:4a3cefc0eef9b081a0822a1b3156cfa79a8bdc7503f619b22368b6e9dcac3528

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300347-YZQ353/blueprint/resolved-snapshot.json
    - old_digest: 0cc1c0a06bd3e7735415c4a1676513ccb1d39a91f5378ecf626bba0af09ffaaf
    - current_digest: 0cc1c0a06bd3e7735415c4a1676513ccb1d39a91f5378ecf626bba0af09ffaaf
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300347-YZQ353

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300347-YZQ353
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.YZQ353.config.ts --project calc --workers=1 --timeout=30000 cell-selection.spec.ts -g "incoming axis|reference at the sheet edge"
    Result: fail before fix. Ctrl+Up kept =C1:C6 instead of =C1.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.YZQ353.config.ts --project calc --workers=1 --timeout=30000 cell-selection.spec.ts -g "incoming axis|reference at the sheet edge"
    Command: cd apps/office && npm run test:calc -- formula-pointing.test calc-page-cursor.test tabview2-protection.test table1.cursor.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/source/ui/view/cellsh4.cursor.ts apps/office/src/sc/browser/controller/calc-reference-input.ts apps/office/src/sc/browser/controller/formula-pointing.test.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/source/ui/view/cellsh4.cursor.ts apps/office/src/sc/browser/controller/calc-reference-input.ts apps/office/src/sc/browser/controller/formula-pointing.test.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/source/ui/view/cellsh4.cursor.ts apps/office/src/sc/browser/controller/calc-reference-input.ts apps/office/src/sc/browser/controller/formula-pointing.test.ts
    Result: pass. 3 Chrome tests and 78 targeted Calc tests.
    Evidence: Pinned sc/source/ui/view/cellsh4.cxx and tabview3.cxx route MoveCursorArea to MoveCursorRel even for zero travel, then select.cxx SetCursorAtCell renews the unanchored reference. tabview2.cxx ExpandBlock returns early for zero travel with Shift.
    Scope: Keyboard formula movement over hidden rows and columns and merged cells. Tested leading row and column in Chrome and last column through the controller. Compared pinned sources without live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Check Calc keyboard travel across merged and hidden cells

Compare arrow navigation through hidden rows and columns around merged ranges against pinned Calc and repair confirmed mismatches.

## Scope

- In scope: Compare arrow navigation through hidden rows and columns around merged ranges against pinned Calc and repair confirmed mismatches.
- Out of scope: unrelated refactors not required for "Check Calc keyboard travel across merged and hidden cells".

## Plan

Trace Calc arrow movements through merged ranges with hidden rows or columns. Reproduce and repair discrepancies and cover boundary movements.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc cursor tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T03:52:03.028Z — VERIFY — ok

By: CODER

Note: Passed 3 targeted Chrome tests, 78 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T03:52:02.360Z, excerpt_hash=sha256:4a3cefc0eef9b081a0822a1b3156cfa79a8bdc7503f619b22368b6e9dcac3528

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300347-YZQ353/blueprint/resolved-snapshot.json
- old_digest: 0cc1c0a06bd3e7735415c4a1676513ccb1d39a91f5378ecf626bba0af09ffaaf
- current_digest: 0cc1c0a06bd3e7735415c4a1676513ccb1d39a91f5378ecf626bba0af09ffaaf
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300347-YZQ353

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300347-YZQ353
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.YZQ353.config.ts --project calc --workers=1 --timeout=30000 cell-selection.spec.ts -g "incoming axis|reference at the sheet edge"
Result: fail before fix. Ctrl+Up kept =C1:C6 instead of =C1.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.YZQ353.config.ts --project calc --workers=1 --timeout=30000 cell-selection.spec.ts -g "incoming axis|reference at the sheet edge"
Command: cd apps/office && npm run test:calc -- formula-pointing.test calc-page-cursor.test tabview2-protection.test table1.cursor.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/source/ui/view/cellsh4.cursor.ts apps/office/src/sc/browser/controller/calc-reference-input.ts apps/office/src/sc/browser/controller/formula-pointing.test.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/source/ui/view/cellsh4.cursor.ts apps/office/src/sc/browser/controller/calc-reference-input.ts apps/office/src/sc/browser/controller/formula-pointing.test.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/cell-selection.spec.ts apps/office/src/sc/source/ui/view/cellsh4.cursor.ts apps/office/src/sc/browser/controller/calc-reference-input.ts apps/office/src/sc/browser/controller/formula-pointing.test.ts
Result: pass. 3 Chrome tests and 78 targeted Calc tests.
Evidence: Pinned sc/source/ui/view/cellsh4.cxx and tabview3.cxx route MoveCursorArea to MoveCursorRel even for zero travel, then select.cxx SetCursorAtCell renews the unanchored reference. tabview2.cxx ExpandBlock returns early for zero travel with Shift.
Scope: Keyboard formula movement over hidden rows and columns and merged cells. Tested leading row and column in Chrome and last column through the controller. Compared pinned sources without live desktop execution. Temporary Chrome configuration copied from .agentplane/tmp/playwright.local.config.ts and removed.
