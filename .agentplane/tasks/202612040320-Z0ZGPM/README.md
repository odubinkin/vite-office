---
id: "202612040320-Z0ZGPM"
title: "Connect Calc Paste Special Comments to native clipboard note ownership"
result_summary: "connected Calc Paste Special Comments to native clipboard note stores and history"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 11
origin:
  system: "manual"
depends_on:
  - "202612040303-KNZAG7"
tags:
  - "calc"
  - "clipboard"
  - "comments"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T03:21:13.884Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T03:35:09.416Z"
  updated_by: "CODER"
  note: "134 tests passed in 15 targeted Calc suites. Original note copy and Paste Special Comments cases, note-only warnings, independent note snapshots and native note quirks verified. Typecheck, resources, scoped lint, format, JSDoc, file size, boundaries, provenance and diff checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T03:35:11.195Z"
  updated_by: "EVALUATOR"
  note: "Original Calc Comments-only paste, note ownership, clipboard admission, warning and compound history verified."
  evaluated_sha: "a23f1bfa4475da2b60f4867e1acae69531c038f8"
  blueprint_digest: "fb2bc0e6ad8f457ec98b29f556d6fccb26804b43a7409a18698846e610843350"
  evidence_refs:
    - ".agentplane/tasks/202612040320-Z0ZGPM/README.md"
    - ".agentplane/tasks/202612040320-Z0ZGPM/quality/20261204-033511195-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040320-Z0ZGPM/quality/20261204-033511195-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040320-Z0ZGPM/quality/20261204-033511195-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040320-Z0ZGPM/blueprint/resolved-snapshot.json"
    - "output/calc-next/pastenotes-final-calc.log"
    - "output/calc-next/pastenotes-provenance.log"
  findings:
    - "134 targeted tests across 15 affected suites passed. Original testNoteCopyPaste and three pinned UI regressions are ported. CALC-1019 through CALC-1021 are recorded and preserved by regressions."
commit:
  hash: "a23f1bfa4475da2b60f4867e1acae69531c038f8"
  message: "✨ Z0ZGPM calc: connect native Paste Special comments"
comments:
  -
    author: "CODER"
    body: "Start: connect native Comments flags and note clipboard transfer, overwrite warning and undo to the existing Calc owners."
  -
    author: "CODER"
    body: "Verified: native Comments flags, note overwrite warning, copy and transpose, sparse history and originally preserved behavior across 134 targeted tests."
events:
  -
    type: "status"
    at: "2026-12-04T03:21:32.238Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native Comments flags and note clipboard transfer, overwrite warning and undo to the existing Calc owners."
  -
    type: "verify"
    at: "2026-12-04T03:35:09.416Z"
    author: "CODER"
    state: "ok"
    note: "134 tests passed in 15 targeted Calc suites. Original note copy and Paste Special Comments cases, note-only warnings, independent note snapshots and native note quirks verified. Typecheck, resources, scoped lint, format, JSDoc, file size, boundaries, provenance and diff checks passed."
  -
    type: "status"
    at: "2026-12-04T03:36:23.233Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native Comments flags, note overwrite warning, copy and transpose, sparse history and originally preserved behavior across 134 targeted tests."
