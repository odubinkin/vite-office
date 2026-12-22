---
id: "202612220304-94S44N"
title: "Audit Writer vertical table selection and scrolling"
result_summary: "Aligned Writer vertical box selection at text and table boundaries."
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
  updated_at: "2026-12-22T03:04:11.708Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T03:11:48.396Z"
  updated_by: "CODER"
  note: "Verified da7407c1c with 82 focused Writer tests and 18 Chrome cases, build, lint, typecheck and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T03:11:48.909Z"
  updated_by: "EVALUATOR"
  note: "Vertical box travel now respects the native text boundary and ordered single-box endpoints."
  evaluated_sha: "da7407c1c0f502d42eb0fcd44aa6914c6f75db8b"
  blueprint_digest: "2e5ea6d6f396363f6936b66ab2d83fe1b9a52d93ed965e3384f2b8be669e57d6"
  evidence_refs:
    - ".agentplane/tasks/202612220304-94S44N/README.md"
    - ".agentplane/tasks/202612220304-94S44N/quality/20261222-031148909-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220304-94S44N/quality/20261222-031148909-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220304-94S44N/quality/20261222-031148909-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220304-94S44N/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/browser/editor/writer-geometry.ts"
  findings:
    - "Both pre-change failures passed in Chrome. Additional checks cover off-screen and wrapped paragraphs."
commit:
  hash: "da7407c1c0f502d42eb0fcd44aa6914c6f75db8b"
  message: "🐛 94S44N code: preserve Writer table cursor travel at paragraph and box edges"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer vertical table selection, uneven cell travel and scrolling."
  -
    author: "CODER"
    body: "Verified: Writer table boundaries, selection reversal and caret reveal passed unit and Chrome checks."
events:
  -
    type: "status"
    at: "2026-12-22T03:04:12.071Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer vertical table selection, uneven cell travel and scrolling."
  -
    type: "verify"
    at: "2026-12-22T03:11:48.396Z"
    author: "CODER"
    state: "ok"
    note: "Verified da7407c1c with 82 focused Writer tests and 18 Chrome cases, build, lint, typecheck and whitespace checks."
  -
    type: "status"
    at: "2026-12-22T03:12:45.246Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer table boundaries, selection reversal and caret reveal passed unit and Chrome checks."
doc_version: 3
doc_updated_at: "2026-12-22T03:12:45.247Z"
doc_updated_by: "CODER"
description: "Compare connected Shift Up and Down travel across uneven Writer table cells with upstream, including cursor reveal. Preserve dialog and file behavior."
sections:
  Summary: |-
    Audit Writer vertical table selection and scrolling

    Compare connected Shift Up and Down travel across uneven Writer table cells with upstream, including cursor reveal. Preserve dialog and file behavior.
  Scope: |-
    - In scope: Compare connected Shift Up and Down travel across uneven Writer table cells with upstream, including cursor reveal. Preserve dialog and file behavior.
    - Out of scope: unrelated refactors not required for "Audit Writer vertical table selection and scrolling".
  Plan: "Check Writer vertical table selection, uneven cell travel and scrolling against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer SwCursor::UpDown and table cursor travel. Run targeted Writer unit and Chrome table navigation checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T03:11:48.396Z — VERIFY — ok

    By: CODER

    Note: Verified da7407c1c with 82 focused Writer tests and 18 Chrome cases, build, lint, typecheck and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T03:11:47.746Z, excerpt_hash=sha256:b8ba64d23fe6b8f27002c454f7756688eaf8147d963d1f721a7be591c5bd36b9

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220304-94S44N/blueprint/resolved-snapshot.json
    - old_digest: 2e5ea6d6f396363f6936b66ab2d83fe1b9a52d93ed965e3384f2b8be669e57d6
    - current_digest: 2e5ea6d6f396363f6936b66ab2d83fe1b9a52d93ed965e3384f2b8be669e57d6
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220304-94S44N

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220304-94S44N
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
  Findings: "Compared sw/source/core/crsr/swcrsr.cxx SwCursor::UpDown and IsSelOvr, crsrsh.cxx SwCursorShell::UpDown, text/frmcrsr.cxx UnitUp_ and layout/trvlfrm.cxx lcl_UpDown. Box moves clear the retained text offset but still use the vertical fallback when the mark forbids a table crossing. Chrome originally left Alpha10 at offset 1 instead of 7. Reversing onto the initial cell then pressing Shift Up also skipped Second and reached Before instead of exchanging endpoints. Both now pass. Added checks of actual focus geometry in a wrapped cell taller than the viewport, single-cell wrapped travel, tall rows and reverse motion. From apps/office ran npm run test:writer -- native-table-cursor-rings.test native-table-traversal.test native-line-margin.test writer-cursor-reveal.test writer-geometry.test --maxWorkers=1 (82 passed). Vite build and Playwright writer-table-travel.spec -g 'Shift vertical travel|Shift travel |Shift arrows |Shift End and Home|vertical travel skips nested|vertical travel from a short|Shift page selection in a table' --workers=1 passed 17 cases, plus one final case selected by -g 'steps one wrapped line up'. Removed temporary Chrome config. Typecheck, scoped eslint and git diff --check passed."
