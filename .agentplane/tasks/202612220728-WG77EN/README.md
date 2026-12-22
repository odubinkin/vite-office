---
id: "202612220728-WG77EN"
title: "Match Writer character formatting inside words"
result_summary: "Aligned Writer formatting at the word or hyperlink under the caret."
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
  updated_at: "2026-12-22T07:28:12.228Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T07:35:08.551Z"
  updated_by: "CODER"
  note: "Verified ab3b4ca2f with 91 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T07:35:09.049Z"
  updated_by: "EVALUATOR"
  note: "Writer formats the enclosing word or link without selecting it."
  evaluated_sha: "ab3b4ca2f55d0332acdcd60e290c566680c301b7"
  blueprint_digest: "5ee715c6481ef8c657a51958fea58e6094ad82de24c8b16e41478ef2a7fc1c3f"
  evidence_refs:
    - ".agentplane/tasks/202612220728-WG77EN/README.md"
    - ".agentplane/tasks/202612220728-WG77EN/quality/20261222-073509049-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220728-WG77EN/quality/20261222-073509049-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220728-WG77EN/quality/20261222-073509049-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220728-WG77EN/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-viewport.spec.ts"
    - "apps/office/src/sw/source/uibase/shells/textsh1.test.ts"
    - "apps/office/src/sw/source/core/edit/edatmisc.ts"
  findings:
    - "Native and Chrome regressions pass through Undo and Redo and preserve boundary typing."
commit:
  hash: "ab3b4ca2f55d0332acdcd60e290c566680c301b7"
  message: "🐛 WG77EN code: format the word or hyperlink under the Writer caret"
comments:
  -
    author: "CODER"
    body: "Start: compare Writer character commands at word boundaries with pinned implementation."
  -
    author: "CODER"
    body: "Verified: 91 targeted tests, 14 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T07:28:12.590Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Writer character commands at word boundaries with pinned implementation."
  -
    type: "verify"
    at: "2026-12-22T07:35:08.551Z"
    author: "CODER"
    state: "ok"
    note: "Verified ab3b4ca2f with 91 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T07:36:20.423Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 91 targeted tests, 14 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T07:36:20.424Z"
doc_updated_by: "CODER"
description: "Audit the existing Writer character commands at collapsed word positions in text and tables against upstream, including undo and pending input."
sections:
  Summary: |-
    Match Writer character formatting inside words

    Audit the existing Writer character commands at collapsed word positions in text and tables against upstream, including undo and pending input.
  Scope: |-
    - In scope: Audit the existing Writer character commands at collapsed word positions in text and tables against upstream, including undo and pending input.
    - Out of scope: unrelated refactors not required for "Match Writer character formatting inside words".
  Plan: "Compare character formatting on collapsed words with pinned Writer. Correct confirmed differences in existing commands, preserve cursor, history, edge typing and explicit ranges. Exclude dialog and file changes."
  Verify Steps: "Trace native word boundary handling and command routing. Run targeted character, word and history tests, Chrome body and table checks, scoped lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T07:35:08.551Z — VERIFY — ok

    By: CODER

    Note: Verified ab3b4ca2f with 91 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T07:35:07.900Z, excerpt_hash=sha256:03f7f3d946650f92ef71cc48236ed87cc7296ee072f1bc058b25e8f2158f7928

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220728-WG77EN/blueprint/resolved-snapshot.json
    - old_digest: 5ee715c6481ef8c657a51958fea58e6094ad82de24c8b16e41478ef2a7fc1c3f
    - current_digest: 5ee715c6481ef8c657a51958fea58e6094ad82de24c8b16e41478ef2a7fc1c3f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220728-WG77EN

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220728-WG77EN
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
  Findings: "Pinned DocumentContentOperationsManager.cxx lcl_InsAttr uses the enclosing nonempty URL or strict ANY_WORD interior without changing the original PaM. Four native tests and two Chrome baselines left the word unchanged. Shared the named character range resolver with SetAttrSet and routed unmarked toolbar requests through it. SwWrtShell::Do ends an action even for a collapsed caret. Two additional Chrome baselines left the word offscreen on Undo. Track SwUndoAttr replay for reveal. Verified pending boundary input, Cyrillic, link precedence, independent font and color history, table and body selection and typing. Removed temporary Chrome config."
id_source: "generated"
---
## Summary

Match Writer character formatting inside words

Audit the existing Writer character commands at collapsed word positions in text and tables against upstream, including undo and pending input.

## Scope

- In scope: Audit the existing Writer character commands at collapsed word positions in text and tables against upstream, including undo and pending input.
- Out of scope: unrelated refactors not required for "Match Writer character formatting inside words".

## Plan

Compare character formatting on collapsed words with pinned Writer. Correct confirmed differences in existing commands, preserve cursor, history, edge typing and explicit ranges. Exclude dialog and file changes.

## Verify Steps

Trace native word boundary handling and command routing. Run targeted character, word and history tests, Chrome body and table checks, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T07:35:08.551Z — VERIFY — ok

By: CODER

Note: Verified ab3b4ca2f with 91 targeted Writer tests, 14 Chrome scenarios, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T07:35:07.900Z, excerpt_hash=sha256:03f7f3d946650f92ef71cc48236ed87cc7296ee072f1bc058b25e8f2158f7928

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220728-WG77EN/blueprint/resolved-snapshot.json
- old_digest: 5ee715c6481ef8c657a51958fea58e6094ad82de24c8b16e41478ef2a7fc1c3f
- current_digest: 5ee715c6481ef8c657a51958fea58e6094ad82de24c8b16e41478ef2a7fc1c3f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220728-WG77EN

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220728-WG77EN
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

Pinned DocumentContentOperationsManager.cxx lcl_InsAttr uses the enclosing nonempty URL or strict ANY_WORD interior without changing the original PaM. Four native tests and two Chrome baselines left the word unchanged. Shared the named character range resolver with SetAttrSet and routed unmarked toolbar requests through it. SwWrtShell::Do ends an action even for a collapsed caret. Two additional Chrome baselines left the word offscreen on Undo. Track SwUndoAttr replay for reveal. Verified pending boundary input, Cyrillic, link precedence, independent font and color history, table and body selection and typing. Removed temporary Chrome config.
