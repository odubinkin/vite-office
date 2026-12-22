---
id: "202612220736-B755BC"
title: "Align Writer mixed selection character toggles"
result_summary: "Aligned Writer character toggles for mixed text and table selections."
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
  updated_at: "2026-12-22T07:36:50.479Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T07:44:51.791Z"
  updated_by: "CODER"
  note: "Verified 70897cdbf with 178 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T07:44:52.286Z"
  updated_by: "EVALUATOR"
  note: "One formatting decision now applies to mixed Writer selections and empty selected cells."
  evaluated_sha: "70897cdbf3a7cddb85ee6706b3b2b42bc67fec68"
  blueprint_digest: "a3f0057eab2b69a8a18bf3eee400257d42324d00583f38c1bd7660d2454f021b"
  evidence_refs:
    - ".agentplane/tasks/202612220736-B755BC/README.md"
    - ".agentplane/tasks/202612220736-B755BC/quality/20261222-074452286-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220736-B755BC/quality/20261222-074452286-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220736-B755BC/quality/20261222-074452286-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220736-B755BC/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-mixed-formatting.spec.ts"
    - "apps/office/src/sw/source/uibase/shells/textsh1.test.ts"
    - "apps/office/src/sw/source/uibase/wrtsh/native-table-cursor-rings.test.ts"
  findings:
    - "Mixed toggles and history pass for bold, italic and underline. Chrome confirms first typed character formatting and repeated headlines."
commit:
  hash: "70897cdbf3a7cddb85ee6706b3b2b42bc67fec68"
  message: "🐛 B755BC code: apply one character toggle across mixed Writer selections"
comments:
  -
    author: "CODER"
    body: "Start: compare mixed selection character formatting and history with upstream."
  -
    author: "CODER"
    body: "Verified: 178 targeted tests, 12 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T07:36:50.836Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare mixed selection character formatting and history with upstream."
  -
    type: "verify"
    at: "2026-12-22T07:44:51.791Z"
    author: "CODER"
    state: "ok"
    note: "Verified 70897cdbf with 178 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T07:46:02.782Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 178 targeted tests, 12 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T07:46:02.783Z"
doc_updated_by: "CODER"
description: "Compare existing Writer formatting toolbar and shortcuts across mixed paragraphs and table cells with upstream. Correct action and state mismatches and check history."
sections:
  Summary: |-
    Align Writer mixed selection character toggles

    Compare existing Writer formatting toolbar and shortcuts across mixed paragraphs and table cells with upstream. Correct action and state mismatches and check history.
  Scope: |-
    - In scope: Compare existing Writer formatting toolbar and shortcuts across mixed paragraphs and table cells with upstream. Correct action and state mismatches and check history.
    - Out of scope: unrelated refactors not required for "Align Writer mixed selection character toggles".
  Plan: "Compare mixed-state toggle resolution with native commands. Reproduce mismatches with marked text and table selections and fix existing commands including undo and redo. Preserve caret behavior, dialogs and file actions."
  Verify Steps: "Trace native character requests for mixed states, verify paragraphs and table selections through focused Writer tests, Chrome, scoped lint, typecheck and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T07:44:51.791Z — VERIFY — ok

    By: CODER

    Note: Verified 70897cdbf with 178 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T07:44:51.122Z, excerpt_hash=sha256:5068b3404b5ad004cbf65c096b95a8e5987633f046a28ba081ca48c8153a629d

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220736-B755BC/blueprint/resolved-snapshot.json
    - old_digest: a3f0057eab2b69a8a18bf3eee400257d42324d00583f38c1bd7660d2454f021b
    - current_digest: a3f0057eab2b69a8a18bf3eee400257d42324d00583f38c1bd7660d2454f021b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220736-B755BC

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220736-B755BC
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
  Findings: "SfxBindings in bindings.cxx resolves INVALID toggles to true. SwBaseShell::ExecTextCtrl passes one set to SwEditShell::SetAttrSet. The browser used to invert each paragraph independently. Three unit cases and Chrome body and table selections lost existing formatting. GetPaMAttr also visits empty text nodes. A native empty column appeared mixed, and Chrome reported a partially bold row as entirely bold. Share marked ranges for state and application, preserving pending typing and grouped undo. Removed temporary Chrome config."
id_source: "generated"
---
## Summary

Align Writer mixed selection character toggles

Compare existing Writer formatting toolbar and shortcuts across mixed paragraphs and table cells with upstream. Correct action and state mismatches and check history.

## Scope

- In scope: Compare existing Writer formatting toolbar and shortcuts across mixed paragraphs and table cells with upstream. Correct action and state mismatches and check history.
- Out of scope: unrelated refactors not required for "Align Writer mixed selection character toggles".

## Plan

Compare mixed-state toggle resolution with native commands. Reproduce mismatches with marked text and table selections and fix existing commands including undo and redo. Preserve caret behavior, dialogs and file actions.

## Verify Steps

Trace native character requests for mixed states, verify paragraphs and table selections through focused Writer tests, Chrome, scoped lint, typecheck and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T07:44:51.791Z — VERIFY — ok

By: CODER

Note: Verified 70897cdbf with 178 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T07:44:51.122Z, excerpt_hash=sha256:5068b3404b5ad004cbf65c096b95a8e5987633f046a28ba081ca48c8153a629d

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220736-B755BC/blueprint/resolved-snapshot.json
- old_digest: a3f0057eab2b69a8a18bf3eee400257d42324d00583f38c1bd7660d2454f021b
- current_digest: a3f0057eab2b69a8a18bf3eee400257d42324d00583f38c1bd7660d2454f021b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220736-B755BC

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220736-B755BC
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

SfxBindings in bindings.cxx resolves INVALID toggles to true. SwBaseShell::ExecTextCtrl passes one set to SwEditShell::SetAttrSet. The browser used to invert each paragraph independently. Three unit cases and Chrome body and table selections lost existing formatting. GetPaMAttr also visits empty text nodes. A native empty column appeared mixed, and Chrome reported a partially bold row as entirely bold. Share marked ranges for state and application, preserving pending typing and grouped undo. Removed temporary Chrome config.
