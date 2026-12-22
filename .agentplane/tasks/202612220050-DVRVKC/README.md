---
id: "202612220050-DVRVKC"
title: "Match Writer comment protection and tracked deletion behavior"
result_summary: "Aligned Writer note editing and menu actions with protected and deleted anchors."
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
  updated_at: "2026-12-22T00:50:53.615Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T00:55:33.104Z"
  updated_by: "CODER"
  note: "Verified ba963a30d with 34 focused Writer tests and 3 Chrome cases including undo and retyping, scoped lint, build and typecheck."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T00:55:33.598Z"
  updated_by: "EVALUATOR"
  note: "Protected comments respect field anchor state and retain resolution."
  evaluated_sha: "ba963a30d6c65c4d5690cf18186390a3669bf745"
  blueprint_digest: "0497514ce5236de6a6d1b55138aa5b696aabf1aa8fddb3831afbfd113acf67bd"
  evidence_refs:
    - ".agentplane/tasks/202612220050-DVRVKC/README.md"
    - ".agentplane/tasks/202612220050-DVRVKC/quality/20261222-005533598-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220050-DVRVKC/quality/20261222-005533598-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220050-DVRVKC/quality/20261222-005533598-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220050-DVRVKC/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-native-table-tab.spec.ts"
    - "apps/office/src/sw/browser/presentation/WriterCommentsSidebar.test.tsx"
  findings:
    - "Undo unlocks the same mounted note. A displayed deletion blocks reply and delete."
commit:
  hash: "ba963a30d6c65c4d5690cf18186390a3669bf745"
  message: "🐛 DVRVKC code: respect Writer comment anchor protection in editing and menus"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer annotation editing and menu protection in locked and deleted text."
  -
    author: "CODER"
    body: "Verified: Verified 34 focused Writer cases, three Chrome workflows, typecheck, scoped lint and build."
events:
  -
    type: "status"
    at: "2026-12-22T00:50:53.976Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer annotation editing and menu protection in locked and deleted text."
  -
    type: "verify"
    at: "2026-12-22T00:55:33.104Z"
    author: "CODER"
    state: "ok"
    note: "Verified ba963a30d with 34 focused Writer tests and 3 Chrome cases including undo and retyping, scoped lint, build and typecheck."
  -
    type: "status"
    at: "2026-12-22T00:56:42.668Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified 34 focused Writer cases, three Chrome workflows, typecheck, scoped lint and build."
doc_version: 3
doc_updated_at: "2026-12-22T00:56:42.669Z"
doc_updated_by: "CODER"
description: "Audit existing annotation menu and editing paths when an anchor is protected or its deletion is tracked. Align connected controls and input with Writer."
sections:
  Summary: |-
    Match Writer comment protection and tracked deletion behavior

    Audit existing annotation menu and editing paths when an anchor is protected or its deletion is tracked. Align connected controls and input with Writer.
  Scope: |-
    - In scope: Audit existing annotation menu and editing paths when an anchor is protected or its deletion is tracked. Align connected controls and input with Writer.
    - Out of scope: unrelated refactors not required for "Match Writer comment protection and tracked deletion behavior".
  Plan: "Check Writer annotation editing and menu protection in locked and deleted text against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwAnnotationWin, SwFormatField and SwPostItHelper protection and deletion status. Run targeted Writer annotation and protected table unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T00:55:33.104Z — VERIFY — ok

    By: CODER

    Note: Verified ba963a30d with 34 focused Writer tests and 3 Chrome cases including undo and retyping, scoped lint, build and typecheck.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T00:55:32.506Z, excerpt_hash=sha256:cf0c3fcc1c3b17e98e7f08391ddd884484490494bb2aeb60b4e88962e0006577

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220050-DVRVKC/blueprint/resolved-snapshot.json
    - old_digest: 0497514ce5236de6a6d1b55138aa5b696aabf1aa8fddb3831afbfd113acf67bd
    - current_digest: 0497514ce5236de6a6d1b55138aa5b696aabf1aa8fddb3831afbfd113acf67bd
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220050-DVRVKC

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220050-DVRVKC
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
  Findings: "SwAnnotationWin::IsReadOnlyOrProtected, AnnotationMenuButton.cxx and postithelper.cxx use the field anchor. The UI previously consulted only document read-only state. ba963a30d now checks protected owners and displayed delete ranges, preserving resolution and thread actions. The comment helper bookmark exception for ChangesInMargin has no represented equivalent. In apps/office ran npm run test:writer -- WriterCommentsSidebar.test WriterCommentFormatAll.test WriterCommentReply.test WriterCommentDeletion.test --maxWorkers=1 (34 passed), npm run typecheck, vite build and scoped ESLint. Playwright writer-search.spec writer-native-table-tab.spec -g 'inserts a comment|annotation menu|protected comment' --workers=1 passed all 3 using temporary Chrome channel config (removed)."
id_source: "generated"
---
## Summary

Match Writer comment protection and tracked deletion behavior

Audit existing annotation menu and editing paths when an anchor is protected or its deletion is tracked. Align connected controls and input with Writer.

## Scope

- In scope: Audit existing annotation menu and editing paths when an anchor is protected or its deletion is tracked. Align connected controls and input with Writer.
- Out of scope: unrelated refactors not required for "Match Writer comment protection and tracked deletion behavior".

## Plan

Check Writer annotation editing and menu protection in locked and deleted text against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwAnnotationWin, SwFormatField and SwPostItHelper protection and deletion status. Run targeted Writer annotation and protected table unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T00:55:33.104Z — VERIFY — ok

By: CODER

Note: Verified ba963a30d with 34 focused Writer tests and 3 Chrome cases including undo and retyping, scoped lint, build and typecheck.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T00:55:32.506Z, excerpt_hash=sha256:cf0c3fcc1c3b17e98e7f08391ddd884484490494bb2aeb60b4e88962e0006577

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220050-DVRVKC/blueprint/resolved-snapshot.json
- old_digest: 0497514ce5236de6a6d1b55138aa5b696aabf1aa8fddb3831afbfd113acf67bd
- current_digest: 0497514ce5236de6a6d1b55138aa5b696aabf1aa8fddb3831afbfd113acf67bd
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220050-DVRVKC

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220050-DVRVKC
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

SwAnnotationWin::IsReadOnlyOrProtected, AnnotationMenuButton.cxx and postithelper.cxx use the field anchor. The UI previously consulted only document read-only state. ba963a30d now checks protected owners and displayed delete ranges, preserving resolution and thread actions. The comment helper bookmark exception for ChangesInMargin has no represented equivalent. In apps/office ran npm run test:writer -- WriterCommentsSidebar.test WriterCommentFormatAll.test WriterCommentReply.test WriterCommentDeletion.test --maxWorkers=1 (34 passed), npm run typecheck, vite build and scoped ESLint. Playwright writer-search.spec writer-native-table-tab.spec -g 'inserts a comment|annotation menu|protected comment' --workers=1 passed all 3 using temporary Chrome channel config (removed).
