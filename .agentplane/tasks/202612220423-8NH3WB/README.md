---
id: "202612220423-8NH3WB"
title: "Check Writer keyboard editing of list items in cells"
result_summary: "Aligned Writer list Backspace and modified Enter behavior in body paragraphs and cells."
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
  updated_at: "2026-12-22T04:23:25.527Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T04:31:25.901Z"
  updated_by: "CODER"
  note: "Verified c1976cac0 with 111 focused Writer checks, seven Chrome scenarios, scoped lint, typecheck, production build and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T04:31:26.397Z"
  updated_by: "EVALUATOR"
  note: "Writer restores list levels after Tab and preserves uncounted continuations through history."
  evaluated_sha: "c1976cac0a5456f5c1b46626c6dbc0edbb82238a"
  blueprint_digest: "57afbec7bde946de022afcbbf6d75f51f8be322bbf1a26c137a6b50f96200a2c"
  evidence_refs:
    - ".agentplane/tasks/202612220423-8NH3WB/README.md"
    - ".agentplane/tasks/202612220423-8NH3WB/quality/20261222-043126397-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220423-8NH3WB/quality/20261222-043126397-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220423-8NH3WB/quality/20261222-043126397-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220423-8NH3WB/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-cell-list-enter.spec.ts"
    - "apps/office/src/sw/browser/editor/native-list-tab.test.tsx"
  findings:
    - "Both initial Chrome failures now pass, with body and table coverage, keyboard and mouse resets and next-item numbering."
commit:
  hash: "c1976cac0a5456f5c1b46626c6dbc0edbb82238a"
  message: "🐛 8NH3WB code: align Writer list Backspace and modified Enter handling"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer Enter and Backspace in lists and table paragraphs."
  -
    author: "CODER"
    body: "Verified: Both initial Chrome failures passed with repeated Backspace, cursor changes, list continuation and history. All 111 focused unit and 7 Chrome checks, lint, build and typecheck passed."
events:
  -
    type: "status"
    at: "2026-12-22T04:23:25.889Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer Enter and Backspace in lists and table paragraphs."
  -
    type: "verify"
    at: "2026-12-22T04:31:25.901Z"
    author: "CODER"
    state: "ok"
    note: "Verified c1976cac0 with 111 focused Writer checks, seven Chrome scenarios, scoped lint, typecheck, production build and whitespace checks."
  -
    type: "status"
    at: "2026-12-22T04:32:36.376Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Both initial Chrome failures passed with repeated Backspace, cursor changes, list continuation and history. All 111 focused unit and 7 Chrome checks, lint, build and typecheck passed."
doc_version: 3
doc_updated_at: "2026-12-22T04:32:36.377Z"
doc_updated_by: "CODER"
description: "Compare Enter and Backspace transitions for existing Writer paragraph and table list controls with the upstream edit window and shell. Fix demonstrated mismatches and verify targeted history and caret cases."
sections:
  Summary: |-
    Check Writer keyboard editing of list items in cells

    Compare Enter and Backspace transitions for existing Writer paragraph and table list controls with the upstream edit window and shell. Fix demonstrated mismatches and verify targeted history and caret cases.
  Scope: |-
    - In scope: Compare Enter and Backspace transitions for existing Writer paragraph and table list controls with the upstream edit window and shell. Fix demonstrated mismatches and verify targeted history and caret cases.
    - Out of scope: unrelated refactors not required for "Check Writer keyboard editing of list items in cells".
  Plan: "Check Writer Enter and Backspace in lists and table paragraphs against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer SwEditWin and SwWrtShell keyboard editing branches. Run targeted Writer list editing unit and browser checks, including history and caret. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T04:31:25.901Z — VERIFY — ok

    By: CODER

    Note: Verified c1976cac0 with 111 focused Writer checks, seven Chrome scenarios, scoped lint, typecheck, production build and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T04:31:25.247Z, excerpt_hash=sha256:67d8077968b5f1712ed6a1174f7f1772618c0779e7f932fb8702c16b79df0d2f

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220423-8NH3WB/blueprint/resolved-snapshot.json
    - old_digest: 57afbec7bde946de022afcbbf6d75f51f8be322bbf1a26c137a6b50f96200a2c
    - current_digest: 57afbec7bde946de022afcbbf6d75f51f8be322bbf1a26c137a6b50f96200a2c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220423-8NH3WB

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220423-8NH3WB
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
  Findings: "Traced edtwin.cxx NUMDOWN countdown, mouse reset, NoNum and NumOff, ednumber.cxx and docnum.cxx NoNum plus Accelerators.xcu RETURN_MOD1 and RETURN_SHIFT. Baseline Chrome left list level 2 instead of 1 after Tab and Backspace and did not split on Alt+Enter. Preserved immediate repeated promotions until the next unrelated key or primary mouse press. An Alt-modified split records the continuation count flag on the existing split action so history restores it. Checked ordinary Enter resumes at 2, and neighboring cell text and markers stay intact. Updated the paragraph-break regression to assert each modified Enter and undo independently. Without the new Alt handler the old no-op expectation already received four paragraphs instead of two because of active page break shortcuts. npm run test:writer -- native-list-enter.test native-list-tab.test native-table-tab.test native-cell-list-enter.test native-cell-list-backspace.test native-list-backspace.test WriterPlainTextEditor.test native-list-context.test --maxWorkers=1 passed 111 tests. Seven Chrome checks in writer-cell-list-enter, writer-cell-list-backspace, writer-uncounted-list-layout and writer-cell-list-level passed. Vite build, npm run typecheck, scoped ESLint and staged whitespace validation passed. Removed temporary Chrome config."
