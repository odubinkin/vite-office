---
id: "202612300023-SKRYPG"
title: "Keep Calc edit selection endpoints visible in overflowing cells"
result_summary: "Reveal overflowing Calc cell selections on both axes"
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
  updated_at: "2026-12-30T00:23:45.945Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T00:28:37.424Z"
  updated_by: "CODER"
  note: "Passed 28 Calc input and layout tests, 24 Chrome editor scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T00:28:37.942Z"
  updated_by: "EVALUATOR"
  note: "Reveal overflowing Calc cell selections on both axes"
  evaluated_sha: "77c7e2fda22a7cee5be61ecab653315e0d94e306"
  blueprint_digest: "83b021b41d254b9891da1a795897fe11df19b4e9082a3f09e73efd3247c350a8"
  evidence_refs:
    - ".agentplane/tasks/202612300023-SKRYPG/README.md"
    - ".agentplane/tasks/202612300023-SKRYPG/quality/20261230-002837942-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300023-SKRYPG/quality/20261230-002837942-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300023-SKRYPG/quality/20261230-002837942-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300023-SKRYPG/blueprint/resolved-snapshot.json"
    - "77c7e2fda22a7cee5be61ecab653315e0d94e306"
  findings:
    - "Passed 28 Calc input and layout tests, 24 Chrome editor scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "77c7e2fda22a7cee5be61ecab653315e0d94e306"
  message: "🐛 SKRYPG code: Reveal overflowing Calc cell selections on both axes"
comments:
  -
    author: "CODER"
    body: "Start: Correct the existing Calc caret reveal and verify it against pinned resources."
  -
    author: "CODER"
    body: "Verified: Passed 28 Calc input and layout tests, 24 Chrome editor scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T00:23:46.309Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Correct the existing Calc caret reveal and verify it against pinned resources."
  -
    type: "verify"
    at: "2026-12-30T00:28:37.424Z"
    author: "CODER"
    state: "ok"
    note: "Passed 28 Calc input and layout tests, 24 Chrome editor scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T00:29:42.136Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 28 Calc input and layout tests, 24 Chrome editor scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T00:29:42.137Z"
doc_updated_by: "CODER"
description: "Audit existing cell edit scrolling against EditEngine ShowCursor. Correct hidden caret and selection endpoints without moving the sheet and verify real viewport geometry."
sections:
  Summary: |-
    Keep Calc edit selection endpoints visible in overflowing cells

    Audit existing cell edit scrolling against EditEngine ShowCursor. Correct hidden caret and selection endpoints without moving the sheet and verify real viewport geometry.
  Scope: |-
    - In scope: Audit existing cell edit scrolling against EditEngine ShowCursor. Correct hidden caret and selection endpoints without moving the sheet and verify real viewport geometry.
    - Out of scope: unrelated refactors not required for "Keep Calc edit selection endpoints visible in overflowing cells".
  Plan: "Measure the cell editor caret in rich, multiline and vertical drafts. Match EditEngine two-axis reveal after navigation and Shift selection without scrolling the sheet. Test active and mirrored input views."
  Verify Steps: "Compare pinned ImpEditView ShowCursor and ImplGetCursorRectAndMaybeScroll. Run targeted Calc input unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T00:28:37.424Z — VERIFY — ok

    By: CODER

    Note: Passed 28 Calc input and layout tests, 24 Chrome editor scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T00:28:36.775Z, excerpt_hash=sha256:e30c7a5c59d568880430e8420924bbc074c981fc4a992f64c9144fcd03911a44

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300023-SKRYPG/blueprint/resolved-snapshot.json
    - old_digest: 83b021b41d254b9891da1a795897fe11df19b4e9082a3f09e73efd3247c350a8
    - current_digest: 83b021b41d254b9891da1a795897fe11df19b4e9082a3f09e73efd3247c350a8
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300023-SKRYPG

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300023-SKRYPG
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.SKRYPG.config.ts --project calc --workers=1 --timeout=45000 cell-text-fit.spec.ts cell-selection.spec.ts formula-bar-resize.spec.ts -g "overflowing draft"
    Result: failed before implementation on Shift+End for both horizontal and vertical drafts. All three scenarios passed after correction, including the final empty paragraph and formula-line mirroring.
    Command: cd apps/office && npm run test:calc -- calc-input-mode calc-input-traversal calc-cell-text-layout calc-wrap-text --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.SKRYPG.config.ts --project calc --workers=1 --timeout=45000 cell-text-fit.spec.ts cell-selection.spec.ts formula-bar-resize.spec.ts -g "overflowing draft|vertical draft|vertical columns|EditEngine vertical travel|EditEngine page movement|mirrors input line|live IME|input line focus"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-text-fit.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-text-fit.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-text-fit.spec.ts
    Result: pass
    Evidence: Pinned editeng/source/editeng/impedit.cxx ImpEditView::ShowCursor follows the moving selection endpoint. ImplGetCursorRectAndMaybeScroll resolves both axes, rotating the movement for vertical writing. Chrome checks actual caret geometry, insertion, cell mirror scroll and stable worksheet scroll.
    Scope: Existing Calc rich cell and mirrored editors. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Keep Calc edit selection endpoints visible in overflowing cells

