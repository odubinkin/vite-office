---
id: "202701011401-QZ6FG2"
title: "Audit Calc merged cells crossing pane dividers"
result_summary: "verify Calc merged cell fragments across freeze dividers"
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
  updated_at: "2027-01-01T14:01:45.046Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T14:05:06.401Z"
  updated_by: "CODER"
  note: "Passed 3 targeted Calc pane units and 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T14:05:06.936Z"
  updated_by: "EVALUATOR"
  note: "verify Calc merged cell fragments across freeze dividers"
  evaluated_sha: "62390541efd68d595fb661ca3230aa5092437438"
  blueprint_digest: "813b79ee92ec205a31464c8309d4e74ecb0b441bfda456911bba8fd537235844"
  evidence_refs:
    - ".agentplane/tasks/202701011401-QZ6FG2/README.md"
    - ".agentplane/tasks/202701011401-QZ6FG2/quality/20270101-140506936-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011401-QZ6FG2/quality/20270101-140506936-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011401-QZ6FG2/quality/20270101-140506936-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011401-QZ6FG2/blueprint/resolved-snapshot.json"
    - "62390541efd68d595fb661ca3230aa5092437438"
  findings:
    - "Passed 3 targeted Calc pane units and 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
commit:
  hash: "62390541efd68d595fb661ca3230aa5092437438"
  message: "🧪 QZ6FG2 code: verify Calc merged cell fragments across freeze dividers"
comments:
  -
    author: "CODER"
    body: "Start: Exercise all visible fragments of a crossing merge, scroll both panes, verify physical hits and fix confirmed differences."
  -
    author: "CODER"
    body: "Verified: Passed 3 targeted Calc pane units and 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
events:
  -
    type: "status"
    at: "2027-01-01T14:01:45.404Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Exercise all visible fragments of a crossing merge, scroll both panes, verify physical hits and fix confirmed differences."
  -
    type: "verify"
    at: "2027-01-01T14:05:06.401Z"
    author: "CODER"
    state: "ok"
    note: "Passed 3 targeted Calc pane units and 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
  -
    type: "status"
    at: "2027-01-01T14:06:12.304Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 3 targeted Calc pane units and 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks."
doc_version: 3
doc_updated_at: "2027-01-01T14:06:12.305Z"
doc_updated_by: "CODER"
description: "Verify cells spanning freeze dividers before and after scroll. Compare visible segments and mouse targets with pinned pane geometry and correct demonstrated differences."
sections:
  Summary: |-
    Audit Calc merged cells crossing pane dividers

    Verify cells spanning freeze dividers before and after scroll. Compare visible segments and mouse targets with pinned pane geometry and correct demonstrated differences.
  Scope: "Existing Calc merged cell rendering and hit testing at the intersection of horizontal and vertical freeze dividers."
  Plan: "Exercise all visible fragments of a crossing merge, scroll both panes, verify physical hits and fix confirmed differences."
  Verify Steps: "Compare native pane geometry, covered hits and cursor painting. Targeted Chrome, Vitest, Vite, scoped TypeScript, lint, format and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T14:05:06.401Z — VERIFY — ok

    By: CODER

    Note: Passed 3 targeted Calc pane units and 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T14:05:05.728Z, excerpt_hash=sha256:486bec9bdceca4e56272eaf0074bcc8e9ca56db67ef2c38cb696f084df65da46

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011401-QZ6FG2/blueprint/resolved-snapshot.json
    - old_digest: 813b79ee92ec205a31464c8309d4e74ecb0b441bfda456911bba8fd537235844
    - current_digest: 813b79ee92ec205a31464c8309d4e74ecb0b441bfda456911bba8fd537235844
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011401-QZ6FG2

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011401-QZ6FG2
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
    Scope: Existing Calc merge across two freeze dividers. Compared pinned ScViewData::GetMergeSizePixel, GetPosFromPixel and ScTabView::ShowAllCursors with mounted Chrome. No desktop executable comparison.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.QZ6FG2.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.QZ6FG2.config.ts --project calc --workers=1 --timeout=35000 calc/xlsx-frozen-grid.spec.ts -g "Calc crossing merge"
    Result: initial test used compressed DOM scroll offsets, moving beyond the merge. Corrected the fixture to use wheel movement and measured D1 and A4 coordinates. All four fragment clicks and paint samples passed.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/xlsx-frozen-grid.spec.ts && node_modules/.bin/prettier --check apps/office/e2e/calc/xlsx-frozen-grid.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/xlsx-frozen-grid.spec.ts
    Command: cd apps/office && npm run test:calc -- calc-pane-commands.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.QZ6FG2.config.ts --project calc --workers=1 --timeout=35000 calc/cell-selection.spec.ts calc/xlsx-frozen-grid.spec.ts -g "Calc crossing merge|Calc paints a frozen merge|Calc merged mouse arrows|Calc frozen corner|Calc selects fixed headers|Calc keeps the frozen XLSX|Calc freezes the first row|Calc wheel moves only|Calc scrolls the live editor|Calc returns the moving pane"
    Result: pass. Evidence: 3 pane units and 13 Chrome cases including four pane hit targets, fill and neighboring pixels before and after scrolling, arrow exit and return, and the remaining frozen corner. No runtime changes required.
