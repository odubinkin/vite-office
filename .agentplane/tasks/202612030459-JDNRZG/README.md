---
id: "202612030459-JDNRZG"
title: "Connect Calc partial-matrix clipboard copy and paste"
result_summary: "Calc copy, paste and Paste Special now handle selections overlapping matrix formulas."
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
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T04:59:44.558Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-03T05:15:14.728Z"
  updated_by: "CODER"
  note: "136 targeted tests across 18 suites passed after obsolete matrix rejection expectations were migrated. Chromium verified system clipboard copy/paste, relative formulas, Undo/Redo and Paste Special. Typecheck, lint/format/JSDoc, module and size gates, and pinned provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-03T05:15:24.348Z"
  updated_by: "EVALUATOR"
  note: "The native clipboard carries matrix overlap through worksheet copy, paste, Paste Special and block history."
  evaluated_sha: "0f8e9f73f61609a98115cb4643c179beead2aaeb"
  blueprint_digest: "9fac5bf9ec8f814ba864f40f32553826915cd00280b29989364d3ed61e0fce1c"
  evidence_refs:
    - ".agentplane/tasks/202612030459-JDNRZG/README.md"
    - ".agentplane/tasks/202612030459-JDNRZG/quality/20261203-051524348-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612030459-JDNRZG/quality/20261203-051524348-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612030459-JDNRZG/quality/20261203-051524348-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612030459-JDNRZG/blueprint/resolved-snapshot.json"
    - "output/calc-next/JDNRZG-tests.log"
    - "output/calc-next/JDNRZG-core-final.log"
    - "output/calc-next/JDNRZG-provenance.log"
  findings:
    - "The original selection and expanded ranges are preserved where needed, actual relative tokens reconstruct origins, and values-only special paste uses the captured cells. Source repeat asymmetry is documented."
commit:
  hash: "0f8e9f73f61609a98115cb4643c179beead2aaeb"
  message: "✨ JDNRZG calc: connect matrix overlap to clipboard commands"
comments:
  -
    author: "CODER"
    body: "Start: connect native partial matrix clipboard ranges to the worksheet copy and paste workflows."
  -
    author: "CODER"
    body: "Verified: 136 targeted tests, real Chromium matrix clipboard transfers and Paste Special, scoped source checks and evidence."
events:
  -
    type: "status"
    at: "2026-12-03T04:59:44.926Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native partial matrix clipboard ranges to the worksheet copy and paste workflows."
  -
    type: "verify"
    at: "2026-12-03T05:15:14.728Z"
    author: "CODER"
    state: "ok"
    note: "136 targeted tests across 18 suites passed after obsolete matrix rejection expectations were migrated. Chromium verified system clipboard copy/paste, relative formulas, Undo/Redo and Paste Special. Typecheck, lint/format/JSDoc, module and size gates, and pinned provenance passed."
  -
    type: "status"
    at: "2026-12-03T05:17:18.461Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 136 targeted tests, real Chromium matrix clipboard transfers and Paste Special, scoped source checks and evidence."
