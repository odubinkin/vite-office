---
id: "202612300124-F05CGN"
title: "Audit Calc cursor and selection travel across merged and hidden cells"
result_summary: "Verify Calc selection travel at hidden sheet boundaries and merged ranges"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-30T01:25:27.050Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T01:28:59.387Z"
  updated_by: "CODER"
  note: "Passed 83 targeted Calc unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T01:28:59.907Z"
  updated_by: "EVALUATOR"
  note: "Verify Calc selection travel at hidden sheet boundaries and merged ranges"
  evaluated_sha: "2a81581216990d193aa7703bcaf1a9dd936900c9"
  blueprint_digest: "7351eb1c9bbb0ecb25094e6f8e1ddc5b9dac4381d430b3e7691885ce7c296522"
  evidence_refs:
    - ".agentplane/tasks/202612300124-F05CGN/README.md"
    - ".agentplane/tasks/202612300124-F05CGN/quality/20261230-012859907-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300124-F05CGN/quality/20261230-012859907-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300124-F05CGN/quality/20261230-012859907-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300124-F05CGN/blueprint/resolved-snapshot.json"
    - "2a81581216990d193aa7703bcaf1a9dd936900c9"
  findings:
    - "Passed 83 targeted Calc unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "2a81581216990d193aa7703bcaf1a9dd936900c9"
  message: "🧪 F05CGN code: Verify Calc selection travel at hidden sheet boundaries and merged ranges"
comments:
  -
    author: "CODER"
    body: "Start: Verify native selection edge movement across hidden runs and correct any lost visible progress."
  -
    author: "CODER"
    body: "Verified: Passed 83 targeted Calc unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T01:25:27.414Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify native selection edge movement across hidden runs and correct any lost visible progress."
  -
    type: "verify"
    at: "2026-12-30T01:28:59.387Z"
    author: "CODER"
    state: "ok"
    note: "Passed 83 targeted Calc unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T01:29:28.640Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 83 targeted Calc unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T01:29:28.640Z"
doc_updated_by: "CODER"
description: "Compare existing worksheet arrow and selection navigation with pinned ScTabView. Reproduce and correct discrepancies in cell travel, checking keyboard outcomes in Calc."
sections:
  Summary: |-
    Audit Calc cursor and selection travel across merged and hidden cells

    Compare existing worksheet arrow and selection navigation with pinned ScTabView. Reproduce and correct discrepancies in cell travel, checking keyboard outcomes in Calc.
  Scope: "Calc ScTabView selection motion, tabview protection regression tests and browser sheet keyboard scenarios. Preserve ordinary cursor, merge and protected cell boundaries."
  Plan: "Retain intermediate visible progress on Shift moves when a hidden edge blocks further travel. Cover both axes, start and end boundaries, arrow reversal and neighboring merged ranges."
  Verify Steps: "Compare pinned tabview2.cxx and tabview3.cxx. Run targeted Calc selection and cursor units, Chrome navigation scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T01:28:59.387Z — VERIFY — ok

    By: CODER

    Note: Passed 83 targeted Calc unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T01:28:58.731Z, excerpt_hash=sha256:fd7447d42b38edda9ea49b45b6485a946bdf9e6bcf8364b64ea61807eab30ff2

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300124-F05CGN/blueprint/resolved-snapshot.json
    - old_digest: 7351eb1c9bbb0ecb25094e6f8e1ddc5b9dac4381d430b3e7691885ce7c296522
    - current_digest: 7351eb1c9bbb0ecb25094e6f8e1ddc5b9dac4381d430b3e7691885ce7c296522
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300124-F05CGN

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300124-F05CGN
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.F05CGN.config.ts --project calc --workers=1 --timeout=45000 cell-selection.spec.ts -g "hidden sheet edge"
    Command: cd apps/office && npm run test:calc -- tabview2-protection -t "hidden sheet edge" --maxWorkers=1 --testTimeout=120000
    Result: passed against current implementation. The visibility loop updates the coordinate after each span. No correction needed for hidden edges.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.F05CGN.config.ts --project calc --workers=1 --timeout=45000 cell-selection.spec.ts -g "hidden sheet edge|moving Shift endpoint|through a merge|Shift arrows|marked travel|merged origin|hiding the current|marked merge"
    Command: cd apps/office && npm run test:calc -- tabview2-protection tabview3.test calc-cursor-commands calc-page-cursor formula-pointing --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/source/ui/view/tabview2-protection.test.ts apps/office/e2e/calc/cell-selection.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/source/ui/view/tabview2-protection.test.ts apps/office/e2e/calc/cell-selection.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/source/ui/view/tabview2-protection.test.ts apps/office/e2e/calc/cell-selection.spec.ts
    Result: pass
    Evidence: Pinned tabview2.cxx moveCursorByProtRule, moveCursorToProperSide, moveCursorByMergedCell, ExpandBlock and MarkCursor and tabview3.cxx MoveCursorRel preserve reached coordinates. Chrome confirmed both axes and perpendicular merge extent during reversal.
    Scope: regression coverage only. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit Calc cursor and selection travel across merged and hidden cells

