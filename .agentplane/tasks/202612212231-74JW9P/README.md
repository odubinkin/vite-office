---
id: "202612212231-74JW9P"
title: "Align connected context menu shortcuts and keyboard behavior"
result_summary: "Aligned Writer and Calc keyboard context menus and Calc formula bar resources."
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
  updated_at: "2026-12-21T22:31:14.716Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T22:39:52.322Z"
  updated_by: "CODER"
  note: "Verified d9c6ceb9a with 24 targeted Vitest cases and 8 Chrome scenarios including keyboard dismissal, focus and replacement. Resource checks, lint, typecheck and build passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T22:39:52.811Z"
  updated_by: "EVALUATOR"
  note: "Keyboard context menus follow Writer and Calc cursor placement and formula bar ownership."
  evaluated_sha: "d9c6ceb9a1f5fd2670d3a32270d6a3458557d458"
  blueprint_digest: "32e7074495dae9f173236703f03fa8394861a84fc4d03af2f1befd5b086c0365"
  evidence_refs:
    - ".agentplane/tasks/202612212231-74JW9P/README.md"
    - ".agentplane/tasks/202612212231-74JW9P/quality/20261221-223952811-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212231-74JW9P/quality/20261221-223952811-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212231-74JW9P/quality/20261221-223952811-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212231-74JW9P/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/shared/context-menu-position.spec.ts"
    - "apps/office/src/sc/browser/presentation/CalcCellContextMenu.tsx"
  findings:
    - "Chrome reproductions now pass with aligned empty lines and directional in-cell ranges."
commit:
  hash: "d9c6ceb9a1f5fd2670d3a32270d6a3458557d458"
  message: "🐛 74JW9P code: anchor keyboard context menus at the native caret and use Calc formula bar resources"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer and Calc context popup shortcuts, labels and keyboard access."
  -
    author: "CODER"
    body: "Verified: Passed 24 targeted Vitest cases and 8 Chrome menu tests plus build, lint, resources and typecheck."
events:
  -
    type: "status"
    at: "2026-12-21T22:31:15.074Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc context popup shortcuts, labels and keyboard access."
  -
    type: "verify"
    at: "2026-12-21T22:39:52.322Z"
    author: "CODER"
    state: "ok"
    note: "Verified d9c6ceb9a with 24 targeted Vitest cases and 8 Chrome scenarios including keyboard dismissal, focus and replacement. Resource checks, lint, typecheck and build passed."
  -
    type: "status"
    at: "2026-12-21T22:41:04.590Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 24 targeted Vitest cases and 8 Chrome menu tests plus build, lint, resources and typecheck."
doc_version: 3
doc_updated_at: "2026-12-21T22:41:04.591Z"
doc_updated_by: "CODER"
description: "Audit Writer and Calc context popup command labels, accelerator hints and keyboard handling in active text, table and grid contexts against the vendored upstream, correcting mismatches without adding commands or changing dialogs and storage."
sections:
  Summary: |-
    Align connected context menu shortcuts and keyboard behavior

    Audit Writer and Calc context popup command labels, accelerator hints and keyboard handling in active text, table and grid contexts against the vendored upstream, correcting mismatches without adding commands or changing dialogs and storage.
  Scope: |-
    - In scope: Audit Writer and Calc context popup command labels, accelerator hints and keyboard handling in active text, table and grid contexts against the vendored upstream, correcting mismatches without adding commands or changing dialogs and storage.
    - Out of scope: unrelated refactors not required for "Align connected context menu shortcuts and keyboard behavior".
  Plan: "Check Writer and Calc context popup shortcuts, labels and keyboard access against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL popup and framework menu handling and connected context providers. Run targeted menu and browser checks for both editors. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T22:39:52.322Z — VERIFY — ok

    By: CODER

    Note: Verified d9c6ceb9a with 24 targeted Vitest cases and 8 Chrome scenarios including keyboard dismissal, focus and replacement. Resource checks, lint, typecheck and build passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T22:39:51.680Z, excerpt_hash=sha256:322b18b09a1ab67d30193a208d5c881839443cf4fb33359edc65733e7221aece

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212231-74JW9P/blueprint/resolved-snapshot.json
    - old_digest: 32e7074495dae9f173236703f03fa8394861a84fc4d03af2f1befd5b086c0365
    - current_digest: 32e7074495dae9f173236703f03fa8394861a84fc4d03af2f1befd5b086c0365
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212231-74JW9P

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212231-74JW9P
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
  Findings: "Writer edtwin.cxx centers the popup at GetCharRect. Empty paragraphs previously produced a zero client rect in Chrome. Measure aligned empty lines including centered table headings. Calc gridwin.cxx and inputwin.cxx anchor at the active selection end, RTL cell corner or input center. Use formulabar.xml with five existing commands instead of thirteen cell editor entries. Existing shared menu labels already use frame shortcuts. Verified with npm run test:writer -- native-context-menu.test (21), npm run test:calc -- calc-edit-clipboard.test calc-character-dialog.test -t 'cell-edit context|cell-edit popup|stale' (3), vite build and Chrome Playwright shared/context-menu-position writer-native-context-menu.spec (8). Temporary channel config removed. Scoped Prettier, ESLint, git diff --check, npm run typecheck and npm run check:calc-resources passed."
id_source: "generated"
---
## Summary

Align connected context menu shortcuts and keyboard behavior

Audit Writer and Calc context popup command labels, accelerator hints and keyboard handling in active text, table and grid contexts against the vendored upstream, correcting mismatches without adding commands or changing dialogs and storage.

## Scope

- In scope: Audit Writer and Calc context popup command labels, accelerator hints and keyboard handling in active text, table and grid contexts against the vendored upstream, correcting mismatches without adding commands or changing dialogs and storage.
- Out of scope: unrelated refactors not required for "Align connected context menu shortcuts and keyboard behavior".

## Plan

Check Writer and Calc context popup shortcuts, labels and keyboard access against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL popup and framework menu handling and connected context providers. Run targeted menu and browser checks for both editors. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T22:39:52.322Z — VERIFY — ok

By: CODER

Note: Verified d9c6ceb9a with 24 targeted Vitest cases and 8 Chrome scenarios including keyboard dismissal, focus and replacement. Resource checks, lint, typecheck and build passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T22:39:51.680Z, excerpt_hash=sha256:322b18b09a1ab67d30193a208d5c881839443cf4fb33359edc65733e7221aece

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212231-74JW9P/blueprint/resolved-snapshot.json
- old_digest: 32e7074495dae9f173236703f03fa8394861a84fc4d03af2f1befd5b086c0365
- current_digest: 32e7074495dae9f173236703f03fa8394861a84fc4d03af2f1befd5b086c0365
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212231-74JW9P

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212231-74JW9P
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

Writer edtwin.cxx centers the popup at GetCharRect. Empty paragraphs previously produced a zero client rect in Chrome. Measure aligned empty lines including centered table headings. Calc gridwin.cxx and inputwin.cxx anchor at the active selection end, RTL cell corner or input center. Use formulabar.xml with five existing commands instead of thirteen cell editor entries. Existing shared menu labels already use frame shortcuts. Verified with npm run test:writer -- native-context-menu.test (21), npm run test:calc -- calc-edit-clipboard.test calc-character-dialog.test -t 'cell-edit context|cell-edit popup|stale' (3), vite build and Chrome Playwright shared/context-menu-position writer-native-context-menu.spec (8). Temporary channel config removed. Scoped Prettier, ESLint, git diff --check, npm run typecheck and npm run check:calc-resources passed.
