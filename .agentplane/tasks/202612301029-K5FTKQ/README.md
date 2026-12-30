---
id: "202612301029-K5FTKQ"
title: "Preserve Scroll Lock through Calc keep-selection cursor dispatch"
result_summary: "Honor Scroll Lock during Calc keep-selection navigation"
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
  updated_at: "2026-12-30T10:29:21.029Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T10:30:46.958Z"
  updated_by: "CODER"
  note: "Passed 45 targeted Calc tests and 2 Chrome Scroll Lock scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T10:30:47.518Z"
  updated_by: "EVALUATOR"
  note: "Honor Scroll Lock during Calc keep-selection navigation"
  evaluated_sha: "e44fb174989a18655e4005e2909af85300bc8f6e"
  blueprint_digest: "f476f44cc70a5dd02d0317f34020239ee163397f09702ee277a4d690c3720864"
  evidence_refs:
    - ".agentplane/tasks/202612301029-K5FTKQ/README.md"
    - ".agentplane/tasks/202612301029-K5FTKQ/quality/20261230-103047518-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612301029-K5FTKQ/quality/20261230-103047518-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612301029-K5FTKQ/quality/20261230-103047518-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612301029-K5FTKQ/blueprint/resolved-snapshot.json"
    - "e44fb174989a18655e4005e2909af85300bc8f6e"
  findings:
    - "Passed 45 targeted Calc tests and 2 Chrome Scroll Lock scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "e44fb174989a18655e4005e2909af85300bc8f6e"
  message: "🐛 K5FTKQ code: Honor Scroll Lock during Calc keep-selection navigation"
comments:
  -
    author: "CODER"
    body: "Start: compare native Scroll Lock handling for keep-selection commands and add targeted regression coverage."
  -
    author: "CODER"
    body: "Verified: Passed 45 targeted Calc tests and 2 Chrome Scroll Lock scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T10:29:21.400Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare native Scroll Lock handling for keep-selection commands and add targeted regression coverage."
  -
    type: "verify"
    at: "2026-12-30T10:30:46.958Z"
    author: "CODER"
    state: "ok"
    note: "Passed 45 targeted Calc tests and 2 Chrome Scroll Lock scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T10:31:59.673Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 45 targeted Calc tests and 2 Chrome Scroll Lock scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T10:31:59.674Z"
doc_updated_by: "CODER"
description: "Compare existing Calc Ctrl+Alt+Shift cursor and page commands with native TabKeyInput and ExecuteCursor. Honor Scroll Lock without changing cursor, marks or persistent modifiers, and verify unlocked travel. Targeted checks only."
sections:
  Summary: |-
    Preserve Scroll Lock through Calc keep-selection cursor dispatch

    Compare existing Calc Ctrl+Alt+Shift cursor and page commands with native TabKeyInput and ExecuteCursor. Honor Scroll Lock without changing cursor, marks or persistent modifiers, and verify unlocked travel. Targeted checks only.
  Scope: |-
    - In scope: Compare existing Calc Ctrl+Alt+Shift cursor and page commands with native TabKeyInput and ExecuteCursor. Honor Scroll Lock without changing cursor, marks or persistent modifiers, and verify unlocked travel. Targeted checks only.
    - Out of scope: unrelated refactors not required for "Preserve Scroll Lock through Calc keep-selection cursor dispatch".
  Plan: "Reproduce missing Scroll Lock on existing keep-selection commands in Calc, reuse scoped dispatch for arrows and pages, test mark and modifier retention and normal release, verify with targeted tests and commit."
  Verify Steps: "Run targeted Calc page cursor and traversal tests, Chrome cell-selection Scroll Lock tests, scoped lint, formatting, types and build. Confirm cursor and marks survive scroll, modifiers restore and ordinary travel resumes."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T10:30:46.958Z — VERIFY — ok

    By: CODER

    Note: Passed 45 targeted Calc tests and 2 Chrome Scroll Lock scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T10:30:46.237Z, excerpt_hash=sha256:03f6f65d38797ae31fb4647554f18733d7cc851a80d21c1143861894d588c0b2

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612301029-K5FTKQ/blueprint/resolved-snapshot.json
    - old_digest: f476f44cc70a5dd02d0317f34020239ee163397f09702ee277a4d690c3720864
    - current_digest: f476f44cc70a5dd02d0317f34020239ee163397f09702ee277a4d690c3720864
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612301029-K5FTKQ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612301029-K5FTKQ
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
    Compared pinned sc/source/ui/view/tabvwsh4.cxx TabKeyInput (temporary KEY_MOD1) and cellsh4.cxx ExecuteCursor (Scroll Lock indicator independent of bKeep). Source comparison without desktop execution.
    Command: cd apps/office && npm run test:calc -- calc-page-cursor.test.tsx -t "temporary ADD" --maxWorkers=1 --testTimeout=120000
    Result: failed before fix. ArrowRight moved B2 to C2 despite Scroll Lock.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.K5FTKQ.config.ts
    Command: cd apps/office && npm run test:calc -- calc-page-cursor.test.tsx calc-input-traversal.test.tsx --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.K5FTKQ.config.ts --project calc --workers=1 --timeout=90000 calc/cell-selection.spec.ts -g "Scroll Lock"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/src/sc/browser/presentation/calc-workbench-keys.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/calc/cell-selection.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/src/sc/browser/presentation/calc-workbench-keys.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/calc/cell-selection.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/src/sc/browser/presentation/calc-workbench-keys.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/calc/cell-selection.spec.ts
    Result: passed. Both ordinary and temporary ADD commands scroll without changing the cursor. Covered all four arrows, page keys, preserved marks, EXT restoration and unlocked travel. Chrome uses injected keyboard indicator state. Temporary config removed.
