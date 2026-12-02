---
id: "202612021638-F0WGSE"
title: "Connect Writer live word count and selection statistics"
result_summary: "Connected the native modeless Word Count dialog, live selection and document status, and cursor-relative statistics. Verified original ODT and HTML regression fixtures."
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
  - "npm run test:writer -- --maxWorkers 2 WriterWordCount WriterGotoPage WriterMenuBar odt-document-metadata"
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T16:39:04.094Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T16:49:57.510Z"
  updated_by: "CODER"
  note: "The final Writer target passed 34 tests across four files. Three generated resource checks and the production build passed. Module boundaries, JSDoc, file size, policy routing, source tree, provenance, scoped ESLint/Prettier and git diff checks passed. AgentPlane doctor returned OK with its existing hook warning. No full suite was run."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T16:49:58.032Z"
  updated_by: "EVALUATOR"
  note: "The original status field and modeless Word Count child now use the live Writer selection, document and cursor data."
  evaluated_sha: "46d416a333977cfbfed22362e2d42781a189c463"
  blueprint_digest: "356ae3b4efc4d104a887f420175e58738689cdc1609a47926cb694cef2b523f1"
  evidence_refs:
    - ".agentplane/tasks/202612021638-F0WGSE/README.md"
    - ".agentplane/tasks/202612021638-F0WGSE/quality/20261202-164958032-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021638-F0WGSE/quality/20261202-164958032-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021638-F0WGSE/quality/20261202-164958032-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021638-F0WGSE/blueprint/resolved-snapshot.json"
    - "apps/office/src/sw/browser/presentation/WriterWordCount.test.tsx"
    - "34 Writer tests, three resource tests and the production build passed."
  findings:
    - "Focused Writer tests cover the named original ODT and HTML regressions, selected range clipping, before/after cursor boundaries, editing while the dialog is open, and native command placement."
    - "The measured document counts reuse the existing Writer and ODF statistics owner. Punctuation, nonbreaking spaces, and tracked deletions were verified in the mounted workbench."
commit:
  hash: "46d416a333977cfbfed22362e2d42781a189c463"
  message: "🧩 F0WGSE code: Connect Writer live word count and selection statistics"
comments:
  -
    author: "CODER"
    body: "Start: connect document, selection, and cursor statistics to the native Writer word count surfaces."
  -
    author: "CODER"
    body: "Verified: 34 targeted Writer tests, three Writer resource tests, production build and source checks passed."
events:
  -
    type: "status"
    at: "2026-12-02T16:39:04.474Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect document, selection, and cursor statistics to the native Writer word count surfaces."
  -
    type: "verify"
    at: "2026-12-02T16:49:57.510Z"
    author: "CODER"
    state: "ok"
    note: "The final Writer target passed 34 tests across four files. Three generated resource checks and the production build passed. Module boundaries, JSDoc, file size, policy routing, source tree, provenance, scoped ESLint/Prettier and git diff checks passed. AgentPlane doctor returned OK with its existing hook warning. No full suite was run."
  -
    type: "status"
    at: "2026-12-02T16:54:05.824Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 34 targeted Writer tests, three Writer resource tests, production build and source checks passed."
