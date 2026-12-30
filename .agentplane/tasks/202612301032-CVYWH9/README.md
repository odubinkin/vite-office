---
id: "202612301032-CVYWH9"
title: "Keep Calc formula references stable when scrolling by keyboard"
result_summary: "Preserve typed Calc references during Scroll Lock navigation"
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
  updated_at: "2026-12-30T10:32:21.898Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T10:34:11.563Z"
  updated_by: "CODER"
  note: "Passed 59 targeted Calc tests and 3 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T10:34:12.173Z"
  updated_by: "EVALUATOR"
  note: "Preserve typed Calc references during Scroll Lock navigation"
  evaluated_sha: "f9ae9588e48b2d9ae4568d3cb1a6d7ffc8f143de"
  blueprint_digest: "2d8a1c15bd79c10ab66a013c7cc600073a532daf0f0b2f988c96ae9259e1f031"
  evidence_refs:
    - ".agentplane/tasks/202612301032-CVYWH9/README.md"
    - ".agentplane/tasks/202612301032-CVYWH9/quality/20261230-103412173-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612301032-CVYWH9/quality/20261230-103412173-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612301032-CVYWH9/quality/20261230-103412173-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612301032-CVYWH9/blueprint/resolved-snapshot.json"
    - "f9ae9588e48b2d9ae4568d3cb1a6d7ffc8f143de"
  findings:
    - "Passed 59 targeted Calc tests and 3 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "f9ae9588e48b2d9ae4568d3cb1a6d7ffc8f143de"
  message: "🐛 CVYWH9 code: Preserve typed Calc references during Scroll Lock navigation"
comments:
  -
    author: "CODER"
    body: "Start: verify typed formula keyboard ScCellShell routing and reproduce unwanted reference edits."
  -
    author: "CODER"
    body: "Verified: Passed 59 targeted Calc tests and 3 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T10:32:22.287Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: verify typed formula keyboard ScCellShell routing and reproduce unwanted reference edits."
  -
    type: "verify"
    at: "2026-12-30T10:34:11.563Z"
    author: "CODER"
    state: "ok"
    note: "Passed 59 targeted Calc tests and 3 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T10:35:09.097Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 59 targeted Calc tests and 3 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T10:35:09.098Z"
doc_updated_by: "CODER"
description: "Align existing typed formula cursor commands with native ScCellShell Scroll Lock dispatch, preserving formula text and focus while scrolling and retaining Shift reference extension."
sections:
  Summary: |-
    Keep Calc formula references stable when scrolling by keyboard

    Align existing typed formula cursor commands with native ScCellShell Scroll Lock dispatch, preserving formula text and focus while scrolling and retaining Shift reference extension.
  Scope: |-
    - In scope: Align existing typed formula cursor commands with native ScCellShell Scroll Lock dispatch, preserving formula text and focus while scrolling and retaining Shift reference extension.
    - Out of scope: unrelated refactors not required for "Keep Calc formula references stable when scrolling by keyboard".
  Plan: "Reproduce premature reference movement with Scroll Lock while typing, align existing relative and page dispatch with native source, verify formula contents, selection and edit focus with targeted tests and commit."
  Verify Steps: "Run focused Calc formula and page navigation tests, Chrome Scroll Lock selection scenarios, build, scoped types, lint, formatting and diff checks. Verify reference contents, input focus and scroll positions with and without a reference."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T10:34:11.563Z — VERIFY — ok

    By: CODER

    Note: Passed 59 targeted Calc tests and 3 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T10:34:10.799Z, excerpt_hash=sha256:928819d2c476917d62ee8081f5a4424995dd5514abb7041400a7f0bb5bd50856

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612301032-CVYWH9/blueprint/resolved-snapshot.json
    - old_digest: 2d8a1c15bd79c10ab66a013c7cc600073a532daf0f0b2f988c96ae9259e1f031
    - current_digest: 2d8a1c15bd79c10ab66a013c7cc600073a532daf0f0b2f988c96ae9259e1f031
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612301032-CVYWH9

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612301032-CVYWH9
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
    Compared pinned sc/source/ui/view/tabvwsh4.cxx TabKeyInput (typed accelerators), gridwin.cxx (separate reference dialog routing), cellsh4.cxx ExecuteCursor (Scroll Lock before relative and page travel). Source comparison without desktop execution.
    Command: cd apps/office && npm run test:calc -- calc-page-cursor.test.tsx -t "Scroll Lock while typing" --maxWorkers=1 --testTimeout=120000
    Result: failed before fix. ArrowRight inserted D3 into the formula despite Scroll Lock. Same test passed after fix.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.CVYWH9.config.ts
    Command: cd apps/office && npm run test:calc -- calc-page-cursor.test.tsx calc-cursor-commands formula-pointing --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.CVYWH9.config.ts --project calc --workers=1 --timeout=90000 calc/cell-selection.spec.ts -g "Scroll Lock"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/src/sc/source/ui/view/cellsh4.cursor.ts apps/office/e2e/calc/cell-selection.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/src/sc/source/ui/view/cellsh4.cursor.ts apps/office/e2e/calc/cell-selection.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/src/sc/source/ui/view/cellsh4.cursor.ts apps/office/e2e/calc/cell-selection.spec.ts
    Result: passed. Checked typed formula before and after reference entry, page scrolling off the edited cell, range expansion, focus, release and Escape. Injected browser keyboard indicator. Removed temporary Chrome config.
