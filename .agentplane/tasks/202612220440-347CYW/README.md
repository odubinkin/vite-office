---
id: "202612220440-347CYW"
title: "Audit Calc clipboard selection with filtered rows"
result_summary: "Aligned Calc filtered paste merge cleanup and subsequent cursor travel."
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
  updated_at: "2026-12-22T04:40:42.965Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T04:43:50.136Z"
  updated_by: "CODER"
  note: "Verified 2bff55f1c with 26 targeted Calc tests including the baseline regression, both variants rerun with keyboard travel, five Chrome cases, build, types, scoped lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T04:43:50.632Z"
  updated_by: "EVALUATOR"
  note: "Calc now removes destination merges after packing filtered source rows."
  evaluated_sha: "2bff55f1c8050cb250c7cfc5cd4147048696d2a9"
  blueprint_digest: "26e471372c574cb3f7618379b2ed1300a000987afa0b01a1d5498998fd22994d"
  evidence_refs:
    - ".agentplane/tasks/202612220440-347CYW/README.md"
    - ".agentplane/tasks/202612220440-347CYW/quality/20261222-044350632-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220440-347CYW/quality/20261222-044350632-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220440-347CYW/quality/20261222-044350632-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220440-347CYW/blueprint/resolved-snapshot.json"
    - "apps/office/src/sc/browser/presentation/calc-merged-clipboard.test.tsx"
    - "apps/office/src/sc/source/ui/view/viewfun3.ts"
  findings:
    - "Right reaches the adjacent cell after filtered paste and skips the merged cell after manually hidden row paste."
commit:
  hash: "2bff55f1c8050cb250c7cfc5cd4147048696d2a9"
  message: "🐛 347CYW code: clear Calc destination merges after skipping filtered clipboard rows"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc clipboard selection with hidden and filtered rows."
  -
    author: "CODER"
    body: "Verified: 26 targeted tests, two focused reruns with Right after redo, five Chrome scenarios, build, typecheck, scoped lint and whitespace checks passed."
events:
  -
    type: "status"
    at: "2026-12-22T04:40:43.336Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc clipboard selection with hidden and filtered rows."
  -
    type: "verify"
    at: "2026-12-22T04:43:50.136Z"
    author: "CODER"
    state: "ok"
    note: "Verified 2bff55f1c with 26 targeted Calc tests including the baseline regression, both variants rerun with keyboard travel, five Chrome cases, build, types, scoped lint and whitespace."
  -
    type: "status"
    at: "2026-12-22T04:45:02.457Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 26 targeted tests, two focused reruns with Right after redo, five Chrome scenarios, build, typecheck, scoped lint and whitespace checks passed."
doc_version: 3
doc_updated_at: "2026-12-22T04:45:02.458Z"
doc_updated_by: "CODER"
description: "Compare connected copy, paste, cursor and selection behavior on filtered and hidden rows with upstream. Correct reproducible discrepancies without changing dialogs or file handling."
sections:
  Summary: |-
    Audit Calc clipboard selection with filtered rows

    Compare connected copy, paste, cursor and selection behavior on filtered and hidden rows with upstream. Correct reproducible discrepancies without changing dialogs or file handling.
  Scope: |-
    - In scope: Compare connected copy, paste, cursor and selection behavior on filtered and hidden rows with upstream. Correct reproducible discrepancies without changing dialogs or file handling.
    - Out of scope: unrelated refactors not required for "Audit Calc clipboard selection with filtered rows".
  Plan: "Check Calc clipboard selection with hidden and filtered rows against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc copy and paste handlers and filtered row mapping. Run targeted Calc clipboard unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T04:43:50.136Z — VERIFY — ok

    By: CODER

    Note: Verified 2bff55f1c with 26 targeted Calc tests including the baseline regression, both variants rerun with keyboard travel, five Chrome cases, build, types, scoped lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T04:43:49.471Z, excerpt_hash=sha256:cf6e8c57941bdbf6c14942d0c0ac92eaf955a501ac7b2b0bc428beae99a6a93a

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220440-347CYW/blueprint/resolved-snapshot.json
    - old_digest: 26e471372c574cb3f7618379b2ed1300a000987afa0b01a1d5498998fd22994d
    - current_digest: 26e471372c574cb3f7618379b2ed1300a000987afa0b01a1d5498998fd22994d
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220440-347CYW

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220440-347CYW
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
  Findings: "sc/source/ui/view/viewfun3.cxx:1106,1522-1525 checks the prepared clipboard for filtered rows outside cut mode and unmerges the destination before refreshing overlaps. Baseline kept a 2x1 merge after a filtered source copy, while manual hiding already retained the correct merge. Use the existing unmerge path under the paste undo action. Tests cover values, source, destination, selection extent, cursor, grouped undo/redo and Right travel. Temporary Chrome config removed."
id_source: "generated"
---
## Summary

Audit Calc clipboard selection with filtered rows

Compare connected copy, paste, cursor and selection behavior on filtered and hidden rows with upstream. Correct reproducible discrepancies without changing dialogs or file handling.

## Scope

- In scope: Compare connected copy, paste, cursor and selection behavior on filtered and hidden rows with upstream. Correct reproducible discrepancies without changing dialogs or file handling.
- Out of scope: unrelated refactors not required for "Audit Calc clipboard selection with filtered rows".

## Plan

Check Calc clipboard selection with hidden and filtered rows against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc copy and paste handlers and filtered row mapping. Run targeted Calc clipboard unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T04:43:50.136Z — VERIFY — ok

By: CODER

Note: Verified 2bff55f1c with 26 targeted Calc tests including the baseline regression, both variants rerun with keyboard travel, five Chrome cases, build, types, scoped lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T04:43:49.471Z, excerpt_hash=sha256:cf6e8c57941bdbf6c14942d0c0ac92eaf955a501ac7b2b0bc428beae99a6a93a

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220440-347CYW/blueprint/resolved-snapshot.json
- old_digest: 26e471372c574cb3f7618379b2ed1300a000987afa0b01a1d5498998fd22994d
- current_digest: 26e471372c574cb3f7618379b2ed1300a000987afa0b01a1d5498998fd22994d
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220440-347CYW

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220440-347CYW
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

sc/source/ui/view/viewfun3.cxx:1106,1522-1525 checks the prepared clipboard for filtered rows outside cut mode and unmerges the destination before refreshing overlaps. Baseline kept a 2x1 merge after a filtered source copy, while manual hiding already retained the correct merge. Use the existing unmerge path under the paste undo action. Tests cover values, source, destination, selection extent, cursor, grouped undo/redo and Right travel. Temporary Chrome config removed.
