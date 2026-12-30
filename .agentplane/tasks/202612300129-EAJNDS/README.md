---
id: "202612300129-EAJNDS"
title: "Audit Calc area navigation through hidden data"
result_summary: "Check Calc area navigation across hidden data and visible gaps"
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
  updated_at: "2026-12-30T01:30:11.684Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T01:33:07.526Z"
  updated_by: "CODER"
  note: "Passed 84 targeted Calc unit tests, 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T01:33:08.041Z"
  updated_by: "EVALUATOR"
  note: "Check Calc area navigation across hidden data and visible gaps"
  evaluated_sha: "a35c61bfb24b3c21c6b965c471d2d6f1e96846dd"
  blueprint_digest: "38784b4f8240e4f0454f20e524cd1c9fdc0718272b6c44598d1a920bc0f3123f"
  evidence_refs:
    - ".agentplane/tasks/202612300129-EAJNDS/README.md"
    - ".agentplane/tasks/202612300129-EAJNDS/quality/20261230-013308041-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300129-EAJNDS/quality/20261230-013308041-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300129-EAJNDS/quality/20261230-013308041-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300129-EAJNDS/blueprint/resolved-snapshot.json"
    - "a35c61bfb24b3c21c6b965c471d2d6f1e96846dd"
  findings:
    - "Passed 84 targeted Calc unit tests, 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "a35c61bfb24b3c21c6b965c471d2d6f1e96846dd"
  message: "🧪 EAJNDS code: Check Calc area navigation across hidden data and visible gaps"
comments:
  -
    author: "CODER"
    body: "Start: Audit existing area movement and selection through hidden data and verify both axes."
  -
    author: "CODER"
    body: "Verified: Passed 84 targeted Calc unit tests, 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T01:30:12.044Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing area movement and selection through hidden data and verify both axes."
  -
    type: "verify"
    at: "2026-12-30T01:33:07.526Z"
    author: "CODER"
    state: "ok"
    note: "Passed 84 targeted Calc unit tests, 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T01:33:37.229Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 84 targeted Calc unit tests, 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T01:33:37.230Z"
doc_updated_by: "CODER"
description: "Compare connected area travel and selection to pinned Calc and fix discrepancies involving hidden rows or columns."
sections:
  Summary: |-
    Audit Calc area navigation through hidden data

    Compare connected area travel and selection to pinned Calc and fix discrepancies involving hidden rows or columns.
  Scope: |-
    - In scope: Compare connected area travel and selection to pinned Calc and fix discrepancies involving hidden rows or columns.
    - Out of scope: unrelated refactors not required for "Audit Calc area navigation through hidden data".
  Plan: "Compare FindAreaPos and tab view movement on hidden data and gaps. Reproduce and correct confirmed differences, then verify Ctrl and Ctrl+Shift travel."
  Verify Steps: "Inspect pinned Calc sources. Run targeted Calc area and cursor unit tests, Chrome sheet navigation scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T01:33:07.526Z — VERIFY — ok

    By: CODER

    Note: Passed 84 targeted Calc unit tests, 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T01:33:06.872Z, excerpt_hash=sha256:ec22ac3aff7913c91876395c267fc2c313bfee3395425875dd983f3b6add9b14

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300129-EAJNDS/blueprint/resolved-snapshot.json
    - old_digest: 38784b4f8240e4f0454f20e524cd1c9fdc0718272b6c44598d1a920bc0f3123f
    - current_digest: 38784b4f8240e4f0454f20e524cd1c9fdc0718272b6c44598d1a920bc0f3123f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300129-EAJNDS

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300129-EAJNDS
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.EAJNDS.config.ts --project calc --workers=1 --timeout=45000 cell-selection.spec.ts -g "visible data runs"
    Result: passed on both axes. Expanded the assertions to cover full reversal and the active anchor.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.EAJNDS.config.ts --project calc --workers=1 --timeout=45000 cell-selection.spec.ts -g "visible data runs|hidden sheet edge|moving Shift endpoint|through a merge|Shift arrows|marked travel|merged origin|hiding the current|marked merge"
    Command: cd apps/office && npm run test:calc -- tabview2-protection table1.cursor calc-cursor-commands calc-page-cursor formula-pointing --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/cell-selection.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/cell-selection.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/cell-selection.spec.ts
    Result: pass
    Evidence: Pinned table1.cxx FindAreaPos, column2.cxx FindDataAreaPos, tabview2.cxx GetAreaMoveEndPosition and ExpandBlockArea, tabview3.cxx MoveCursorArea and cellsh4.cxx selected slots. Hidden gaps preserve continuity. Visible gaps trigger a search that skips hidden occupied cells. Chrome reached D1 then H1 or A4 then A8, reversed to A1 and retained the active anchor when extending.
    Scope: existing Calc Ctrl and Ctrl+Shift arrow paths. Regression coverage only. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit Calc area navigation through hidden data

Compare connected area travel and selection to pinned Calc and fix discrepancies involving hidden rows or columns.

## Scope

- In scope: Compare connected area travel and selection to pinned Calc and fix discrepancies involving hidden rows or columns.
- Out of scope: unrelated refactors not required for "Audit Calc area navigation through hidden data".

## Plan

Compare FindAreaPos and tab view movement on hidden data and gaps. Reproduce and correct confirmed differences, then verify Ctrl and Ctrl+Shift travel.

## Verify Steps

Inspect pinned Calc sources. Run targeted Calc area and cursor unit tests, Chrome sheet navigation scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T01:33:07.526Z — VERIFY — ok

By: CODER

Note: Passed 84 targeted Calc unit tests, 15 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T01:33:06.872Z, excerpt_hash=sha256:ec22ac3aff7913c91876395c267fc2c313bfee3395425875dd983f3b6add9b14

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300129-EAJNDS/blueprint/resolved-snapshot.json
- old_digest: 38784b4f8240e4f0454f20e524cd1c9fdc0718272b6c44598d1a920bc0f3123f
- current_digest: 38784b4f8240e4f0454f20e524cd1c9fdc0718272b6c44598d1a920bc0f3123f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300129-EAJNDS

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300129-EAJNDS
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.EAJNDS.config.ts --project calc --workers=1 --timeout=45000 cell-selection.spec.ts -g "visible data runs"
Result: passed on both axes. Expanded the assertions to cover full reversal and the active anchor.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.EAJNDS.config.ts --project calc --workers=1 --timeout=45000 cell-selection.spec.ts -g "visible data runs|hidden sheet edge|moving Shift endpoint|through a merge|Shift arrows|marked travel|merged origin|hiding the current|marked merge"
Command: cd apps/office && npm run test:calc -- tabview2-protection table1.cursor calc-cursor-commands calc-page-cursor formula-pointing --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/cell-selection.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/cell-selection.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/cell-selection.spec.ts
Result: pass
Evidence: Pinned table1.cxx FindAreaPos, column2.cxx FindDataAreaPos, tabview2.cxx GetAreaMoveEndPosition and ExpandBlockArea, tabview3.cxx MoveCursorArea and cellsh4.cxx selected slots. Hidden gaps preserve continuity. Visible gaps trigger a search that skips hidden occupied cells. Chrome reached D1 then H1 or A4 then A8, reversed to A1 and retained the active anchor when extending.
Scope: existing Calc Ctrl and Ctrl+Shift arrow paths. Regression coverage only. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
