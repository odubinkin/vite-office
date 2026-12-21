---
id: "202612211811-0W7QAR"
title: "Review Writer table Select All progression"
result_summary: "Aligned Writer table selection, merged cell endpoints and replacement behavior."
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
  updated_at: "2026-12-21T18:11:28.746Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T18:24:07.001Z"
  updated_by: "CODER"
  note: "Verified 1eb5c5d8d with 92 targeted unit and 23 Chrome checks including merged replacement, protected ranges, leading table removal and undo, plus build, types and lint."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T18:24:07.535Z"
  updated_by: "EVALUATOR"
  note: "Writer cell, table and document selection handles vertically merged endpoints."
  evaluated_sha: "1eb5c5d8dc88d2c1d756c376f99c3ead3d96da1c"
  blueprint_digest: "7a4a004bb87ee64fba0323ce2dff784f3bb0e9a8f063438a9d77ca066083c094"
  evidence_refs:
    - ".agentplane/tasks/202612211811-0W7QAR/README.md"
    - ".agentplane/tasks/202612211811-0W7QAR/quality/20261221-182407535-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211811-0W7QAR/quality/20261221-182407535-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211811-0W7QAR/quality/20261221-182407535-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211811-0W7QAR/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-native-select-all.spec.ts"
    - "apps/office/src/sw/browser/presentation/native-merge-cells.test.tsx"
    - "apps/office/src/sw/source/core/table/native-independent-table-selection.test.ts"
  findings:
    - "Chrome now selects all visible text and permits replacement and undo while protected selections remain blocked."
commit:
  hash: "1eb5c5d8dc88d2c1d756c376f99c3ead3d96da1c"
  message: "🐛 0W7QAR code: preserve Writer selections through vertically merged table cells"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer table Select All progression and document selection."
  -
    author: "CODER"
    body: "Verified: Writer table selection, protection and undo checks passed."
events:
  -
    type: "status"
    at: "2026-12-21T18:11:29.106Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table Select All progression and document selection."
  -
    type: "verify"
    at: "2026-12-21T18:24:07.001Z"
    author: "CODER"
    state: "ok"
    note: "Verified 1eb5c5d8d with 92 targeted unit and 23 Chrome checks including merged replacement, protected ranges, leading table removal and undo, plus build, types and lint."
  -
    type: "status"
    at: "2026-12-21T18:25:18.025Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer table selection, protection and undo checks passed."
doc_version: 3
doc_updated_at: "2026-12-21T18:25:18.027Z"
doc_updated_by: "CODER"
description: "Trace repeated Select All in Writer cells, whole tables and surrounding document text. Correct differences in the already connected selection routes and cover with targeted checks."
sections:
  Summary: |-
    Review Writer table Select All progression

    Trace repeated Select All in Writer cells, whole tables and surrounding document text. Correct differences in the already connected selection routes and cover with targeted checks.
  Scope: |-
    - In scope: Trace repeated Select All in Writer cells, whole tables and surrounding document text. Correct differences in the already connected selection routes and cover with targeted checks.
    - Out of scope: unrelated refactors not required for "Review Writer table Select All progression".
  Plan: "Check Writer table Select All progression and document selection against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer SwWrtShell SelectAll, table cursor and browser selection handlers. Run targeted Writer table selection unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T18:24:07.001Z — VERIFY — ok

    By: CODER

    Note: Verified 1eb5c5d8d with 92 targeted unit and 23 Chrome checks including merged replacement, protected ranges, leading table removal and undo, plus build, types and lint.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T18:24:06.394Z, excerpt_hash=sha256:b371c05fcbdf1112c3fbd3a0f67a6960111ea406d34692dcbfddaf65f1548f80

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211811-0W7QAR/blueprint/resolved-snapshot.json
    - old_digest: 7a4a004bb87ee64fba0323ce2dff784f3bb0e9a8f063438a9d77ca066083c094
    - current_digest: 7a4a004bb87ee64fba0323ce2dff784f3bb0e9a8f063438a9d77ca066083c094
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211811-0W7QAR

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211811-0W7QAR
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
  Findings: "Traced SwWrtShell::SelAll, SwCursorShell::SelTable, SwTable::CreateSelection, lcl_SearchSelBox, SwTableCursor::HasReadOnlyBoxSel and SwEditShell::Delete. Two span geometry checks initially failed. Chrome reproduced a first-cell DOM range after selecting the entire merged table, then blocked replacement and whole-document delete. The selection now includes signed continuations and projects the visible boundary without replacing physical endpoints. A continuation remains ineligible for standalone edits. The selected master, box, row and table retain protection checks. Ran npm run test:writer -- native-independent-table-selection.test.ts native-select-all.test.ts native-merge-cells.test.tsx native-split-cells.test.tsx eddel.test.ts native-table-flow-controls.test.tsx native-list-tab.test.ts --maxWorkers=1 (92 passed), npm run typecheck, vite build, scoped ESLint and git diff --check. Playwright writer-native-select-all writer-native-table-selection-commands writer-table-navigation passed 23 Chrome checks. Removed temporary Chrome config."
id_source: "generated"
---
## Summary

Review Writer table Select All progression

Trace repeated Select All in Writer cells, whole tables and surrounding document text. Correct differences in the already connected selection routes and cover with targeted checks.

## Scope

- In scope: Trace repeated Select All in Writer cells, whole tables and surrounding document text. Correct differences in the already connected selection routes and cover with targeted checks.
- Out of scope: unrelated refactors not required for "Review Writer table Select All progression".

## Plan

Check Writer table Select All progression and document selection against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer SwWrtShell SelectAll, table cursor and browser selection handlers. Run targeted Writer table selection unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T18:24:07.001Z — VERIFY — ok

By: CODER

Note: Verified 1eb5c5d8d with 92 targeted unit and 23 Chrome checks including merged replacement, protected ranges, leading table removal and undo, plus build, types and lint.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T18:24:06.394Z, excerpt_hash=sha256:b371c05fcbdf1112c3fbd3a0f67a6960111ea406d34692dcbfddaf65f1548f80

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211811-0W7QAR/blueprint/resolved-snapshot.json
- old_digest: 7a4a004bb87ee64fba0323ce2dff784f3bb0e9a8f063438a9d77ca066083c094
- current_digest: 7a4a004bb87ee64fba0323ce2dff784f3bb0e9a8f063438a9d77ca066083c094
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211811-0W7QAR

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211811-0W7QAR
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

Traced SwWrtShell::SelAll, SwCursorShell::SelTable, SwTable::CreateSelection, lcl_SearchSelBox, SwTableCursor::HasReadOnlyBoxSel and SwEditShell::Delete. Two span geometry checks initially failed. Chrome reproduced a first-cell DOM range after selecting the entire merged table, then blocked replacement and whole-document delete. The selection now includes signed continuations and projects the visible boundary without replacing physical endpoints. A continuation remains ineligible for standalone edits. The selected master, box, row and table retain protection checks. Ran npm run test:writer -- native-independent-table-selection.test.ts native-select-all.test.ts native-merge-cells.test.tsx native-split-cells.test.tsx eddel.test.ts native-table-flow-controls.test.tsx native-list-tab.test.ts --maxWorkers=1 (92 passed), npm run typecheck, vite build, scoped ESLint and git diff --check. Playwright writer-native-select-all writer-native-table-selection-commands writer-table-navigation passed 23 Chrome checks. Removed temporary Chrome config.
