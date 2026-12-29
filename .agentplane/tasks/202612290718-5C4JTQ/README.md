---
id: "202612290718-5C4JTQ"
title: "Audit Writer pointer editing across split merged cells"
result_summary: "Keep Writer pointer edits on the visible page of split merged cells"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 12
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-29T07:18:35.073Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T07:28:00.549Z"
  updated_by: "CODER"
  note: "Passed 33 Writer unit tests and 11 Chromium table travel tests, TypeScript, Vite build, scoped ESLint and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T07:28:01.706Z"
  updated_by: "EVALUATOR"
  note: "Keep Writer pointer edits on the visible page of split merged cells"
  evaluated_sha: "b1e1922ae490ac7eae7904760c2710cf6c0b3b60"
  blueprint_digest: "2ef9a9640421a237820f28c18ed9890a669d3a2564b0b88058b536ca6942c98d"
  evidence_refs:
    - ".agentplane/tasks/202612290718-5C4JTQ/README.md"
    - ".agentplane/tasks/202612290718-5C4JTQ/quality/20261229-072801706-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290718-5C4JTQ/quality/20261229-072801706-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290718-5C4JTQ/quality/20261229-072801706-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290718-5C4JTQ/blueprint/resolved-snapshot.json"
    - "b1e1922ae490ac7eae7904760c2710cf6c0b3b60"
  findings:
    - "Passed 33 Writer unit tests and 11 Chromium table travel tests, TypeScript, Vite build, scoped ESLint and git diff --check."
commit:
  hash: "b1e1922ae490ac7eae7904760c2710cf6c0b3b60"
  message: "🐛 5C4JTQ code: Keep Writer pointer edits on the visible page of split merged cells"
comments:
  -
    author: "CODER"
    body: "Start: Verify and repair Writer cursor coordinates for clicks in split merged cells."
  -
    author: "CODER"
    body: "Verified: Passed 33 Writer unit tests and 11 Chromium table travel tests, TypeScript, Vite build, scoped ESLint and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T07:18:35.437Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify and repair Writer cursor coordinates for clicks in split merged cells."
  -
    type: "verify"
    at: "2026-12-29T07:28:00.549Z"
    author: "CODER"
    state: "ok"
    note: "Passed 33 Writer unit tests and 11 Chromium table travel tests, TypeScript, Vite build, scoped ESLint and git diff --check."
  -
    type: "status"
    at: "2026-12-29T07:30:10.725Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 33 Writer unit tests and 11 Chromium table travel tests, TypeScript, Vite build, scoped ESLint and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T07:30:10.726Z"
doc_updated_by: "CODER"
description: "Trace existing Writer pointer hits in merged cell continuations against pinned Writer layout code. Repair confirmed cursor and editing discrepancies with focused tests."
sections:
  Summary: "Check pointer editing across merged Writer table fragments."
  Scope: "Writer pointer geometry, table selection and caret projection and focused tests for existing controls."
  Plan: "Inspect native cell hit testing. Reproduce editing across a split vertical merge. Fix verified deviations and check pointer selection, typing and history."
  Verify Steps: "Compare pinned SwCursor and frame geometry, run targeted Writer unit and browser tests, scoped lint and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T07:28:00.549Z — VERIFY — ok

    By: CODER

    Note: Passed 33 Writer unit tests and 11 Chromium table travel tests, TypeScript, Vite build, scoped ESLint and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T07:27:58.792Z, excerpt_hash=sha256:914e71dc4d8e5232a5f547162aa996a7a0b15e9dbc3027053d916c3125fd299f

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290718-5C4JTQ/blueprint/resolved-snapshot.json
    - old_digest: 2ef9a9640421a237820f28c18ed9890a669d3a2564b0b88058b536ca6942c98d
    - current_digest: 2ef9a9640421a237820f28c18ed9890a669d3a2564b0b88058b536ca6942c98d
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290718-5C4JTQ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290718-5C4JTQ
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped implementation commit and repeat targeted checks."
  Findings: |-
    Command: npm run test:writer -- writer-table-geometry.test writer-geometry.test native-table-pointer.test --maxWorkers=1
    Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-travel.spec.ts -g "pointer in a covered|covered fragments|mouse drag back|captured row drag|headline arrows|nearest physical headline"
    Result: pass
    Evidence: SwCellFrame and SwLayoutFrame::GetContentPos in sw/source/core/layout/trvlfrm.cxx skip missing text frames and resolve nearest content within a page area. Previously clicks lost input or refocused the first page master. Both click locations now retain visible text through input, with undo and redo verified on the adjacent row.
    Scope: Writer covered cell pointer positioning and focus. No full suite.
id_source: "generated"
---
## Summary

Check pointer editing across merged Writer table fragments.

## Scope

Writer pointer geometry, table selection and caret projection and focused tests for existing controls.

## Plan

Inspect native cell hit testing. Reproduce editing across a split vertical merge. Fix verified deviations and check pointer selection, typing and history.

## Verify Steps

Compare pinned SwCursor and frame geometry, run targeted Writer unit and browser tests, scoped lint and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T07:28:00.549Z — VERIFY — ok

By: CODER

Note: Passed 33 Writer unit tests and 11 Chromium table travel tests, TypeScript, Vite build, scoped ESLint and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T07:27:58.792Z, excerpt_hash=sha256:914e71dc4d8e5232a5f547162aa996a7a0b15e9dbc3027053d916c3125fd299f

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290718-5C4JTQ/blueprint/resolved-snapshot.json
- old_digest: 2ef9a9640421a237820f28c18ed9890a669d3a2564b0b88058b536ca6942c98d
- current_digest: 2ef9a9640421a237820f28c18ed9890a669d3a2564b0b88058b536ca6942c98d
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290718-5C4JTQ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290718-5C4JTQ
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the scoped implementation commit and repeat targeted checks.

## Findings

Command: npm run test:writer -- writer-table-geometry.test writer-geometry.test native-table-pointer.test --maxWorkers=1
Command: node_modules/.bin/playwright test --config apps/office/playwright.config.ts --workers=1 writer-table-travel.spec.ts -g "pointer in a covered|covered fragments|mouse drag back|captured row drag|headline arrows|nearest physical headline"
Result: pass
Evidence: SwCellFrame and SwLayoutFrame::GetContentPos in sw/source/core/layout/trvlfrm.cxx skip missing text frames and resolve nearest content within a page area. Previously clicks lost input or refocused the first page master. Both click locations now retain visible text through input, with undo and redo verified on the adjacent row.
Scope: Writer covered cell pointer positioning and focus. No full suite.