id_source: "generated"
---
## Summary

Keep Calc formula references stable when scrolling by keyboard

Align existing typed formula cursor commands with native ScCellShell Scroll Lock dispatch, preserving formula text and focus while scrolling and retaining Shift reference extension.

## Scope

- In scope: Align existing typed formula cursor commands with native ScCellShell Scroll Lock dispatch, preserving formula text and focus while scrolling and retaining Shift reference extension.
- Out of scope: unrelated refactors not required for "Keep Calc formula references stable when scrolling by keyboard".

## Plan

Reproduce premature reference movement with Scroll Lock while typing, align existing relative and page dispatch with native source, verify formula contents, selection and edit focus with targeted tests and commit.

## Verify Steps

Run focused Calc formula and page navigation tests, Chrome Scroll Lock selection scenarios, build, scoped types, lint, formatting and diff checks. Verify reference contents, input focus and scroll positions with and without a reference.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T10:34:11.563Z — VERIFY — ok

By: CODER

Note: Passed 59 targeted Calc tests and 3 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T10:34:10.799Z, excerpt_hash=sha256:928819d2c476917d62ee8081f5a4424995dd5514abb7041400a7f0bb5bd50856

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612301032-CVYWH9/blueprint/resolved-snapshot.json
- old_digest: 2d8a1c15bd79c10ab66a013c7cc600073a532daf0f0b2f988c96ae9259e1f031
- current_digest: 2d8a1c15bd79c10ab66a013c7cc600073a532daf0f0b2f988c96ae9259e1f031
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612301032-CVYWH9

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612301032-CVYWH9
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

Compared pinned sc/source/ui/view/tabvwsh4.cxx TabKeyInput (typed accelerators), gridwin.cxx (separate reference dialog routing), cellsh4.cxx ExecuteCursor (Scroll Lock before relative and page travel). Source comparison without desktop execution.
Command: cd apps/office && npm run test:calc -- calc-page-cursor.test.tsx -t "Scroll Lock while typing" --maxWorkers=1 --testTimeout=120000
Result: failed before fix. ArrowRight inserted D3 into the formula despite Scroll Lock. Same test passed after fix.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.CVYWH9.config.ts
Command: cd apps/office && npm run test:calc -- calc-page-cursor.test.tsx calc-cursor-commands formula-pointing --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.CVYWH9.config.ts --project calc --workers=1 --timeout=90000 calc/cell-selection.spec.ts -g "Scroll Lock"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/src/sc/source/ui/view/cellsh4.cursor.ts apps/office/e2e/calc/cell-selection.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/src/sc/source/ui/view/cellsh4.cursor.ts apps/office/e2e/calc/cell-selection.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/src/sc/source/ui/view/cellsh4.cursor.ts apps/office/e2e/calc/cell-selection.spec.ts
Result: passed. Checked typed formula before and after reference entry, page scrolling off the edited cell, range expansion, focus, release and Escape. Injected browser keyboard indicator. Removed temporary Chrome config.
