---
id: "202612211517-HRX4YQ"
title: "Audit Writer modified arrow travel across table cells"
result_summary: "Aligned word and paragraph travel with Writer table and body text order."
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
  updated_at: "2026-12-21T15:17:55.276Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T15:25:28.760Z"
  updated_by: "CODER"
  note: "Verified a93b647ae with 25 Writer units, 44 browser cases plus 10 navigation cases after final edge adjustment, build, lint, whitespace and typecheck."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T15:25:29.246Z"
  updated_by: "EVALUATOR"
  note: "Modified arrow travel now follows Writer text boundaries through mounted cells."
  evaluated_sha: "a93b647ae62cd55114cb27edf468f1146766f0bd"
  blueprint_digest: "9f0865e508ce8692aea2e6db5ba80a3a3a0e1be97f556ab3df77c41e3db8b13b"
  evidence_refs:
    - ".agentplane/tasks/202612211517-HRX4YQ/README.md"
    - ".agentplane/tasks/202612211517-HRX4YQ/quality/20261221-152529246-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211517-HRX4YQ/quality/20261221-152529246-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211517-HRX4YQ/quality/20261221-152529246-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211517-HRX4YQ/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-navigation.spec.ts"
    - "apps/office/src/sw/browser/editor/writer-geometry.test.ts"
  findings:
    - "Word, paragraph and directional selection verified in text and table cells, including empty edges and replacement typing."
commit:
  hash: "a93b647ae62cd55114cb27edf468f1146766f0bd"
  message: "🐛 HRX4YQ code: route Writer word and paragraph travel across table cells"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer table keyboard travel and selection."
  -
    author: "CODER"
    body: "Verified: Modified Writer arrows passed 25 unit tests, 44 Chrome checks and 10 final table navigation checks, build, lint and typecheck."
events:
  -
    type: "status"
    at: "2026-12-21T15:17:55.636Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table keyboard travel and selection."
  -
    type: "verify"
    at: "2026-12-21T15:25:28.760Z"
    author: "CODER"
    state: "ok"
    note: "Verified a93b647ae with 25 Writer units, 44 browser cases plus 10 navigation cases after final edge adjustment, build, lint, whitespace and typecheck."
  -
    type: "status"
    at: "2026-12-21T15:26:39.475Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Modified Writer arrows passed 25 unit tests, 44 Chrome checks and 10 final table navigation checks, build, lint and typecheck."
doc_version: 3
doc_updated_at: "2026-12-21T15:26:39.476Z"
doc_updated_by: "CODER"
description: "Trace existing Writer word and paragraph keyboard movement and selection at table and body boundaries. Align mounted behavior to upstream without new commands, file or dialog changes."
sections:
  Summary: |-
    Audit Writer modified arrow travel across table cells

    Trace existing Writer word and paragraph keyboard movement and selection at table and body boundaries. Align mounted behavior to upstream without new commands, file or dialog changes.
  Scope: |-
    - In scope: Trace existing Writer word and paragraph keyboard movement and selection at table and body boundaries. Align mounted behavior to upstream without new commands, file or dialog changes.
    - Out of scope: unrelated refactors not required for "Audit Writer modified arrow travel across table cells".
  Plan: "Check modified arrow movement and selection near tables against upstream Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer word and paragraph motion. Run targeted Writer unit tests and table browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T15:25:28.760Z — VERIFY — ok

    By: CODER

    Note: Verified a93b647ae with 25 Writer units, 44 browser cases plus 10 navigation cases after final edge adjustment, build, lint, whitespace and typecheck.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T15:25:28.132Z, excerpt_hash=sha256:59ecb63ea2242884c313b02183c03abe1f22018566a5c3982b91f6c393e09f01

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211517-HRX4YQ/blueprint/resolved-snapshot.json
    - old_digest: 9f0865e508ce8692aea2e6db5ba80a3a3a0e1be97f556ab3df77c41e3db8b13b
    - current_digest: 9f0865e508ce8692aea2e6db5ba80a3a3a0e1be97f556ab3df77c41e3db8b13b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211517-HRX4YQ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211517-HRX4YQ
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
  Findings: "Traced Writer Accelerators.xcu, txtcrsr.cxx, SwWrtShell NxtWrd_, PrvWrd_, FwdPara_, GoCurrPara and BreakIteratorImpl ANYWORD_IGNOREWHITESPACES. Before, Ctrl+Left after alpha beta in a table landed at zero in Chrome. After, it stops at offset six. Shared story traversal now skips repeated headings and follows visible text through empty boxes, body paragraphs, merged redlines and page fragments. Verified typed replacement, Shift selection, and terminal empty nodes. Passed npm run test:writer -- writer-geometry.test.ts writer-table-geometry.test.ts browser-writer-edit-window.test.ts writer-selection.test.ts --maxWorkers=1 (25), targeted Chrome writer-table-navigation writer-table-travel writer-repeated-click writer-viewport (44), and a fresh build with writer-table-navigation (10 including the added empty-document edge case). npm run typecheck, scoped ESLint, Prettier and git diff --cached --check passed. Temporary Chrome configuration removed."
id_source: "generated"
---
## Summary

Audit Writer modified arrow travel across table cells

Trace existing Writer word and paragraph keyboard movement and selection at table and body boundaries. Align mounted behavior to upstream without new commands, file or dialog changes.

## Scope

- In scope: Trace existing Writer word and paragraph keyboard movement and selection at table and body boundaries. Align mounted behavior to upstream without new commands, file or dialog changes.
- Out of scope: unrelated refactors not required for "Audit Writer modified arrow travel across table cells".

## Plan

Check modified arrow movement and selection near tables against upstream Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer word and paragraph motion. Run targeted Writer unit tests and table browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T15:25:28.760Z — VERIFY — ok

By: CODER

Note: Verified a93b647ae with 25 Writer units, 44 browser cases plus 10 navigation cases after final edge adjustment, build, lint, whitespace and typecheck.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T15:25:28.132Z, excerpt_hash=sha256:59ecb63ea2242884c313b02183c03abe1f22018566a5c3982b91f6c393e09f01

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211517-HRX4YQ/blueprint/resolved-snapshot.json
- old_digest: 9f0865e508ce8692aea2e6db5ba80a3a3a0e1be97f556ab3df77c41e3db8b13b
- current_digest: 9f0865e508ce8692aea2e6db5ba80a3a3a0e1be97f556ab3df77c41e3db8b13b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211517-HRX4YQ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211517-HRX4YQ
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

Traced Writer Accelerators.xcu, txtcrsr.cxx, SwWrtShell NxtWrd_, PrvWrd_, FwdPara_, GoCurrPara and BreakIteratorImpl ANYWORD_IGNOREWHITESPACES. Before, Ctrl+Left after alpha beta in a table landed at zero in Chrome. After, it stops at offset six. Shared story traversal now skips repeated headings and follows visible text through empty boxes, body paragraphs, merged redlines and page fragments. Verified typed replacement, Shift selection, and terminal empty nodes. Passed npm run test:writer -- writer-geometry.test.ts writer-table-geometry.test.ts browser-writer-edit-window.test.ts writer-selection.test.ts --maxWorkers=1 (25), targeted Chrome writer-table-navigation writer-table-travel writer-repeated-click writer-viewport (44), and a fresh build with writer-table-navigation (10 including the added empty-document edge case). npm run typecheck, scoped ESLint, Prettier and git diff --cached --check passed. Temporary Chrome configuration removed.