id_source: "generated"
---
## Summary

Preserve Scroll Lock through Calc keep-selection cursor dispatch

Compare existing Calc Ctrl+Alt+Shift cursor and page commands with native TabKeyInput and ExecuteCursor. Honor Scroll Lock without changing cursor, marks or persistent modifiers, and verify unlocked travel. Targeted checks only.

## Scope

- In scope: Compare existing Calc Ctrl+Alt+Shift cursor and page commands with native TabKeyInput and ExecuteCursor. Honor Scroll Lock without changing cursor, marks or persistent modifiers, and verify unlocked travel. Targeted checks only.
- Out of scope: unrelated refactors not required for "Preserve Scroll Lock through Calc keep-selection cursor dispatch".

## Plan

Reproduce missing Scroll Lock on existing keep-selection commands in Calc, reuse scoped dispatch for arrows and pages, test mark and modifier retention and normal release, verify with targeted tests and commit.

## Verify Steps

Run targeted Calc page cursor and traversal tests, Chrome cell-selection Scroll Lock tests, scoped lint, formatting, types and build. Confirm cursor and marks survive scroll, modifiers restore and ordinary travel resumes.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T10:30:46.958Z — VERIFY — ok

By: CODER

Note: Passed 45 targeted Calc tests and 2 Chrome Scroll Lock scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T10:30:46.237Z, excerpt_hash=sha256:03f6f65d38797ae31fb4647554f18733d7cc851a80d21c1143861894d588c0b2

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612301029-K5FTKQ/blueprint/resolved-snapshot.json
- old_digest: f476f44cc70a5dd02d0317f34020239ee163397f09702ee277a4d690c3720864
- current_digest: f476f44cc70a5dd02d0317f34020239ee163397f09702ee277a4d690c3720864
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612301029-K5FTKQ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612301029-K5FTKQ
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

Compared pinned sc/source/ui/view/tabvwsh4.cxx TabKeyInput (temporary KEY_MOD1) and cellsh4.cxx ExecuteCursor (Scroll Lock indicator independent of bKeep). Source comparison without desktop execution.
Command: cd apps/office && npm run test:calc -- calc-page-cursor.test.tsx -t "temporary ADD" --maxWorkers=1 --testTimeout=120000
Result: failed before fix. ArrowRight moved B2 to C2 despite Scroll Lock.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.K5FTKQ.config.ts
Command: cd apps/office && npm run test:calc -- calc-page-cursor.test.tsx calc-input-traversal.test.tsx --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.K5FTKQ.config.ts --project calc --workers=1 --timeout=90000 calc/cell-selection.spec.ts -g "Scroll Lock"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/src/sc/browser/presentation/calc-workbench-keys.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/calc/cell-selection.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/src/sc/browser/presentation/calc-workbench-keys.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/calc/cell-selection.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx apps/office/src/sc/browser/presentation/calc-workbench-keys.ts apps/office/src/sc/browser/presentation/calc-workbench.tsx apps/office/e2e/calc/cell-selection.spec.ts
Result: passed. Both ordinary and temporary ADD commands scroll without changing the cursor. Covered all four arrows, page keys, preserved marks, EXT restoration and unlocked travel. Chrome uses injected keyboard indicator state. Temporary config removed.
