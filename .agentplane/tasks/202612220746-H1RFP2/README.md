---
id: "202612220746-H1RFP2"
title: "Align Writer font and color commands on empty selected cells"
result_summary: "Aligned Writer font and color application in empty selected cells."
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
  updated_at: "2026-12-22T07:46:33.730Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T07:53:56.997Z"
  updated_by: "CODER"
  note: "Verified b91533d45 with 175 targeted Writer tests, 17 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T07:53:57.493Z"
  updated_by: "EVALUATOR"
  note: "Writer font and text color commands reach empty selected cells."
  evaluated_sha: "b91533d45388e3260fa7a2e5fd9b5c96829fe946"
  blueprint_digest: "555468c0ca80facaabc46e9fdf60ea8dcddee53763e26b5c1228707aff597848"
  evidence_refs:
    - ".agentplane/tasks/202612220746-H1RFP2/README.md"
    - ".agentplane/tasks/202612220746-H1RFP2/quality/20261222-075357493-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220746-H1RFP2/quality/20261222-075357493-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220746-H1RFP2/quality/20261222-075357493-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220746-H1RFP2/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-mixed-formatting.spec.ts"
    - "apps/office/src/sw/source/uibase/wrtsh/native-table-cursor-rings.test.ts"
    - "apps/office/src/sw/source/uibase/shells/textsh1.ts"
  findings:
    - "Native and browser regressions pass for mixed rows, empty columns, typing, prior formatting and grouped undo."
commit:
  hash: "b91533d45388e3260fa7a2e5fd9b5c96829fe946"
  message: "🐛 H1RFP2 code: retain selected Writer font and color in empty table cells"
comments:
  -
    author: "CODER"
    body: "Start: compare formatting of selected empty Writer table cells with upstream."
  -
    author: "CODER"
    body: "Verified: 175 targeted tests, 17 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T07:46:34.091Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare formatting of selected empty Writer table cells with upstream."
  -
    type: "verify"
    at: "2026-12-22T07:53:56.997Z"
    author: "CODER"
    state: "ok"
    note: "Verified b91533d45 with 175 targeted Writer tests, 17 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T07:55:09.820Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 175 targeted tests, 17 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T07:55:09.820Z"
doc_updated_by: "CODER"
description: "Review connected Writer font family, height, foreground and highlight for empty and mixed selections against upstream, including subsequent typing and history."
sections:
  Summary: |-
    Align Writer font and color commands on empty selected cells

    Review connected Writer font family, height, foreground and highlight for empty and mixed selections against upstream, including subsequent typing and history.
  Scope: |-
    - In scope: Review connected Writer font family, height, foreground and highlight for empty and mixed selections against upstream, including subsequent typing and history.
    - Out of scope: unrelated refactors not required for "Align Writer font and color commands on empty selected cells".
  Plan: "Compare font, size, text color and highlight across empty and mixed Writer cells with native commands. Correct proven differences while preserving caret typing, ordinary selections and undo. Do not expand the UI or change dialogs or file workflows."
  Verify Steps: "Trace native font and color item application and state. Exercise focused Writer tests and Chrome for selected table cells, typing, history and existing controls. Check lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T07:53:56.997Z — VERIFY — ok

    By: CODER

    Note: Verified b91533d45 with 175 targeted Writer tests, 17 Chrome scenarios, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T07:53:56.326Z, excerpt_hash=sha256:74c6fcee95b3ab1285a8e71b40c8f519ea3a99a3fed938e4a9eb9f8c633ddb1b

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220746-H1RFP2/blueprint/resolved-snapshot.json
    - old_digest: 555468c0ca80facaabc46e9fdf60ea8dcddee53763e26b5c1228707aff597848
    - current_digest: 555468c0ca80facaabc46e9fdf60ea8dcddee53763e26b5c1228707aff597848
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220746-H1RFP2

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220746-H1RFP2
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
  Findings: "SwBaseShell::ExecTextCtrl passes items to SetAttrSet. SwEditShell includes selected table boxes with equal endpoints. Three native tests and three Chrome baselines lost the font, height or foreground in empty paragraphs. Highlight already used the correct path. Group empty paragraph attributes and existing text fragments in one action, retain text reset history, ignore unselected boundaries and skip redundant values. Verified empty and mixed columns, row typing after Undo and Redo. Removed temporary Chrome config."
id_source: "generated"
---
## Summary

Align Writer font and color commands on empty selected cells

Review connected Writer font family, height, foreground and highlight for empty and mixed selections against upstream, including subsequent typing and history.

## Scope

- In scope: Review connected Writer font family, height, foreground and highlight for empty and mixed selections against upstream, including subsequent typing and history.
- Out of scope: unrelated refactors not required for "Align Writer font and color commands on empty selected cells".

## Plan

Compare font, size, text color and highlight across empty and mixed Writer cells with native commands. Correct proven differences while preserving caret typing, ordinary selections and undo. Do not expand the UI or change dialogs or file workflows.

## Verify Steps

Trace native font and color item application and state. Exercise focused Writer tests and Chrome for selected table cells, typing, history and existing controls. Check lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T07:53:56.997Z — VERIFY — ok

By: CODER

Note: Verified b91533d45 with 175 targeted Writer tests, 17 Chrome scenarios, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T07:53:56.326Z, excerpt_hash=sha256:74c6fcee95b3ab1285a8e71b40c8f519ea3a99a3fed938e4a9eb9f8c633ddb1b

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220746-H1RFP2/blueprint/resolved-snapshot.json
- old_digest: 555468c0ca80facaabc46e9fdf60ea8dcddee53763e26b5c1228707aff597848
- current_digest: 555468c0ca80facaabc46e9fdf60ea8dcddee53763e26b5c1228707aff597848
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220746-H1RFP2

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220746-H1RFP2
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

SwBaseShell::ExecTextCtrl passes items to SetAttrSet. SwEditShell includes selected table boxes with equal endpoints. Three native tests and three Chrome baselines lost the font, height or foreground in empty paragraphs. Highlight already used the correct path. Group empty paragraph attributes and existing text fragments in one action, retain text reset history, ignore unselected boundaries and skip redundant values. Verified empty and mixed columns, row typing after Undo and Redo. Removed temporary Chrome config.
