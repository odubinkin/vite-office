---
id: "202612071220-36DG6T"
title: "Connect Calc Clone Formatting to native attribute clipboard and grid selection"
result_summary: "Calc Clone Formatting applies worksheet attributes from the original standard toolbar."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "cell-format"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-07T12:21:25.436Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-07T12:34:53.873Z"
  updated_by: "CODER"
  note: "103 affected tests, 33 final focused tests with one worker, and all static checks passed; pinned tdf167042 note history verified."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-07T12:35:13.095Z"
  updated_by: "EVALUATOR"
  note: "Native Clone Formatting uses the actual worksheet attribute clipboard and pointer selection."
  evaluated_sha: "20e369f578d5e56663a78dd1177832eeb823038c"
  blueprint_digest: "3ad3c87651eb5283d9b8d4a5df399adc44cb120bd80dd384674c68cc52883bf4"
  evidence_refs:
    - ".agentplane/tasks/202612071220-36DG6T/README.md"
    - ".agentplane/tasks/202612071220-36DG6T/quality/20261207-123513095-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612071220-36DG6T/quality/20261207-123513095-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612071220-36DG6T/quality/20261207-123513095-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612071220-36DG6T/blueprint/resolved-snapshot.json"
    - "103 affected and 33 final focused tests with one worker"
    - "35 verified provenance markers across 15 runtime modules"
  findings:
    - "Pinned tdf167042 retains the original destination note through apply, undo and redo; both original toolbar modes pass."
commit:
  hash: "20e369f578d5e56663a78dd1177832eeb823038c"
  message: "✨ 36DG6T calc: connect native Clone Formatting clipboard"
comments:
  -
    author: "CODER"
    body: "Start: connect original Clone Formatting slot to the Calc attribute clipboard and grid pointer."
  -
    author: "CODER"
    body: "Verified: pinned note preservation, native toolbar modes, clipboard and grid history."
events:
  -
    type: "status"
    at: "2026-12-07T12:21:41.748Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect original Clone Formatting slot to the Calc attribute clipboard and grid pointer."
  -
    type: "verify"
    at: "2026-12-07T12:34:53.873Z"
    author: "CODER"
    state: "ok"
    note: "103 affected tests, 33 final focused tests with one worker, and all static checks passed; pinned tdf167042 note history verified."
  -
    type: "status"
    at: "2026-12-07T12:38:39.068Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: pinned note preservation, native toolbar modes, clipboard and grid history."
doc_version: 3
doc_updated_at: "2026-12-07T12:38:39.069Z"
doc_updated_by: "CODER"
description: "Wire the native FormatPaintbrush slot and toolbar to the existing cell-format clipboard, tracked worksheet selections and paste history. Preserve applies-once and persistent modes, Escape, original clipboard independence, and destination cell values and notes."
sections:
  Summary: |-
    Connect Calc Clone Formatting to native attribute clipboard and grid selection

    Wire the native FormatPaintbrush slot and toolbar to the existing cell-format clipboard, tracked worksheet selections and paste history. Preserve applies-once and persistent modes, Escape, original clipboard independence, and destination cell values and notes.
  Scope: |-
    - In scope: Wire the native FormatPaintbrush slot and toolbar to the existing cell-format clipboard, tracked worksheet selections and paste history. Preserve applies-once and persistent modes, Escape, original clipboard independence, and destination cell values and notes.
    - Out of scope: unrelated refactors not required for "Connect Calc Clone Formatting to native attribute clipboard and grid selection".
  Plan: "Use the original FormatPaintbrush slot, checked state and PersistentCopy argument from the standard toolbar. Keep an independent clipboard document on the Calc view, using the source single-range selection behavior and existing copy and attribute-only paste owners. Apply on worksheet pointer completion and preserve the original one-shot, persistent and Escape behavior. Preserve the host clipboard, protected target admission, notes, values and undo/redo. Use the original toolbar single/double click window and port the pinned tdf167042 note-preservation scenario. Verify affected formatting, clipboard, pointer and command resource suites with one worker and scoped provenance."
  Verify Steps: |-
    1. Port tdf167042 and verify slot identity and state, single and double click, persistent and one-shot pointer application, brush cancellation, protected target admission, clipboard independence, and note, value and attribute history in the mounted workspace.
    2. Run only affected clipboard, formatting, pointer and toolbar suites with one worker. Run typecheck, scoped lint and formatting, docs, Calc resources, dependencies, file-size check, scoped provenance and diff checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-07T12:34:53.873Z — VERIFY — ok

    By: CODER

    Note: 103 affected tests, 33 final focused tests with one worker, and all static checks passed; pinned tdf167042 note history verified.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T12:34:53.234Z, excerpt_hash=sha256:3114339e1f367148907e2bed403aee6389ddc5dec0310d90f5fb41b06fa821ea

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071220-36DG6T/blueprint/resolved-snapshot.json
    - old_digest: 3ad3c87651eb5283d9b8d4a5df399adc44cb120bd80dd384674c68cc52883bf4
    - current_digest: 3ad3c87651eb5283d9b8d4a5df399adc44cb120bd80dd384674c68cc52883bf4
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612071220-36DG6T

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612071220-36DG6T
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
    - Commands: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 src/sc/browser/presentation/calc-{format-paintbrush,paste-notes,pointer-selection,clear-format,cell-styles,input-mode,detective-fill,disjoint-paste}.test.tsx src/sc/browser/controller/pointer-selection.test.ts src/sc/source/core/data/{clipboard-copy,clipboard-undo-copy,clipboard-undo-init}.test.ts src/sc/source/filter/xml/ods-cell-notes.test.ts src/sc/uiconfig/scalc/ui-resources.test.tsx`. Final follow-up, same runner and options with `src/sc/browser/presentation/calc-{format-paintbrush,clear-format,input-mode,detective-fill,ref-conversion}.test.tsx src/sc/uiconfig/scalc/ui-resources.test.tsx`.
    - Result: pass. 103 tests in 14 affected suites, then 33 tests in 6 suites after grouping the FormatShell slot registration and extracting the Escape route.
    - Evidence: The pinned tdf167042 ODS reproduces the B1-to-A1 clone and keeps the original note through apply, Undo and Redo. Single and double-click timing, checked state, disjoint source, protection, native pointer cancellation, Escape, and ordinary clipboard independence also pass.
    - Scope: Worksheet format brush and attribute-only paste, existing formatting controls, pointer handling, and related clipboard and ODS note owners.

    - Commands: `npm run typecheck`, `xargs node_modules/.bin/eslint < output/calc-next/paintbrush-source-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/paintbrush-source-paths.txt`, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/paintbrush-provenance.ts`, `git diff --check`.
    - Result: pass. Scoped provenance resolves 35 markers across 15 runtime modules with zero semantic violations.
    - Scope limitations: browser pointer feedback and the source default 500 ms interval represent the cell brush. Drawing-object styles require the drawing selection owner.
    - Skipped: full suite. Reason: user requires affected suites only to avoid machine overload. Risk: unrelated suites were outside verification scope. Approval: user.
