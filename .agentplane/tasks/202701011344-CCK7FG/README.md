---
id: "202701011344-CCK7FG"
title: "Verify Writer formula replacement at empty selection endpoints"
result_summary: "distinguish empty Writer formula targets from deleted text on undo"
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
  updated_at: "2027-01-01T13:44:45.251Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T13:46:46.611Z"
  updated_by: "CODER"
  note: "Passed 14 targeted Writer units and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T13:46:47.153Z"
  updated_by: "EVALUATOR"
  note: "distinguish empty Writer formula targets from deleted text on undo"
  evaluated_sha: "2ae9524da0a4585bee34849ea1816306e80fc80e"
  blueprint_digest: "1b5cc1f21b2ee02d3cd3849692847187558cec01e882bb6de639ee9512efb606"
  evidence_refs:
    - ".agentplane/tasks/202701011344-CCK7FG/README.md"
    - ".agentplane/tasks/202701011344-CCK7FG/quality/20270101-134647153-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011344-CCK7FG/quality/20270101-134647153-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011344-CCK7FG/quality/20270101-134647153-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011344-CCK7FG/blueprint/resolved-snapshot.json"
    - "2ae9524da0a4585bee34849ea1816306e80fc80e"
  findings:
    - "Passed 14 targeted Writer units and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
commit:
  hash: "2ae9524da0a4585bee34849ea1816306e80fc80e"
  message: "🐛 CCK7FG code: distinguish empty Writer formula targets from deleted text on undo"
comments:
  -
    author: "CODER"
    body: "Start: Test selection replacement with no deleted target text versus an actual replacement, address proven history or targeting differences, verify focused interactions."
  -
    author: "CODER"
    body: "Verified: Passed 14 targeted Writer units and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
events:
  -
    type: "status"
    at: "2027-01-01T13:44:45.615Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Test selection replacement with no deleted target text versus an actual replacement, address proven history or targeting differences, verify focused interactions."
  -
    type: "verify"
    at: "2027-01-01T13:46:46.611Z"
    author: "CODER"
    state: "ok"
    note: "Passed 14 targeted Writer units and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  -
    type: "status"
    at: "2027-01-01T13:47:38.978Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 14 targeted Writer units and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
doc_version: 3
doc_updated_at: "2027-01-01T13:47:38.979Z"
doc_updated_by: "CODER"
description: "Audit F2 acceptance and undo/redo for empty and partially populated selected tables. Match native selection collapse and protect neighboring content."
sections:
  Summary: |-
    Verify Writer formula replacement at empty selection endpoints

    Audit F2 acceptance and undo/redo for empty and partially populated selected tables. Match native selection collapse and protect neighboring content.
  Scope: "F2 on fully empty and partially populated table selections, active endpoint, adjacent cells and undo redo."
  Plan: "Test selection replacement with no deleted target text versus an actual replacement, address proven history or targeting differences, verify focused interactions."
  Verify Steps: "Compare native table deletion and format history. Run scoped Writer Vitest and Chrome, build, TypeScript diagnostics, lint, format and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T13:46:46.611Z — VERIFY — ok

    By: CODER

    Note: Passed 14 targeted Writer units and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:46:45.920Z, excerpt_hash=sha256:5ad444f7c3482075d2494959391feb24ecab7e52b217046b8b90fb40e0cdbeb7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011344-CCK7FG/blueprint/resolved-snapshot.json
    - old_digest: 1b5cc1f21b2ee02d3cd3849692847187558cec01e882bb6de639ee9512efb606
    - current_digest: 1b5cc1f21b2ee02d3cd3849692847187558cec01e882bb6de639ee9512efb606
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011344-CCK7FG

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011344-CCK7FG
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
    Scope: Existing Writer formula input with empty or partially filled selected cells. Compared pinned SwWrtShell::DelRight and SwUndoTableNumFormat::UndoImpl, plus existing empty cell test. No desktop executable comparison.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.CCK7FG.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.CCK7FG.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "sparse formula"
    Result: two failures before changes. Undo cleared a calculated expansion at an empty endpoint for both empty and partially populated selections.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts
    Command: cd apps/office && npm run test:writer -- WriterFormulaToolbar.test.tsx WriterAutoSum.test.tsx native-table-cursor-stack.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.CCK7FG.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts writer-viewport.spec.ts -g "sparse formula|preselected formula|formula across|formula drag pick|follow heading formula|late formula cell"
    Result: pass. Evidence: Vite build, scoped TypeScript, lint, format and diff checks clean. 14 unit and 12 Chrome cases passed including reopening the formula after undo and redo to distinguish literal text from the stored formula.
id_source: "generated"
---
## Summary

Verify Writer formula replacement at empty selection endpoints

Audit F2 acceptance and undo/redo for empty and partially populated selected tables. Match native selection collapse and protect neighboring content.

## Scope

F2 on fully empty and partially populated table selections, active endpoint, adjacent cells and undo redo.

## Plan

Test selection replacement with no deleted target text versus an actual replacement, address proven history or targeting differences, verify focused interactions.

## Verify Steps

Compare native table deletion and format history. Run scoped Writer Vitest and Chrome, build, TypeScript diagnostics, lint, format and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T13:46:46.611Z — VERIFY — ok

By: CODER

Note: Passed 14 targeted Writer units and 12 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T13:46:45.920Z, excerpt_hash=sha256:5ad444f7c3482075d2494959391feb24ecab7e52b217046b8b90fb40e0cdbeb7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011344-CCK7FG/blueprint/resolved-snapshot.json
- old_digest: 1b5cc1f21b2ee02d3cd3849692847187558cec01e882bb6de639ee9512efb606
- current_digest: 1b5cc1f21b2ee02d3cd3849692847187558cec01e882bb6de639ee9512efb606
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011344-CCK7FG

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011344-CCK7FG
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

Scope: Existing Writer formula input with empty or partially filled selected cells. Compared pinned SwWrtShell::DelRight and SwUndoTableNumFormat::UndoImpl, plus existing empty cell test. No desktop executable comparison.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.CCK7FG.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.CCK7FG.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts -g "sparse formula"
Result: two failures before changes. Undo cleared a calculated expansion at an empty endpoint for both empty and partially populated selections.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sw/source/uibase/ribbar/inputwin.ts apps/office/e2e/writer-table-navigation.spec.ts
Command: cd apps/office && npm run test:writer -- WriterFormulaToolbar.test.tsx WriterAutoSum.test.tsx native-table-cursor-stack.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.CCK7FG.config.ts --project writer --workers=1 --timeout=35000 writer-table-navigation.spec.ts writer-table-travel.spec.ts writer-viewport.spec.ts -g "sparse formula|preselected formula|formula across|formula drag pick|follow heading formula|late formula cell"
Result: pass. Evidence: Vite build, scoped TypeScript, lint, format and diff checks clean. 14 unit and 12 Chrome cases passed including reopening the formula after undo and redo to distinguish literal text from the stored formula.