doc_version: 3
doc_updated_at: "2026-12-02T16:54:05.825Z"
doc_updated_by: "CODER"
description: "Expose native word and character statistics via the selected ranges, status bar and modeless Word Count dialog. Reuse the existing Writer counter for displayed text, preserve cursor-relative native counts and port affected upstream regressions."
sections:
  Summary: |-
    Connect Writer live word count and selection statistics

    Expose native word and character statistics via the selected ranges, status bar and modeless Word Count dialog. Reuse the existing Writer counter for displayed text, preserve cursor-relative native counts and port affected upstream regressions.
  Scope: |-
    - In scope: Expose native word and character statistics via the selected ranges, status bar and modeless Word Count dialog. Reuse the existing Writer counter for displayed text, preserve cursor-relative native counts and port affected upstream regressions.
    - Out of scope: unrelated refactors not required for "Connect Writer live word count and selection statistics".
  Plan: "Reuse the native text counts for original selection rings and document statistics. Project native status and modeless window state with cursor-relative counts, port the original UI fixtures, and run targeted regression gates."
  Verify Steps: |-
    1. Run `npm run test:writer -- --maxWorkers 2 WriterWordCount WriterGotoPage WriterMenuBar odt-document-metadata`. Expected: document, selected range, modeless updates, status binding and original count cases pass.
    2. Run `npm run check:writer-resources`, `npm run build`, source tree and provenance checks, dependencies, JSDoc, file size, scoped lint and format, diff and routing checks. Expected: pass.
    3. Run `ap doctor`, record evidence, close via Graphify, and verify a clean checkout. No full suite.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T16:49:57.510Z — VERIFY — ok

    By: CODER

    Note: The final Writer target passed 34 tests across four files. Three generated resource checks and the production build passed. Module boundaries, JSDoc, file size, policy routing, source tree, provenance, scoped ESLint/Prettier and git diff checks passed. AgentPlane doctor returned OK with its existing hook warning. No full suite was run.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T16:39:04.474Z, excerpt_hash=sha256:a83f010869a1e738e7a277452f08074ab198d538ab3dc512d77fcf5d6d8699e1

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202612021638-F0WGSE/blueprint/resolved-snapshot.json
    - old_digest: 356ae3b4efc4d104a887f420175e58738689cdc1609a47926cb694cef2b523f1
    - current_digest: 356ae3b4efc4d104a887f420175e58738689cdc1609a47926cb694cef2b523f1
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021638-F0WGSE

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021638-F0WGSE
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

Connect Writer live word count and selection statistics

Expose native word and character statistics via the selected ranges, status bar and modeless Word Count dialog. Reuse the existing Writer counter for displayed text, preserve cursor-relative native counts and port affected upstream regressions.

## Scope

- In scope: Expose native word and character statistics via the selected ranges, status bar and modeless Word Count dialog. Reuse the existing Writer counter for displayed text, preserve cursor-relative native counts and port affected upstream regressions.
- Out of scope: unrelated refactors not required for "Connect Writer live word count and selection statistics".

## Plan

Reuse the native text counts for original selection rings and document statistics. Project native status and modeless window state with cursor-relative counts, port the original UI fixtures, and run targeted regression gates.

## Verify Steps

1. Run `npm run test:writer -- --maxWorkers 2 WriterWordCount WriterGotoPage WriterMenuBar odt-document-metadata`. Expected: document, selected range, modeless updates, status binding and original count cases pass.
2. Run `npm run check:writer-resources`, `npm run build`, source tree and provenance checks, dependencies, JSDoc, file size, scoped lint and format, diff and routing checks. Expected: pass.
3. Run `ap doctor`, record evidence, close via Graphify, and verify a clean checkout. No full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T16:49:57.510Z — VERIFY — ok

By: CODER

Note: The final Writer target passed 34 tests across four files. Three generated resource checks and the production build passed. Module boundaries, JSDoc, file size, policy routing, source tree, provenance, scoped ESLint/Prettier and git diff checks passed. AgentPlane doctor returned OK with its existing hook warning. No full suite was run.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T16:39:04.474Z, excerpt_hash=sha256:a83f010869a1e738e7a277452f08074ab198d538ab3dc512d77fcf5d6d8699e1

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-writer/.agentplane/tasks/202612021638-F0WGSE/blueprint/resolved-snapshot.json
- old_digest: 356ae3b4efc4d104a887f420175e58738689cdc1609a47926cb694cef2b523f1
- current_digest: 356ae3b4efc4d104a887f420175e58738689cdc1609a47926cb694cef2b523f1
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021638-F0WGSE

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021638-F0WGSE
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