doc_version: 3
doc_updated_at: "2026-12-03T05:17:18.463Z"
doc_updated_by: "CODER"
description: "Connect the existing ScClipParam matrix-range metadata to worksheet copy, ordinary owned paste, the Paste Special dialog, and history. Follow the pinned ScViewFunc and ScClipUtil behavior for source and destination fragments and reuse native cell and range services."
sections:
  Summary: |-
    Connect Calc partial-matrix clipboard copy and paste

    Connect the existing ScClipParam matrix-range metadata to worksheet copy, ordinary owned paste, the Paste Special dialog, and history. Follow the pinned ScViewFunc and ScClipUtil behavior for source and destination fragments and reuse native cell and range services.
  Scope: |-
    - In scope: Connect the existing ScClipParam matrix-range metadata to worksheet copy, ordinary owned paste, the Paste Special dialog, and history. Follow the pinned ScViewFunc and ScClipUtil behavior for source and destination fragments and reuse native cell and range services.
    - Out of scope: unrelated refactors not required for "Connect Calc partial-matrix clipboard copy and paste".
  Plan: "Classify partial array copy using ScClipParam origin/non-origin ranges. Connect native grouped paste, relative formula reconstruction, destination matrix checks, overwrite confirmation, and value-only Paste Special. Port supported source clipboard regressions."
  Verify Steps: |-
    1. Run targeted worksheet clipboard, matrix, history and clipboard core tests.
    2. Exercise origin-only clipboard copy and regular/special paste in Chromium.
    3. Run typecheck, scoped lint/format/JSDoc, boundaries, file size and provenance/registry checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-03T05:15:14.728Z — VERIFY — ok

    By: CODER

    Note: 136 targeted tests across 18 suites passed after obsolete matrix rejection expectations were migrated. Chromium verified system clipboard copy/paste, relative formulas, Undo/Redo and Paste Special. Typecheck, lint/format/JSDoc, module and size gates, and pinned provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T05:15:05.354Z, excerpt_hash=sha256:68b24989e758c025c849fc5deed553daaf6be0f7906547b91b539873d573524b

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030459-JDNRZG/blueprint/resolved-snapshot.json
    - old_digest: 9fac5bf9ec8f814ba864f40f32553826915cd00280b29989364d3ed61e0fce1c
    - current_digest: 9fac5bf9ec8f814ba864f40f32553826915cd00280b29989364d3ed61e0fce1c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612030459-JDNRZG

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612030459-JDNRZG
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
    - Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-matrix-clipboard,calc-matrix-entry,calc-matrix-selection,calc-cell-clipboard,calc-edit-clipboard,calc-clipboard-text-import}.test.tsx src/sc/browser/presentation/calc-matrix-spill.test.ts src/sc/source/core/data/clipboard-{copy,reference,formula-clone,attribute-copy,undo-copy,single-row,context,block}.test.ts src/sc/source/ui/{undo/undocell,view/paste-editability}.test.ts src/sc/source/filter/xml/ods-matrix-formulas.test.ts --testTimeout=90000 --maxWorkers=2.
      Result: 16 files passed. Two legacy tests in the other files expected matrix copying to throw.
      Evidence: The end-to-end clipboard fixtures passed for relative references, pure non-origin fragments, narrowing, mixed ranges, Paste Special, overwrite confirmation and undo/redo.
      Scope: Native worksheet clipboard, matrix, history, editability and ODS regression tests.
    - Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/source/core/data/{clipboard-copy,clipboard-undo-copy}.test.ts --testTimeout=90000 --maxWorkers=1.
      Result: pass.
      Evidence: All 31 tests passed after the two obsolete throw expectations were replaced with matrix metadata and reference checks. The surrounding 16 suites used the same production code, giving 136 distinct passing targeted tests across 18 files.
      Scope: Real core clipboard and direct document cloning, preserving the existing multiline-result limitation.
    - Command: Start Vite with npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort and use the worksheet toolbar and Paste Special shortcut at /calc in Chromium.
      Result: pass.
      Evidence: The Chromium clipboard carried the native MIME identity and plain text 10. The matrix translated to D1:D3, D3 showed 42, Undo removed the cells, and Redo restored the relative formula. Paste Special inserted only 20 in G1.
      Scope: Native browser clipboard transfer, visible worksheet cells and the original dialog.
    - Command: npm run typecheck --workspace @vite-office/office; xargs node_modules/.bin/eslint < output/calc-next/JDNRZG-paths.txt; xargs node_modules/.bin/prettier --check < output/calc-next/JDNRZG-paths.txt; node output/calc-next/JDNRZG-jsdoc.mjs; node scripts/check-module-boundaries.mjs; node scripts/check-file-size.mjs; node_modules/.bin/tsx output/calc-next/JDNRZG-provenance.ts; node_modules/.bin/tsx output/calc-next/JDNRZG-semantics.ts; git diff --check.
      Result: pass.
      Evidence: Typecheck, JSDoc and scoped lint/format passed. Two capabilities resolved 68 evidence markers and 10 production modules resolved source provenance.
      Scope: Changed source, runtime metadata and pinned upstream references.
    - CALC-971 documents the source Repeat command consuming the empty formula text for a token-backed pasted origin, while Redo reuses tokens. Complete-matrix cut and desktop or multi-range clipboard services are outside this copy/paste slice.
id_source: "generated"
---
## Summary

Connect Calc partial-matrix clipboard copy and paste

Connect the existing ScClipParam matrix-range metadata to worksheet copy, ordinary owned paste, the Paste Special dialog, and history. Follow the pinned ScViewFunc and ScClipUtil behavior for source and destination fragments and reuse native cell and range services.

## Scope

