---
id: "202612300435-CM02S4"
title: "Clear stale checks on disabled office menu commands"
result_summary: "Clear disabled menu checkmarks without changing command preferences"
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
  updated_at: "2026-12-30T04:35:14.623Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T04:37:21.454Z"
  updated_by: "CODER"
  note: "Passed 98 shared tests, 29 Writer tests, 3 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T04:37:22.061Z"
  updated_by: "EVALUATOR"
  note: "Clear disabled menu checkmarks without changing command preferences"
  evaluated_sha: "89e53e2cda2ea17cada8ffcdee7c295216f6f513"
  blueprint_digest: "7976c72893d660a4c3b2e9b66ea157940209b9d1931fc82d142c4bc3af11c50b"
  evidence_refs:
    - ".agentplane/tasks/202612300435-CM02S4/README.md"
    - ".agentplane/tasks/202612300435-CM02S4/quality/20261230-043722061-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300435-CM02S4/quality/20261230-043722061-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300435-CM02S4/quality/20261230-043722061-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300435-CM02S4/blueprint/resolved-snapshot.json"
    - "89e53e2cda2ea17cada8ffcdee7c295216f6f513"
  findings:
    - "Passed 98 shared tests, 29 Writer tests, 3 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "89e53e2cda2ea17cada8ffcdee7c295216f6f513"
  message: "🐛 CM02S4 code: Clear disabled menu checkmarks without changing command preferences"
comments:
  -
    author: "CODER"
    body: "Start: Check disabled menu checkmarks and state restoration."
  -
    author: "CODER"
    body: "Verified: Passed 98 shared tests, 29 Writer tests, 3 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T04:35:14.996Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check disabled menu checkmarks and state restoration."
  -
    type: "verify"
    at: "2026-12-30T04:37:21.454Z"
    author: "CODER"
    state: "ok"
    note: "Passed 98 shared tests, 29 Writer tests, 3 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T04:38:50.981Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 98 shared tests, 29 Writer tests, 3 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T04:38:50.981Z"
doc_updated_by: "CODER"
description: "Compare upstream disabled menu checkmarks, test Writer row splitting and shared menus, and align confirmed mismatches while preserving command state."
sections:
  Summary: |-
    Clear stale checks on disabled office menu commands

    Compare upstream disabled menu checkmarks, test Writer row splitting and shared menus, and align confirmed mismatches while preserving command state.
  Scope: |-
    - In scope: Compare upstream disabled menu checkmarks, test Writer row splitting and shared menus, and align confirmed mismatches while preserving command state.
    - Out of scope: unrelated refactors not required for "Clear stale checks on disabled office menu commands".
  Plan: "Compare disabled and mixed checkmarks in the shared command menus with LibreOffice. Verify Writer row split transitions and fix confirmed presentation mismatches with regression coverage."
  Verify Steps: "Compare pinned Writer sources. Run targeted menu tests and Chrome Writer menu scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T04:37:21.454Z — VERIFY — ok

    By: CODER

    Note: Passed 98 shared tests, 29 Writer tests, 3 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T04:37:20.738Z, excerpt_hash=sha256:cf2dfd548712c956ef8b396c7537abf6cfb006ba87514be13529b17d5c604b9b

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300435-CM02S4/blueprint/resolved-snapshot.json
    - old_digest: 7976c72893d660a4c3b2e9b66ea157940209b9d1931fc82d142c4bc3af11c50b
    - current_digest: 7976c72893d660a4c3b2e9b66ea157940209b9d1931fc82d142c4bc3af11c50b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300435-CM02S4

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300435-CM02S4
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.CM02S4.config.ts --project writer --workers=1 --timeout=30000 writer-table-flow-commands.spec.ts -g "disabled row split"
    Result: fail before fix. Disabling table splitting and redoing it both left the disabled row command visually checked with aria-checked true.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.CM02S4.config.ts --project writer --workers=1 --timeout=30000 writer-table-flow-commands.spec.ts
    Command: cd apps/office && npm run test:shared -- CommandMenuBar menubar-overflow.test CommandToolbar.test --maxWorkers=1
    Command: cd apps/office && npm run test:writer -- CommandMenuBar native-table-flow-controls.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-flow-commands.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/CommandMenuBar.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-flow-commands.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/CommandMenuBar.test.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-flow-commands.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/CommandMenuBar.test.tsx
    Result: pass. 98 shared and 29 Writer tests and 3 Chrome scenarios including disable, undo and redo. Static checks passed.
    Evidence: Pinned framework/source/uielement/menubarmanager.cxx clears the check when disabling a command and uses boolean checkmarks. sw/source/uibase/shells/tabsh.cxx gates the row split command on table splitting. Shared BindingsMenuCommand now gates both the visible and accessible check with availability while preserving the underlying preference.
    Scope: Command-backed menu entries. Local navigator popup handlers keep their separate state as in sw/source/uibase/utlui/content.cxx. Compared pinned source without live desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Clear stale checks on disabled office menu commands

Compare upstream disabled menu checkmarks, test Writer row splitting and shared menus, and align confirmed mismatches while preserving command state.

## Scope

- In scope: Compare upstream disabled menu checkmarks, test Writer row splitting and shared menus, and align confirmed mismatches while preserving command state.
- Out of scope: unrelated refactors not required for "Clear stale checks on disabled office menu commands".

## Plan

Compare disabled and mixed checkmarks in the shared command menus with LibreOffice. Verify Writer row split transitions and fix confirmed presentation mismatches with regression coverage.

## Verify Steps

Compare pinned Writer sources. Run targeted menu tests and Chrome Writer menu scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T04:37:21.454Z — VERIFY — ok

By: CODER

Note: Passed 98 shared tests, 29 Writer tests, 3 targeted Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T04:37:20.738Z, excerpt_hash=sha256:cf2dfd548712c956ef8b396c7537abf6cfb006ba87514be13529b17d5c604b9b

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300435-CM02S4/blueprint/resolved-snapshot.json
- old_digest: 7976c72893d660a4c3b2e9b66ea157940209b9d1931fc82d142c4bc3af11c50b
- current_digest: 7976c72893d660a4c3b2e9b66ea157940209b9d1931fc82d142c4bc3af11c50b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300435-CM02S4

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300435-CM02S4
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.CM02S4.config.ts --project writer --workers=1 --timeout=30000 writer-table-flow-commands.spec.ts -g "disabled row split"
Result: fail before fix. Disabling table splitting and redoing it both left the disabled row command visually checked with aria-checked true.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.CM02S4.config.ts --project writer --workers=1 --timeout=30000 writer-table-flow-commands.spec.ts
Command: cd apps/office && npm run test:shared -- CommandMenuBar menubar-overflow.test CommandToolbar.test --maxWorkers=1
Command: cd apps/office && npm run test:writer -- CommandMenuBar native-table-flow-controls.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/writer-table-flow-commands.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/CommandMenuBar.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/writer-table-flow-commands.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/CommandMenuBar.test.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/writer-table-flow-commands.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/CommandMenuBar.test.tsx
Result: pass. 98 shared and 29 Writer tests and 3 Chrome scenarios including disable, undo and redo. Static checks passed.
Evidence: Pinned framework/source/uielement/menubarmanager.cxx clears the check when disabling a command and uses boolean checkmarks. sw/source/uibase/shells/tabsh.cxx gates the row split command on table splitting. Shared BindingsMenuCommand now gates both the visible and accessible check with availability while preserving the underlying preference.
Scope: Command-backed menu entries. Local navigator popup handlers keep their separate state as in sw/source/uibase/utlui/content.cxx. Compared pinned source without live desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
