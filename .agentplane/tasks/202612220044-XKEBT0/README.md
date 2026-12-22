---
id: "202612220044-XKEBT0"
title: "Match Writer comment action button and menu behavior"
result_summary: "Matched Writer annotation actions image, tooltip, focus and menu navigation."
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
  updated_at: "2026-12-22T00:44:37.293Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T00:49:20.213Z"
  updated_by: "CODER"
  note: "Verified 4ed2a2c28 with 33 focused tests and 2 Chrome scenarios, lint and typecheck."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T00:49:20.704Z"
  updated_by: "EVALUATOR"
  note: "Matched annotation button image and keyboard and pointer activation in the existing Writer menu."
  evaluated_sha: "4ed2a2c28f518a545968d0c62957027af6615b8c"
  blueprint_digest: "adb3c1cc38de6a570bcf07fb127ddd3b29efa31729fda3c1a5b0bb693af6cedd"
  evidence_refs:
    - ".agentplane/tasks/202612220044-XKEBT0/README.md"
    - ".agentplane/tasks/202612220044-XKEBT0/quality/20261222-004920704-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220044-XKEBT0/quality/20261222-004920704-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220044-XKEBT0/quality/20261222-004920704-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220044-XKEBT0/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-search.spec.ts"
    - "apps/office/src/sw/browser/presentation/WriterCommentsSidebar.test.tsx"
  findings:
    - "Escape returns to the trigger. Both Tab directions return to the note. Keyboard and release commands act on the correct annotation."
commit:
  hash: "4ed2a2c28f518a545968d0c62957027af6615b8c"
  message: "🐛 XKEBT0 code: match Writer annotation action button and menu input"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer annotation action image and popup keyboard behavior."
  -
    author: "CODER"
    body: "Verified: Verified Writer annotation button interactions in 33 tests and 2 Chrome cases, lint and typecheck."
events:
  -
    type: "status"
    at: "2026-12-22T00:44:37.650Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer annotation action image and popup keyboard behavior."
  -
    type: "verify"
    at: "2026-12-22T00:49:20.213Z"
    author: "CODER"
    state: "ok"
    note: "Verified 4ed2a2c28 with 33 focused tests and 2 Chrome scenarios, lint and typecheck."
  -
    type: "status"
    at: "2026-12-22T00:50:29.581Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified Writer annotation button interactions in 33 tests and 2 Chrome cases, lint and typecheck."
doc_version: 3
doc_updated_at: "2026-12-22T00:50:29.581Z"
doc_updated_by: "CODER"
description: "Compare the existing Writer annotation button painting, help, keyboard activation, traversal and focus to the native annotation window and menu."
sections:
  Summary: |-
    Match Writer comment action button and menu behavior

    Compare the existing Writer annotation button painting, help, keyboard activation, traversal and focus to the native annotation window and menu.
  Scope: |-
    - In scope: Compare the existing Writer annotation button painting, help, keyboard activation, traversal and focus to the native annotation window and menu.
    - Out of scope: unrelated refactors not required for "Match Writer comment action button and menu behavior".
  Plan: "Check Writer annotation action image and popup keyboard behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwAnnotationWin, SwPostItMgr and VCL MenuButton. Run targeted Writer comment unit tests and Chrome checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T00:49:20.213Z — VERIFY — ok

    By: CODER

    Note: Verified 4ed2a2c28 with 33 focused tests and 2 Chrome scenarios, lint and typecheck.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T00:49:19.522Z, excerpt_hash=sha256:3b3f8e91dea1e09d4b5dfbb54edc794642d492763847e72e5a41bcd4c5817360

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220044-XKEBT0/blueprint/resolved-snapshot.json
    - old_digest: adb3c1cc38de6a570bcf07fb127ddd3b29efa31729fda3c1a5b0bb693af6cedd
    - current_digest: adb3c1cc38de6a570bcf07fb127ddd3b29efa31729fda3c1a5b0bb693af6cedd
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220044-XKEBT0

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220044-XKEBT0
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
  Findings: "AnnotationWin2.cxx replaces the annotation.ui stock image with an author-colored 16 by 18 spin-down image plus four pixels around it. Matched PostItMgr luminance for the light document using shared native author colors. Updated the accessible Actions name and description from sw/inc/strings.hrc. MenuButton.cxx opens on press, Alt+Down, Enter and Space. AnnotationMenuButton.cxx returns Tab to the note. Reused menu-popup-navigation for item focus and matched MenuFloatingWindow release selection and Escape. npm run test:writer -- WriterCommentsSidebar.test WriterCommentFormatAll.test WriterCommentReply.test WriterCommentDeletion.test --maxWorkers=1 passed 33 tests. Vite build and Chrome writer-search.spec filtered to inserts a comment and annotation menu passed both scenarios including focus, hover, press, keyboard navigation, drag release, replies, resolution, undo and deletion. Temporary configuration removed. Scoped Prettier, ESLint, typecheck and whitespace validation passed."
id_source: "generated"
---
## Summary

Match Writer comment action button and menu behavior

Compare the existing Writer annotation button painting, help, keyboard activation, traversal and focus to the native annotation window and menu.

## Scope

- In scope: Compare the existing Writer annotation button painting, help, keyboard activation, traversal and focus to the native annotation window and menu.
- Out of scope: unrelated refactors not required for "Match Writer comment action button and menu behavior".

## Plan

Check Writer annotation action image and popup keyboard behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwAnnotationWin, SwPostItMgr and VCL MenuButton. Run targeted Writer comment unit tests and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T00:49:20.213Z — VERIFY — ok

By: CODER

Note: Verified 4ed2a2c28 with 33 focused tests and 2 Chrome scenarios, lint and typecheck.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T00:49:19.522Z, excerpt_hash=sha256:3b3f8e91dea1e09d4b5dfbb54edc794642d492763847e72e5a41bcd4c5817360

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220044-XKEBT0/blueprint/resolved-snapshot.json
- old_digest: adb3c1cc38de6a570bcf07fb127ddd3b29efa31729fda3c1a5b0bb693af6cedd
- current_digest: adb3c1cc38de6a570bcf07fb127ddd3b29efa31729fda3c1a5b0bb693af6cedd
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220044-XKEBT0

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220044-XKEBT0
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

AnnotationWin2.cxx replaces the annotation.ui stock image with an author-colored 16 by 18 spin-down image plus four pixels around it. Matched PostItMgr luminance for the light document using shared native author colors. Updated the accessible Actions name and description from sw/inc/strings.hrc. MenuButton.cxx opens on press, Alt+Down, Enter and Space. AnnotationMenuButton.cxx returns Tab to the note. Reused menu-popup-navigation for item focus and matched MenuFloatingWindow release selection and Escape. npm run test:writer -- WriterCommentsSidebar.test WriterCommentFormatAll.test WriterCommentReply.test WriterCommentDeletion.test --maxWorkers=1 passed 33 tests. Vite build and Chrome writer-search.spec filtered to inserts a comment and annotation menu passed both scenarios including focus, hover, press, keyboard navigation, drag release, replies, resolution, undo and deletion. Temporary configuration removed. Scoped Prettier, ESLint, typecheck and whitespace validation passed.
