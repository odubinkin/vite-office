---
id: "202612211825-BXTMKG"
title: "Audit Writer table cursor travel across inner and outer cells"
result_summary: "Aligned Writer Select All with enclosing table ownership for nested content."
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
  updated_at: "2026-12-21T18:25:43.814Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T18:34:49.595Z"
  updated_by: "CODER"
  note: "Verified 8e574f4ed with focused Writer selection and travel checks, 111 Vitest and 30 Chrome scenarios, build, typecheck, scoped lint and diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T18:34:50.083Z"
  updated_by: "EVALUATOR"
  note: "Writer expands through containing table boxes and releases them on document selection."
  evaluated_sha: "8e574f4edf6da0a97b1bd0bec3dd8f22cfb3d1ea"
  blueprint_digest: "7c15d99651a3b818496731f77b78150a4e6bbae9b0f5757384be4f49c187230d"
  evidence_refs:
    - ".agentplane/tasks/202612211825-BXTMKG/README.md"
    - ".agentplane/tasks/202612211825-BXTMKG/quality/20261221-183450083-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211825-BXTMKG/quality/20261221-183450083-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211825-BXTMKG/quality/20261221-183450083-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211825-BXTMKG/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/source/uibase/wrtsh/native-select-all.test.ts"
  findings:
    - "All three formerly stuck child selections now reach the outer table and document."
commit:
  hash: "8e574f4edf6da0a97b1bd0bec3dd8f22cfb3d1ea"
  message: "🐛 BXTMKG code: expand Writer Select All through enclosing table boxes"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer cursor travel and selection across inner and outer table cells."
  -
    author: "CODER"
    body: "Verified: Writer nested table travel and selection passed 111 targeted Vitest and 30 Chrome checks."
events:
  -
    type: "status"
    at: "2026-12-21T18:25:44.175Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer cursor travel and selection across inner and outer table cells."
  -
    type: "verify"
    at: "2026-12-21T18:34:49.595Z"
    author: "CODER"
    state: "ok"
    note: "Verified 8e574f4ed with focused Writer selection and travel checks, 111 Vitest and 30 Chrome scenarios, build, typecheck, scoped lint and diff checks."
  -
    type: "status"
    at: "2026-12-21T18:35:57.899Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer nested table travel and selection passed 111 targeted Vitest and 30 Chrome checks."
doc_version: 3
doc_updated_at: "2026-12-21T18:35:57.900Z"
doc_updated_by: "CODER"
description: "Check how existing Writer UI routes imported nested table content, keyboard navigation and selection. Align connected table cursor and document boundary behavior with upstream without adding new commands."
sections:
  Summary: |-
    Audit Writer table cursor travel across inner and outer cells

    Check how existing Writer UI routes imported nested table content, keyboard navigation and selection. Align connected table cursor and document boundary behavior with upstream without adding new commands.
  Scope: |-
    - In scope: Check how existing Writer UI routes imported nested table content, keyboard navigation and selection. Align connected table cursor and document boundary behavior with upstream without adding new commands.
    - Out of scope: unrelated refactors not required for "Audit Writer table cursor travel across inner and outer cells".
  Plan: "Check Writer cursor travel and selection across inner and outer table cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer SwCursorShell table traversal and nested section handling. Run targeted Writer table cursor unit and browser tests. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T18:34:49.595Z — VERIFY — ok

    By: CODER

    Note: Verified 8e574f4ed with focused Writer selection and travel checks, 111 Vitest and 30 Chrome scenarios, build, typecheck, scoped lint and diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T18:34:48.992Z, excerpt_hash=sha256:97b7aa73aca6c8352aacaaf4bfa7fdc1b5e57a63c8312ea486461442fcb7bfb6

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211825-BXTMKG/blueprint/resolved-snapshot.json
    - old_digest: 7c15d99651a3b818496731f77b78150a4e6bbae9b0f5757384be4f49c187230d
    - current_digest: 7c15d99651a3b818496731f77b78150a4e6bbae9b0f5757384be4f49c187230d
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211825-BXTMKG

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211825-BXTMKG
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
  Findings: "Compared sw/source/uibase/wrtsh/select.cxx SelAll and sw/source/core/crsr/crsrsh.cxx TrySelectOuterTable. A child table filling the entire parent cell retained two child boxes instead of expanding to four outer boxes in all three failing fixtures. Preserve selected box identity when the ring endpoints belong to the nested table. Tests cover first, middle and last positions and mounted Ctrl+A. An ODT fixture with no direct parent paragraph was rejected by the existing document codec, so Chrome covers nested tables with surrounding text. File opening and saving are excluded. Targeted test:writer selection, merge/split, traversal and list checks passed (111), including four rechecked nested cases. Scoped ESLint, Prettier, diff checks, typecheck and Vite build passed. Chrome Playwright writer-table-travel, writer-native-select-all and writer-native-table-selection-commands passed (30). Temporary Chrome config removed."
id_source: "generated"
---
## Summary

Audit Writer table cursor travel across inner and outer cells

Check how existing Writer UI routes imported nested table content, keyboard navigation and selection. Align connected table cursor and document boundary behavior with upstream without adding new commands.

## Scope

- In scope: Check how existing Writer UI routes imported nested table content, keyboard navigation and selection. Align connected table cursor and document boundary behavior with upstream without adding new commands.
- Out of scope: unrelated refactors not required for "Audit Writer table cursor travel across inner and outer cells".

## Plan

Check Writer cursor travel and selection across inner and outer table cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer SwCursorShell table traversal and nested section handling. Run targeted Writer table cursor unit and browser tests. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T18:34:49.595Z — VERIFY — ok

By: CODER

Note: Verified 8e574f4ed with focused Writer selection and travel checks, 111 Vitest and 30 Chrome scenarios, build, typecheck, scoped lint and diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T18:34:48.992Z, excerpt_hash=sha256:97b7aa73aca6c8352aacaaf4bfa7fdc1b5e57a63c8312ea486461442fcb7bfb6

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211825-BXTMKG/blueprint/resolved-snapshot.json
- old_digest: 7c15d99651a3b818496731f77b78150a4e6bbae9b0f5757384be4f49c187230d
- current_digest: 7c15d99651a3b818496731f77b78150a4e6bbae9b0f5757384be4f49c187230d
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211825-BXTMKG

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211825-BXTMKG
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

Compared sw/source/uibase/wrtsh/select.cxx SelAll and sw/source/core/crsr/crsrsh.cxx TrySelectOuterTable. A child table filling the entire parent cell retained two child boxes instead of expanding to four outer boxes in all three failing fixtures. Preserve selected box identity when the ring endpoints belong to the nested table. Tests cover first, middle and last positions and mounted Ctrl+A. An ODT fixture with no direct parent paragraph was rejected by the existing document codec, so Chrome covers nested tables with surrounding text. File opening and saving are excluded. Targeted test:writer selection, merge/split, traversal and list checks passed (111), including four rechecked nested cases. Scoped ESLint, Prettier, diff checks, typecheck and Vite build passed. Chrome Playwright writer-table-travel, writer-native-select-all and writer-native-table-selection-commands passed (30). Temporary Chrome config removed.
