---
id: "202612300825-M4TE3K"
title: "Keep Calc EditEngine line travel across modifier changes"
result_summary: "Preserve Calc edit cursor coordinates through modifier changes"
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
  updated_at: "2026-12-30T08:25:14.564Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T08:29:14.383Z"
  updated_by: "CODER"
  note: "Passed 33 targeted Calc Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T08:29:14.999Z"
  updated_by: "EVALUATOR"
  note: "Preserve Calc edit cursor coordinates through modifier changes"
  evaluated_sha: "a7daa35a98a265d237016f3aad4d3ed4895ce825"
  blueprint_digest: "21cdd419c3b8fc3f2cd4da82ef9ccef4fdf51eb20e84903dbb0306e39926e17e"
  evidence_refs:
    - ".agentplane/tasks/202612300825-M4TE3K/README.md"
    - ".agentplane/tasks/202612300825-M4TE3K/quality/20261230-082914999-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300825-M4TE3K/quality/20261230-082914999-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300825-M4TE3K/quality/20261230-082914999-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300825-M4TE3K/blueprint/resolved-snapshot.json"
    - "a7daa35a98a265d237016f3aad4d3ed4895ce825"
  findings:
    - "Passed 33 targeted Calc Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "a7daa35a98a265d237016f3aad4d3ed4895ce825"
  message: "🐛 M4TE3K code: Preserve Calc edit cursor coordinates through modifier changes"
comments:
  -
    author: "CODER"
    body: "Start: Replay modifier changes during Calc line movement and correct the remembered coordinate against EditEngine."
  -
    author: "CODER"
    body: "Verified: Passed 33 targeted Calc Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T08:25:14.960Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Replay modifier changes during Calc line movement and correct the remembered coordinate against EditEngine."
  -
    type: "verify"
    at: "2026-12-30T08:29:14.383Z"
    author: "CODER"
    state: "ok"
    note: "Passed 33 targeted Calc Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T08:30:54.244Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 33 targeted Calc Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T08:30:54.247Z"
doc_updated_by: "CODER"
description: "Compare VCL and EditEngine preferred coordinates with browser Calc input in the grid, formula bar and vertical text. Verify real command resets after standalone modifier presses."
sections:
  Summary: |-
    Keep Calc EditEngine line travel across modifier changes

    Compare VCL and EditEngine preferred coordinates with browser Calc input in the grid, formula bar and vertical text. Verify real command resets after standalone modifier presses.
  Scope: |-
    - In scope: Compare VCL and EditEngine preferred coordinates with browser Calc input in the grid, formula bar and vertical text. Verify real command resets after standalone modifier presses.
    - Out of scope: unrelated refactors not required for "Keep Calc EditEngine line travel across modifier changes".
  Plan: "Keep standalone modifier presses outside the travel reset in Calc edit surfaces while retaining resets on edits, pointer changes and actual commands. Verify with text insertion and replacement in both orientations."
  Verify Steps: "Compare VCL ModKeyChange and EditEngine mnTravelXPos. Reproduce misplaced edits and verify caret retention through empty and short lines in both Calc input surfaces and vertical text. Run targeted Chrome checks, build, scoped TypeScript, lint, formatting and diff checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T08:29:14.383Z — VERIFY — ok

    By: CODER

    Note: Passed 33 targeted Calc Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T08:29:13.664Z, excerpt_hash=sha256:9b77546c1ae986d2ae505d67325129663d590c81ae458d0bed9b4ea2f3e847c2

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300825-M4TE3K/blueprint/resolved-snapshot.json
    - old_digest: 21cdd419c3b8fc3f2cd4da82ef9ccef4fdf51eb20e84903dbb0306e39926e17e
    - current_digest: 21cdd419c3b8fc3f2cd4da82ef9ccef4fdf51eb20e84903dbb0306e39926e17e
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300825-M4TE3K

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300825-M4TE3K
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
    Evidence: pinned vcl/source/window/winproc.cxx ImplHandleSalKeyMod and editeng/source/editeng/impedit2.cxx and impedit5.cxx mnTravelXPos. Compared sources without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.M4TE3K.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.M4TE3K.config.ts --project calc --workers=1 --timeout=120000 calc/cell-selection.spec.ts calc/cell-text-fit.spec.ts -g "EditEngine vertical travel|remembers the caret height"
    Result: before fix, short lines lost the remembered coordinate in the grid editor, input line and vertical writing. The typed character appeared after one character instead of two. Empty lines alone did not reliably expose the issue.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.M4TE3K.config.ts --project calc --workers=1 --timeout=120000 calc/cell-selection.spec.ts calc/cell-text-fit.spec.ts -g "EditEngine|remembers the caret height|hidden neighbors|hidden rows and columns|visible data runs|overflowing draft|vertical draft|Scroll Lock"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/calc/cell-selection.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterTableBackground.test.tsx apps/office/e2e/writer-viewport.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/calc/cell-selection.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
    Result: pass. Confirmed actual text insertion, reversed selection after editing, word travel, hidden and merged cell navigation and scroll lock. Removed temporary Chrome config.
