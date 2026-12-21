---
id: "202612211247-8JK2AA"
title: "Align Writer drag selection following repeated clicks"
result_summary: "Aligned Writer drag extension with word and sentence boundaries"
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
  updated_at: "2026-12-21T12:47:27.292Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T12:52:15.575Z"
  updated_by: "CODER"
  note: "Verified 7a5aca94d with 27 focused unit tests and 14 targeted Chrome checks plus build, typecheck, lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T12:52:16.158Z"
  updated_by: "EVALUATOR"
  note: "Writer extends double and triple click ranges by whole words and sentences across paragraphs in body and cells."
  evaluated_sha: "7a5aca94da33953f62097145a88f1290616a4691"
  blueprint_digest: "6e94c61e96487f804ee8321640aca1f36c920108aa4212c7860451c11a235eab"
  evidence_refs:
    - ".agentplane/tasks/202612211247-8JK2AA/README.md"
    - ".agentplane/tasks/202612211247-8JK2AA/quality/20261221-125216158-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211247-8JK2AA/quality/20261221-125216158-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211247-8JK2AA/quality/20261221-125216158-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211247-8JK2AA/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-repeated-click.spec.ts"
    - "apps/office/src/sw/browser/editor/writer-geometry.test.ts"
  findings:
    - "Backward selection keeps the far edge of the initial unit and mouse release ends tracking."
commit:
  hash: "7a5aca94da33953f62097145a88f1290616a4691"
  message: "🐛 8JK2AA code: extend Writer drags by whole words and sentences"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer drag extension after repeated clicks."
  -
    author: "CODER"
    body: "Verified: targeted Writer selection, table and pointer tests passed alongside static checks."
events:
  -
    type: "status"
    at: "2026-12-21T12:47:27.675Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer drag extension after repeated clicks."
  -
    type: "verify"
    at: "2026-12-21T12:52:15.575Z"
    author: "CODER"
    state: "ok"
    note: "Verified 7a5aca94d with 27 focused unit tests and 14 targeted Chrome checks plus build, typecheck, lint and whitespace."
  -
    type: "status"
    at: "2026-12-21T12:53:41.537Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: targeted Writer selection, table and pointer tests passed alongside static checks."
doc_version: 3
doc_updated_at: "2026-12-21T12:53:41.538Z"
doc_updated_by: "CODER"
description: "Compare changes in selected word and sentence ranges on drag in existing Writer text and table surfaces against SwWrtShell. Fix confirmed discrepancies and check selection direction and release."
sections:
  Summary: |-
    Align Writer drag selection following repeated clicks

    Compare changes in selected word and sentence ranges on drag in existing Writer text and table surfaces against SwWrtShell. Fix confirmed discrepancies and check selection direction and release.
  Scope: |-
    - In scope: Compare changes in selected word and sentence ranges on drag in existing Writer text and table surfaces against SwWrtShell. Fix confirmed discrepancies and check selection direction and release.
    - Out of scope: unrelated refactors not required for "Align Writer drag selection following repeated clicks".
  Plan: "Check text dragging after multiple clicks in body and table text against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer native drag selection. Run targeted Writer geometry and browser selection tests. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T12:52:15.575Z — VERIFY — ok

    By: CODER

    Note: Verified 7a5aca94d with 27 focused unit tests and 14 targeted Chrome checks plus build, typecheck, lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T12:52:14.613Z, excerpt_hash=sha256:39065af6c3c46a4e593ffff45110bfc6d0e796121fa09def2a532b7f4cf8350b

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211247-8JK2AA/blueprint/resolved-snapshot.json
    - old_digest: 6e94c61e96487f804ee8321640aca1f36c920108aa4212c7860451c11a235eab
    - current_digest: 6e94c61e96487f804ee8321640aca1f36c920108aa4212c7860451c11a235eab
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211247-8JK2AA

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211247-8JK2AA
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
  Findings: "Native sw/source/uibase/wrtsh/select.cxx BeginDrag dispatches to ExtSelWrd and ExtSelLn. Chrome originally cut both boundary words and failed to extend a triple-click range. The selection now retains the original unit when reversing. Ran npm run test:writer -- writer-geometry.test.ts writer-selection.test.ts WriterPlainTextEditor.test.tsx --maxWorkers=2 (27 passed), vite build and Playwright writer-repeated-click writer-native-table-mouse writer-table-navigation (14 passed with local Chrome config removed), npm run typecheck, scoped ESLint and git diff --cached --check."
id_source: "generated"
---
## Summary

Align Writer drag selection following repeated clicks

Compare changes in selected word and sentence ranges on drag in existing Writer text and table surfaces against SwWrtShell. Fix confirmed discrepancies and check selection direction and release.

## Scope

- In scope: Compare changes in selected word and sentence ranges on drag in existing Writer text and table surfaces against SwWrtShell. Fix confirmed discrepancies and check selection direction and release.
- Out of scope: unrelated refactors not required for "Align Writer drag selection following repeated clicks".

## Plan

Check text dragging after multiple clicks in body and table text against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer native drag selection. Run targeted Writer geometry and browser selection tests. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T12:52:15.575Z — VERIFY — ok

By: CODER

Note: Verified 7a5aca94d with 27 focused unit tests and 14 targeted Chrome checks plus build, typecheck, lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T12:52:14.613Z, excerpt_hash=sha256:39065af6c3c46a4e593ffff45110bfc6d0e796121fa09def2a532b7f4cf8350b

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211247-8JK2AA/blueprint/resolved-snapshot.json
- old_digest: 6e94c61e96487f804ee8321640aca1f36c920108aa4212c7860451c11a235eab
- current_digest: 6e94c61e96487f804ee8321640aca1f36c920108aa4212c7860451c11a235eab
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211247-8JK2AA

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211247-8JK2AA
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

Native sw/source/uibase/wrtsh/select.cxx BeginDrag dispatches to ExtSelWrd and ExtSelLn. Chrome originally cut both boundary words and failed to extend a triple-click range. The selection now retains the original unit when reversing. Ran npm run test:writer -- writer-geometry.test.ts writer-selection.test.ts WriterPlainTextEditor.test.tsx --maxWorkers=2 (27 passed), vite build and Playwright writer-repeated-click writer-native-table-mouse writer-table-navigation (14 passed with local Chrome config removed), npm run typecheck, scoped ESLint and git diff --cached --check.