doc_version: 3
doc_updated_at: "2026-12-04T03:36:23.234Z"
doc_updated_by: "CODER"
description: "Enable the existing Paste Special Comments control and align note copy, transpose, overwrite, skip-empty, linked/structural paste and undo with the native Calc clipboard and note stores."
sections:
  Summary: |-
    Connect Calc Paste Special Comments to native clipboard note ownership

    Enable the existing Paste Special Comments control and align note copy, transpose, overwrite, skip-empty, linked/structural paste and undo with the native Calc clipboard and note stores.
  Scope: "Expose original Paste Special Comments and route note masks through real clipboard and ScPostIt data. Preserve note identity, independent payload and position, and original scalar, skipped, transpose and copy versus cut behavior. Match native overwrite warning and clipboard undo/redo. Existing browser transfer policy and unavailable desktop caption/drawing services retain their current boundaries."
  Plan: "Compare the pinned dialog note flags, note store cloning and selection, destination deletion and replacement warning, and snapshot behavior. Implement through the native Calc clipboard data and dialog owners. Port the pinned note regressions and validate the affected modules."
  Verify Steps: "1. Port the covered pinned note-copy and Paste Special regressions and run focused browser/model checks for note-only paste, warning, skips, transpose, combined paste and undo/redo. 2. Run affected clipboard, document note, structural paste and linked-area checks. 3. Verify typecheck, resources, scoped lint, Prettier, JSDoc, file size, boundaries, provenance and diff."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T03:35:09.416Z — VERIFY — ok

    By: CODER

    Note: 134 tests passed in 15 targeted Calc suites. Original note copy and Paste Special Comments cases, note-only warnings, independent note snapshots and native note quirks verified. Typecheck, resources, scoped lint, format, JSDoc, file size, boundaries, provenance and diff checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T03:35:08.539Z, excerpt_hash=sha256:f33e3e94b0e8ae775256ae084b2b89e15869e0039f02c0e0036f6049f885ae7d

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040320-Z0ZGPM/blueprint/resolved-snapshot.json
    - old_digest: fb2bc0e6ad8f457ec98b29f556d6fccb26804b43a7409a18698846e610843350
    - current_digest: fb2bc0e6ad8f457ec98b29f556d6fccb26804b43a7409a18698846e610843350
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040320-Z0ZGPM

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040320-Z0ZGPM
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the implementation commit to restore the prior clipboard note admission. No user file migration, external write or configuration change is planned."
  Findings: |-
    The Paste Special Comments checkbox emits the original NOTE and ADDNOTES flags. The native overwrite warning uses the actual note store for Add Notes-only paste and the existing scalar query for mixed content. The note query visits only allocated columns and finds the first occupied block without gathering the entire range.

    The clipboard now duplicates real note objects through both its general block handler and the single-row optimization. Scalar flags retain native date, number, string, edit text and formula selection in the note-enabled fast path. Clipboard transpose uses the original column and row transformation for notes, including notes whose cells contain no scalar value. Paste history retains notes and contents in its original undo and redo documents. Non-LOK note clones retain original identity, author and date and own their contents independently.

    CALC-1019 records formula deletion during Comments-only paste. CALC-1020 records the unconditional initial clearing for a packed source with Skip empty cells off. CALC-1021 records the difference between single-row and general empty-cell note handling. All are covered by preserving tests. The original testNoteCopyPaste and tdf139858, tdf158110 and tdf160765 cases run on the browser workbook without desktop drawing captions.

    - Command: `cd apps/office && ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-paste-notes calc-cell-clipboard calc-paste-shift calc-filtered-clipboard calc-disjoint-copy calc-disjoint-paste calc-matrix-clipboard calc-paste-link calc-links calc-external-data clipboard-single-row clipboard-context clipboard-undo-copy clipboard-deletion document.fit-block`.
    - Result: pass.
    - Evidence: 134 tests in 15 affected files in `output/calc-next/pastenotes-final-calc.log`. The nine focused note cases cover checkbox state, sparse notes, original warning, raw NOTE, transposition, single-row and packed-source behavior, ordinary paste and undo/redo.
    - Scope: native note copy, ownership, deletion, history and adjacent clipboard and area-link flows.

    - Command: `npm run typecheck`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, scoped ESLint, Prettier, JSDoc, runtime and source provenance, and `git diff --check`.
    - Result: pass.
    - Evidence: `output/calc-next/pastenotes-{typecheck,resources,boundaries,size,lint,format-final,jsdoc,provenance}.log`; 16 runtime records and one capability record resolve 47 evidence markers with zero semantic violations. Pinned nodes are recorded in `output/calc-next/pastenotes-upstream-graph.log`.
    - Scope: affected source, pinned dialog and note owners, and canonical runtime and source records.

    Desktop drawing captions and LibreOfficeKit-specific note identity and notifications retain their own owners. Only targeted suites ran.
id_source: "generated"
---
## Summary

Connect Calc Paste Special Comments to native clipboard note ownership

Enable the existing Paste Special Comments control and align note copy, transpose, overwrite, skip-empty, linked/structural paste and undo with the native Calc clipboard and note stores.

## Scope

