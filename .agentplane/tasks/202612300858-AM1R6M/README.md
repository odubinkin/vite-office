---
id: "202612300858-AM1R6M"
title: "Audit Calc cursor travel across hidden and merged cells"
result_summary: "Keep Calc cursor and Shift anchor on repeated range jumps"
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
  updated_at: "2026-12-30T08:58:25.135Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T09:04:00.697Z"
  updated_by: "CODER"
  note: "Passed 43 targeted Calc tests and 13 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T09:04:01.225Z"
  updated_by: "EVALUATOR"
  note: "Keep Calc cursor and Shift anchor on repeated range jumps"
  evaluated_sha: "7a0521323e29124a5136ee5d5dcdd6b0195e5b32"
  blueprint_digest: "c3f035b38f36d7eb872d47fedecceaa559a719ce8c2020b5ed435066f150e4ad"
  evidence_refs:
    - ".agentplane/tasks/202612300858-AM1R6M/README.md"
    - ".agentplane/tasks/202612300858-AM1R6M/quality/20261230-090401225-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300858-AM1R6M/quality/20261230-090401225-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300858-AM1R6M/quality/20261230-090401225-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300858-AM1R6M/blueprint/resolved-snapshot.json"
    - "7a0521323e29124a5136ee5d5dcdd6b0195e5b32"
  findings:
    - "Passed 43 targeted Calc tests and 13 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "7a0521323e29124a5136ee5d5dcdd6b0195e5b32"
  message: "🐛 AM1R6M code: Keep Calc cursor and Shift anchor on repeated range jumps"
comments:
  -
    author: "CODER"
    body: "Start: Check Calc navigation through merged and hidden cells."
  -
    author: "CODER"
    body: "Verified: Passed 43 targeted Calc tests and 13 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T08:58:25.532Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc navigation through merged and hidden cells."
  -
    type: "verify"
    at: "2026-12-30T09:04:00.697Z"
    author: "CODER"
    state: "ok"
    note: "Passed 43 targeted Calc tests and 13 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T09:05:07.180Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 43 targeted Calc tests and 13 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T09:05:07.181Z"
doc_updated_by: "CODER"
description: "Compare existing Calc grid keyboard navigation and selection with pinned upstream. Correct confirmed differences and cover affected travel in focused tests."
sections:
  Summary: |-
    Audit Calc cursor travel across hidden and merged cells

    Compare existing Calc grid keyboard navigation and selection with pinned upstream. Correct confirmed differences and cover affected travel in focused tests.
  Scope: |-
    - In scope: Compare existing Calc grid keyboard navigation and selection with pinned upstream. Correct confirmed differences and cover affected travel in focused tests.
    - Out of scope: unrelated refactors not required for "Audit Calc cursor travel across hidden and merged cells".
  Plan: "Compare Calc grid travel through merges and hidden axes with upstream. Reproduce and repair navigation and selection differences in existing commands."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc navigation tests and Chrome grid scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T09:04:00.697Z — VERIFY — ok

    By: CODER

    Note: Passed 43 targeted Calc tests and 13 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T09:04:00.007Z, excerpt_hash=sha256:52ddea57b805bafb1af83a49aa167b395197de5bdaae9814001dacfcd09762b2

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300858-AM1R6M/blueprint/resolved-snapshot.json
    - old_digest: c3f035b38f36d7eb872d47fedecceaa559a719ce8c2020b5ed435066f150e4ad
    - current_digest: c3f035b38f36d7eb872d47fedecceaa559a719ce8c2020b5ed435066f150e4ad
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300858-AM1R6M

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300858-AM1R6M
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
    Scope: Calc grid cursor travel and selection continuity across merged and hidden cells. Compared pinned sc/source/ui/view/tabview2.cxx, tabview3.cxx and tabvwsh3.cxx:614-674. SID_CURRENTCELL compares ordered ranges and aligns the requested start independently of cursor placement. No desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.AM1R6M.config.ts
    Command: node_modules/.bin/playwright test --config apps/office/playwright.AM1R6M.config.ts --project calc --workers=1 --timeout=120000 calc/cell-selection.spec.ts calc/name-box.spec.ts  -g "cycles a marked merge"
    Command: cd apps/office && npm run test:calc -- calc-view-controller.test.ts --maxWorkers=1 --testTimeout=120000 -t "moving end of a reversed selection"
    Result: fail before fix. Repeating the same selection displaced F4 to B3 after Tab and D4 to C3 after reverse selection.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.AM1R6M.config.ts --project calc --workers=1 --timeout=120000 calc/cell-selection.spec.ts calc/name-box.spec.ts -g "cycles a marked merge|incoming axis|Name Box|active cell|preserve the visible axis|marked travel wraps|contracts Shift"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.AM1R6M.config.ts --project calc --workers=1 --timeout=120000 calc/cell-selection.spec.ts calc/name-box.spec.ts -g "wraps marked travel across the viewport"
    Command: cd apps/office && npm run test:calc -- calc-view-controller.test.ts pointer-selection.test.ts calc-input-traversal.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/cell-selection.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/cell-selection.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/cell-selection.spec.ts
    Result: pass. Checked forward and reverse Tab and Enter through hidden axes and a merge, continued Shift arrows, offscreen repeat jumps, changed ranges and cross-sheet jumps. Removed the temporary Chrome config.
