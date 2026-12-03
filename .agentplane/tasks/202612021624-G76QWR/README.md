---
id: "202612021624-G76QWR"
title: "Connect Writer physical page navigation and status"
result_summary: "Connected the native Go to Page dialog, status and bookmark control, adjacent-page slots and shared physical viewport navigation."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 8
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
  - "writer"
verify:
  - "npm run test:writer -- --maxWorkers 2 WriterGotoPage WriterNavigator WriterMenuBar WriterPageLayout view-navigation"
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T16:24:16.506Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T16:35:31.460Z"
  updated_by: "CODER"
  note: "The final Writer target passed 65 tests across seven files, including the affected native assertions from three pinned ODT fixtures. Writer resource checks passed three tests. The production build, tree and provenance, dependencies, JSDoc, file size, scoped ESLint and Prettier, diff, policy routing and AgentPlane doctor passed. No full test suite was run."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T16:35:31.954Z"
  updated_by: "EVALUATOR"
  note: "The existing physical cursor and viewport navigation are connected to native page slots, their mounted dialog and the status control."
  evaluated_sha: "ebdb5f228aac807db9bf566c21657092c3ed7b69"
  blueprint_digest: "dbc1aac6c5b6e015a52ecf4cd9b01b6217188934ba69392fa730390043f65409"
  evidence_refs:
    - ".agentplane/tasks/202612021624-G76QWR/README.md"
    - ".agentplane/tasks/202612021624-G76QWR/quality/20261202-163531954-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021624-G76QWR/quality/20261202-163531954-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021624-G76QWR/quality/20261202-163531954-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021624-G76QWR/blueprint/resolved-snapshot.json"
    - "apps/office/src/sw/browser/presentation/WriterGotoPage.test.tsx"
    - "apps/office/src/sw/browser/presentation/WriterMenuBar.test.tsx"
    - "65 targeted Writer tests, three generated resource tests and the production build passed."
  findings:
    - "Edit menu and status control open the same bounded dialog. Native accelerators, view-only wrapping, physical versus printed status and the status bookmark popup have focused evidence."
    - "The three pinned page fixtures verify the page-jump assertions, including the last page, cancellation, and stable page count. WRITER-828 records native backing-vector equality."
commit:
  hash: "ebdb5f228aac807db9bf566c21657092c3ed7b69"
  message: "🧩 G76QWR code: Connect Writer physical page navigation and status"
comments:
  -
    author: "CODER"
    body: "Start: attach the native physical page dialog, slot, existing Navigator navigation, status and viewport."
  -
    author: "CODER"
    body: "Verified: 65 targeted Writer tests, three resource tests, the production build and source checks passed."
events:
  -
    type: "status"
    at: "2026-12-02T16:24:16.883Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: attach the native physical page dialog, slot, existing Navigator navigation, status and viewport."
  -
    type: "verify"
    at: "2026-12-02T16:35:31.460Z"
    author: "CODER"
    state: "ok"
    note: "The final Writer target passed 65 tests across seven files, including the affected native assertions from three pinned ODT fixtures. Writer resource checks passed three tests. The production build, tree and provenance, dependencies, JSDoc, file size, scoped ESLint and Prettier, diff, policy routing and AgentPlane doctor passed. No full test suite was run."
  -
    type: "status"
    at: "2026-12-02T16:37:19.566Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 65 targeted Writer tests, three resource tests, the production build and source checks passed."
