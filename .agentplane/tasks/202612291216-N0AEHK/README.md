---
id: "202612291216-N0AEHK"
title: "Align shared menu bar keyboard activation and travel with VCL"
result_summary: "Prevent Space from activating menu bar triggers and popup commands"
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
  updated_at: "2026-12-29T12:16:56.031Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T12:19:12.168Z"
  updated_by: "CODER"
  note: "Passed 89 shared and 24 Writer menu tests, 7 Chrome menu travel scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T12:19:12.706Z"
  updated_by: "EVALUATOR"
  note: "Prevent Space from activating menu bar triggers and popup commands"
  evaluated_sha: "b6b7115bde4f778dabb04eab80024ea1f5956f67"
  blueprint_digest: "5411a984cd39d8bdaf09ad65c1f5329d681a2a58b026a3348537add1d2bc9e36"
  evidence_refs:
    - ".agentplane/tasks/202612291216-N0AEHK/README.md"
    - ".agentplane/tasks/202612291216-N0AEHK/quality/20261229-121912706-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291216-N0AEHK/quality/20261229-121912706-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291216-N0AEHK/quality/20261229-121912706-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291216-N0AEHK/blueprint/resolved-snapshot.json"
    - "b6b7115bde4f778dabb04eab80024ea1f5956f67"
  findings:
    - "Passed 89 shared and 24 Writer menu tests, 7 Chrome menu travel scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
commit:
  hash: "b6b7115bde4f778dabb04eab80024ea1f5956f67"
  message: "🐛 N0AEHK code: Prevent Space from activating menu bar triggers and popup commands"
comments:
  -
    author: "CODER"
    body: "Start: Reproduce and correct existing menu bar and submenu keyboard handling."
  -
    author: "CODER"
    body: "Verified: Passed 89 shared and 24 Writer menu tests, 7 Chrome menu travel scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T12:16:56.394Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct existing menu bar and submenu keyboard handling."
  -
    type: "verify"
    at: "2026-12-29T12:19:12.168Z"
    author: "CODER"
    state: "ok"
    note: "Passed 89 shared and 24 Writer menu tests, 7 Chrome menu travel scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T12:20:10.975Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 89 shared and 24 Writer menu tests, 7 Chrome menu travel scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T12:20:10.976Z"
doc_updated_by: "CODER"
description: "Compare shared Writer and Calc menu bar and submenu keys with pinned VCL, correct existing navigation and activation discrepancies and verify with targeted tests."
sections:
  Summary: |-
    Align shared menu bar keyboard activation and travel with VCL

    Compare shared Writer and Calc menu bar and submenu keys with pinned VCL, correct existing navigation and activation discrepancies and verify with targeted tests.
  Scope: |-
    - In scope: Compare shared Writer and Calc menu bar and submenu keys with pinned VCL, correct existing navigation and activation discrepancies and verify with targeted tests.
    - Out of scope: unrelated refactors not required for "Align shared menu bar keyboard activation and travel with VCL".
  Plan: "Compare menu activation and travel with pinned VCL, reproduce discrepancies in targeted tests, fix existing menu keyboard behavior, run targeted checks and close."
  Verify Steps: |-
    1. Compare menu bar and submenu keyboard input with pinned VCL.
    2. Run targeted shared menu tests including keyboard regressions.
    3. Check changed code with ESLint, Prettier and git diff --check.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T12:19:12.168Z — VERIFY — ok

    By: CODER

    Note: Passed 89 shared and 24 Writer menu tests, 7 Chrome menu travel scenarios, Vite build, scoped ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T12:19:11.501Z, excerpt_hash=sha256:9fa60b971bebf0ed38c65d61c714f6ba01083b042f1f64f0f23ae5eca9f677eb

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291216-N0AEHK/blueprint/resolved-snapshot.json
    - old_digest: 5411a984cd39d8bdaf09ad65c1f5329d681a2a58b026a3348537add1d2bc9e36
    - current_digest: 5411a984cd39d8bdaf09ad65c1f5329d681a2a58b026a3348537add1d2bc9e36
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291216-N0AEHK

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291216-N0AEHK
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
    Command: cd apps/office && npm run test:shared -- CommandMenuBar --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:writer -- CommandMenuBar --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.N0AEHK.config.ts --workers=2 --project=shared shared/menu-travel.spec.ts --timeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/CommandMenuBar-keyboard-ownership.test.tsx apps/office/src/framework/browser/presentation/CommandMenuBar-root-focus.test.tsx apps/office/src/framework/browser/presentation/CommandMenuBar-submenu-preselection.test.tsx apps/office/e2e/shared/menu-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/CommandMenuBar-keyboard-ownership.test.tsx apps/office/src/framework/browser/presentation/CommandMenuBar-root-focus.test.tsx apps/office/src/framework/browser/presentation/CommandMenuBar-submenu-preselection.test.tsx apps/office/e2e/shared/menu-travel.spec.ts
    Result: pass
    Evidence: vcl/source/window/menubarwindow.cxx and menufloatingwindow.cxx handle Return, arrows and mnemonic lookup without Space activation. Six regressions failed before the change. Verified closed and open triggers, submenu preselection, action, radio and check dispatch, and real keyboard focus. The temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
    Scope: Existing Writer and Calc menu keyboard handling. Mnemonic matching and prefix search remain separate audit work.