Expose original Paste Special Comments and route note masks through real clipboard and ScPostIt data. Preserve note identity, independent payload and position, and original scalar, skipped, transpose and copy versus cut behavior. Match native overwrite warning and clipboard undo/redo. Existing browser transfer policy and unavailable desktop caption/drawing services retain their current boundaries.

## Plan

Compare the pinned dialog note flags, note store cloning and selection, destination deletion and replacement warning, and snapshot behavior. Implement through the native Calc clipboard data and dialog owners. Port the pinned note regressions and validate the affected modules.

## Verify Steps

1. Port the covered pinned note-copy and Paste Special regressions and run focused browser/model checks for note-only paste, warning, skips, transpose, combined paste and undo/redo. 2. Run affected clipboard, document note, structural paste and linked-area checks. 3. Verify typecheck, resources, scoped lint, Prettier, JSDoc, file size, boundaries, provenance and diff.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T03:35:09.416Z — VERIFY — ok

By: CODER

Note: 134 tests passed in 15 targeted Calc suites. Original note copy and Paste Special Comments cases, note-only warnings, independent note snapshots and native note quirks verified. Typecheck, resources, scoped lint, format, JSDoc, file size, boundaries, provenance and diff checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T03:35:08.539Z, excerpt_hash=sha256:f33e3e94b0e8ae775256ae084b2b89e15869e0039f02c0e0036f6049f885ae7d

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040320-Z0ZGPM/blueprint/resolved-snapshot.json
- old_digest: fb2bc0e6ad8f457ec98b29f556d6fccb26804b43a7409a18698846e610843350
- current_digest: fb2bc0e6ad8f457ec98b29f556d6fccb26804b43a7409a18698846e610843350
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040320-Z0ZGPM

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040320-Z0ZGPM
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the implementation commit to restore the prior clipboard note admission. No user file migration, external write or configuration change is planned.

## Findings

The Paste Special Comments checkbox emits the original NOTE and ADDNOTES flags. The native overwrite warning uses the actual note store for Add Notes-only paste and the existing scalar query for mixed content. The note query visits only allocated columns and finds the first occupied block without gathering the entire range.

The clipboard now duplicates real note objects through both its general block handler and the single-row optimization. Scalar flags retain native date, number, string, edit text and formula selection in the note-enabled fast path. Clipboard transpose uses the original column and row transformation for notes, including notes whose cells contain no scalar value. Paste history retains notes and contents in its original undo and redo documents. Non-LOK note clones retain original identity, author and date and own their contents independently.

CALC-1019 records formula deletion during Comments-only paste. CALC-1020 records the unconditional initial clearing for a packed source with Skip empty cells off. CALC-1021 records the difference between single-row and general empty-cell note handling. All are covered by preserving tests. The original testNoteCopyPaste and tdf139858, tdf158110 and tdf160765 cases run on the browser workbook without desktop drawing captions.

- Command: `cd apps/office && ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-paste-notes calc-cell-clipboard calc-paste-shift calc-filtered-clipboard calc-disjoint-copy calc-disjoint-paste calc-matrix-clipboard calc-paste-link calc-links calc-external-data clipboard-single-row clipboard-context clipboard-undo-copy clipboard-deletion document.fit-block`.
- Result: pass.
- Evidence: 134 tests in 15 affected files in `output/calc-next/pastenotes-final-calc.log`. The nine focused note cases cover checkbox state, sparse notes, original warning, raw NOTE, transposition, single-row and packed-source behavior, ordinary paste and undo/redo.
- Scope: native note copy, ownership, deletion, history and adjacent clipboard and area-link flows.

- Command: `npm run typecheck`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, scoped ESLint, Prettier, JSDoc, runtime and source provenance, and `git diff --check`.
- Result: pass.
- Evidence: `output/calc-next/pastenotes-{typecheck,resources,boundaries,size,lint,format-final,jsdoc,provenance}.log`; 16 runtime records and one capability record resolve 47 evidence markers with zero semantic violations. Pinned nodes are recorded in `output/calc-next/pastenotes-upstream-graph.log`.
- Scope: affected source, pinned dialog and note owners, and canonical runtime and source records.

Desktop drawing captions and LibreOfficeKit-specific note identity and notifications retain their own owners. Only targeted suites ran.