doc_version: 3
doc_updated_at: "2026-12-02T16:37:19.567Z"
doc_updated_by: "CODER"
description: "Connect the native Go to Page command and dialog, the status bar page control, Navigator page entry and native adjacent-page shortcuts to the existing Writer page layout and cursor. Preserve viewport-only navigation as a separate path and use focused tests including the original LibreOffice cases."
sections:
  Summary: |-
    Connect Writer physical page navigation and status

    Connect the native Go to Page command and dialog, the status bar page control, Navigator page entry and native adjacent-page shortcuts to the existing Writer page layout and cursor. Preserve viewport-only navigation as a separate path and use focused tests including the original LibreOffice cases.
  Scope: |-
    - In scope: Connect the native Go to Page command and dialog, the status bar page control, Navigator page entry and native adjacent-page shortcuts to the existing Writer page layout and cursor. Preserve viewport-only navigation as a separate path and use focused tests including the original LibreOffice cases.
    - Out of scope: unrelated refactors not required for "Connect Writer physical page navigation and status".
  Plan: "Register the original page slots and bindings, implement the source bounded Go to Page dialog, route the menu and status control through the actual view, unify Navigator page movement with the viewport binding, and port original page navigation regressions."
  Verify Steps: |-
    1. Run `npm run test:writer -- --maxWorkers 2 WriterGotoPage WriterNavigator WriterMenuBar WriterPageLayout view-navigation`. Expected: native dialog fixtures, status and viewport, direct commands and neighboring flows pass.
    2. Run `npm run build`, `npm run check:writer-resources`, the source tree, provenance, dependencies, JSDoc, file-size, scoped ESLint and Prettier, diff and routing checks. Expected: all pass.
    3. Run `ap doctor`, record verification and evaluator evidence and close via Graphify finish. Use targeted tests only.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T16:35:31.460Z — VERIFY — ok

    By: CODER

    Note: The final Writer target passed 65 tests across seven files, including the affected native assertions from three pinned ODT fixtures. Writer resource checks passed three tests. The production build, tree and provenance, dependencies, JSDoc, file size, scoped ESLint and Prettier, diff, policy routing and AgentPlane doctor passed. No full test suite was run.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T16:24:16.883Z, excerpt_hash=sha256:6a1d8b25242e4aa79ac1895670bb224540d5833b920a334a8553ab47e3d0a236

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202612021624-G76QWR/blueprint/resolved-snapshot.json
    - old_digest: dbc1aac6c5b6e015a52ecf4cd9b01b6217188934ba69392fa730390043f65409
    - current_digest: dbc1aac6c5b6e015a52ecf4cd9b01b6217188934ba69392fa730390043f65409
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021624-G76QWR

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021624-G76QWR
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
  Findings: ""
id_source: "generated"
---
## Summary

Connect Writer physical page navigation and status

Connect the native Go to Page command and dialog, the status bar page control, Navigator page entry and native adjacent-page shortcuts to the existing Writer page layout and cursor. Preserve viewport-only navigation as a separate path and use focused tests including the original LibreOffice cases.

## Scope

- In scope: Connect the native Go to Page command and dialog, the status bar page control, Navigator page entry and native adjacent-page shortcuts to the existing Writer page layout and cursor. Preserve viewport-only navigation as a separate path and use focused tests including the original LibreOffice cases.
- Out of scope: unrelated refactors not required for "Connect Writer physical page navigation and status".

## Plan

Register the original page slots and bindings, implement the source bounded Go to Page dialog, route the menu and status control through the actual view, unify Navigator page movement with the viewport binding, and port original page navigation regressions.

## Verify Steps

1. Run `npm run test:writer -- --maxWorkers 2 WriterGotoPage WriterNavigator WriterMenuBar WriterPageLayout view-navigation`. Expected: native dialog fixtures, status and viewport, direct commands and neighboring flows pass.
2. Run `npm run build`, `npm run check:writer-resources`, the source tree, provenance, dependencies, JSDoc, file-size, scoped ESLint and Prettier, diff and routing checks. Expected: all pass.
3. Run `ap doctor`, record verification and evaluator evidence and close via Graphify finish. Use targeted tests only.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T16:35:31.460Z — VERIFY — ok

By: CODER

Note: The final Writer target passed 65 tests across seven files, including the affected native assertions from three pinned ODT fixtures. Writer resource checks passed three tests. The production build, tree and provenance, dependencies, JSDoc, file size, scoped ESLint and Prettier, diff, policy routing and AgentPlane doctor passed. No full test suite was run.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T16:24:16.883Z, excerpt_hash=sha256:6a1d8b25242e4aa79ac1895670bb224540d5833b920a334a8553ab47e3d0a236

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202612021624-G76QWR/blueprint/resolved-snapshot.json
- old_digest: dbc1aac6c5b6e015a52ecf4cd9b01b6217188934ba69392fa730390043f65409
- current_digest: dbc1aac6c5b6e015a52ecf4cd9b01b6217188934ba69392fa730390043f65409
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021624-G76QWR

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021624-G76QWR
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
