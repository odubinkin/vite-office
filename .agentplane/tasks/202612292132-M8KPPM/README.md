---
id: "202612292132-M8KPPM"
title: "Match Calc position box viewport alignment to native jumps"
result_summary: "Follow Calc position box jumps in the destination pane"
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
  updated_at: "2026-12-29T21:33:04.369Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T21:35:42.616Z"
  updated_by: "CODER"
  note: "Passed 55 targeted Calc tests, 15 distinct Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T21:35:43.195Z"
  updated_by: "EVALUATOR"
  note: "Follow Calc position box jumps in the destination pane"
  evaluated_sha: "bb96a28a4bb5bb51519fa642f6de66f45771d8b6"
  blueprint_digest: "7d81891db1ab2bf1b7cfc0777deabeaa0e293f1b60ba3252ca68bf78ec7021f8"
  evidence_refs:
    - ".agentplane/tasks/202612292132-M8KPPM/README.md"
    - ".agentplane/tasks/202612292132-M8KPPM/quality/20261229-213543195-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612292132-M8KPPM/quality/20261229-213543195-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612292132-M8KPPM/quality/20261229-213543195-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612292132-M8KPPM/blueprint/resolved-snapshot.json"
    - "bb96a28a4bb5bb51519fa642f6de66f45771d8b6"
  findings:
    - "Passed 55 targeted Calc tests, 15 distinct Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "bb96a28a4bb5bb51519fa642f6de66f45771d8b6"
  message: "🐛 M8KPPM code: Follow Calc position box jumps in the destination pane"
comments:
  -
    author: "CODER"
    body: "Start: align viewport following for position box jumps and repeat address entry."
  -
    author: "CODER"
    body: "Verified: Passed 55 targeted Calc tests, 15 distinct Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T21:33:04.725Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align viewport following for position box jumps and repeat address entry."
  -
    type: "verify"
    at: "2026-12-29T21:35:42.616Z"
    author: "CODER"
    state: "ok"
    note: "Passed 55 targeted Calc tests, 15 distinct Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T21:36:49.715Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 55 targeted Calc tests, 15 distinct Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T21:36:49.716Z"
doc_updated_by: "CODER"
description: "Verify and correct the connected Name Box address and range jumps, including repeated targets after scrolling, visible targets and pane alignment. Cover with focused Calc tests."
sections:
  Summary: |-
    Match Calc position box viewport alignment to native jumps

    Verify and correct the connected Name Box address and range jumps, including repeated targets after scrolling, visible targets and pane alignment. Cover with focused Calc tests.
  Scope: |-
    - In scope: Verify and correct the connected Name Box address and range jumps, including repeated targets after scrolling, visible targets and pane alignment. Cover with focused Calc tests.
    - Out of scope: unrelated refactors not required for "Match Calc position box viewport alignment to native jumps".
  Plan: "Compare pinned Calc tabvwsh3 and tabview3 movement, reproduce keyboard differences in Chrome, correct the connected Name Box positioning, verify repeated, same-sheet and cross-sheet jumps and visible targets. No additional commands."
  Verify Steps: "Compare tabvwsh3.cxx and tabview3.cxx. Run targeted Calc name box and cursor unit and Chrome grid scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T21:35:42.616Z — VERIFY — ok

    By: CODER

    Note: Passed 55 targeted Calc tests, 15 distinct Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T21:35:41.975Z, excerpt_hash=sha256:6d188dd5157bb82b9578345bdd164279191b4eacc189de3e3e12ea4abebf45b6

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292132-M8KPPM/blueprint/resolved-snapshot.json
    - old_digest: 7d81891db1ab2bf1b7cfc0777deabeaa0e293f1b60ba3252ca68bf78ec7021f8
    - current_digest: 7d81891db1ab2bf1b7cfc0777deabeaa0e293f1b60ba3252ca68bf78ec7021f8
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612292132-M8KPPM

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612292132-M8KPPM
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.M8KPPM.config.ts --workers=1 calc/name-box.spec.ts calc/cell-selection.spec.ts --timeout=40000 -g "Name Box aligns"
    Result: fail before implementation. AZ500 appeared at the pane edge for a direct range and remained outside the pane for repeated and cross-sheet jumps.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-name-box.test.tsx calc-named-ranges.test.tsx calc-cursor-commands.test.tsx calc-page-cursor.test.tsx calc-hyperlink.test.tsx calc-navigator.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.M8KPPM.config.ts --workers=1 calc/name-box.spec.ts calc/cell-selection.spec.ts --timeout=40000 -g "Name Box|Calc address jumps|Calc arrows preserve|Calc restores the incoming|Calc Shift Home|Calc Shift arrows"
    Command: node_modules/.bin/playwright test --config apps/office/playwright.M8KPPM.config.ts --workers=1 calc/name-box.spec.ts calc/navigator-tree.spec.ts --timeout=40000
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/name-box.spec.ts apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/name-box.spec.ts apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/name-box.spec.ts apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx
    Result: pass
    Evidence: tabvwsh3.cxx SID_CURRENTCELL aligns unchanged coordinates and tabview3.cxx AlignToCursor SC_FOLLOW_JUMP independently centers offscreen axes. Measured pane tests verified exact origins. Chrome passed 12 then 7 with 4 common cases, including a stronger sheet switch test with AZ500 visible on the outgoing sheet only. Vitest matched five files. Navigator coverage came from Chrome.
    Scope: Calc address dispatch and pane alignment. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Match Calc position box viewport alignment to native jumps

