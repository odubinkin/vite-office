---
id: "202701011029-CWQFQB"
title: "Preserve frozen Calc panes when reversing whole-axis selections"
result_summary: "Retain the active Calc pane and scroll offsets across whole-axis selections"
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
  updated_at: "2027-01-01T10:30:03.844Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T10:33:19.831Z"
  updated_by: "CODER"
  note: "Passed 15 targeted Chrome scenarios and 2 extended reversal tests, 43 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T10:33:20.361Z"
  updated_by: "EVALUATOR"
  note: "Retain the active Calc pane and scroll offsets across whole-axis selections"
  evaluated_sha: "8d964b8a75deef8aebbadf634d956d815dfbf447"
  blueprint_digest: "b52007830f75cc641b7defb6c60e8afaaf6453b87489c63fe5345b6d90b2d65e"
  evidence_refs:
    - ".agentplane/tasks/202701011029-CWQFQB/README.md"
    - ".agentplane/tasks/202701011029-CWQFQB/quality/20270101-103320361-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701011029-CWQFQB/quality/20270101-103320361-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701011029-CWQFQB/quality/20270101-103320361-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701011029-CWQFQB/blueprint/resolved-snapshot.json"
    - "8d964b8a75deef8aebbadf634d956d815dfbf447"
  findings:
    - "Passed 15 targeted Chrome scenarios and 2 extended reversal tests, 43 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "8d964b8a75deef8aebbadf634d956d815dfbf447"
  message: "🐛 CWQFQB code: Retain the active Calc pane and scroll offsets across whole-axis selections"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce wrong active pane after whole-axis selection, align with ScTabView::ExpandBlock and test reversals and ordinary movement."
  -
    author: "CODER"
    body: "Verified: Passed 15 targeted Chrome scenarios and 2 extended reversal tests, 43 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T10:30:04.207Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce wrong active pane after whole-axis selection, align with ScTabView::ExpandBlock and test reversals and ordinary movement."
  -
    type: "verify"
    at: "2027-01-01T10:33:19.831Z"
    author: "CODER"
    state: "ok"
    note: "Passed 15 targeted Chrome scenarios and 2 extended reversal tests, 43 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T10:34:12.062Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 15 targeted Chrome scenarios and 2 extended reversal tests, 43 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T10:34:12.063Z"
doc_updated_by: "CODER"
description: "Compare ScTabView::ExpandBlock alignment with the active pane on both axes and verify that reversing a Ctrl Shift jump from the frozen corner leaves independent scroll positions intact."
sections:
  Summary: |-
    Preserve frozen Calc panes when reversing whole-axis selections

    Compare ScTabView::ExpandBlock alignment with the active pane on both axes and verify that reversing a Ctrl Shift jump from the frozen corner leaves independent scroll positions intact.
  Scope: |-
    - In scope: Compare ScTabView::ExpandBlock alignment with the active pane on both axes and verify that reversing a Ctrl Shift jump from the frozen corner leaves independent scroll positions intact.
    - Out of scope: unrelated refactors not required for "Preserve frozen Calc panes when reversing whole-axis selections".
  Plan: "Reproduce wrong active pane after whole-axis selection, align with ScTabView::ExpandBlock and test reversals and ordinary movement."
  Verify Steps: "Verify frozen and scrolling pane origins in both directions with targeted Calc unit and Chrome keyboard tests, build, scoped types, lint, formatting and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T10:33:19.831Z — VERIFY — ok

    By: CODER

    Note: Passed 15 targeted Chrome scenarios and 2 extended reversal tests, 43 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:33:19.158Z, excerpt_hash=sha256:76993977575ab499d3567ff829c65386bbfc82c1df2754de6b0ac7c8ae5f33af

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011029-CWQFQB/blueprint/resolved-snapshot.json
    - old_digest: b52007830f75cc641b7defb6c60e8afaaf6453b87489c63fe5345b6d90b2d65e
    - current_digest: b52007830f75cc641b7defb6c60e8afaaf6453b87489c63fe5345b6d90b2d65e
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701011029-CWQFQB

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701011029-CWQFQB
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
    Compared pinned sc/source/ui/view/tabview2.cxx ScTabView::ExpandBlock and tabview3.cxx AlignToCursor. No desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.CWQFQB.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.CWQFQB.config.ts --project calc --workers=1 --timeout=45000 calc/cell-selection.spec.ts -g "frozen corner retains"
    Command: cd apps/office && npm run test:calc -- calc-pane-commands.test.tsx viewdata.page.test.ts calc-page-cursor.test.tsx --maxWorkers=1 --testTimeout=120000 -t "keeps the frozen corner active"
    Result: fail before correction. Ctrl Shift Down activated pane 2 instead of 0 and moved the grid from 360 to 359. Horizontal travel changed 820 to 793. Preserve the pane and subcell displacement on the complete axis.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.CWQFQB.config.ts --project calc --workers=1 --timeout=45000 calc/cell-selection.spec.ts calc/xlsx-frozen-grid.spec.ts -g "frozen corner|returns the moving pane|hidden data jumps|whole axis reversal|hidden sheet edge|follows visible data runs"
    Command: cd apps/office && npm run test:calc -- calc-pane-commands.test.tsx viewdata.page.test.ts calc-page-cursor.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.CWQFQB.config.ts --project calc --workers=1 --timeout=45000 calc/cell-selection.spec.ts -g "frozen corner retains"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/controller/calc-cursor-selection.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/e2e/calc/cell-selection.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/controller/calc-cursor-selection.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/e2e/calc/cell-selection.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/controller/calc-cursor-selection.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/e2e/calc/cell-selection.spec.ts
    Result: pass. 15 browser tests including both axes, selection reversal, hidden cells and frozen panes. Both extended tests checked ordinary travel to the sheet limit and back. 43 focused Calc tests and scoped static checks passed. Temporary config removed.