Compare existing worksheet arrow and selection navigation with pinned ScTabView. Reproduce and correct discrepancies in cell travel, checking keyboard outcomes in Calc.

## Scope

Calc ScTabView selection motion, tabview protection regression tests and browser sheet keyboard scenarios. Preserve ordinary cursor, merge and protected cell boundaries.

## Plan

Retain intermediate visible progress on Shift moves when a hidden edge blocks further travel. Cover both axes, start and end boundaries, arrow reversal and neighboring merged ranges.

## Verify Steps

Compare pinned tabview2.cxx and tabview3.cxx. Run targeted Calc selection and cursor units, Chrome navigation scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T01:28:59.387Z — VERIFY — ok

By: CODER

Note: Passed 83 targeted Calc unit tests, 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T01:28:58.731Z, excerpt_hash=sha256:fd7447d42b38edda9ea49b45b6485a946bdf9e6bcf8364b64ea61807eab30ff2

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300124-F05CGN/blueprint/resolved-snapshot.json
- old_digest: 7351eb1c9bbb0ecb25094e6f8e1ddc5b9dac4381d430b3e7691885ce7c296522
- current_digest: 7351eb1c9bbb0ecb25094e6f8e1ddc5b9dac4381d430b3e7691885ce7c296522
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300124-F05CGN

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300124-F05CGN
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.F05CGN.config.ts --project calc --workers=1 --timeout=45000 cell-selection.spec.ts -g "hidden sheet edge"
Command: cd apps/office && npm run test:calc -- tabview2-protection -t "hidden sheet edge" --maxWorkers=1 --testTimeout=120000
Result: passed against current implementation. The visibility loop updates the coordinate after each span. No correction needed for hidden edges.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.F05CGN.config.ts --project calc --workers=1 --timeout=45000 cell-selection.spec.ts -g "hidden sheet edge|moving Shift endpoint|through a merge|Shift arrows|marked travel|merged origin|hiding the current|marked merge"
Command: cd apps/office && npm run test:calc -- tabview2-protection tabview3.test calc-cursor-commands calc-page-cursor formula-pointing --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/source/ui/view/tabview2-protection.test.ts apps/office/e2e/calc/cell-selection.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/source/ui/view/tabview2-protection.test.ts apps/office/e2e/calc/cell-selection.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/source/ui/view/tabview2-protection.test.ts apps/office/e2e/calc/cell-selection.spec.ts
Result: pass
Evidence: Pinned tabview2.cxx moveCursorByProtRule, moveCursorToProperSide, moveCursorByMergedCell, ExpandBlock and MarkCursor and tabview3.cxx MoveCursorRel preserve reached coordinates. Chrome confirmed both axes and perpendicular merge extent during reversal.
Scope: regression coverage only. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
