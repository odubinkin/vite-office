---
id: "202612212218-GWDV4D"
title: "Audit Writer and Calc menu keyboard accelerators"
result_summary: "Aligned menu shortcut labels and dispatch across Writer and Calc initial command stacks."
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
  updated_at: "2026-12-21T22:19:00.167Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T22:29:43.989Z"
  updated_by: "CODER"
  note: "Verified 09d79edaf with 32 targeted unit checks and five Chrome scenarios, build, typecheck, scoped lint and diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T22:29:44.479Z"
  updated_by: "EVALUATOR"
  note: "Corrected generated shortcut resolution and menu key names in Writer and Calc."
  evaluated_sha: "09d79edaf897c6666220ab758b8d2f60cbe50913"
  blueprint_digest: "7dba9e38bdb6fd680fbfe27ab7443f9ad257a06ccde303ce5222d58e33f42a9e"
  evidence_refs:
    - ".agentplane/tasks/202612212218-GWDV4D/README.md"
    - ".agentplane/tasks/202612212218-GWDV4D/quality/20261221-222944479-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212218-GWDV4D/quality/20261221-222944479-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212218-GWDV4D/quality/20261221-222944479-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212218-GWDV4D/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/shared/menu-shortcuts.spec.ts"
    - "apps/office/src/sw/browser/presentation/shortcut-audit.test.ts"
    - "apps/office/src/sc/browser/presentation/shortcut-audit.test.ts"
  findings:
    - "Checks compare initial active slot registrations, verify Shift+digit formatting and Repeat effects, and exercise real keyboard input, clipboard and menu text."
commit:
  hash: "09d79edaf897c6666220ab758b8d2f60cbe50913"
  message: "🐛 GWDV4D code: align Writer and Calc accelerator labels and dispatch with registered commands"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer and Calc menu shortcut labels and dispatch for connected commands."
  -
    author: "CODER"
    body: "Verified: 32 focused shortcut tests and five Chrome checks passed together with build, typecheck, lint and whitespace validation."
events:
  -
    type: "status"
    at: "2026-12-21T22:19:00.523Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc menu shortcut labels and dispatch for connected commands."
  -
    type: "verify"
    at: "2026-12-21T22:29:43.989Z"
    author: "CODER"
    state: "ok"
    note: "Verified 09d79edaf with 32 targeted unit checks and five Chrome scenarios, build, typecheck, scoped lint and diff checks."
  -
    type: "status"
    at: "2026-12-21T22:30:53.189Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 32 focused shortcut tests and five Chrome checks passed together with build, typecheck, lint and whitespace validation."
doc_version: 3
doc_updated_at: "2026-12-21T22:30:53.190Z"
doc_updated_by: "CODER"
description: "Compare existing Writer and Calc menu shortcut labels and keyboard dispatch with upstream accelerator configuration. Correct mismatches in connected commands and test representative UI paths without changing file workflows or dialogs."
sections:
  Summary: |-
    Audit Writer and Calc menu keyboard accelerators

    Compare existing Writer and Calc menu shortcut labels and keyboard dispatch with upstream accelerator configuration. Correct mismatches in connected commands and test representative UI paths without changing file workflows or dialogs.
  Scope: |-
    - In scope: Compare existing Writer and Calc menu shortcut labels and keyboard dispatch with upstream accelerator configuration. Correct mismatches in connected commands and test representative UI paths without changing file workflows or dialogs.
    - Out of scope: unrelated refactors not required for "Audit Writer and Calc menu keyboard accelerators".
  Plan: "Check Writer and Calc menu shortcut labels and dispatch for connected commands against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Accelerators.xcu, menu rendering and keyboard handlers. Run targeted shortcut unit and browser checks in both editors. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T22:29:43.989Z — VERIFY — ok

    By: CODER

    Note: Verified 09d79edaf with 32 targeted unit checks and five Chrome scenarios, build, typecheck, scoped lint and diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T22:29:43.334Z, excerpt_hash=sha256:4cebf1835b6493236960847b05c66b211a2ba0eebe4628615c21f63e0732f231

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212218-GWDV4D/blueprint/resolved-snapshot.json
    - old_digest: 7dba9e38bdb6fd680fbfe27ab7443f9ad257a06ccde303ce5222d58e33f42a9e
    - current_digest: 7dba9e38bdb6fd680fbfe27ab7443f9ad257a06ccde303ce5222d58e33f42a9e
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212218-GWDV4D

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212218-GWDV4D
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
  Findings: "Compared the generated en-US Accelerators.xcu command resources against live initial frame lookups (44 Writer and 63 Calc commands with shortcuts) and VCL key labels in vcl/win/window/salframe.cxx. Before the fix Writer rendered Ctrl+BRACKETRIGHT in Chrome, Calc Shift+Digit1 retained the default format and Ctrl+Shift+Y tried Redo instead of Repeat. Normalized registry aliases and physical digit keys, restored missing registered shortcuts and kept platform clipboard input on native events. npm run test:shared -- keymapping.test use-command-shortcuts (20 passed), npm run test:writer -- shortcut-audit.test writer-view-accelerator-ownership.test (6 passed), npm run test:calc -- shortcut-audit.test calc-fill-simple.test calc-number-format-sidebar.test calc-sheet-commands.test -t 'resolves every configured|six shifted digit|fills source attributes|tdf54197|menu' (6 passed). Vite build, Playwright shared/menu-shortcuts --workers=1 (5 passed in Chrome on macOS, temporary config removed), Office typecheck, scoped Prettier, ESLint and git diff --check passed. No changes to dialog or file behavior."