- In scope: Connect the existing ScClipParam matrix-range metadata to worksheet copy, ordinary owned paste, the Paste Special dialog, and history. Follow the pinned ScViewFunc and ScClipUtil behavior for source and destination fragments and reuse native cell and range services.
- Out of scope: unrelated refactors not required for "Connect Calc partial-matrix clipboard copy and paste".

## Plan

Classify partial array copy using ScClipParam origin/non-origin ranges. Connect native grouped paste, relative formula reconstruction, destination matrix checks, overwrite confirmation, and value-only Paste Special. Port supported source clipboard regressions.

## Verify Steps

1. Run targeted worksheet clipboard, matrix, history and clipboard core tests.
2. Exercise origin-only clipboard copy and regular/special paste in Chromium.
3. Run typecheck, scoped lint/format/JSDoc, boundaries, file size and provenance/registry checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-03T05:15:14.728Z — VERIFY — ok

By: CODER

Note: 136 targeted tests across 18 suites passed after obsolete matrix rejection expectations were migrated. Chromium verified system clipboard copy/paste, relative formulas, Undo/Redo and Paste Special. Typecheck, lint/format/JSDoc, module and size gates, and pinned provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T05:15:05.354Z, excerpt_hash=sha256:68b24989e758c025c849fc5deed553daaf6be0f7906547b91b539873d573524b

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030459-JDNRZG/blueprint/resolved-snapshot.json
- old_digest: 9fac5bf9ec8f814ba864f40f32553826915cd00280b29989364d3ed61e0fce1c
- current_digest: 9fac5bf9ec8f814ba864f40f32553826915cd00280b29989364d3ed61e0fce1c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612030459-JDNRZG

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612030459-JDNRZG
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

- Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-matrix-clipboard,calc-matrix-entry,calc-matrix-selection,calc-cell-clipboard,calc-edit-clipboard,calc-clipboard-text-import}.test.tsx src/sc/browser/presentation/calc-matrix-spill.test.ts src/sc/source/core/data/clipboard-{copy,reference,formula-clone,attribute-copy,undo-copy,single-row,context,block}.test.ts src/sc/source/ui/{undo/undocell,view/paste-editability}.test.ts src/sc/source/filter/xml/ods-matrix-formulas.test.ts --testTimeout=90000 --maxWorkers=2.
  Result: 16 files passed. Two legacy tests in the other files expected matrix copying to throw.
  Evidence: The end-to-end clipboard fixtures passed for relative references, pure non-origin fragments, narrowing, mixed ranges, Paste Special, overwrite confirmation and undo/redo.
  Scope: Native worksheet clipboard, matrix, history, editability and ODS regression tests.
- Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/source/core/data/{clipboard-copy,clipboard-undo-copy}.test.ts --testTimeout=90000 --maxWorkers=1.
  Result: pass.
  Evidence: All 31 tests passed after the two obsolete throw expectations were replaced with matrix metadata and reference checks. The surrounding 16 suites used the same production code, giving 136 distinct passing targeted tests across 18 files.
  Scope: Real core clipboard and direct document cloning, preserving the existing multiline-result limitation.
- Command: Start Vite with npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort and use the worksheet toolbar and Paste Special shortcut at /calc in Chromium.
  Result: pass.
  Evidence: The Chromium clipboard carried the native MIME identity and plain text 10. The matrix translated to D1:D3, D3 showed 42, Undo removed the cells, and Redo restored the relative formula. Paste Special inserted only 20 in G1.
  Scope: Native browser clipboard transfer, visible worksheet cells and the original dialog.
- Command: npm run typecheck --workspace @vite-office/office; xargs node_modules/.bin/eslint < output/calc-next/JDNRZG-paths.txt; xargs node_modules/.bin/prettier --check < output/calc-next/JDNRZG-paths.txt; node output/calc-next/JDNRZG-jsdoc.mjs; node scripts/check-module-boundaries.mjs; node scripts/check-file-size.mjs; node_modules/.bin/tsx output/calc-next/JDNRZG-provenance.ts; node_modules/.bin/tsx output/calc-next/JDNRZG-semantics.ts; git diff --check.
  Result: pass.
  Evidence: Typecheck, JSDoc and scoped lint/format passed. Two capabilities resolved 68 evidence markers and 10 production modules resolved source provenance.
  Scope: Changed source, runtime metadata and pinned upstream references.
- CALC-971 documents the source Repeat command consuming the empty formula text for a token-backed pasted origin, while Redo reuses tokens. Complete-matrix cut and desktop or multi-range clipboard services are outside this copy/paste slice.
