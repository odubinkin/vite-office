---
id: "202612030647-41CD9F"
title: "Connect merged Calc clipboard rectangles and transpose history"
result_summary: "Calc pastes merged rectangular clipboard data and transposes merge spans with native overlapping destination history."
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
  updated_at: "2026-12-03T06:47:37.078Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-03T06:53:08.490Z"
  updated_by: "CODER"
  note: "52 targeted tests, actual Chromium merged clipboard and history, typecheck, lint, file size, and pinned registry and provenance checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-03T06:53:24.647Z"
  updated_by: "EVALUATOR"
  note: "Merged rectangular clipboard follows the native unmerge and transpose geometry through Calc commands."
  evaluated_sha: "f4773ca25d253d803b6c8941c2b7aa306e54d4ab"
  blueprint_digest: "558d96ada461f2efe6fb9243e8154953b29023ba0c6583d774c39041638e2aa0"
  evidence_refs:
    - ".agentplane/tasks/202612030647-41CD9F/README.md"
    - ".agentplane/tasks/202612030647-41CD9F/quality/20261203-065324647-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612030647-41CD9F/quality/20261203-065324647-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612030647-41CD9F/quality/20261203-065324647-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612030647-41CD9F/blueprint/resolved-snapshot.json"
    - "output/calc-next/41CD9F-targeted.log"
    - "output/calc-next/41CD9F-browser.log"
    - "output/calc-next/41CD9F-provenance.log"
  findings:
    - "52 focused scenarios passed, including both pinned filtered and unfiltered merge-transpose fixtures. Chromium proved the system clipboard identity, swapped merge direction, and Undo/Redo using toolbar controls."
commit:
  hash: "f4773ca25d253d803b6c8941c2b7aa306e54d4ab"
  message: "✨ 41CD9F calc: connect merged clipboard and transpose"
comments:
  -
    author: "CODER"
    body: "Start: Connect represented native merged clipboard rectangles, transposition and worksheet history."
  -
    author: "CODER"
    body: "Verified: 52 targeted tests, real Chromium merged clipboard and history, typecheck and pinned provenance passed."
events:
  -
    type: "status"
    at: "2026-12-03T06:47:37.445Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Connect represented native merged clipboard rectangles, transposition and worksheet history."
  -
    type: "verify"
    at: "2026-12-03T06:53:08.490Z"
    author: "CODER"
    state: "ok"
    note: "52 targeted tests, actual Chromium merged clipboard and history, typecheck, lint, file size, and pinned registry and provenance checks passed."
  -
    type: "status"
    at: "2026-12-03T06:54:27.172Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 52 targeted tests, real Chromium merged clipboard and history, typecheck and pinned provenance passed."
doc_version: 3
doc_updated_at: "2026-12-03T06:54:27.173Z"
doc_updated_by: "CODER"
description: "Port rectangular clipboard overlap handling, merge attribute transposition, and native grouped Undo through Calc Copy and Paste Special."
sections:
  Summary: |-
    Connect merged Calc clipboard rectangles and transpose history

    Port rectangular clipboard overlap handling, merge attribute transposition, and native grouped Undo through Calc Copy and Paste Special.
  Scope: |-
    - In scope: Port rectangular clipboard overlap handling, merge attribute transposition, and native grouped Undo through Calc Copy and Paste Special.
    - Out of scope: unrelated refactors not required for "Connect merged Calc clipboard rectangles and transpose history".
  Plan: "Connect native rectangular clipboard merge geometry, paste-time destination unmerge through the existing DocFunc and grouped Undo, and merge dimensions in attribute transposition including filtered source rows. Keep the original selected-sheet admission, active-sheet traversal and attribute masks. Scope includes clipboard transfer, document and table, cell attributes, iterator and view paste modules, their focused browser and native tests, and corresponding Calc registry and suspected-issue records."
  Verify Steps: |-
    1. Run targeted merge, clipboard, transpose, filtered worksheet, and view paste tests on one worker.
    2. Exercise merged Copy, Paste Transposed and grouped history through Chromium.
    3. Run typecheck, scoped ESLint/Prettier/JSDoc, boundaries, file size, scoped registry/provenance and git diff.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-03T06:53:08.490Z — VERIFY — ok

    By: CODER

    Note: 52 targeted tests, actual Chromium merged clipboard and history, typecheck, lint, file size, and pinned registry and provenance checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T06:53:07.820Z, excerpt_hash=sha256:e908be4569826eac4ccf26de062acc0807c8e6a10ba9c88c61c6834fce5c24ea

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030647-41CD9F/blueprint/resolved-snapshot.json
    - old_digest: 558d96ada461f2efe6fb9243e8154953b29023ba0c6583d774c39041638e2aa0
    - current_digest: 558d96ada461f2efe6fb9243e8154953b29023ba0c6583d774c39041638e2aa0
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612030647-41CD9F

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612030647-41CD9F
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
    - Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-merged-clipboard,calc-cell-clipboard,calc-filtered-clipboard}.test.tsx src/sc/source/core/data/{merge-refresh,clipboard-attribute-copy}.test.ts src/sc/source/ui/view/paste-block.test.ts --testTimeout=90000 --maxWorkers=1 --reporter=verbose.
      Result: pass, 52 scenarios across six files.
      Scope: Merged and filtered clipboard sources, overlapping destination and grouped history, merge anchor transpose, filtered transpose, types, formats and reference and snapshot compatibility. Covers both pinned native merge transpose fixtures through the browser command.
    - Command: Launch the Calc Vite workspace on 127.0.0.1:4178, use Format > Merge and Unmerge Cells, Copy, Edit > Paste Special > Paste Transposed and the Undo and Redo toolbar buttons in Chromium.
      Result: pass.
      Evidence: Clipboard held the actual Calc transfer identity and portable text. The A1:B1 horizontal merge with 7 became a vertical D4:D5 merge. Undo restored independent grid cells and Redo restored the vertical merge with 7.
    - Command: npm run typecheck --workspace @vite-office/office -- --incremental --tsBuildInfoFile <local-build-info>; xargs node_modules/.bin/eslint < output/calc-next/41CD9F-paths.txt; xargs node_modules/.bin/prettier --check < output/calc-next/41CD9F-paths.txt; node output/calc-next/41CD9F-jsdoc.mjs; node scripts/check-module-boundaries.mjs; node scripts/check-file-size.mjs; node_modules/.bin/tsx output/calc-next/41CD9F-provenance.ts; node_modules/.bin/tsx output/calc-next/41CD9F-semantics.ts; git diff --check.
      Result: pass.
      Evidence: Eight changed source and test files checked. Six runtime modules and 80 markers from three capabilities resolved.
    - Retains the native split before the insertion mask is applied (CALC-981) and the source distinction between selected-sheet overlap admission and start-sheet unmerge iteration (CALC-982).