id_source: "generated"
---
## Summary

Check Writer keyboard editing of list items in cells

Compare Enter and Backspace transitions for existing Writer paragraph and table list controls with the upstream edit window and shell. Fix demonstrated mismatches and verify targeted history and caret cases.

## Scope

- In scope: Compare Enter and Backspace transitions for existing Writer paragraph and table list controls with the upstream edit window and shell. Fix demonstrated mismatches and verify targeted history and caret cases.
- Out of scope: unrelated refactors not required for "Check Writer keyboard editing of list items in cells".

## Plan

Check Writer Enter and Backspace in lists and table paragraphs against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer SwEditWin and SwWrtShell keyboard editing branches. Run targeted Writer list editing unit and browser checks, including history and caret. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T04:31:25.901Z — VERIFY — ok

By: CODER

Note: Verified c1976cac0 with 111 focused Writer checks, seven Chrome scenarios, scoped lint, typecheck, production build and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T04:31:25.247Z, excerpt_hash=sha256:67d8077968b5f1712ed6a1174f7f1772618c0779e7f932fb8702c16b79df0d2f

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220423-8NH3WB/blueprint/resolved-snapshot.json
- old_digest: 57afbec7bde946de022afcbbf6d75f51f8be322bbf1a26c137a6b50f96200a2c
- current_digest: 57afbec7bde946de022afcbbf6d75f51f8be322bbf1a26c137a6b50f96200a2c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220423-8NH3WB

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220423-8NH3WB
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

Traced edtwin.cxx NUMDOWN countdown, mouse reset, NoNum and NumOff, ednumber.cxx and docnum.cxx NoNum plus Accelerators.xcu RETURN_MOD1 and RETURN_SHIFT. Baseline Chrome left list level 2 instead of 1 after Tab and Backspace and did not split on Alt+Enter. Preserved immediate repeated promotions until the next unrelated key or primary mouse press. An Alt-modified split records the continuation count flag on the existing split action so history restores it. Checked ordinary Enter resumes at 2, and neighboring cell text and markers stay intact. Updated the paragraph-break regression to assert each modified Enter and undo independently. Without the new Alt handler the old no-op expectation already received four paragraphs instead of two because of active page break shortcuts. npm run test:writer -- native-list-enter.test native-list-tab.test native-table-tab.test native-cell-list-enter.test native-cell-list-backspace.test native-list-backspace.test WriterPlainTextEditor.test native-list-context.test --maxWorkers=1 passed 111 tests. Seven Chrome checks in writer-cell-list-enter, writer-cell-list-backspace, writer-uncounted-list-layout and writer-cell-list-level passed. Vite build, npm run typecheck, scoped ESLint and staged whitespace validation passed. Removed temporary Chrome config.
