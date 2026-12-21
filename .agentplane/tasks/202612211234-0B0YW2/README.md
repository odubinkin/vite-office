---
id: "202612211234-0B0YW2"
title: "Audit Writer viewport ownership during edits and manual scrolling"
result_summary: "Aligned Writer navigation with native active line scrolling"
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
  updated_at: "2026-12-21T12:34:57.717Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T12:40:34.062Z"
  updated_by: "CODER"
  note: "Verified 04758e342 with 21 unit and 17 browser checks plus build, typecheck, scoped lint and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T12:40:34.781Z"
  updated_by: "EVALUATOR"
  note: "Focused Writer checks pass and both formerly clipped Navigator destinations remain visible."
  evaluated_sha: "04758e342809a88800235db944f0b179130cc680"
  blueprint_digest: "c7db41b07104f4c8753e722c43999eccea183e9a17e09a112c9ef6485070770c"
  evidence_refs:
    - ".agentplane/tasks/202612211234-0B0YW2/README.md"
    - ".agentplane/tasks/202612211234-0B0YW2/quality/20261221-124034781-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211234-0B0YW2/quality/20261221-124034781-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211234-0B0YW2/quality/20261221-124034781-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211234-0B0YW2/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-viewport.spec.ts"
    - "apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts"
  findings:
    - "Navigation and page visibility now use the same caret rectangle including empty paragraphs."
commit:
  hash: "04758e342809a88800235db944f0b179130cc680"
  message: "🐛 0B0YW2 code: reveal Writer navigation targets at the active line"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer viewport ownership during editing and manual scroll."
  -
    author: "CODER"
    body: "Verified: Writer caret, table and Navigator targeted regression checks passed."
events:
  -
    type: "status"
    at: "2026-12-21T12:34:58.099Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer viewport ownership during editing and manual scroll."
  -
    type: "verify"
    at: "2026-12-21T12:40:34.062Z"
    author: "CODER"
    state: "ok"
    note: "Verified 04758e342 with 21 unit and 17 browser checks plus build, typecheck, scoped lint and whitespace checks."
  -
    type: "status"
    at: "2026-12-21T12:41:46.926Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer caret, table and Navigator targeted regression checks passed."
doc_version: 3
doc_updated_at: "2026-12-21T12:41:46.927Z"
doc_updated_by: "CODER"
description: "Revisit connected Writer body and table viewport behavior after manual scrolling, formatting and selection changes. Compare native scrolling decisions and fix verified mismatches without changing file or dialog behavior."
sections:
  Summary: |-
    Audit Writer viewport ownership during edits and manual scrolling

    Revisit connected Writer body and table viewport behavior after manual scrolling, formatting and selection changes. Compare native scrolling decisions and fix verified mismatches without changing file or dialog behavior.
  Scope: |-
    - In scope: Revisit connected Writer body and table viewport behavior after manual scrolling, formatting and selection changes. Compare native scrolling decisions and fix verified mismatches without changing file or dialog behavior.
    - Out of scope: unrelated refactors not required for "Audit Writer viewport ownership during edits and manual scrolling".
  Plan: "Check manual scrolling, formatting and cursor reveal in long documents and tables against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer view scrolling and caret visibility. Run targeted Writer unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T12:40:34.062Z — VERIFY — ok

    By: CODER

    Note: Verified 04758e342 with 21 unit and 17 browser checks plus build, typecheck, scoped lint and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T12:40:33.268Z, excerpt_hash=sha256:352af4ce3ab5eaa3e8c87c12810e70af79985362ff91d465d32f441c579483a4

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211234-0B0YW2/blueprint/resolved-snapshot.json
    - old_digest: c7db41b07104f4c8753e722c43999eccea183e9a17e09a112c9ef6485070770c
    - current_digest: c7db41b07104f4c8753e722c43999eccea183e9a17e09a112c9ef6485070770c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211234-0B0YW2

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211234-0B0YW2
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
  Findings: "SwCursorShell::MakeSelVisible in sw/source/core/crsr/crsrsh.cxx uses the character rectangle. SwView::CalcPt in sw/source/uibase/uiview/viewport.cxx applies the scroll margin. Two Chrome cases failed before the correction. The bookmark was at 196 percent of the viewport height and the tall cell start was clipped. Both now pass with the shared focus line measurement. Ran npm run test:writer -- WriterGotoPage.test.tsx WriterNavigator.test.tsx WriterNavigatorNamed.test.tsx --maxWorkers=2 (21 passed), vite build and Playwright writer-viewport writer-table-navigation writer-search-toolbar (17 passed with temporary Chrome config removed), npm run typecheck, scoped ESLint and git diff --cached --check."
id_source: "generated"
---
## Summary

Audit Writer viewport ownership during edits and manual scrolling

Revisit connected Writer body and table viewport behavior after manual scrolling, formatting and selection changes. Compare native scrolling decisions and fix verified mismatches without changing file or dialog behavior.

## Scope

- In scope: Revisit connected Writer body and table viewport behavior after manual scrolling, formatting and selection changes. Compare native scrolling decisions and fix verified mismatches without changing file or dialog behavior.
- Out of scope: unrelated refactors not required for "Audit Writer viewport ownership during edits and manual scrolling".

## Plan

Check manual scrolling, formatting and cursor reveal in long documents and tables against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer view scrolling and caret visibility. Run targeted Writer unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T12:40:34.062Z — VERIFY — ok

By: CODER

Note: Verified 04758e342 with 21 unit and 17 browser checks plus build, typecheck, scoped lint and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T12:40:33.268Z, excerpt_hash=sha256:352af4ce3ab5eaa3e8c87c12810e70af79985362ff91d465d32f441c579483a4

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211234-0B0YW2/blueprint/resolved-snapshot.json
- old_digest: c7db41b07104f4c8753e722c43999eccea183e9a17e09a112c9ef6485070770c
- current_digest: c7db41b07104f4c8753e722c43999eccea183e9a17e09a112c9ef6485070770c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211234-0B0YW2

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211234-0B0YW2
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

SwCursorShell::MakeSelVisible in sw/source/core/crsr/crsrsh.cxx uses the character rectangle. SwView::CalcPt in sw/source/uibase/uiview/viewport.cxx applies the scroll margin. Two Chrome cases failed before the correction. The bookmark was at 196 percent of the viewport height and the tall cell start was clipped. Both now pass with the shared focus line measurement. Ran npm run test:writer -- WriterGotoPage.test.tsx WriterNavigator.test.tsx WriterNavigatorNamed.test.tsx --maxWorkers=2 (21 passed), vite build and Playwright writer-viewport writer-table-navigation writer-search-toolbar (17 passed with temporary Chrome config removed), npm run typecheck, scoped ESLint and git diff --cached --check.