id_source: "generated"
---
## Summary

Audit Writer and Calc menu keyboard accelerators

Compare existing Writer and Calc menu shortcut labels and keyboard dispatch with upstream accelerator configuration. Correct mismatches in connected commands and test representative UI paths without changing file workflows or dialogs.

## Scope

- In scope: Compare existing Writer and Calc menu shortcut labels and keyboard dispatch with upstream accelerator configuration. Correct mismatches in connected commands and test representative UI paths without changing file workflows or dialogs.
- Out of scope: unrelated refactors not required for "Audit Writer and Calc menu keyboard accelerators".

## Plan

Check Writer and Calc menu shortcut labels and dispatch for connected commands against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Accelerators.xcu, menu rendering and keyboard handlers. Run targeted shortcut unit and browser checks in both editors. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T22:29:43.989Z — VERIFY — ok

By: CODER

Note: Verified 09d79edaf with 32 targeted unit checks and five Chrome scenarios, build, typecheck, scoped lint and diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T22:29:43.334Z, excerpt_hash=sha256:4cebf1835b6493236960847b05c66b211a2ba0eebe4628615c21f63e0732f231

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212218-GWDV4D/blueprint/resolved-snapshot.json
- old_digest: 7dba9e38bdb6fd680fbfe27ab7443f9ad257a06ccde303ce5222d58e33f42a9e
- current_digest: 7dba9e38bdb6fd680fbfe27ab7443f9ad257a06ccde303ce5222d58e33f42a9e
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212218-GWDV4D

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212218-GWDV4D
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

Compared the generated en-US Accelerators.xcu command resources against live initial frame lookups (44 Writer and 63 Calc commands with shortcuts) and VCL key labels in vcl/win/window/salframe.cxx. Before the fix Writer rendered Ctrl+BRACKETRIGHT in Chrome, Calc Shift+Digit1 retained the default format and Ctrl+Shift+Y tried Redo instead of Repeat. Normalized registry aliases and physical digit keys, restored missing registered shortcuts and kept platform clipboard input on native events. npm run test:shared -- keymapping.test use-command-shortcuts (20 passed), npm run test:writer -- shortcut-audit.test writer-view-accelerator-ownership.test (6 passed), npm run test:calc -- shortcut-audit.test calc-fill-simple.test calc-number-format-sidebar.test calc-sheet-commands.test -t 'resolves every configured|six shifted digit|fills source attributes|tdf54197|menu' (6 passed). Vite build, Playwright shared/menu-shortcuts --workers=1 (5 passed in Chrome on macOS, temporary config removed), Office typecheck, scoped Prettier, ESLint and git diff --check passed. No changes to dialog or file behavior.