id_source: "generated"
---
## Summary

Align shared menu bar keyboard activation and travel with VCL

Compare shared Writer and Calc menu bar and submenu keys with pinned VCL, correct existing navigation and activation discrepancies and verify with targeted tests.

## Scope

- In scope: Compare shared Writer and Calc menu bar and submenu keys with pinned VCL, correct existing navigation and activation discrepancies and verify with targeted tests.
- Out of scope: unrelated refactors not required for "Align shared menu bar keyboard activation and travel with VCL".

## Plan

Compare menu activation and travel with pinned VCL, reproduce discrepancies in targeted tests, fix existing menu keyboard behavior, run targeted checks and close.

## Verify Steps

1. Compare menu bar and submenu keyboard input with pinned VCL.
2. Run targeted shared menu tests including keyboard regressions.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T12:19:12.168Z — VERIFY — ok

By: CODER

Note: Passed 89 shared and 24 Writer menu tests, 7 Chrome menu travel scenarios, Vite build, scoped ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T12:19:11.501Z, excerpt_hash=sha256:9fa60b971bebf0ed38c65d61c714f6ba01083b042f1f64f0f23ae5eca9f677eb

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291216-N0AEHK/blueprint/resolved-snapshot.json
- old_digest: 5411a984cd39d8bdaf09ad65c1f5329d681a2a58b026a3348537add1d2bc9e36
- current_digest: 5411a984cd39d8bdaf09ad65c1f5329d681a2a58b026a3348537add1d2bc9e36
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291216-N0AEHK

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291216-N0AEHK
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
Command: cd apps/office && npm run test:shared -- CommandMenuBar --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:writer -- CommandMenuBar --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.N0AEHK.config.ts --workers=2 --project=shared shared/menu-travel.spec.ts --timeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/CommandMenuBar-keyboard-ownership.test.tsx apps/office/src/framework/browser/presentation/CommandMenuBar-root-focus.test.tsx apps/office/src/framework/browser/presentation/CommandMenuBar-submenu-preselection.test.tsx apps/office/e2e/shared/menu-travel.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/framework/browser/presentation/CommandMenuBar.tsx apps/office/src/framework/browser/presentation/CommandMenuBar-keyboard-ownership.test.tsx apps/office/src/framework/browser/presentation/CommandMenuBar-root-focus.test.tsx apps/office/src/framework/browser/presentation/CommandMenuBar-submenu-preselection.test.tsx apps/office/e2e/shared/menu-travel.spec.ts
Result: pass
Evidence: vcl/source/window/menubarwindow.cxx and menufloatingwindow.cxx handle Return, arrows and mnemonic lookup without Space activation. Six regressions failed before the change. Verified closed and open triggers, submenu preselection, action, radio and check dispatch, and real keyboard focus. The temporary Playwright configuration copied from .agentplane/tmp/playwright.local.config.ts used installed Chrome and was removed.
Scope: Existing Writer and Calc menu keyboard handling. Mnemonic matching and prefix search remain separate audit work.
