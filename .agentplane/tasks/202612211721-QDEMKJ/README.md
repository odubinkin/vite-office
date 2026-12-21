---
id: "202612211721-QDEMKJ"
title: "Audit Writer table Tab and reverse Tab traversal"
result_summary: "Corrected protected Writer cell Tab traversal and blocked unintended row insertion."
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
  updated_at: "2026-12-21T17:21:17.076Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T17:27:08.188Z"
  updated_by: "CODER"
  note: "Verified f046fc20a with 95 targeted Writer unit cases and 34 Chrome table scenarios plus build, typecheck, lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T17:27:08.674Z"
  updated_by: "EVALUATOR"
  note: "Protected cells allow traversal without list edits or final row creation."
  evaluated_sha: "f046fc20a53ec2a893c26e3c9b4c2e443f4f9cc5"
  blueprint_digest: "77065daecf5958ff5d86bfd211a0258c32d55b1020348ce1c80577525fef1f46"
  evidence_refs:
    - ".agentplane/tasks/202612211721-QDEMKJ/README.md"
    - ".agentplane/tasks/202612211721-QDEMKJ/quality/20261221-172708674-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211721-QDEMKJ/quality/20261221-172708674-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211721-QDEMKJ/quality/20261221-172708674-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211721-QDEMKJ/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-native-table-tab.spec.ts"
    - "apps/office/src/sw/source/uibase/docvw/native-list-tab.test.ts"
  findings:
    - "Both regressions passed alongside editable insertion history, marked traversal, RTL and merged cell scenarios."
commit:
  hash: "f046fc20a53ec2a893c26e3c9b4c2e443f4f9cc5"
  message: "🐛 QDEMKJ code: respect protected Writer cells during Tab traversal and row insertion"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer Tab and Shift Tab traversal within existing tables."
  -
    author: "CODER"
    body: "Verified: Targeted Writer protected list, table traversal and insertion history checks passed."
events:
  -
    type: "status"
    at: "2026-12-21T17:21:17.437Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer Tab and Shift Tab traversal within existing tables."
  -
    type: "verify"
    at: "2026-12-21T17:27:08.188Z"
    author: "CODER"
    state: "ok"
    note: "Verified f046fc20a with 95 targeted Writer unit cases and 34 Chrome table scenarios plus build, typecheck, lint and whitespace."
  -
    type: "status"
    at: "2026-12-21T17:28:17.018Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Targeted Writer protected list, table traversal and insertion history checks passed."
doc_version: 3
doc_updated_at: "2026-12-21T17:28:17.018Z"
doc_updated_by: "CODER"
description: "Compare connected table Tab movement, selection release, cell entry and final-row insertion with Writer upstream. Correct discrepancies without extending the command surface."
sections:
  Summary: |-
    Audit Writer table Tab and reverse Tab traversal

    Compare connected table Tab movement, selection release, cell entry and final-row insertion with Writer upstream. Correct discrepancies without extending the command surface.
  Scope: |-
    - In scope: Compare connected table Tab movement, selection release, cell entry and final-row insertion with Writer upstream. Correct discrepancies without extending the command surface.
    - Out of scope: unrelated refactors not required for "Audit Writer table Tab and reverse Tab traversal".
  Plan: "Check Writer Tab and Shift Tab traversal within existing tables against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer keyboard handling and table navigation. Run targeted Writer table unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T17:27:08.188Z — VERIFY — ok

    By: CODER

    Note: Verified f046fc20a with 95 targeted Writer unit cases and 34 Chrome table scenarios plus build, typecheck, lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T17:27:07.556Z, excerpt_hash=sha256:983e56fc6bfd5380d5ebc67597fc7e57991b553df5377f5db8f9feed6ea76548

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211721-QDEMKJ/blueprint/resolved-snapshot.json
    - old_digest: 77065daecf5958ff5d86bfd211a0258c32d55b1020348ce1c80577525fef1f46
    - current_digest: 77065daecf5958ff5d86bfd211a0258c32d55b1020348ce1c80577525fef1f46
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211721-QDEMKJ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211721-QDEMKJ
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
  Findings: "Compared sw/source/uibase/docvw/edtwin.cxx KEY_TAB, Shift+Tab, NextCell, and sw/source/core/crsr/trvltbl.cxx GoNextCell. Chrome reproduced an extra row at a protected last cell. A protected numbered cell stayed in place before the fix. Selection promotion and reversal already worked in Chrome and are now covered. Ran npm run test:writer -- native-table-traversal.test.ts native-list-tab.test.ts native-table-selection.test native-outline-movement.test.ts --maxWorkers=1 (95 passed), Vite build, Playwright writer-native-table-tab writer-table-travel writer-native-insert-table-row-history writer-native-table-selection (34 passed with temporary Chrome configuration removed), npm run typecheck, scoped Prettier and ESLint and git diff --cached --check."
id_source: "generated"
---
## Summary

Audit Writer table Tab and reverse Tab traversal

Compare connected table Tab movement, selection release, cell entry and final-row insertion with Writer upstream. Correct discrepancies without extending the command surface.

## Scope

- In scope: Compare connected table Tab movement, selection release, cell entry and final-row insertion with Writer upstream. Correct discrepancies without extending the command surface.
- Out of scope: unrelated refactors not required for "Audit Writer table Tab and reverse Tab traversal".

## Plan

Check Writer Tab and Shift Tab traversal within existing tables against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer keyboard handling and table navigation. Run targeted Writer table unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T17:27:08.188Z — VERIFY — ok

By: CODER

Note: Verified f046fc20a with 95 targeted Writer unit cases and 34 Chrome table scenarios plus build, typecheck, lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T17:27:07.556Z, excerpt_hash=sha256:983e56fc6bfd5380d5ebc67597fc7e57991b553df5377f5db8f9feed6ea76548

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211721-QDEMKJ/blueprint/resolved-snapshot.json
- old_digest: 77065daecf5958ff5d86bfd211a0258c32d55b1020348ce1c80577525fef1f46
- current_digest: 77065daecf5958ff5d86bfd211a0258c32d55b1020348ce1c80577525fef1f46
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211721-QDEMKJ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211721-QDEMKJ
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

Compared sw/source/uibase/docvw/edtwin.cxx KEY_TAB, Shift+Tab, NextCell, and sw/source/core/crsr/trvltbl.cxx GoNextCell. Chrome reproduced an extra row at a protected last cell. A protected numbered cell stayed in place before the fix. Selection promotion and reversal already worked in Chrome and are now covered. Ran npm run test:writer -- native-table-traversal.test.ts native-list-tab.test.ts native-table-selection.test native-outline-movement.test.ts --maxWorkers=1 (95 passed), Vite build, Playwright writer-native-table-tab writer-table-travel writer-native-insert-table-row-history writer-native-table-selection (34 passed with temporary Chrome configuration removed), npm run typecheck, scoped Prettier and ESLint and git diff --cached --check.
