---
id: "202612030709-5PH7G4"
title: "Connect Calc Paste as Link for the owned worksheet clipboard"
result_summary: "Calc connects native Paste as Link controls and worksheet references with transpose, disjoint clipboard paths, and grouped Undo."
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
  updated_at: "2026-12-03T07:09:28.563Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-03T07:19:22.092Z"
  updated_by: "CODER"
  note: "79 unique targeted scenarios passed after refreshing one obsolete link-guard expectation. Chromium verified linked source edits and history. Typecheck and scoped source checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-03T07:19:35.006Z"
  updated_by: "EVALUATOR"
  note: "The owned Calc clipboard installs native absolute sheet links, including transposed and compacted source paths."
  evaluated_sha: "5b3d2b4bd78e73501bea7eff232a8f6da6274c8f"
  blueprint_digest: "3ccdf3b70a2c2a580ee4a56be6e05f49726cccdcab293a180cedff9965e5d078"
  evidence_refs:
    - ".agentplane/tasks/202612030709-5PH7G4/README.md"
    - ".agentplane/tasks/202612030709-5PH7G4/quality/20261203-071935006-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612030709-5PH7G4/quality/20261203-071935006-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612030709-5PH7G4/quality/20261203-071935006-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612030709-5PH7G4/blueprint/resolved-snapshot.json"
    - "output/calc-next/5PH7G4-targeted.log"
    - "output/calc-next/5PH7G4-context.log"
    - "output/calc-next/5PH7G4-browser.log"
    - "output/calc-next/5PH7G4-provenance.log"
  findings:
    - "79 targeted cases passed across eight files after updating the obsolete context assertion. Chromium verified link creation, source-driven refresh, and Undo/Redo with the system clipboard. Scoped source and pinned evidence checks passed."
commit:
  hash: "5b3d2b4bd78e73501bea7eff232a8f6da6274c8f"
  message: "✨ 5PH7G4 calc: connect Paste As Link to worksheet clipboard"
comments:
  -
    author: "CODER"
    body: "Start: Connect the native owned clipboard link formula path and its selected dialog and worksheet history."
  -
    author: "CODER"
    body: "Verified: 79 targeted cases, Chromium live clipboard references and history, typecheck and scoped provenance passed."
events:
  -
    type: "status"
    at: "2026-12-03T07:09:29.204Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Connect the native owned clipboard link formula path and its selected dialog and worksheet history."
  -
    type: "verify"
    at: "2026-12-03T07:19:22.092Z"
    author: "CODER"
    state: "ok"
    note: "79 unique targeted scenarios passed after refreshing one obsolete link-guard expectation. Chromium verified linked source edits and history. Typecheck and scoped source checks passed."
  -
    type: "status"
    at: "2026-12-03T07:22:15.822Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 79 targeted cases, Chromium live clipboard references and history, typecheck and scoped provenance passed."
doc_version: 3
doc_updated_at: "2026-12-03T07:22:15.824Z"
doc_updated_by: "CODER"
description: "Connect the native link option and slot, absolute sheet references, transposed and disjoint clipboard paths, history and source-specific filter and empty-cell behavior."
sections:
  Summary: |-
    Connect Calc Paste as Link for the owned worksheet clipboard

    Connect the native link option and slot, absolute sheet references, transposed and disjoint clipboard paths, history and source-specific filter and empty-cell behavior.
  Scope: |-
    - In scope: Connect the native link option and slot, absolute sheet references, transposed and disjoint clipboard paths, history and source-specific filter and empty-cell behavior.
    - Out of scope: unrelated refactors not required for "Connect Calc Paste as Link for the owned worksheet clipboard".
  Plan: "Port the native owned-cell clipboard link slot and dialog selection, build absolute worksheet formula references in the original clipboard content and transpose paths, carry flags and native range restrictions through history, and retain selected upstream empty and filter behavior. Covers Calc clipboard workflow and dialog, clipboard document/table/column and view partitions, targeted UX/core tests, registry and suspected issue records. External documents and formats keep their existing independent paste routes."
  Verify Steps: |-
    1. Run focused link, reference, transpose, filtered and disjoint clipboard scenarios on one worker.
    2. Exercise real system clipboard with Paste Special As Link in Chromium, including subsequent source edit and grouped history.
    3. Typecheck and run scoped ESLint/Prettier/JSDoc, boundaries, size, registry/provenance and git diff checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-03T07:19:22.092Z — VERIFY — ok

    By: CODER

    Note: 79 unique targeted scenarios passed after refreshing one obsolete link-guard expectation. Chromium verified linked source edits and history. Typecheck and scoped source checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T07:19:20.187Z, excerpt_hash=sha256:3d54d250540b9ba616097bf22980f2130ffba9f87e93ef7579f2ad7e3c9ef88b

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030709-5PH7G4/blueprint/resolved-snapshot.json
    - old_digest: 3ccdf3b70a2c2a580ee4a56be6e05f49726cccdcab293a180cedff9965e5d078
    - current_digest: 3ccdf3b70a2c2a580ee4a56be6e05f49726cccdcab293a180cedff9965e5d078
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612030709-5PH7G4

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612030709-5PH7G4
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
    - Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-paste-link,calc-cell-clipboard,calc-disjoint-copy,calc-disjoint-paste,calc-merged-clipboard}.test.tsx src/sc/source/ui/view/paste-block.test.ts src/sc/source/core/data/{clipboard-context,clipboard-reference}.test.ts --testTimeout=90000 --maxWorkers=1 --reporter=verbose.
      Result: 78 passed with one obsolete context test that expected owned link construction to throw. The narrow re-run of clipboard-context.test.ts passed after retaining the unsupported object mask in that check. Total 79 unique targeted scenarios.
      Scope: Native Paste As Link slot and options, cross-sheet absolute references, filtered and unfiltered transpose, empty runs, disjoint source and target geometry, Undo/Redo, formatting and existing clipboard boundaries.
    - Command: Launch Calc Vite on port 4178 and use Copy, Paste Special As Link, Undo/Redo and a subsequent source edit in Chromium.
      Result: pass.
      Evidence: Actual native clipboard identity present. Source A1=5 linked to C3. Undo cleared C3, Redo restored 5, and editing A1 to 23 updated the linked C3 to 23.
    - Command: npm run typecheck --workspace @vite-office/office -- --incremental --tsBuildInfoFile <local-build-info>; xargs node_modules/.bin/eslint < output/calc-next/5PH7G4-paths.txt; xargs node_modules/.bin/prettier --check < output/calc-next/5PH7G4-paths.txt; node output/calc-next/5PH7G4-jsdoc.mjs; node scripts/check-module-boundaries.mjs; node scripts/check-file-size.mjs; node_modules/.bin/tsx output/calc-next/5PH7G4-provenance.ts; node_modules/.bin/tsx output/calc-next/5PH7G4-semantics.ts; git diff --check.
      Result: pass.
      Evidence: 19 authored files checked, 15 runtime entries and 186 markers resolved across six capabilities.
    - Preserves the pinned All-mode first empty-run reference (CALC-985), the disjoint destination history-only As Link option (CALC-986), and single-row selective linking of allocated empty source cells (CALC-987).
