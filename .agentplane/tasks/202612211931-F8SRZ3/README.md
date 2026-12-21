---
id: "202612211931-F8SRZ3"
title: "Align Writer clipboard placement in merged table rows"
result_summary: "Aligned Writer paste across merged table cells and irregular row boundaries."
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
  updated_at: "2026-12-21T19:31:39.436Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T19:37:10.347Z"
  updated_by: "CODER"
  note: "Verified 19c697451 with 113 targeted Writer tests and 19 Chrome checks, lint, typecheck and build."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T19:37:10.837Z"
  updated_by: "EVALUATOR"
  note: "Writer paste follows physical cell boundaries and preserves covered positions."
  evaluated_sha: "19c697451fc96f72cfa640db4f63e8a83b59973e"
  blueprint_digest: "167154582d04d9e061b37f910279125dce7c99f99285e682c9788a83b7cd56a8"
  evidence_refs:
    - ".agentplane/tasks/202612211931-F8SRZ3/README.md"
    - ".agentplane/tasks/202612211931-F8SRZ3/quality/20261221-193710837-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211931-F8SRZ3/quality/20261221-193710837-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211931-F8SRZ3/quality/20261221-193710837-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211931-F8SRZ3/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-native-table-paste.spec.ts"
    - "apps/office/src/sw/source/uibase/wrtsh/native-table-paste.test.ts"
  findings:
    - "Horizontal paste no longer overwrites the adjacent cell and row-edge selection survives a vertical merge."
commit:
  hash: "19c697451fc96f72cfa640db4f63e8a83b59973e"
  message: "🐛 F8SRZ3 code: align Writer paste across uneven rows and covered table cells"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer table paste across horizontal and vertical merges."
  -
    author: "CODER"
    body: "Verified: Writer merged table paste passed 113 targeted unit tests and 19 Chrome scenarios with history checks."
events:
  -
    type: "status"
    at: "2026-12-21T19:31:39.798Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table paste across horizontal and vertical merges."
  -
    type: "verify"
    at: "2026-12-21T19:37:10.347Z"
    author: "CODER"
    state: "ok"
    note: "Verified 19c697451 with 113 targeted Writer tests and 19 Chrome checks, lint, typecheck and build."
  -
    type: "status"
    at: "2026-12-21T19:38:21.893Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer merged table paste passed 113 targeted unit tests and 19 Chrome scenarios with history checks."
doc_version: 3
doc_updated_at: "2026-12-21T19:38:21.893Z"
doc_updated_by: "CODER"
description: "Compare relative table paste on uneven rows, covered boxes and selection boundaries against LibreOffice tblcpy. Correct connected Writer clipboard behavior and verify through targeted model and Chrome checks."
sections:
  Summary: |-
    Align Writer clipboard placement in merged table rows

    Compare relative table paste on uneven rows, covered boxes and selection boundaries against LibreOffice tblcpy. Correct connected Writer clipboard behavior and verify through targeted model and Chrome checks.
  Scope: |-
    - In scope: Compare relative table paste on uneven rows, covered boxes and selection boundaries against LibreOffice tblcpy. Correct connected Writer clipboard behavior and verify through targeted model and Chrome checks.
    - Out of scope: unrelated refactors not required for "Align Writer clipboard placement in merged table rows".
  Plan: "Check Writer table paste across horizontal and vertical merges against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer table clipboard mapping and merged cell boundaries. Run targeted Writer merged table unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T19:37:10.347Z — VERIFY — ok

    By: CODER

    Note: Verified 19c697451 with 113 targeted Writer tests and 19 Chrome checks, lint, typecheck and build.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T19:37:09.702Z, excerpt_hash=sha256:a68efe3639395c51cf91bda275a314c36a6988a6d5ab87ef077b4a1a065677c8

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211931-F8SRZ3/blueprint/resolved-snapshot.json
    - old_digest: 167154582d04d9e061b37f910279125dce7c99f99285e682c9788a83b7cd56a8
    - current_digest: 167154582d04d9e061b37f910279125dce7c99f99285e682c9788a83b7cd56a8
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211931-F8SRZ3

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211931-F8SRZ3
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
  Findings: "sw/source/core/doc/tblcpy.cxx TableStructure::addBox and assignBoxes compare spans across the union of physical edges, reserving covered positions. crsrsh.cxx rebuilds selected cells on actual movement. Before 19c697451 Chrome pasted Beta into B2 instead of C2 below a horizontal merge. The uneven-width unit case also overwrote Cell4. The row-edge gesture lost its visible-only selection when notifications and temporary parser nodes refreshed cursor ranges. Both merged Chrome cases now pass with Undo and Redo. npm run test:writer -- native-table-paste.test.ts native-table-selection.test.ts native-table-selection-ownership.test.ts native-table-delete.test.ts native-table-plain-paste.test.ts native-table-cursor.test.ts native-table-mouse.test.ts native-table-navigation.test.ts --maxWorkers=1 passed 113 tests. Playwright writer-native-table-paste writer-native-table-plain-paste writer-native-select-all writer-native-table-selection writer-native-table-cursor-rings passed 19 tests. Vite build, typecheck, scoped ESLint and git diff --check passed. Temporary Chrome config removed."
id_source: "generated"
---
## Summary

Align Writer clipboard placement in merged table rows

Compare relative table paste on uneven rows, covered boxes and selection boundaries against LibreOffice tblcpy. Correct connected Writer clipboard behavior and verify through targeted model and Chrome checks.

## Scope

- In scope: Compare relative table paste on uneven rows, covered boxes and selection boundaries against LibreOffice tblcpy. Correct connected Writer clipboard behavior and verify through targeted model and Chrome checks.
- Out of scope: unrelated refactors not required for "Align Writer clipboard placement in merged table rows".

## Plan

Check Writer table paste across horizontal and vertical merges against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer table clipboard mapping and merged cell boundaries. Run targeted Writer merged table unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T19:37:10.347Z — VERIFY — ok

By: CODER

Note: Verified 19c697451 with 113 targeted Writer tests and 19 Chrome checks, lint, typecheck and build.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T19:37:09.702Z, excerpt_hash=sha256:a68efe3639395c51cf91bda275a314c36a6988a6d5ab87ef077b4a1a065677c8

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211931-F8SRZ3/blueprint/resolved-snapshot.json
- old_digest: 167154582d04d9e061b37f910279125dce7c99f99285e682c9788a83b7cd56a8
- current_digest: 167154582d04d9e061b37f910279125dce7c99f99285e682c9788a83b7cd56a8
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211931-F8SRZ3

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211931-F8SRZ3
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

sw/source/core/doc/tblcpy.cxx TableStructure::addBox and assignBoxes compare spans across the union of physical edges, reserving covered positions. crsrsh.cxx rebuilds selected cells on actual movement. Before 19c697451 Chrome pasted Beta into B2 instead of C2 below a horizontal merge. The uneven-width unit case also overwrote Cell4. The row-edge gesture lost its visible-only selection when notifications and temporary parser nodes refreshed cursor ranges. Both merged Chrome cases now pass with Undo and Redo. npm run test:writer -- native-table-paste.test.ts native-table-selection.test.ts native-table-selection-ownership.test.ts native-table-delete.test.ts native-table-plain-paste.test.ts native-table-cursor.test.ts native-table-mouse.test.ts native-table-navigation.test.ts --maxWorkers=1 passed 113 tests. Playwright writer-native-table-paste writer-native-table-plain-paste writer-native-select-all writer-native-table-selection writer-native-table-cursor-rings passed 19 tests. Vite build, typecheck, scoped ESLint and git diff --check passed. Temporary Chrome config removed.
