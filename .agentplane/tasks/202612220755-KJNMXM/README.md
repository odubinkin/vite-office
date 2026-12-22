---
id: "202612220755-KJNMXM"
title: "Align Writer font controls on mixed selections"
result_summary: "Aligned Writer font fields for mixed text and table selections."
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
  updated_at: "2026-12-22T07:55:41.051Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T08:06:16.577Z"
  updated_by: "CODER"
  note: "Verified f8ac02ec0 with 176 targeted Writer tests, 23 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T08:06:17.080Z"
  updated_by: "EVALUATOR"
  note: "Writer fields now reflect uniform and mixed font values across selected text and cells."
  evaluated_sha: "f8ac02ec0d777f1585dc40604d82613a6b754049"
  blueprint_digest: "8470bf58495f7531b7cf8040ff0ace947933c2757200762f27db2a78cbd14a81"
  evidence_refs:
    - ".agentplane/tasks/202612220755-KJNMXM/README.md"
    - ".agentplane/tasks/202612220755-KJNMXM/quality/20261222-080617080-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220755-KJNMXM/quality/20261222-080617080-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220755-KJNMXM/quality/20261222-080617080-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220755-KJNMXM/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-mixed-formatting.spec.ts"
    - "apps/office/e2e/writer-font-name-focus.spec.ts"
    - "apps/office/src/sw/source/uibase/wrtsh/native-font-selection.test.ts"
  findings:
    - "All four mixed selection Chrome failures fixed. Narrow focus expectation follows VCL clipping."
commit:
  hash: "f8ac02ec0d777f1585dc40604d82613a6b754049"
  message: "🐛 KJNMXM code: reflect mixed Writer font selections in toolbar and sidebar"
comments:
  -
    author: "CODER"
    body: "Start: trace Writer selection font state and native field updates."
  -
    author: "CODER"
    body: "Verified: 176 targeted tests, 23 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T07:55:41.411Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace Writer selection font state and native field updates."
  -
    type: "verify"
    at: "2026-12-22T08:06:16.577Z"
    author: "CODER"
    state: "ok"
    note: "Verified f8ac02ec0 with 176 targeted Writer tests, 23 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T08:07:27.673Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 176 targeted tests, 23 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T08:07:27.674Z"
doc_updated_by: "CODER"
description: "Compare existing font name and height state in Writer toolbar and sidebar with upstream for mixed text, cells, history and caret transitions."
sections:
  Summary: |-
    Align Writer font controls on mixed selections

    Compare existing font name and height state in Writer toolbar and sidebar with upstream for mixed text, cells, history and caret transitions.
  Scope: |-
    - In scope: Compare existing font name and height state in Writer toolbar and sidebar with upstream for mixed text, cells, history and caret transitions.
    - Out of scope: unrelated refactors not required for "Align Writer font controls on mixed selections".
  Plan: "Compare Writer toolbar and sidebar font fields with native mixed and uniform state. Reproduce and fix connected control mismatches. Preserve other commands, dialog and file behavior."
  Verify Steps: "Trace upstream font name and height state through Writer shell and controls. Exercise focused command tests and Chrome for mixed text and table selections, history and caret. Check scoped lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T08:06:16.577Z — VERIFY — ok

    By: CODER

    Note: Verified f8ac02ec0 with 176 targeted Writer tests, 23 Chrome scenarios, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T08:06:15.915Z, excerpt_hash=sha256:3c16af6f6123070bd79f31814f97ee97536046f925f3b13fa06267999f02ccf1

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220755-KJNMXM/blueprint/resolved-snapshot.json
    - old_digest: 8470bf58495f7531b7cf8040ff0ace947933c2757200762f27db2a78cbd14a81
    - current_digest: 8470bf58495f7531b7cf8040ff0ace947933c2757200762f27db2a78cbd14a81
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220755-KJNMXM

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220755-KJNMXM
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
  Findings: "SwBaseShell::GetTextFontCtrlState reads uniform script items. Native font widgets clear unavailable values. Four Chrome baselines showed a single value for mixed selections. Read the active script set for the whole selection, preserving the other field. Checked both directions in Latin and Asian text, empty cells, toolbar, sidebar and history. At width 390 the old focus assertion depended on scroll position. ToolBox::ImplChangeHighlightUpDn selects More for a clipped item. Checked menu access and backward Tab plus direct wide navigation. Temporary Chrome configuration removed."
id_source: "generated"
---
## Summary

Align Writer font controls on mixed selections

Compare existing font name and height state in Writer toolbar and sidebar with upstream for mixed text, cells, history and caret transitions.

## Scope

- In scope: Compare existing font name and height state in Writer toolbar and sidebar with upstream for mixed text, cells, history and caret transitions.
- Out of scope: unrelated refactors not required for "Align Writer font controls on mixed selections".

## Plan

Compare Writer toolbar and sidebar font fields with native mixed and uniform state. Reproduce and fix connected control mismatches. Preserve other commands, dialog and file behavior.

## Verify Steps

Trace upstream font name and height state through Writer shell and controls. Exercise focused command tests and Chrome for mixed text and table selections, history and caret. Check scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T08:06:16.577Z — VERIFY — ok

By: CODER

Note: Verified f8ac02ec0 with 176 targeted Writer tests, 23 Chrome scenarios, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T08:06:15.915Z, excerpt_hash=sha256:3c16af6f6123070bd79f31814f97ee97536046f925f3b13fa06267999f02ccf1

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220755-KJNMXM/blueprint/resolved-snapshot.json
- old_digest: 8470bf58495f7531b7cf8040ff0ace947933c2757200762f27db2a78cbd14a81
- current_digest: 8470bf58495f7531b7cf8040ff0ace947933c2757200762f27db2a78cbd14a81
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220755-KJNMXM

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220755-KJNMXM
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

SwBaseShell::GetTextFontCtrlState reads uniform script items. Native font widgets clear unavailable values. Four Chrome baselines showed a single value for mixed selections. Read the active script set for the whole selection, preserving the other field. Checked both directions in Latin and Asian text, empty cells, toolbar, sidebar and history. At width 390 the old focus assertion depended on scroll position. ToolBox::ImplChangeHighlightUpDn selects More for a clipped item. Checked menu access and backward Tab plus direct wide navigation. Temporary Chrome configuration removed.