id_source: "generated"
---
## Summary

Connect Calc Paste as Link for the owned worksheet clipboard

Connect the native link option and slot, absolute sheet references, transposed and disjoint clipboard paths, history and source-specific filter and empty-cell behavior.

## Scope

- In scope: Connect the native link option and slot, absolute sheet references, transposed and disjoint clipboard paths, history and source-specific filter and empty-cell behavior.
- Out of scope: unrelated refactors not required for "Connect Calc Paste as Link for the owned worksheet clipboard".

## Plan

Port the native owned-cell clipboard link slot and dialog selection, build absolute worksheet formula references in the original clipboard content and transpose paths, carry flags and native range restrictions through history, and retain selected upstream empty and filter behavior. Covers Calc clipboard workflow and dialog, clipboard document/table/column and view partitions, targeted UX/core tests, registry and suspected issue records. External documents and formats keep their existing independent paste routes.

## Verify Steps

1. Run focused link, reference, transpose, filtered and disjoint clipboard scenarios on one worker.
2. Exercise real system clipboard with Paste Special As Link in Chromium, including subsequent source edit and grouped history.
3. Typecheck and run scoped ESLint/Prettier/JSDoc, boundaries, size, registry/provenance and git diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-03T07:19:22.092Z — VERIFY — ok

By: CODER

Note: 79 unique targeted scenarios passed after refreshing one obsolete link-guard expectation. Chromium verified linked source edits and history. Typecheck and scoped source checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T07:19:20.187Z, excerpt_hash=sha256:3d54d250540b9ba616097bf22980f2130ffba9f87e93ef7579f2ad7e3c9ef88b

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030709-5PH7G4/blueprint/resolved-snapshot.json
- old_digest: 3ccdf3b70a2c2a580ee4a56be6e05f49726cccdcab293a180cedff9965e5d078
- current_digest: 3ccdf3b70a2c2a580ee4a56be6e05f49726cccdcab293a180cedff9965e5d078
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612030709-5PH7G4

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612030709-5PH7G4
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

- Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-paste-link,calc-cell-clipboard,calc-disjoint-copy,calc-disjoint-paste,calc-merged-clipboard}.test.tsx src/sc/source/ui/view/paste-block.test.ts src/sc/source/core/data/{clipboard-context,clipboard-reference}.test.ts --testTimeout=90000 --maxWorkers=1 --reporter=verbose.
  Result: 78 passed with one obsolete context test that expected owned link construction to throw. The narrow re-run of clipboard-context.test.ts passed after retaining the unsupported object mask in that check. Total 79 unique targeted scenarios.
  Scope: Native Paste As Link slot and options, cross-sheet absolute references, filtered and unfiltered transpose, empty runs, disjoint source and target geometry, Undo/Redo, formatting and existing clipboard boundaries.
- Command: Launch Calc Vite on port 4178 and use Copy, Paste Special As Link, Undo/Redo and a subsequent source edit in Chromium.
  Result: pass.
  Evidence: Actual native clipboard identity present. Source A1=5 linked to C3. Undo cleared C3, Redo restored 5, and editing A1 to 23 updated the linked C3 to 23.
- Command: npm run typecheck --workspace @vite-office/office -- --incremental --tsBuildInfoFile <local-build-info>; xargs node_modules/.bin/eslint < output/calc-next/5PH7G4-paths.txt; xargs node_modules/.bin/prettier --check < output/calc-next/5PH7G4-paths.txt; node output/calc-next/5PH7G4-jsdoc.mjs; node scripts/check-module-boundaries.mjs; node scripts/check-file-size.mjs; node_modules/.bin/tsx output/calc-next/5PH7G4-provenance.ts; node_modules/.bin/tsx output/calc-next/5PH7G4-semantics.ts; git diff --check.
  Result: pass.
  Evidence: 19 authored files checked, 15 runtime entries and 186 markers resolved across six capabilities.
- Preserves the pinned All-mode first empty-run reference (CALC-985), the disjoint destination history-only As Link option (CALC-986), and single-row selective linking of allocated empty source cells (CALC-987).