Verify and correct the connected Name Box address and range jumps, including repeated targets after scrolling, visible targets and pane alignment. Cover with focused Calc tests.

## Scope

- In scope: Verify and correct the connected Name Box address and range jumps, including repeated targets after scrolling, visible targets and pane alignment. Cover with focused Calc tests.
- Out of scope: unrelated refactors not required for "Match Calc position box viewport alignment to native jumps".

## Plan

Compare pinned Calc tabvwsh3 and tabview3 movement, reproduce keyboard differences in Chrome, correct the connected Name Box positioning, verify repeated, same-sheet and cross-sheet jumps and visible targets. No additional commands.

## Verify Steps

Compare tabvwsh3.cxx and tabview3.cxx. Run targeted Calc name box and cursor unit and Chrome grid scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T21:35:42.616Z — VERIFY — ok

By: CODER

Note: Passed 55 targeted Calc tests, 15 distinct Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T21:35:41.975Z, excerpt_hash=sha256:6d188dd5157bb82b9578345bdd164279191b4eacc189de3e3e12ea4abebf45b6

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612292132-M8KPPM/blueprint/resolved-snapshot.json
- old_digest: 7d81891db1ab2bf1b7cfc0777deabeaa0e293f1b60ba3252ca68bf78ec7021f8
- current_digest: 7d81891db1ab2bf1b7cfc0777deabeaa0e293f1b60ba3252ca68bf78ec7021f8
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612292132-M8KPPM

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612292132-M8KPPM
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.M8KPPM.config.ts --workers=1 calc/name-box.spec.ts calc/cell-selection.spec.ts --timeout=40000 -g "Name Box aligns"
Result: fail before implementation. AZ500 appeared at the pane edge for a direct range and remained outside the pane for repeated and cross-sheet jumps.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-name-box.test.tsx calc-named-ranges.test.tsx calc-cursor-commands.test.tsx calc-page-cursor.test.tsx calc-hyperlink.test.tsx calc-navigator.test.tsx --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.M8KPPM.config.ts --workers=1 calc/name-box.spec.ts calc/cell-selection.spec.ts --timeout=40000 -g "Name Box|Calc address jumps|Calc arrows preserve|Calc restores the incoming|Calc Shift Home|Calc Shift arrows"
Command: node_modules/.bin/playwright test --config apps/office/playwright.M8KPPM.config.ts --workers=1 calc/name-box.spec.ts calc/navigator-tree.spec.ts --timeout=40000
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/calc/name-box.spec.ts apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/calc/name-box.spec.ts apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/calc/name-box.spec.ts apps/office/src/sc/browser/controller/calc-name-box.ts apps/office/src/sc/browser/controller/calc-viewport.ts apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx
Result: pass
Evidence: tabvwsh3.cxx SID_CURRENTCELL aligns unchanged coordinates and tabview3.cxx AlignToCursor SC_FOLLOW_JUMP independently centers offscreen axes. Measured pane tests verified exact origins. Chrome passed 12 then 7 with 4 common cases, including a stronger sheet switch test with AZ500 visible on the outgoing sheet only. Vitest matched five files. Navigator coverage came from Chrome.
Scope: Calc address dispatch and pane alignment. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
