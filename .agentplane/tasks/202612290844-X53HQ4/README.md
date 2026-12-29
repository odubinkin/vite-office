---
id: "202612290844-X53HQ4"
title: "Align Writer scrolling on table layout formatting and history"
result_summary: "Follow explicit Writer table layout commands through grouped history"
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
  updated_at: "2026-12-29T08:45:03.602Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T08:48:39.981Z"
  updated_by: "CODER"
  note: "Passed 60 targeted Writer tests, 8 Chromium scenarios, Vite build, scoped ESLint and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T08:48:40.519Z"
  updated_by: "EVALUATOR"
  note: "Follow explicit Writer table layout commands through grouped history"
  evaluated_sha: "97498e43176ba60e3a3dca129e0d5e7130c3a16e"
  blueprint_digest: "94c549577e910eb4b2d98c0a722ad699f15446912d3e023b3f608d3ca0d5840f"
  evidence_refs:
    - ".agentplane/tasks/202612290844-X53HQ4/README.md"
    - ".agentplane/tasks/202612290844-X53HQ4/quality/20261229-084840519-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290844-X53HQ4/quality/20261229-084840519-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290844-X53HQ4/quality/20261229-084840519-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290844-X53HQ4/blueprint/resolved-snapshot.json"
    - "97498e43176ba60e3a3dca129e0d5e7130c3a16e"
  findings:
    - "Passed 60 targeted Writer tests, 8 Chromium scenarios, Vite build, scoped ESLint and git diff --check."
commit:
  hash: "97498e43176ba60e3a3dca129e0d5e7130c3a16e"
  message: "🐛 X53HQ4 code: Follow explicit Writer table layout commands through grouped history"
comments:
  -
    author: "CODER"
    body: "Start: Check scrolling and focus across Writer table layout commands and history."
  -
    author: "CODER"
    body: "Verified: Passed 60 targeted Writer tests, 8 Chromium scenarios, Vite build, scoped ESLint and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T08:45:03.971Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check scrolling and focus across Writer table layout commands and history."
  -
    type: "verify"
    at: "2026-12-29T08:48:39.981Z"
    author: "CODER"
    state: "ok"
    note: "Passed 60 targeted Writer tests, 8 Chromium scenarios, Vite build, scoped ESLint and git diff --check."
  -
    type: "status"
    at: "2026-12-29T08:49:49.887Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 60 targeted Writer tests, 8 Chromium scenarios, Vite build, scoped ESLint and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T08:49:49.888Z"
doc_updated_by: "CODER"
description: "Check explicit table layout commands and distinguish pointer resizing during caret reveal on existing Writer controls."
sections:
  Summary: "Check Writer viewport on table layout formatting and table commands."
  Scope: "Writer cursor reveal, table layout formatting and existing table actions with focused tests."
  Plan: "Trace viewport updates on existing commands, reproduce unwanted scroll or hidden caret, align with native behavior and verify."
  Verify Steps: "Compare pinned Writer shell behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T08:48:39.981Z — VERIFY — ok

    By: CODER

    Note: Passed 60 targeted Writer tests, 8 Chromium scenarios, Vite build, scoped ESLint and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T08:48:39.326Z, excerpt_hash=sha256:b8cbc5c786d1d7a4cf9ed1264dd8b4003a6a000927bf84e469f84f0e951db20e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290844-X53HQ4/blueprint/resolved-snapshot.json
    - old_digest: 94c549577e910eb4b2d98c0a722ad699f15446912d3e023b3f608d3ca0d5840f
    - current_digest: 94c549577e910eb4b2d98c0a722ad699f15446912d3e023b3f608d3ca0d5840f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290844-X53HQ4

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290844-X53HQ4
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped implementation commit and repeat targeted checks."
  Findings: |-
    Command: npm run test:writer -- writer-cursor-reveal.test native-table-column-drag.test native-table-properties.test native-table-alignment.test wrtsh1.test --maxWorkers=1
    Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-travel.spec.ts writer-table-alignment.spec.ts writer-viewport.spec.ts -g "table alignment and history|border changes and history|nested table permits border resizing|native table Right viewport|stationary caret through list edits|editing and formatting on a later page" --timeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/core/undo/untbl.ts apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/source/uibase/docvw/native-table-column-drag.test.ts --max-warnings 0
    Result: pass
    Evidence: Pinned SwFEShell::SetTableAttr ends the action in core/frmedt/fetab.cxx. uibase/uiview/viewtab.cxx locks the view for SetMouseTabCols. Chromium reproduced a changed table offset with zero viewport intersection on row 42. The test now confirms visibility after format, undo and redo, while opening properties keeps the viewport away from the cell. Mouse resize leaves the command revision unchanged through three history cycles.
    Scope: Writer table frame attribute commands, grouped history and focus-dependent edit reveal. No new controls or dialog workflow changes.
id_source: "generated"
---
## Summary

Check Writer viewport on table layout formatting and table commands.

## Scope

Writer cursor reveal, table layout formatting and existing table actions with focused tests.

## Plan

Trace viewport updates on existing commands, reproduce unwanted scroll or hidden caret, align with native behavior and verify.

## Verify Steps

Compare pinned Writer shell behavior, run targeted Writer unit and browser tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T08:48:39.981Z — VERIFY — ok

By: CODER

Note: Passed 60 targeted Writer tests, 8 Chromium scenarios, Vite build, scoped ESLint and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T08:48:39.326Z, excerpt_hash=sha256:b8cbc5c786d1d7a4cf9ed1264dd8b4003a6a000927bf84e469f84f0e951db20e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290844-X53HQ4/blueprint/resolved-snapshot.json
- old_digest: 94c549577e910eb4b2d98c0a722ad699f15446912d3e023b3f608d3ca0d5840f
- current_digest: 94c549577e910eb4b2d98c0a722ad699f15446912d3e023b3f608d3ca0d5840f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290844-X53HQ4

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290844-X53HQ4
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

Command: npm run test:writer -- writer-cursor-reveal.test native-table-column-drag.test native-table-properties.test native-table-alignment.test wrtsh1.test --maxWorkers=1
Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-travel.spec.ts writer-table-alignment.spec.ts writer-viewport.spec.ts -g "table alignment and history|border changes and history|nested table permits border resizing|native table Right viewport|stationary caret through list edits|editing and formatting on a later page" --timeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/core/undo/untbl.ts apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/source/uibase/wrtsh/wrtsh1.ts apps/office/src/sw/browser/editor/WriterPlainTextEditor.tsx apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts apps/office/e2e/writer-table-travel.spec.ts apps/office/src/sw/source/uibase/docvw/native-table-column-drag.test.ts --max-warnings 0
Result: pass
Evidence: Pinned SwFEShell::SetTableAttr ends the action in core/frmedt/fetab.cxx. uibase/uiview/viewtab.cxx locks the view for SetMouseTabCols. Chromium reproduced a changed table offset with zero viewport intersection on row 42. The test now confirms visibility after format, undo and redo, while opening properties keeps the viewport away from the cell. Mouse resize leaves the command revision unchanged through three history cycles.
Scope: Writer table frame attribute commands, grouped history and focus-dependent edit reveal. No new controls or dialog workflow changes.
