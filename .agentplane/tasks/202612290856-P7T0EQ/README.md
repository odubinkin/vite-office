---
id: "202612290856-P7T0EQ"
title: "Audit Writer table selection commands across physical pages"
result_summary: "Reveal Writer table selection endpoints after explicit commands"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 12
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-29T08:57:03.286Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T09:01:52.525Z"
  updated_by: "CODER"
  note: "Passed 68 Writer tests, 15 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T09:01:53.063Z"
  updated_by: "EVALUATOR"
  note: "Reveal Writer table selection endpoints after explicit commands"
  evaluated_sha: "b5791b58485ba3e33bf25a78887896b88fc99e4f"
  blueprint_digest: "65040ef8c63ad3a899c07f982960714aa61453148f00a5853d73b7764b5b78c3"
  evidence_refs:
    - ".agentplane/tasks/202612290856-P7T0EQ/README.md"
    - ".agentplane/tasks/202612290856-P7T0EQ/quality/20261229-090153063-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290856-P7T0EQ/quality/20261229-090153063-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290856-P7T0EQ/quality/20261229-090153063-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290856-P7T0EQ/blueprint/resolved-snapshot.json"
    - "b5791b58485ba3e33bf25a78887896b88fc99e4f"
  findings:
    - "Passed 68 Writer tests, 15 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
commit:
  hash: "b5791b58485ba3e33bf25a78887896b88fc99e4f"
  message: "🐛 P7T0EQ code: Reveal Writer table selection endpoints after explicit commands"
comments:
  -
    author: "CODER"
    body: "Start: Check scrolling and focus across Writer table selection and arrow travel."
  -
    author: "CODER"
    body: "Verified: Passed 68 Writer tests, 15 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T08:57:03.745Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check scrolling and focus across Writer table selection and arrow travel."
  -
    type: "verify"
    at: "2026-12-29T09:01:52.525Z"
    author: "CODER"
    state: "ok"
    note: "Passed 68 Writer tests, 15 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T09:03:19.572Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 68 Writer tests, 15 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T09:03:19.572Z"
doc_updated_by: "CODER"
description: "Check connected table selection commands against native focus, viewport and subsequent travel. Repair verified mismatches and add targeted regressions."
sections:
  Summary: "Check Writer viewport on table selection and table commands."
  Scope: "Writer cursor reveal, table selection and existing table actions with focused tests."
  Plan: "Trace viewport updates on existing commands, reproduce unwanted scroll or hidden caret, align with native behavior and verify."
  Verify Steps: "Compare pinned Writer shell behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T09:01:52.525Z — VERIFY — ok

    By: CODER

    Note: Passed 68 Writer tests, 15 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T09:01:51.815Z, excerpt_hash=sha256:b8cbc5c786d1d7a4cf9ed1264dd8b4003a6a000927bf84e469f84f0e951db20e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290856-P7T0EQ/blueprint/resolved-snapshot.json
    - old_digest: 65040ef8c63ad3a899c07f982960714aa61453148f00a5853d73b7764b5b78c3
    - current_digest: 65040ef8c63ad3a899c07f982960714aa61453148f00a5853d73b7764b5b78c3
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290856-P7T0EQ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290856-P7T0EQ
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped implementation commit and repeat targeted checks."
  Findings: |-
    Command: npm run test:writer -- writer-cursor-reveal.test native-table-selection.test native-table-selection-commands.test native-table-selection-ownership.test native-table-column-drag.test native-table-row-drag.test --maxWorkers=1
    Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-travel.spec.ts -g "selection endpoint after Select" --timeout=90000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-travel.spec.ts writer-native-table-selection-commands.spec.ts -g "native table selection menu|after (Row Height|Column Width)|a captured row drag|stationary row drag|Shift travel reveals the selected cell|after table alignment and history|after border changes and history" --timeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-travel.spec.ts -g "Select All keeps manual scrolling" --timeout=90000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/shells/tabsh.ts apps/office/src/sw/source/uibase/docvw/native-table-column-drag.test.ts apps/office/src/sw/source/uibase/docvw/native-table-row-drag.test.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0
    Result: pass
    Evidence: Pinned trvltbl.cxx sets the point at the first box for row and column commands, and tabsh.cxx moves to the end for the full table. UpdateCursor in crsrsh.cxx makes the active cell visible. SwWrtShell::SelAll in select.cxx locks the view. Before the fix Chromium showed zero intersection after all four selection commands. Each now reveals the expected cell before vertical travel, including the master header on column selection.
    Scope: Explicit Writer table menu and toolbar commands. Ctrl+A retains manual scroll, and pointer selection, dragging, editing and size history remain covered.
id_source: "generated"
---
## Summary

Check Writer viewport on table selection and table commands.

## Scope

Writer cursor reveal, table selection and existing table actions with focused tests.

## Plan

Trace viewport updates on existing commands, reproduce unwanted scroll or hidden caret, align with native behavior and verify.

## Verify Steps

Compare pinned Writer shell behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T09:01:52.525Z — VERIFY — ok

By: CODER

Note: Passed 68 Writer tests, 15 Chromium scenarios, Vite build, scoped ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T09:01:51.815Z, excerpt_hash=sha256:b8cbc5c786d1d7a4cf9ed1264dd8b4003a6a000927bf84e469f84f0e951db20e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290856-P7T0EQ/blueprint/resolved-snapshot.json
- old_digest: 65040ef8c63ad3a899c07f982960714aa61453148f00a5853d73b7764b5b78c3
- current_digest: 65040ef8c63ad3a899c07f982960714aa61453148f00a5853d73b7764b5b78c3
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290856-P7T0EQ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290856-P7T0EQ
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the scoped implementation commit and repeat targeted checks.

## Findings

Command: npm run test:writer -- writer-cursor-reveal.test native-table-selection.test native-table-selection-commands.test native-table-selection-ownership.test native-table-column-drag.test native-table-row-drag.test --maxWorkers=1
Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-travel.spec.ts -g "selection endpoint after Select" --timeout=90000
Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-travel.spec.ts writer-native-table-selection-commands.spec.ts -g "native table selection menu|after (Row Height|Column Width)|a captured row drag|stationary row drag|Shift travel reveals the selected cell|after table alignment and history|after border changes and history" --timeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-travel.spec.ts -g "Select All keeps manual scrolling" --timeout=90000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/source/uibase/shells/tabsh.ts apps/office/src/sw/source/uibase/docvw/native-table-column-drag.test.ts apps/office/src/sw/source/uibase/docvw/native-table-row-drag.test.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/e2e/writer-table-travel.spec.ts --max-warnings 0
Result: pass
Evidence: Pinned trvltbl.cxx sets the point at the first box for row and column commands, and tabsh.cxx moves to the end for the full table. UpdateCursor in crsrsh.cxx makes the active cell visible. SwWrtShell::SelAll in select.cxx locks the view. Before the fix Chromium showed zero intersection after all four selection commands. Each now reveals the expected cell before vertical travel, including the master header on column selection.
Scope: Explicit Writer table menu and toolbar commands. Ctrl+A retains manual scroll, and pointer selection, dragging, editing and size history remain covered.