id_source: "generated"
---
## Summary

Audit Calc cursor travel across hidden and merged cells

Compare existing Calc grid keyboard navigation and selection with pinned upstream. Correct confirmed differences and cover affected travel in focused tests.

## Scope

- In scope: Compare existing Calc grid keyboard navigation and selection with pinned upstream. Correct confirmed differences and cover affected travel in focused tests.
- Out of scope: unrelated refactors not required for "Audit Calc cursor travel across hidden and merged cells".

## Plan

Compare Calc grid travel through merges and hidden axes with upstream. Reproduce and repair navigation and selection differences in existing commands.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc navigation tests and Chrome grid scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T09:04:00.697Z — VERIFY — ok

By: CODER

Note: Passed 43 targeted Calc tests and 13 Chrome cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T09:04:00.007Z, excerpt_hash=sha256:52ddea57b805bafb1af83a49aa167b395197de5bdaae9814001dacfcd09762b2

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300858-AM1R6M/blueprint/resolved-snapshot.json
- old_digest: c3f035b38f36d7eb872d47fedecceaa559a719ce8c2020b5ed435066f150e4ad
- current_digest: c3f035b38f36d7eb872d47fedecceaa559a719ce8c2020b5ed435066f150e4ad
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300858-AM1R6M

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300858-AM1R6M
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

Scope: Calc grid cursor travel and selection continuity across merged and hidden cells. Compared pinned sc/source/ui/view/tabview2.cxx, tabview3.cxx and tabvwsh3.cxx:614-674. SID_CURRENTCELL compares ordered ranges and aligns the requested start independently of cursor placement. No desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.AM1R6M.config.ts
Command: node_modules/.bin/playwright test --config apps/office/playwright.AM1R6M.config.ts --project calc --workers=1 --timeout=120000 calc/cell-selection.spec.ts calc/name-box.spec.ts  -g "cycles a marked merge"
Command: cd apps/office && npm run test:calc -- calc-view-controller.test.ts --maxWorkers=1 --testTimeout=120000 -t "moving end of a reversed selection"
Result: fail before fix. Repeating the same selection displaced F4 to B3 after Tab and D4 to C3 after reverse selection.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.AM1R6M.config.ts --project calc --workers=1 --timeout=120000 calc/cell-selection.spec.ts calc/name-box.spec.ts -g "cycles a marked merge|incoming axis|Name Box|active cell|preserve the visible axis|marked travel wraps|contracts Shift"
Command: node_modules/.bin/playwright test --config apps/office/playwright.AM1R6M.config.ts --project calc --workers=1 --timeout=120000 calc/cell-selection.spec.ts calc/name-box.spec.ts -g "wraps marked travel across the viewport"
Command: cd apps/office && npm run test:calc -- calc-view-controller.test.ts pointer-selection.test.ts calc-input-traversal.test.tsx --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/cell-selection.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/cell-selection.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/controller/calc-view-controller.test.ts apps/office/e2e/calc/cell-selection.spec.ts
Result: pass. Checked forward and reverse Tab and Enter through hidden axes and a merge, continued Shift arrows, offscreen repeat jumps, changed ranges and cross-sheet jumps. Removed the temporary Chrome config.