id_source: "generated"
---
## Summary

Connect merged Calc clipboard rectangles and transpose history

Port rectangular clipboard overlap handling, merge attribute transposition, and native grouped Undo through Calc Copy and Paste Special.

## Scope

- In scope: Port rectangular clipboard overlap handling, merge attribute transposition, and native grouped Undo through Calc Copy and Paste Special.
- Out of scope: unrelated refactors not required for "Connect merged Calc clipboard rectangles and transpose history".

## Plan

Connect native rectangular clipboard merge geometry, paste-time destination unmerge through the existing DocFunc and grouped Undo, and merge dimensions in attribute transposition including filtered source rows. Keep the original selected-sheet admission, active-sheet traversal and attribute masks. Scope includes clipboard transfer, document and table, cell attributes, iterator and view paste modules, their focused browser and native tests, and corresponding Calc registry and suspected-issue records.

## Verify Steps

1. Run targeted merge, clipboard, transpose, filtered worksheet, and view paste tests on one worker.
2. Exercise merged Copy, Paste Transposed and grouped history through Chromium.
3. Run typecheck, scoped ESLint/Prettier/JSDoc, boundaries, file size, scoped registry/provenance and git diff.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-03T06:53:08.490Z — VERIFY — ok

By: CODER

Note: 52 targeted tests, actual Chromium merged clipboard and history, typecheck, lint, file size, and pinned registry and provenance checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T06:53:07.820Z, excerpt_hash=sha256:e908be4569826eac4ccf26de062acc0807c8e6a10ba9c88c61c6834fce5c24ea

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030647-41CD9F/blueprint/resolved-snapshot.json
- old_digest: 558d96ada461f2efe6fb9243e8154953b29023ba0c6583d774c39041638e2aa0
- current_digest: 558d96ada461f2efe6fb9243e8154953b29023ba0c6583d774c39041638e2aa0
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612030647-41CD9F

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612030647-41CD9F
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

- Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-merged-clipboard,calc-cell-clipboard,calc-filtered-clipboard}.test.tsx src/sc/source/core/data/{merge-refresh,clipboard-attribute-copy}.test.ts src/sc/source/ui/view/paste-block.test.ts --testTimeout=90000 --maxWorkers=1 --reporter=verbose.
  Result: pass, 52 scenarios across six files.
  Scope: Merged and filtered clipboard sources, overlapping destination and grouped history, merge anchor transpose, filtered transpose, types, formats and reference and snapshot compatibility. Covers both pinned native merge transpose fixtures through the browser command.
- Command: Launch the Calc Vite workspace on 127.0.0.1:4178, use Format > Merge and Unmerge Cells, Copy, Edit > Paste Special > Paste Transposed and the Undo and Redo toolbar buttons in Chromium.
  Result: pass.
  Evidence: Clipboard held the actual Calc transfer identity and portable text. The A1:B1 horizontal merge with 7 became a vertical D4:D5 merge. Undo restored independent grid cells and Redo restored the vertical merge with 7.
- Command: npm run typecheck --workspace @vite-office/office -- --incremental --tsBuildInfoFile <local-build-info>; xargs node_modules/.bin/eslint < output/calc-next/41CD9F-paths.txt; xargs node_modules/.bin/prettier --check < output/calc-next/41CD9F-paths.txt; node output/calc-next/41CD9F-jsdoc.mjs; node scripts/check-module-boundaries.mjs; node scripts/check-file-size.mjs; node_modules/.bin/tsx output/calc-next/41CD9F-provenance.ts; node_modules/.bin/tsx output/calc-next/41CD9F-semantics.ts; git diff --check.
  Result: pass.
  Evidence: Eight changed source and test files checked. Six runtime modules and 80 markers from three capabilities resolved.
- Retains the native split before the insertion mask is applied (CALC-981) and the source distinction between selected-sheet overlap admission and start-sheet unmerge iteration (CALC-982).
