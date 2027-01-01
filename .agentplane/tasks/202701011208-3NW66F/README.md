---
id: "202701011208-3NW66F"
title: "Audit Calc arrow travel across merged selections"
result_summary: "Verify Calc Shift arrow reversals through staggered merges on both axes"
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
  updated_at: "2027-01-01T12:10:37.712Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T12:13:06.092Z"
  updated_by: "CODER"
  note: "Passed 10 Chrome Calc merge and hidden axis scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T12:13:06.625Z"
  updated_by: "EVALUATOR"
  note: "Verify Calc Shift arrow reversals through staggered merges on both axes"
  evaluated_sha: "fb655a1edddfc95cb809983f97082fa535af1e50"
  blueprint_digest: "ee674d2e97c019e2d3306dc91c2ea01d8c06b7097f4dc1c6648c242d5455fac1"
  evidence_refs:
    - ".agentplane/tasks/202701011208-3NW66F/README.md"
    - ".agentplane/tasks/202701011208-3NW66F/quality/20270101-121306625-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011208-3NW66F/quality/20270101-121306625-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011208-3NW66F/quality/20270101-121306625-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011208-3NW66F/blueprint/resolved-snapshot.json"
    - "fb655a1edddfc95cb809983f97082fa535af1e50"
  findings:
    - "Passed 10 Chrome Calc merge and hidden axis scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "fb655a1edddfc95cb809983f97082fa535af1e50"
  message: "🧪 3NW66F code: Verify Calc Shift arrow reversals through staggered merges on both axes"
comments:
  -
    author: "CODER"
    body: "Start: Compare Calc arrow navigation and merged selection reversals with native view behavior."
  -
    author: "CODER"
    body: "Verified: Passed 10 Chrome Calc merge and hidden axis scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T12:10:38.104Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare Calc arrow navigation and merged selection reversals with native view behavior."
  -
    type: "verify"
    at: "2027-01-01T12:13:06.092Z"
    author: "CODER"
    state: "ok"
    note: "Passed 10 Chrome Calc merge and hidden axis scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T12:13:35.844Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 10 Chrome Calc merge and hidden axis scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T12:13:35.845Z"
doc_updated_by: "CODER"
description: "Check normal and extending arrow movement through merged and hidden cells against pinned Calc. Repair observed discrepancies in connected grid navigation."
sections:
  Summary: |-
    Audit Calc arrow travel across merged selections

    Check normal and extending arrow movement through merged and hidden cells against pinned Calc. Repair observed discrepancies in connected grid navigation.
  Scope: "Existing Calc keyboard selection and merged cell traversal, Calc view or controller and focused grid tests. No command expansion."
  Plan: "Derive merged block edge cases from native MarkCursor and ExpandBlock, exercise keyboard reversals across neighboring merges and hidden cells, correct any verified discrepancies and retain regression checks."
  Verify Steps: "Compare pinned tabview2.cxx and tabview3.cxx. Run Chrome Calc selection scenarios against a Vite build and scoped TypeScript, ESLint, Prettier and git diff --check. Run focused view tests if production changes."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T12:13:06.092Z — VERIFY — ok

    By: CODER

    Note: Passed 10 Chrome Calc merge and hidden axis scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T12:13:05.395Z, excerpt_hash=sha256:70124fbaa3209a15556fa818a80ddb640caf60816b1685e6f57044bdbf6522d8

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011208-3NW66F/blueprint/resolved-snapshot.json
    - old_digest: ee674d2e97c019e2d3306dc91c2ea01d8c06b7097f4dc1c6648c242d5455fac1
    - current_digest: ee674d2e97c019e2d3306dc91c2ea01d8c06b7097f4dc1c6648c242d5455fac1
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011208-3NW66F

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011208-3NW66F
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
    Scope: existing Calc keyboard block selection. Derived expected results from pinned sc/source/ui/view/tabview2.cxx MarkCursor, ExpandBlock, moveCursorToProperSide and moveCursorByMergedCell and tabview3.cxx MoveCursorRel. No desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.3NW66F.config.ts
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.3NW66F.config.ts --project calc --workers=1 --timeout=45000 cell-selection.spec.ts -g "staggered|incoming axis|whole axis reversal|contracts Shift arrows|marked travel|visible axis of a hidden merge|hiding the current"
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/cell-selection.spec.ts && node_modules/.bin/prettier --check apps/office/e2e/calc/cell-selection.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/cell-selection.spec.ts
    Result: pass. Evidence: 10 scenarios passed. Staggered C3:D4, D2:F2 and F3:G4 merges required repeated expansion and contraction from four origins. All 22 moves matched the expected addresses, active descendant and merged cell counts. No production discrepancy observed in this sample, so the conditional view tests do not apply. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Audit Calc arrow travel across merged selections

Check normal and extending arrow movement through merged and hidden cells against pinned Calc. Repair observed discrepancies in connected grid navigation.

## Scope

Existing Calc keyboard selection and merged cell traversal, Calc view or controller and focused grid tests. No command expansion.

## Plan

Derive merged block edge cases from native MarkCursor and ExpandBlock, exercise keyboard reversals across neighboring merges and hidden cells, correct any verified discrepancies and retain regression checks.

## Verify Steps

Compare pinned tabview2.cxx and tabview3.cxx. Run Chrome Calc selection scenarios against a Vite build and scoped TypeScript, ESLint, Prettier and git diff --check. Run focused view tests if production changes.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T12:13:06.092Z — VERIFY — ok

By: CODER

Note: Passed 10 Chrome Calc merge and hidden axis scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T12:13:05.395Z, excerpt_hash=sha256:70124fbaa3209a15556fa818a80ddb640caf60816b1685e6f57044bdbf6522d8

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011208-3NW66F/blueprint/resolved-snapshot.json
- old_digest: ee674d2e97c019e2d3306dc91c2ea01d8c06b7097f4dc1c6648c242d5455fac1
- current_digest: ee674d2e97c019e2d3306dc91c2ea01d8c06b7097f4dc1c6648c242d5455fac1
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011208-3NW66F

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011208-3NW66F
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

Scope: existing Calc keyboard block selection. Derived expected results from pinned sc/source/ui/view/tabview2.cxx MarkCursor, ExpandBlock, moveCursorToProperSide and moveCursorByMergedCell and tabview3.cxx MoveCursorRel. No desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.3NW66F.config.ts
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.3NW66F.config.ts --project calc --workers=1 --timeout=45000 cell-selection.spec.ts -g "staggered|incoming axis|whole axis reversal|contracts Shift arrows|marked travel|visible axis of a hidden merge|hiding the current"
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/cell-selection.spec.ts && node_modules/.bin/prettier --check apps/office/e2e/calc/cell-selection.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/cell-selection.spec.ts
Result: pass. Evidence: 10 scenarios passed. Staggered C3:D4, D2:F2 and F3:G4 merges required repeated expansion and contraction from four origins. All 22 moves matched the expected addresses, active descendant and merged cell counts. No production discrepancy observed in this sample, so the conditional view tests do not apply. Temporary Chrome config removed.
