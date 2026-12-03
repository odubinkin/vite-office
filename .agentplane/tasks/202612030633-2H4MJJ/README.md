---
id: "202612030633-2H4MJJ"
title: "Connect Calc filtered rectangular clipboard copy and paste"
result_summary: "Calc copies rectangular source ranges with filtered rows and pastes through the original visible-row ranges, confirmations and native history."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "frontend"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T06:33:47.606Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-03T06:44:44.801Z"
  updated_by: "CODER"
  note: "69 distinct targeted clipboard cases passed after updating one obsolete unsupported-branch expectation. Chromium real AutoFilter clipboard, history, typecheck and scoped provenance checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-03T06:44:53.041Z"
  updated_by: "EVALUATOR"
  note: "Filtered rectangular copy and paste uses the original range, filter, transpose and history contracts."
  evaluated_sha: "7628690068a636d2bcbc19049affe8d4f1af3f7c"
  blueprint_digest: "a152b6ea2aba7eec29bca04f3f583b1a2f04d29681a4fe809ef560b5a1cf7523"
  evidence_refs:
    - ".agentplane/tasks/202612030633-2H4MJJ/README.md"
    - ".agentplane/tasks/202612030633-2H4MJJ/quality/20261203-064453041-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612030633-2H4MJJ/quality/20261203-064453041-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612030633-2H4MJJ/quality/20261203-064453041-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612030633-2H4MJJ/blueprint/resolved-snapshot.json"
    - "output/calc-next/2H4MJJ-final-tests.log"
    - "output/calc-next/2H4MJJ-paste-block.log"
    - "output/calc-next/2H4MJJ-browser.log"
    - "output/calc-next/2H4MJJ-provenance.log"
  findings:
    - "69 focused scenarios passed across seven files, and Chromium used the actual Calc AutoFilter, system clipboard, Paste and Undo/Redo controls. All scoped source and pinned provenance checks passed."
commit:
  hash: "7628690068a636d2bcbc19049affe8d4f1af3f7c"
  message: "✨ 2H4MJJ calc: connect filtered worksheet clipboard ranges"
comments:
  -
    author: "CODER"
    body: "Start: Port the pinned filtered rectangular clipboard source and destination behavior through the represented browser commands."
  -
    author: "CODER"
    body: "Verified: 69 targeted tests, actual Chromium AutoFilter clipboard and history, typecheck, provenance and scoped checks passed."
events:
  -
    type: "status"
    at: "2026-12-03T06:33:47.990Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Port the pinned filtered rectangular clipboard source and destination behavior through the represented browser commands."
  -
    type: "verify"
    at: "2026-12-03T06:44:44.801Z"
    author: "CODER"
    state: "ok"
    note: "69 distinct targeted clipboard cases passed after updating one obsolete unsupported-branch expectation. Chromium real AutoFilter clipboard, history, typecheck and scoped provenance checks passed."
  -
    type: "status"
    at: "2026-12-03T06:46:13.574Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 69 targeted tests, actual Chromium AutoFilter clipboard and history, typecheck, provenance and scoped checks passed."
