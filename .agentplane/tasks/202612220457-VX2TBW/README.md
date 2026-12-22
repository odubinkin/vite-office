---
id: "202612220457-VX2TBW"
title: "Audit Writer replacement of nested table cell selections"
result_summary: "Retained Writer outer cell ownership during nested selection replacement and history."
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
  updated_at: "2026-12-22T04:57:46.981Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T05:01:39.322Z"
  updated_by: "CODER"
  note: "Verified 17759aec2 with 91 targeted Writer unit tests, 12 Chrome scenarios and three final replacement cases including two strengthened reruns. Vite build, types, scoped lint and whitespace passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T05:01:39.820Z"
  updated_by: "EVALUATOR"
  note: "Outer Writer cell stays active during text replacement next to a nested table."
  evaluated_sha: "17759aec2e737a44993de2ba959bbec823a3a731"
  blueprint_digest: "a1bec0c2ef5276869cfdb3e1d7c26eb9912d7987e665a42bab02e8f539a9b473"
  evidence_refs:
    - ".agentplane/tasks/202612220457-VX2TBW/README.md"
    - ".agentplane/tasks/202612220457-VX2TBW/quality/20261222-050139820-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220457-VX2TBW/quality/20261222-050139820-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220457-VX2TBW/quality/20261222-050139820-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220457-VX2TBW/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/source/uibase/wrtsh/native-table-cursor-rings.test.ts"
    - "apps/office/src/sw/source/uibase/wrtsh/wrtsh-editing.ts"
  findings:
    - "Checked displayed owner, caret offset, replacement history and isolated inner-cell input."
commit:
  hash: "17759aec2e737a44993de2ba959bbec823a3a731"
  message: "🐛 VX2TBW code: retain the outer Writer cell when replacing a selection beside a nested table"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer replacement of selected nested and enclosing table cells."
  -
    author: "CODER"
    body: "Verified: 91 targeted Writer tests, 13 distinct Chrome scenarios with strengthened reruns, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T04:57:47.340Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer replacement of selected nested and enclosing table cells."
  -
    type: "verify"
    at: "2026-12-22T05:01:39.322Z"
    author: "CODER"
    state: "ok"
    note: "Verified 17759aec2 with 91 targeted Writer unit tests, 12 Chrome scenarios and three final replacement cases including two strengthened reruns. Vite build, types, scoped lint and whitespace passed."
  -
    type: "status"
    at: "2026-12-22T05:02:55.195Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 91 targeted Writer tests, 13 distinct Chrome scenarios with strengthened reruns, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T05:02:55.198Z"
doc_updated_by: "CODER"
description: "Check connected keyboard text replacement of selected outer and inner cells including nested boundaries, caret and grouped undo. Compare Writer upstream and fix verified discrepancies."
sections:
  Summary: |-
    Audit Writer replacement of nested table cell selections

    Check connected keyboard text replacement of selected outer and inner cells including nested boundaries, caret and grouped undo. Compare Writer upstream and fix verified discrepancies.
  Scope: |-
    - In scope: Check connected keyboard text replacement of selected outer and inner cells including nested boundaries, caret and grouped undo. Compare Writer upstream and fix verified discrepancies.
    - Out of scope: unrelated refactors not required for "Audit Writer replacement of nested table cell selections".
  Plan: "Check Writer replacement of selected nested and enclosing table cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer text input, table selection, replacement and undo. Run targeted Writer table replacement unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T05:01:39.322Z — VERIFY — ok

    By: CODER

    Note: Verified 17759aec2 with 91 targeted Writer unit tests, 12 Chrome scenarios and three final replacement cases including two strengthened reruns. Vite build, types, scoped lint and whitespace passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T05:01:38.674Z, excerpt_hash=sha256:7c0ebd062837b6dc1282f0578a4ac43eaade18f75e71c14787d82d557c27a12a

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220457-VX2TBW/blueprint/resolved-snapshot.json
    - old_digest: a1bec0c2ef5276869cfdb3e1d7c26eb9912d7987e665a42bab02e8f539a9b473
    - current_digest: a1bec0c2ef5276869cfdb3e1d7c26eb9912d7987e665a42bab02e8f539a9b473
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220457-VX2TBW

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220457-VX2TBW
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
  Findings: "SwWrtShell::Insert in sw/source/uibase/wrtsh/wrtsh1.cxx brackets deletion and insertion. SwCursorShell::Push and ClearMark in sw/source/core/crsr/crsrsh.cxx retain the displayed table point. Chrome initially placed X into Inner for drags from either adjacent outer cell. Resolve the first directly owned paragraph of the displayed master before using the descendant fallback. Both browser directions now write into the correct outer cell, including after redo. Replacing only inner cells preserves surrounding text. Temporary Chrome configuration removed."
id_source: "generated"
---
## Summary

Audit Writer replacement of nested table cell selections

Check connected keyboard text replacement of selected outer and inner cells including nested boundaries, caret and grouped undo. Compare Writer upstream and fix verified discrepancies.

## Scope

- In scope: Check connected keyboard text replacement of selected outer and inner cells including nested boundaries, caret and grouped undo. Compare Writer upstream and fix verified discrepancies.
- Out of scope: unrelated refactors not required for "Audit Writer replacement of nested table cell selections".

## Plan

Check Writer replacement of selected nested and enclosing table cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer text input, table selection, replacement and undo. Run targeted Writer table replacement unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T05:01:39.322Z — VERIFY — ok

By: CODER

Note: Verified 17759aec2 with 91 targeted Writer unit tests, 12 Chrome scenarios and three final replacement cases including two strengthened reruns. Vite build, types, scoped lint and whitespace passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T05:01:38.674Z, excerpt_hash=sha256:7c0ebd062837b6dc1282f0578a4ac43eaade18f75e71c14787d82d557c27a12a

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220457-VX2TBW/blueprint/resolved-snapshot.json
- old_digest: a1bec0c2ef5276869cfdb3e1d7c26eb9912d7987e665a42bab02e8f539a9b473
- current_digest: a1bec0c2ef5276869cfdb3e1d7c26eb9912d7987e665a42bab02e8f539a9b473
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220457-VX2TBW

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220457-VX2TBW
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

SwWrtShell::Insert in sw/source/uibase/wrtsh/wrtsh1.cxx brackets deletion and insertion. SwCursorShell::Push and ClearMark in sw/source/core/crsr/crsrsh.cxx retain the displayed table point. Chrome initially placed X into Inner for drags from either adjacent outer cell. Resolve the first directly owned paragraph of the displayed master before using the descendant fallback. Both browser directions now write into the correct outer cell, including after redo. Replacing only inner cells preserves surrounding text. Temporary Chrome configuration removed.