Audit existing cell edit scrolling against EditEngine ShowCursor. Correct hidden caret and selection endpoints without moving the sheet and verify real viewport geometry.

## Scope

- In scope: Audit existing cell edit scrolling against EditEngine ShowCursor. Correct hidden caret and selection endpoints without moving the sheet and verify real viewport geometry.
- Out of scope: unrelated refactors not required for "Keep Calc edit selection endpoints visible in overflowing cells".

## Plan

Measure the cell editor caret in rich, multiline and vertical drafts. Match EditEngine two-axis reveal after navigation and Shift selection without scrolling the sheet. Test active and mirrored input views.

## Verify Steps

Compare pinned ImpEditView ShowCursor and ImplGetCursorRectAndMaybeScroll. Run targeted Calc input unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T00:28:37.424Z — VERIFY — ok

By: CODER

Note: Passed 28 Calc input and layout tests, 24 Chrome editor scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T00:28:36.775Z, excerpt_hash=sha256:e30c7a5c59d568880430e8420924bbc074c981fc4a992f64c9144fcd03911a44

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300023-SKRYPG/blueprint/resolved-snapshot.json
- old_digest: 83b021b41d254b9891da1a795897fe11df19b4e9082a3f09e73efd3247c350a8
- current_digest: 83b021b41d254b9891da1a795897fe11df19b4e9082a3f09e73efd3247c350a8
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300023-SKRYPG

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300023-SKRYPG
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.SKRYPG.config.ts --project calc --workers=1 --timeout=45000 cell-text-fit.spec.ts cell-selection.spec.ts formula-bar-resize.spec.ts -g "overflowing draft"
Result: failed before implementation on Shift+End for both horizontal and vertical drafts. All three scenarios passed after correction, including the final empty paragraph and formula-line mirroring.
Command: cd apps/office && npm run test:calc -- calc-input-mode calc-input-traversal calc-cell-text-layout calc-wrap-text --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.SKRYPG.config.ts --project calc --workers=1 --timeout=45000 cell-text-fit.spec.ts cell-selection.spec.ts formula-bar-resize.spec.ts -g "overflowing draft|vertical draft|vertical columns|EditEngine vertical travel|EditEngine page movement|mirrors input line|live IME|input line focus"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-text-fit.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-text-fit.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/e2e/calc/cell-text-fit.spec.ts
Result: pass
Evidence: Pinned editeng/source/editeng/impedit.cxx ImpEditView::ShowCursor follows the moving selection endpoint. ImplGetCursorRectAndMaybeScroll resolves both axes, rotating the movement for vertical writing. Chrome checks actual caret geometry, insertion, cell mirror scroll and stable worksheet scroll.
Scope: Existing Calc rich cell and mirrored editors. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