id_source: "generated"
---
## Summary

Preserve frozen Calc panes when reversing whole-axis selections

Compare ScTabView::ExpandBlock alignment with the active pane on both axes and verify that reversing a Ctrl Shift jump from the frozen corner leaves independent scroll positions intact.

## Scope

- In scope: Compare ScTabView::ExpandBlock alignment with the active pane on both axes and verify that reversing a Ctrl Shift jump from the frozen corner leaves independent scroll positions intact.
- Out of scope: unrelated refactors not required for "Preserve frozen Calc panes when reversing whole-axis selections".

## Plan

Reproduce wrong active pane after whole-axis selection, align with ScTabView::ExpandBlock and test reversals and ordinary movement.

## Verify Steps

Verify frozen and scrolling pane origins in both directions with targeted Calc unit and Chrome keyboard tests, build, scoped types, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T10:33:19.831Z — VERIFY — ok

By: CODER

Note: Passed 15 targeted Chrome scenarios and 2 extended reversal tests, 43 Calc tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T10:33:19.158Z, excerpt_hash=sha256:76993977575ab499d3567ff829c65386bbfc82c1df2754de6b0ac7c8ae5f33af

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701011029-CWQFQB/blueprint/resolved-snapshot.json
- old_digest: b52007830f75cc641b7defb6c60e8afaaf6453b87489c63fe5345b6d90b2d65e
- current_digest: b52007830f75cc641b7defb6c60e8afaaf6453b87489c63fe5345b6d90b2d65e
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701011029-CWQFQB

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701011029-CWQFQB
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

Compared pinned sc/source/ui/view/tabview2.cxx ScTabView::ExpandBlock and tabview3.cxx AlignToCursor. No desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.CWQFQB.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.CWQFQB.config.ts --project calc --workers=1 --timeout=45000 calc/cell-selection.spec.ts -g "frozen corner retains"
Command: cd apps/office && npm run test:calc -- calc-pane-commands.test.tsx viewdata.page.test.ts calc-page-cursor.test.tsx --maxWorkers=1 --testTimeout=120000 -t "keeps the frozen corner active"
Result: fail before correction. Ctrl Shift Down activated pane 2 instead of 0 and moved the grid from 360 to 359. Horizontal travel changed 820 to 793. Preserve the pane and subcell displacement on the complete axis.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.CWQFQB.config.ts --project calc --workers=1 --timeout=45000 calc/cell-selection.spec.ts calc/xlsx-frozen-grid.spec.ts -g "frozen corner|returns the moving pane|hidden data jumps|whole axis reversal|hidden sheet edge|follows visible data runs"
Command: cd apps/office && npm run test:calc -- calc-pane-commands.test.tsx viewdata.page.test.ts calc-page-cursor.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.CWQFQB.config.ts --project calc --workers=1 --timeout=45000 calc/cell-selection.spec.ts -g "frozen corner retains"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/controller/calc-cursor-selection.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/e2e/calc/cell-selection.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/controller/calc-cursor-selection.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/e2e/calc/cell-selection.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/controller/calc-cursor-selection.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/e2e/calc/cell-selection.spec.ts
Result: pass. 15 browser tests including both axes, selection reversal, hidden cells and frozen panes. Both extended tests checked ordinary travel to the sheet limit and back. 43 focused Calc tests and scoped static checks passed. Temporary config removed.
