---
id: "202612291232-BWFFT2"
title: "Route Alt mnemonics to the active Writer and Calc menu bar"
result_summary: "Open active frame menus with Alt mnemonics and preserve editor focus"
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
  updated_at: "2026-12-29T12:33:03.145Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T12:37:25.145Z"
  updated_by: "CODER"
  note: "Passed 91 shared and 27 Writer menu tests, 15 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T12:37:25.799Z"
  updated_by: "EVALUATOR"
  note: "Open active frame menus with Alt mnemonics and preserve editor focus"
  evaluated_sha: "b03a0e2d143dc5354825deb122e229570e8216f4"
  blueprint_digest: "9592f237be52892b21ecd0763e726a8df71cedcc3c043cc8ae51225e7fe04110"
  evidence_refs:
    - ".agentplane/tasks/202612291232-BWFFT2/README.md"
    - ".agentplane/tasks/202612291232-BWFFT2/quality/20261229-123725799-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291232-BWFFT2/quality/20261229-123725799-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291232-BWFFT2/quality/20261229-123725799-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291232-BWFFT2/blueprint/resolved-snapshot.json"
    - "b03a0e2d143dc5354825deb122e229570e8216f4"
  findings:
    - "Passed 91 shared and 27 Writer menu tests, 15 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
commit:
  hash: "b03a0e2d143dc5354825deb122e229570e8216f4"
  message: "🐛 BWFFT2 code: Open active frame menus with Alt mnemonics and preserve editor focus"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct Alt letter handling for existing menus."
  -
    author: "CODER"
    body: "Verified: Passed 91 shared and 27 Writer menu tests, 15 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T12:33:04.642Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Alt letter handling for existing menus."
  -
    type: "verify"
    at: "2026-12-29T12:37:25.145Z"
    author: "CODER"
    state: "ok"
    note: "Passed 91 shared and 27 Writer menu tests, 15 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T12:39:07.482Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 91 shared and 27 Writer menu tests, 15 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T12:39:07.483Z"
doc_updated_by: "CODER"
description: "Compare VCL menu bar Alt routing and focus ownership, fix existing root menu keyboard activation, verify popup and dialog boundaries with targeted tests."
sections:
  Summary: |-
    Route Alt mnemonics to the active Writer and Calc menu bar

    Compare VCL menu bar Alt routing and focus ownership, fix existing root menu keyboard activation, verify popup and dialog boundaries with targeted tests.
  Scope: |-
    - In scope: Compare VCL menu bar Alt routing and focus ownership, fix existing root menu keyboard activation, verify popup and dialog boundaries with targeted tests.
    - Out of scope: unrelated refactors not required for "Route Alt mnemonics to the active Writer and Calc menu bar".
  Plan: "Compare Alt menu behavior with pinned VCL, reproduce discrepancies in targeted tests, fix existing menu activation, run targeted checks and close."
  Verify Steps: |-
    1. Compare Alt key routing with pinned VCL menu source.
    2. Run targeted menu tests including Alt routing and focus regressions.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T12:37:25.145Z — VERIFY — ok

    By: CODER

    Note: Passed 91 shared and 27 Writer menu tests, 15 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T12:37:24.342Z, excerpt_hash=sha256:f80e54f8383dca4bf120a4dd5e4a1c21a16a4997adf86c7ae6c5b9e56419e31c

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291232-BWFFT2/blueprint/resolved-snapshot.json
    - old_digest: 9592f237be52892b21ecd0763e726a8df71cedcc3c043cc8ae51225e7fe04110
    - current_digest: 9592f237be52892b21ecd0763e726a8df71cedcc3c043cc8ae51225e7fe04110
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291232-BWFFT2

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291232-BWFFT2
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
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:writer -- CommandMenuBar --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:shared -- CommandMenuBar --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.BWFFT2.config.ts --workers=2 --project=shared shared/menu-travel.spec.ts shared/menu-shortcuts.spec.ts --timeout=120000 --grep-invert clipboard
    Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/menu-travel.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar-menu-key.test.tsx apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/menu-mnemonics.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/menu-travel.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar-menu-key.test.tsx apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/menu-mnemonics.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/menu-travel.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar-menu-key.test.tsx apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/menu-mnemonics.ts
    Result: pass
    Evidence: Pinned VCL SystemWindow::EventNotify, MenuBar::ImplHandleKeyEvent, MenuBarWindow::HandleKeyEvent and MenuItemList::SearchItem. Both new Alt+O Chrome cases failed before implementation and passed after it. Verified focus restoration, popup switching, unavailable frames, dialog and IME boundaries, physical letters with Cyrillic input, existing Alt+C and Alt+P accelerators. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
    Scope: Existing menu bar input in Writer and Calc. Physical fallback tested with synthetic keyboard events. Standalone context menu access keys remain outside this check.
id_source: "generated"
---
## Summary

Route Alt mnemonics to the active Writer and Calc menu bar

Compare VCL menu bar Alt routing and focus ownership, fix existing root menu keyboard activation, verify popup and dialog boundaries with targeted tests.

## Scope

- In scope: Compare VCL menu bar Alt routing and focus ownership, fix existing root menu keyboard activation, verify popup and dialog boundaries with targeted tests.
- Out of scope: unrelated refactors not required for "Route Alt mnemonics to the active Writer and Calc menu bar".

## Plan

Compare Alt menu behavior with pinned VCL, reproduce discrepancies in targeted tests, fix existing menu activation, run targeted checks and close.

## Verify Steps

1. Compare Alt key routing with pinned VCL menu source.
2. Run targeted menu tests including Alt routing and focus regressions.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T12:37:25.145Z — VERIFY — ok

By: CODER

Note: Passed 91 shared and 27 Writer menu tests, 15 Chrome scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T12:37:24.342Z, excerpt_hash=sha256:f80e54f8383dca4bf120a4dd5e4a1c21a16a4997adf86c7ae6c5b9e56419e31c

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291232-BWFFT2/blueprint/resolved-snapshot.json
- old_digest: 9592f237be52892b21ecd0763e726a8df71cedcc3c043cc8ae51225e7fe04110
- current_digest: 9592f237be52892b21ecd0763e726a8df71cedcc3c043cc8ae51225e7fe04110
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291232-BWFFT2

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291232-BWFFT2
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

Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:writer -- CommandMenuBar --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:shared -- CommandMenuBar --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.BWFFT2.config.ts --workers=2 --project=shared shared/menu-travel.spec.ts shared/menu-shortcuts.spec.ts --timeout=120000 --grep-invert clipboard
Command: git diff --check && node_modules/.bin/eslint apps/office/e2e/shared/menu-travel.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar-menu-key.test.tsx apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/menu-mnemonics.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/e2e/shared/menu-travel.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar-menu-key.test.tsx apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/menu-mnemonics.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/e2e/shared/menu-travel.spec.ts apps/office/src/framework/browser/presentation/CommandMenuBar-menu-key.test.tsx apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/menu-mnemonics.ts
Result: pass
Evidence: Pinned VCL SystemWindow::EventNotify, MenuBar::ImplHandleKeyEvent, MenuBarWindow::HandleKeyEvent and MenuItemList::SearchItem. Both new Alt+O Chrome cases failed before implementation and passed after it. Verified focus restoration, popup switching, unavailable frames, dialog and IME boundaries, physical letters with Cyrillic input, existing Alt+C and Alt+P accelerators. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
Scope: Existing menu bar input in Writer and Calc. Physical fallback tested with synthetic keyboard events. Standalone context menu access keys remain outside this check.