id_source: "generated"
---
## Summary

Connect Calc Clone Formatting to native attribute clipboard and grid selection

Wire the native FormatPaintbrush slot and toolbar to the existing cell-format clipboard, tracked worksheet selections and paste history. Preserve applies-once and persistent modes, Escape, original clipboard independence, and destination cell values and notes.

## Scope

- In scope: Wire the native FormatPaintbrush slot and toolbar to the existing cell-format clipboard, tracked worksheet selections and paste history. Preserve applies-once and persistent modes, Escape, original clipboard independence, and destination cell values and notes.
- Out of scope: unrelated refactors not required for "Connect Calc Clone Formatting to native attribute clipboard and grid selection".

## Plan

Use the original FormatPaintbrush slot, checked state and PersistentCopy argument from the standard toolbar. Keep an independent clipboard document on the Calc view, using the source single-range selection behavior and existing copy and attribute-only paste owners. Apply on worksheet pointer completion and preserve the original one-shot, persistent and Escape behavior. Preserve the host clipboard, protected target admission, notes, values and undo/redo. Use the original toolbar single/double click window and port the pinned tdf167042 note-preservation scenario. Verify affected formatting, clipboard, pointer and command resource suites with one worker and scoped provenance.

## Verify Steps

1. Port tdf167042 and verify slot identity and state, single and double click, persistent and one-shot pointer application, brush cancellation, protected target admission, clipboard independence, and note, value and attribute history in the mounted workspace.
2. Run only affected clipboard, formatting, pointer and toolbar suites with one worker. Run typecheck, scoped lint and formatting, docs, Calc resources, dependencies, file-size check, scoped provenance and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-07T12:34:53.873Z — VERIFY — ok

By: CODER

Note: 103 affected tests, 33 final focused tests with one worker, and all static checks passed; pinned tdf167042 note history verified.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T12:34:53.234Z, excerpt_hash=sha256:3114339e1f367148907e2bed403aee6389ddc5dec0310d90f5fb41b06fa821ea

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071220-36DG6T/blueprint/resolved-snapshot.json
- old_digest: 3ad3c87651eb5283d9b8d4a5df399adc44cb120bd80dd384674c68cc52883bf4
- current_digest: 3ad3c87651eb5283d9b8d4a5df399adc44cb120bd80dd384674c68cc52883bf4
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612071220-36DG6T

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612071220-36DG6T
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

- Commands: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 src/sc/browser/presentation/calc-{format-paintbrush,paste-notes,pointer-selection,clear-format,cell-styles,input-mode,detective-fill,disjoint-paste}.test.tsx src/sc/browser/controller/pointer-selection.test.ts src/sc/source/core/data/{clipboard-copy,clipboard-undo-copy,clipboard-undo-init}.test.ts src/sc/source/filter/xml/ods-cell-notes.test.ts src/sc/uiconfig/scalc/ui-resources.test.tsx`. Final follow-up, same runner and options with `src/sc/browser/presentation/calc-{format-paintbrush,clear-format,input-mode,detective-fill,ref-conversion}.test.tsx src/sc/uiconfig/scalc/ui-resources.test.tsx`.
- Result: pass. 103 tests in 14 affected suites, then 33 tests in 6 suites after grouping the FormatShell slot registration and extracting the Escape route.
- Evidence: The pinned tdf167042 ODS reproduces the B1-to-A1 clone and keeps the original note through apply, Undo and Redo. Single and double-click timing, checked state, disjoint source, protection, native pointer cancellation, Escape, and ordinary clipboard independence also pass.
- Scope: Worksheet format brush and attribute-only paste, existing formatting controls, pointer handling, and related clipboard and ODS note owners.

- Commands: `npm run typecheck`, `xargs node_modules/.bin/eslint < output/calc-next/paintbrush-source-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/paintbrush-source-paths.txt`, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/paintbrush-provenance.ts`, `git diff --check`.
- Result: pass. Scoped provenance resolves 35 markers across 15 runtime modules with zero semantic violations.
- Scope limitations: browser pointer feedback and the source default 500 ms interval represent the cell brush. Drawing-object styles require the drawing selection owner.
- Skipped: full suite. Reason: user requires affected suites only to avoid machine overload. Risk: unrelated suites were outside verification scope. Approval: user.