id_source: "generated"
---
## Summary

Keep Calc EditEngine line travel across modifier changes

Compare VCL and EditEngine preferred coordinates with browser Calc input in the grid, formula bar and vertical text. Verify real command resets after standalone modifier presses.

## Scope

- In scope: Compare VCL and EditEngine preferred coordinates with browser Calc input in the grid, formula bar and vertical text. Verify real command resets after standalone modifier presses.
- Out of scope: unrelated refactors not required for "Keep Calc EditEngine line travel across modifier changes".

## Plan

Keep standalone modifier presses outside the travel reset in Calc edit surfaces while retaining resets on edits, pointer changes and actual commands. Verify with text insertion and replacement in both orientations.

## Verify Steps

Compare VCL ModKeyChange and EditEngine mnTravelXPos. Reproduce misplaced edits and verify caret retention through empty and short lines in both Calc input surfaces and vertical text. Run targeted Chrome checks, build, scoped TypeScript, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T08:29:14.383Z — VERIFY — ok

By: CODER

Note: Passed 33 targeted Calc Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T08:29:13.664Z, excerpt_hash=sha256:9b77546c1ae986d2ae505d67325129663d590c81ae458d0bed9b4ea2f3e847c2

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300825-M4TE3K/blueprint/resolved-snapshot.json
- old_digest: 21cdd419c3b8fc3f2cd4da82ef9ccef4fdf51eb20e84903dbb0306e39926e17e
- current_digest: 21cdd419c3b8fc3f2cd4da82ef9ccef4fdf51eb20e84903dbb0306e39926e17e
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300825-M4TE3K

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300825-M4TE3K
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

Evidence: pinned vcl/source/window/winproc.cxx ImplHandleSalKeyMod and editeng/source/editeng/impedit2.cxx and impedit5.cxx mnTravelXPos. Compared sources without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.M4TE3K.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.M4TE3K.config.ts --project calc --workers=1 --timeout=120000 calc/cell-selection.spec.ts calc/cell-text-fit.spec.ts -g "EditEngine vertical travel|remembers the caret height"
Result: before fix, short lines lost the remembered coordinate in the grid editor, input line and vertical writing. The typed character appeared after one character instead of two. Empty lines alone did not reliably expose the issue.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.M4TE3K.config.ts --project calc --workers=1 --timeout=120000 calc/cell-selection.spec.ts calc/cell-text-fit.spec.ts -g "EditEngine|remembers the caret height|hidden neighbors|hidden rows and columns|visible data runs|overflowing draft|vertical draft|Scroll Lock"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/calc/cell-selection.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/browser/presentation/WriterTableDialog.tsx apps/office/src/sw/browser/presentation/WriterTableBackground.test.tsx apps/office/e2e/writer-viewport.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/cell-input-selection.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/calc/cell-selection.spec.ts apps/office/e2e/calc/cell-text-fit.spec.ts
Result: pass. Confirmed actual text insertion, reversed selection after editing, word travel, hidden and merged cell navigation and scroll lock. Removed temporary Chrome config.