id_source: "generated"
---
## Summary

Audit Writer vertical table selection and scrolling

Compare connected Shift Up and Down travel across uneven Writer table cells with upstream, including cursor reveal. Preserve dialog and file behavior.

## Scope

- In scope: Compare connected Shift Up and Down travel across uneven Writer table cells with upstream, including cursor reveal. Preserve dialog and file behavior.
- Out of scope: unrelated refactors not required for "Audit Writer vertical table selection and scrolling".

## Plan

Check Writer vertical table selection, uneven cell travel and scrolling against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer SwCursor::UpDown and table cursor travel. Run targeted Writer unit and Chrome table navigation checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T03:11:48.396Z — VERIFY — ok

By: CODER

Note: Verified da7407c1c with 82 focused Writer tests and 18 Chrome cases, build, lint, typecheck and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T03:11:47.746Z, excerpt_hash=sha256:b8ba64d23fe6b8f27002c454f7756688eaf8147d963d1f721a7be591c5bd36b9

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220304-94S44N/blueprint/resolved-snapshot.json
- old_digest: 2e5ea6d6f396363f6936b66ab2d83fe1b9a52d93ed965e3384f2b8be669e57d6
- current_digest: 2e5ea6d6f396363f6936b66ab2d83fe1b9a52d93ed965e3384f2b8be669e57d6
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220304-94S44N

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220304-94S44N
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

Compared sw/source/core/crsr/swcrsr.cxx SwCursor::UpDown and IsSelOvr, crsrsh.cxx SwCursorShell::UpDown, text/frmcrsr.cxx UnitUp_ and layout/trvlfrm.cxx lcl_UpDown. Box moves clear the retained text offset but still use the vertical fallback when the mark forbids a table crossing. Chrome originally left Alpha10 at offset 1 instead of 7. Reversing onto the initial cell then pressing Shift Up also skipped Second and reached Before instead of exchanging endpoints. Both now pass. Added checks of actual focus geometry in a wrapped cell taller than the viewport, single-cell wrapped travel, tall rows and reverse motion. From apps/office ran npm run test:writer -- native-table-cursor-rings.test native-table-traversal.test native-line-margin.test writer-cursor-reveal.test writer-geometry.test --maxWorkers=1 (82 passed). Vite build and Playwright writer-table-travel.spec -g 'Shift vertical travel|Shift travel |Shift arrows |Shift End and Home|vertical travel skips nested|vertical travel from a short|Shift page selection in a table' --workers=1 passed 17 cases, plus one final case selected by -g 'steps one wrapped line up'. Removed temporary Chrome config. Typecheck, scoped eslint and git diff --check passed.
