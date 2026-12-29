---
id: "202612290947-5C59AF"
title: "Check Writer clipboard handling of selected table ranges with spans"
result_summary: "Omit fully covered rows when copying uniform Writer table spans to HTML"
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
  updated_at: "2026-12-29T09:47:43.688Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T09:57:15.034Z"
  updated_by: "CODER"
  note: "Passed 53 targeted Writer tests across 6 files, scoped ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T09:57:17.961Z"
  updated_by: "EVALUATOR"
  note: "Omit fully covered rows when copying uniform Writer table spans to HTML"
  evaluated_sha: "8bde222433053fc71b5f9258d4323e632ee6d295"
  blueprint_digest: "084db090eaaa78e6431d71143ec026ca3e4efd18836b3acb62c76991c9d2703f"
  evidence_refs:
    - ".agentplane/tasks/202612290947-5C59AF/README.md"
    - ".agentplane/tasks/202612290947-5C59AF/quality/20261229-095717961-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290947-5C59AF/quality/20261229-095717961-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290947-5C59AF/quality/20261229-095717961-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290947-5C59AF/blueprint/resolved-snapshot.json"
    - "8bde222433053fc71b5f9258d4323e632ee6d295"
  findings:
    - "Passed 53 targeted Writer tests across 6 files, scoped ESLint, Prettier and git diff --check."
commit:
  hash: "8bde222433053fc71b5f9258d4323e632ee6d295"
  message: "🐛 5C59AF code: Omit fully covered rows when copying uniform Writer table spans to HTML"
comments:
  -
    author: "CODER"
    body: "Start: trace Writer table command selection boundaries using pinned sources and targeted regressions."
  -
    author: "CODER"
    body: "Verified: Passed 53 targeted Writer tests across 6 files, scoped ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T09:47:45.942Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace Writer table command selection boundaries using pinned sources and targeted regressions."
  -
    type: "verify"
    at: "2026-12-29T09:57:15.034Z"
    author: "CODER"
    state: "ok"
    note: "Passed 53 targeted Writer tests across 6 files, scoped ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T10:04:15.386Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 53 targeted Writer tests across 6 files, scoped ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T10:04:15.391Z"
doc_updated_by: "CODER"
description: "Trace existing table selection transfers in Writer, compare with pinned upstream and fix confirmed range or content discrepancies with targeted regressions."
sections:
  Summary: |-
    Check Writer clipboard handling of selected table ranges with spans

    Trace existing table selection transfers in Writer, compare with pinned upstream and fix confirmed range or content discrepancies with targeted regressions.
  Scope: |-
    - In scope: Trace existing table selection transfers in Writer, compare with pinned upstream and fix confirmed range or content discrepancies with targeted regressions.
    - Out of scope: unrelated refactors not required for "Check Writer clipboard handling of selected table ranges with spans".
  Plan: "Trace selected table boxes through Writer transfers, reproduce clipboard discrepancies, correct affected range handling and add targeted regression coverage."
  Verify Steps: "Compare against pinned Writer selection handling. Run targeted Writer regression tests for whole and partial selection behavior, scoped ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T09:57:15.034Z — VERIFY — ok

    By: CODER

    Note: Passed 53 targeted Writer tests across 6 files, scoped ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T09:57:11.265Z, excerpt_hash=sha256:1049f41f8d7d5c6c1b1da0e82ccfde08df164df9eb5f8573d538db3b36cadcf7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290947-5C59AF/blueprint/resolved-snapshot.json
    - old_digest: 084db090eaaa78e6431d71143ec026ca3e4efd18836b3acb62c76991c9d2703f
    - current_digest: 084db090eaaa78e6431d71143ec026ca3e4efd18836b3acb62c76991c9d2703f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290947-5C59AF

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290947-5C59AF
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
  Findings: |-
    Command: cd apps/office && npm run test:writer -- native-merge-cells.test native-table-paste.test native-table-plain-paste.test wrtsh-transfer.test --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/filter/html/htmltabw.ts apps/office/src/sw/browser/presentation/native-merge-cells.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/filter/html/htmltabw.ts apps/office/src/sw/browser/presentation/native-merge-cells.test.tsx
    Result: pass
    Evidence: Pinned htmltabw.cxx SwHTMLWrtTable::OutTableCells and Write suppress uniform row spans and skip covered rows. Before correction copying only a merged column produced two rows instead of one. The regression now checks mixed full-table HTML, column markup, both paragraphs after paste and the intact neighboring row using deterministic test font metrics.
    Scope: Writer table HTML clipboard output. Plain text and repeated header policy remain unchanged.
id_source: "generated"
---
## Summary

Check Writer clipboard handling of selected table ranges with spans

Trace existing table selection transfers in Writer, compare with pinned upstream and fix confirmed range or content discrepancies with targeted regressions.

## Scope

- In scope: Trace existing table selection transfers in Writer, compare with pinned upstream and fix confirmed range or content discrepancies with targeted regressions.
- Out of scope: unrelated refactors not required for "Check Writer clipboard handling of selected table ranges with spans".

## Plan

Trace selected table boxes through Writer transfers, reproduce clipboard discrepancies, correct affected range handling and add targeted regression coverage.

## Verify Steps

Compare against pinned Writer selection handling. Run targeted Writer regression tests for whole and partial selection behavior, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T09:57:15.034Z — VERIFY — ok

By: CODER

Note: Passed 53 targeted Writer tests across 6 files, scoped ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T09:57:11.265Z, excerpt_hash=sha256:1049f41f8d7d5c6c1b1da0e82ccfde08df164df9eb5f8573d538db3b36cadcf7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290947-5C59AF/blueprint/resolved-snapshot.json
- old_digest: 084db090eaaa78e6431d71143ec026ca3e4efd18836b3acb62c76991c9d2703f
- current_digest: 084db090eaaa78e6431d71143ec026ca3e4efd18836b3acb62c76991c9d2703f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290947-5C59AF

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290947-5C59AF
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

Command: cd apps/office && npm run test:writer -- native-merge-cells.test native-table-paste.test native-table-plain-paste.test wrtsh-transfer.test --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/filter/html/htmltabw.ts apps/office/src/sw/browser/presentation/native-merge-cells.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/filter/html/htmltabw.ts apps/office/src/sw/browser/presentation/native-merge-cells.test.tsx
Result: pass
Evidence: Pinned htmltabw.cxx SwHTMLWrtTable::OutTableCells and Write suppress uniform row spans and skip covered rows. Before correction copying only a merged column produced two rows instead of one. The regression now checks mixed full-table HTML, column markup, both paragraphs after paste and the intact neighboring row using deterministic test font metrics.
Scope: Writer table HTML clipboard output. Plain text and repeated header policy remain unchanged.