doc_version: 3
doc_updated_at: "2026-12-03T06:46:13.574Z"
doc_updated_by: "CODER"
description: "Use native filtered row segments and destination marks in Calc Copy, Paste and Paste Special, with transpose, confirmations and history."
sections:
  Summary: |-
    Connect Calc filtered rectangular clipboard copy and paste

    Use native filtered row segments and destination marks in Calc Copy, Paste and Paste Special, with transpose, confirmations and history.
  Scope: |-
    - In scope: Use native filtered row segments and destination marks in Calc Copy, Paste and Paste Special, with transpose, confirmations and history.
    - Out of scope: unrelated refactors not required for "Connect Calc filtered rectangular clipboard copy and paste".
  Plan: "Compare pinned ScViewFunc copy/paste, ScDocument clipboard and transpose with native tests. Capture filtered source metadata and export visible rows. Share native filtered destination range planning across browser confirmation and ScViewFunc paste, keeping the native tail fit and history scopes. Exercise regular paste, Paste Special, transpose, skip-empty, marks and history. Scope: Calc clipboard browser workbench and workflows, ScViewData/ScViewUtil and clipboard-view helpers, clipboard transfer, clipboard document and table source partitions, focused Calc tests, and their Calc registry/provenance and suspected upstream issue records."
  Verify Steps: |-
    1. Run targeted filtered Rectangular Copy and Paste, clipboard, transpose, filter selection and reference tests with one worker.
    2. Exercise filtered Copy and Paste history through the Chromium clipboard.
    3. Verify typecheck, scoped lint/format/JSDoc, module boundaries, file size, upstream registry/provenance and git diff.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-03T06:44:44.801Z — VERIFY — ok

    By: CODER

    Note: 69 distinct targeted clipboard cases passed after updating one obsolete unsupported-branch expectation. Chromium real AutoFilter clipboard, history, typecheck and scoped provenance checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T06:44:43.892Z, excerpt_hash=sha256:d973c314eebd2765fe55cce00b69f125adb13c5b2b3cca0eb582c25f8975c08f

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030633-2H4MJJ/blueprint/resolved-snapshot.json
    - old_digest: a152b6ea2aba7eec29bca04f3f583b1a2f04d29681a4fe809ef560b5a1cf7523
    - current_digest: a152b6ea2aba7eec29bca04f3f583b1a2f04d29681a4fe809ef560b5a1cf7523
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612030633-2H4MJJ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612030633-2H4MJJ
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
    - Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-filtered-clipboard,calc-cell-clipboard,calc-disjoint-copy,calc-paste-options}.test.tsx src/sc/source/ui/view/{paste-selection,paste-block}.test.ts src/sc/source/core/data/clipboard-reference.test.ts --testTimeout=90000 --maxWorkers=1 --reporter=verbose.
      Result: 68 passed, with one stale expectation in paste-block.test.ts. That assertion expected an unimplemented-filter exception. It now checks the native sheet-capacity resource where a marked rectangle expands into an ordinary filtered sheet tail.
      Scope: Rectangular and disjoint clipboard, original paste confirmations, formula/reference semantics, Transpose, skip-empty, and clipboard history.
    - Command: Rerun the same Vitest command limited to src/sc/source/ui/view/paste-block.test.ts.
      Result: pass, 11 tests. Final combined evidence covers 69 unique cases.
      Scope: Reviewed expectation migration, marked and unmarked range bounds, history and original rejected services.
    - Command: Launch the Calc Vite workspace on 127.0.0.1:4178 and exercise Data > AutoFilter, system Copy, Paste, Undo and Redo in Chromium.
      Result: pass.
      Evidence: Filtering hid the row that contained 999. The system clipboard returned "7\n9" and the native Calc clipboard identity. Paste filled E6 and E7 and left E8 empty. Undo and Redo changed both pasted cells together and the filtered row stayed hidden.
    - Command: npm run typecheck --workspace @vite-office/office -- --incremental --tsBuildInfoFile <local-build-info>; xargs node_modules/.bin/eslint < output/calc-next/2H4MJJ-paths.txt; xargs node_modules/.bin/prettier --check < output/calc-next/2H4MJJ-paths.txt; node output/calc-next/2H4MJJ-jsdoc.mjs; node scripts/check-module-boundaries.mjs; node scripts/check-file-size.mjs; node_modules/.bin/tsx output/calc-next/2H4MJJ-provenance.ts; node_modules/.bin/tsx output/calc-next/2H4MJJ-semantics.ts; git diff --check.
      Result: pass.
      Evidence: Seven changed source and test files checked, five runtime modules mapped, 79 scoped evidence markers resolved across three capabilities.
    - The pinned filtered transpose and skip-empty rectangular fixtures are adapted to the browser command. The original whole-tail fitting behavior is preserved under CALC-283. CALC-978 through CALC-980 record the warning envelope, the physical-height guard after confirmation, and pre-delete offsets with Skip Empty.
id_source: "generated"
---
## Summary

Connect Calc filtered rectangular clipboard copy and paste

Use native filtered row segments and destination marks in Calc Copy, Paste and Paste Special, with transpose, confirmations and history.

## Scope

- In scope: Use native filtered row segments and destination marks in Calc Copy, Paste and Paste Special, with transpose, confirmations and history.
- Out of scope: unrelated refactors not required for "Connect Calc filtered rectangular clipboard copy and paste".

