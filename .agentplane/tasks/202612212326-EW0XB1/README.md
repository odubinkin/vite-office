---
id: "202612212326-EW0XB1"
title: "Audit Writer Find and Replace viewport and selection retention"
result_summary: "Restored Writer viewport travel to offscreen results while search fields own focus."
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
  updated_at: "2026-12-21T23:27:03.685Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T23:30:33.272Z"
  updated_by: "CODER"
  note: "Verified fab21111a with 71 unit checks and 6 Chrome scenarios covering multipage search and replacement, build, scoped lint, whitespace and typecheck."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T23:30:33.769Z"
  updated_by: "EVALUATOR"
  note: "Successful searches now reveal distant Writer matches while retaining text entry focus."
  evaluated_sha: "fab21111a48ec2b582c727b20081e94eaefb6675"
  blueprint_digest: "578faadaff1cecf308a7de6065a50cdfd8b8a5d0821b1ee8080ab2a8ffe85a2c"
  evidence_refs:
    - ".agentplane/tasks/202612212326-EW0XB1/README.md"
    - ".agentplane/tasks/202612212326-EW0XB1/quality/20261221-233033769-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212326-EW0XB1/quality/20261221-233033769-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212326-EW0XB1/quality/20261221-233033769-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212326-EW0XB1/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-search-toolbar.spec.ts"
    - "apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts"
  findings:
    - "Tested actual geometry and insertion at the restored point after Replace All."
commit:
  hash: "fab21111a48ec2b582c727b20081e94eaefb6675"
  message: "🐛 EW0XB1 code: reveal Writer search matches while text fields own focus"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer Find and Replace selection and viewport retention when editing long documents."
  -
    author: "CODER"
    body: "Verified: Verified six focused Chrome scenarios and 71 unit checks, typecheck, build and scoped lint for Writer search commands."
events:
  -
    type: "status"
    at: "2026-12-21T23:27:04.052Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer Find and Replace selection and viewport retention when editing long documents."
  -
    type: "verify"
    at: "2026-12-21T23:30:33.272Z"
    author: "CODER"
    state: "ok"
    note: "Verified fab21111a with 71 unit checks and 6 Chrome scenarios covering multipage search and replacement, build, scoped lint, whitespace and typecheck."
  -
    type: "status"
    at: "2026-12-21T23:31:43.251Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified six focused Chrome scenarios and 71 unit checks, typecheck, build and scoped lint for Writer search commands."
doc_version: 3
doc_updated_at: "2026-12-21T23:31:43.252Z"
doc_updated_by: "CODER"
description: "Compare connected Writer search replacement commands with upstream text, selection and viewport behavior on long documents. Preserve dialog design and file workflows."
sections:
  Summary: |-
    Audit Writer Find and Replace viewport and selection retention

    Compare connected Writer search replacement commands with upstream text, selection and viewport behavior on long documents. Preserve dialog design and file workflows.
  Scope: |-
    - In scope: Compare connected Writer search replacement commands with upstream text, selection and viewport behavior on long documents. Preserve dialog design and file workflows.
    - Out of scope: unrelated refactors not required for "Audit Writer Find and Replace viewport and selection retention".
  Plan: "Check Writer Find and Replace selection and viewport retention when editing long documents against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer search and replacement handlers in upstream and browser. Run targeted Writer search unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T23:30:33.272Z — VERIFY — ok

    By: CODER

    Note: Verified fab21111a with 71 unit checks and 6 Chrome scenarios covering multipage search and replacement, build, scoped lint, whitespace and typecheck.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T23:30:32.670Z, excerpt_hash=sha256:e85c130c9386b714db72606f3690a54f485eb1b3fbf7e8f256213e130c64bfa7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212326-EW0XB1/blueprint/resolved-snapshot.json
    - old_digest: 578faadaff1cecf308a7de6065a50cdfd8b8a5d0821b1ee8080ab2a8ffe85a2c
    - current_digest: 578faadaff1cecf308a7de6065a50cdfd8b8a5d0821b1ee8080ab2a8ffe85a2c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212326-EW0XB1

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212326-EW0XB1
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
  Findings: "sw/source/uibase/uiview/viewsrch.cxx scrolls to successful FIND and REPLACE results, preserving the stacked cursor on REPLACE_ALL (i#8288). Chrome hid the first match after Enter in the Find field while the last page was visible. Both text inputs now participate in existing editor highlight projection and canvas reveal, without altering dialog behavior or layout. Verified field focus, first and last matches, wrap after Replace, stable origin and subsequent typing after Replace All. Ran npm run test:writer -- WriterSearch.test WriterSearchRanges.test native-search-replace.test --maxWorkers=1 (71 passed), Vite build, Playwright writer-search-toolbar.spec writer-search.spec -g 'distant|restores editor focus|replaces body matches|keeps icon commands' (6 passed with temporary Chrome configuration removed), scoped ESLint and Prettier, npm run typecheck and git diff --cached --check."
id_source: "generated"
---
## Summary

Audit Writer Find and Replace viewport and selection retention

Compare connected Writer search replacement commands with upstream text, selection and viewport behavior on long documents. Preserve dialog design and file workflows.

## Scope

- In scope: Compare connected Writer search replacement commands with upstream text, selection and viewport behavior on long documents. Preserve dialog design and file workflows.
- Out of scope: unrelated refactors not required for "Audit Writer Find and Replace viewport and selection retention".

## Plan

Check Writer Find and Replace selection and viewport retention when editing long documents against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer search and replacement handlers in upstream and browser. Run targeted Writer search unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T23:30:33.272Z — VERIFY — ok

By: CODER

Note: Verified fab21111a with 71 unit checks and 6 Chrome scenarios covering multipage search and replacement, build, scoped lint, whitespace and typecheck.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T23:30:32.670Z, excerpt_hash=sha256:e85c130c9386b714db72606f3690a54f485eb1b3fbf7e8f256213e130c64bfa7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212326-EW0XB1/blueprint/resolved-snapshot.json
- old_digest: 578faadaff1cecf308a7de6065a50cdfd8b8a5d0821b1ee8080ab2a8ffe85a2c
- current_digest: 578faadaff1cecf308a7de6065a50cdfd8b8a5d0821b1ee8080ab2a8ffe85a2c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212326-EW0XB1

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212326-EW0XB1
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

sw/source/uibase/uiview/viewsrch.cxx scrolls to successful FIND and REPLACE results, preserving the stacked cursor on REPLACE_ALL (i#8288). Chrome hid the first match after Enter in the Find field while the last page was visible. Both text inputs now participate in existing editor highlight projection and canvas reveal, without altering dialog behavior or layout. Verified field focus, first and last matches, wrap after Replace, stable origin and subsequent typing after Replace All. Ran npm run test:writer -- WriterSearch.test WriterSearchRanges.test native-search-replace.test --maxWorkers=1 (71 passed), Vite build, Playwright writer-search-toolbar.spec writer-search.spec -g 'distant|restores editor focus|replaces body matches|keeps icon commands' (6 passed with temporary Chrome configuration removed), scoped ESLint and Prettier, npm run typecheck and git diff --cached --check.