id_source: "generated"
---
## Summary

Audit Calc merged cells crossing pane dividers

Verify cells spanning freeze dividers before and after scroll. Compare visible segments and mouse targets with pinned pane geometry and correct demonstrated differences.

## Scope

Existing Calc merged cell rendering and hit testing at the intersection of horizontal and vertical freeze dividers.

## Plan

Exercise all visible fragments of a crossing merge, scroll both panes, verify physical hits and fix confirmed differences.

## Verify Steps

Compare native pane geometry, covered hits and cursor painting. Targeted Chrome, Vitest, Vite, scoped TypeScript, lint, format and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T14:05:06.401Z — VERIFY — ok

By: CODER

Note: Passed 3 targeted Calc pane units and 13 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T14:05:05.728Z, excerpt_hash=sha256:486bec9bdceca4e56272eaf0074bcc8e9ca56db67ef2c38cb696f084df65da46

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011401-QZ6FG2/blueprint/resolved-snapshot.json
- old_digest: 813b79ee92ec205a31464c8309d4e74ecb0b441bfda456911bba8fd537235844
- current_digest: 813b79ee92ec205a31464c8309d4e74ecb0b441bfda456911bba8fd537235844
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011401-QZ6FG2

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011401-QZ6FG2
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

Scope: Existing Calc merge across two freeze dividers. Compared pinned ScViewData::GetMergeSizePixel, GetPosFromPixel and ScTabView::ShowAllCursors with mounted Chrome. No desktop executable comparison.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.QZ6FG2.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.QZ6FG2.config.ts --project calc --workers=1 --timeout=35000 calc/xlsx-frozen-grid.spec.ts -g "Calc crossing merge"
Result: initial test used compressed DOM scroll offsets, moving beyond the merge. Corrected the fixture to use wheel movement and measured D1 and A4 coordinates. All four fragment clicks and paint samples passed.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/xlsx-frozen-grid.spec.ts && node_modules/.bin/prettier --check apps/office/e2e/calc/xlsx-frozen-grid.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/xlsx-frozen-grid.spec.ts
Command: cd apps/office && npm run test:calc -- calc-pane-commands.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.QZ6FG2.config.ts --project calc --workers=1 --timeout=35000 calc/cell-selection.spec.ts calc/xlsx-frozen-grid.spec.ts -g "Calc crossing merge|Calc paints a frozen merge|Calc merged mouse arrows|Calc frozen corner|Calc selects fixed headers|Calc keeps the frozen XLSX|Calc freezes the first row|Calc wheel moves only|Calc scrolls the live editor|Calc returns the moving pane"
Result: pass. Evidence: 3 pane units and 13 Chrome cases including four pane hit targets, fill and neighboring pixels before and after scrolling, arrow exit and return, and the remaining frozen corner. No runtime changes required.