## Plan

Compare pinned ScViewFunc copy/paste, ScDocument clipboard and transpose with native tests. Capture filtered source metadata and export visible rows. Share native filtered destination range planning across browser confirmation and ScViewFunc paste, keeping the native tail fit and history scopes. Exercise regular paste, Paste Special, transpose, skip-empty, marks and history. Scope: Calc clipboard browser workbench and workflows, ScViewData/ScViewUtil and clipboard-view helpers, clipboard transfer, clipboard document and table source partitions, focused Calc tests, and their Calc registry/provenance and suspected upstream issue records.

## Verify Steps

1. Run targeted filtered Rectangular Copy and Paste, clipboard, transpose, filter selection and reference tests with one worker.
2. Exercise filtered Copy and Paste history through the Chromium clipboard.
3. Verify typecheck, scoped lint/format/JSDoc, module boundaries, file size, upstream registry/provenance and git diff.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-03T06:44:44.801Z — VERIFY — ok

By: CODER

Note: 69 distinct targeted clipboard cases passed after updating one obsolete unsupported-branch expectation. Chromium real AutoFilter clipboard, history, typecheck and scoped provenance checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T06:44:43.892Z, excerpt_hash=sha256:d973c314eebd2765fe55cce00b69f125adb13c5b2b3cca0eb582c25f8975c08f

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030633-2H4MJJ/blueprint/resolved-snapshot.json
- old_digest: a152b6ea2aba7eec29bca04f3f583b1a2f04d29681a4fe809ef560b5a1cf7523
- current_digest: a152b6ea2aba7eec29bca04f3f583b1a2f04d29681a4fe809ef560b5a1cf7523
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612030633-2H4MJJ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612030633-2H4MJJ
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

- Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-filtered-clipboard,calc-cell-clipboard,calc-disjoint-copy,calc-paste-options}.test.tsx src/sc/source/ui/view/{paste-selection,paste-block}.test.ts src/sc/source/core/data/clipboard-reference.test.ts --testTimeout=90000 --maxWorkers=1 --reporter=verbose.
  Result: 68 passed, with one stale expectation in paste-block.test.ts. That assertion expected an unimplemented-filter exception. It now checks the native sheet-capacity resource where a marked rectangle expands into an ordinary filtered sheet tail.
  Scope: Rectangular and disjoint clipboard, original paste confirmations, formula/reference semantics, Transpose, skip-empty, and clipboard history.
- Command: Rerun the same Vitest command limited to src/sc/source/ui/view/paste-block.test.ts.
  Result: pass, 11 tests. Final combined evidence covers 69 unique cases.
  Scope: Reviewed expectation migration, marked and unmarked range bounds, history and original rejected services.
- Command: Launch the Calc Vite workspace on 127.0.0.1:4178 and exercise Data > AutoFilter, system Copy, Paste, Undo and Redo in Chromium.
  Result: pass.
  Evidence: Filtering hid the row that contained 999. The system clipboard returned "7\n9" and the native Calc clipboard identity. Paste filled E6 and E7 and left E8 empty. Undo and Redo changed both pasted cells together and the filtered row stayed hidden.
- Command: npm run typecheck --workspace @vite-office/office -- --incremental --tsBuildInfoFile <local-build-info>; xargs node_modules/.bin/eslint < output/calc-next/2H4MJJ-paths.txt; xargs node_modules/.bin/prettier --check < output/calc-next/2H4MJJ-paths.txt; node output/calc-next/2H4MJJ-jsdoc.mjs; node scripts/check-module-boundaries.mjs; node scripts/check-file-size.mjs; node_modules/.bin/tsx output/calc-next/2H4MJJ-provenance.ts; node_modules/.bin/tsx output/calc-next/2H4MJJ-semantics.ts; git diff --check.
  Result: pass.
  Evidence: Seven changed source and test files checked, five runtime modules mapped, 79 scoped evidence markers resolved across three capabilities.
- The pinned filtered transpose and skip-empty rectangular fixtures are adapted to the browser command. The original whole-tail fitting behavior is preserved under CALC-283. CALC-978 through CALC-980 record the warning envelope, the physical-height guard after confirmation, and pre-delete offsets with Skip Empty.
