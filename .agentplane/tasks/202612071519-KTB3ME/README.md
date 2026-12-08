---
id: "202612071519-KTB3ME"
title: "Connect Calc native formula RangeFinder highlights and drag editing"
result_summary: "Connected original formula reference highlights, ShowReference preference and source resize/move lifecycle; documented CALC-1079 through CALC-1081."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "ui"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-07T15:21:12.980Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-07T15:45:06.564Z"
  updated_by: "CODER"
  note: "85 scenarios across 16 affected suites including 12 final targeted checks after correcting the stale fill expectation; all static and scoped provenance checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-07T15:45:07.308Z"
  updated_by: "EVALUATOR"
  note: "Native Calc RangeFinder reference scan, rendering, settings and edit tracking verified."
  evaluated_sha: "6ad0114ef0b69a547f90a42a543f325a7f850d47"
  blueprint_digest: "67080a4b997917d7a80070c08dc696d39a0f8191a02633a133479c78d9e2eb4c"
  evidence_refs:
    - ".agentplane/tasks/202612071519-KTB3ME/README.md"
    - ".agentplane/tasks/202612071519-KTB3ME/quality/20261207-154507308-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612071519-KTB3ME/quality/20261207-154507308-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612071519-KTB3ME/quality/20261207-154507308-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612071519-KTB3ME/blueprint/resolved-snapshot.json"
    - "output/calc-next/rangefinder-corrected-tests.log"
    - "output/calc-next/rangefinder-provenance.log"
  findings:
    - "Actual worksheet and editor share the native reference list; original resize, flags, cancellation, clipping, preference and scan validity pass; documented upstream arithmetic and eligibility retained."
commit:
  hash: "6ad0114ef0b69a547f90a42a543f325a7f850d47"
  message: "✨ KTB3ME calc: connect native formula RangeFinder editing"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: native Calc RangeFinder list, editor colors and pane-aware reference dragging; 85 affected scenarios, static guards and provenance passed."
events:
  -
    type: "status"
    at: "2026-12-07T15:21:20.589Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-07T15:45:06.564Z"
    author: "CODER"
    state: "ok"
    note: "85 scenarios across 16 affected suites including 12 final targeted checks after correcting the stale fill expectation; all static and scoped provenance checks passed."
  -
    type: "status"
    at: "2026-12-07T15:46:30.371Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native Calc RangeFinder list, editor colors and pane-aware reference dragging; 85 affected scenarios, static guards and provenance passed."
doc_version: 3
doc_updated_at: "2026-12-07T15:46:30.372Z"
doc_updated_by: "CODER"
description: "Wire the upstream input handler's parsed cell reference ranges, source colours and editing lifetime into Calc's formula line and worksheet. Port original active reference position ranges, corner and edge hit order, anchor-preserving text replacement, pane projection and pointer tracking. Preserve existing cell pointing and native formula syntax ownership."
sections:
  Summary: |-
    Connect Calc native formula RangeFinder highlights and drag editing

    Wire the upstream input handler's parsed cell reference ranges, source colours and editing lifetime into Calc's formula line and worksheet. Port original active reference position ranges, corner and edge hit order, anchor-preserving text replacement, pane projection and pointer tracking. Preserve existing cell pointing and native formula syntax ownership.
  Scope: |-
    - In scope: Wire the upstream input handler's parsed cell reference ranges, source colours and editing lifetime into Calc's formula line and worksheet. Port original active reference position ranges, corner and edge hit order, anchor-preserving text replacement, pane projection and pointer tracking. Preserve existing cell pointing and native formula syntax ownership.
    - Out of scope: unrelated refactors not required for "Connect Calc native formula RangeFinder highlights and drag editing".
  Plan: |-
    1. Port the original ScRangeFindData and ScRangeFindList owners, palette and duplicate/reference recolor policy. Port the native input-substring scanner and reference syntax/absolute flags through the existing Calc address parser. Preserve document ownership, the source 128-reference maximum, quoted text and sheet names, and the original input lifecycle and defaults.
    2. Connect the upstream View options Show references in color control to Office.Calc/Input/ShowReference. Bind the ranges to the active Calc draft, native formula edit projections, and worksheet overlays clipped to each visible pane. Use the existing input editor's sole draft and selection.
    3. Port native RangeFinder hit detection and edge/corner movement with pane-aware pointer capture, preserved absolute/mixed address flags, live source UpdateRange replacements, Escape/cancellation, and the original pointer priority. Keep formula pointing and native document navigation on their existing entry points.
    4. Port applicable pinned upstream coverage and add focused scanner, duplicate color, quoted/R1C1 references, edit lifecycle, options, and mounted grid drag tests. Record confirmed source quirks. Run only affected suites with one worker and the static/provenance guards.
  Verify Steps: |-
    1. Verify source reference scanning, single and range endpoint flags, quoted strings and quoted sheet names, allowed address conventions, duplicate and edited ranges, constructor defaults and original input lifetime.
    2. Verify color highlights, configured admission, actual formula line and cell edit drafts, projected pane outlines, corner/edge dragging, modifier and cancellation precedence, and formula pointing regression through the mounted Calc view.
    3. Run related input, formula reference/editor, grid pointer, options and pane suites with one Vitest worker. Run TypeScript, scoped ESLint and Prettier, docs, resources, dependencies, file size, source tree, provenance and whitespace. Do not run the full suite.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-07T15:45:06.564Z — VERIFY — ok

    By: CODER

    Note: 85 scenarios across 16 affected suites including 12 final targeted checks after correcting the stale fill expectation; all static and scoped provenance checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T15:45:05.908Z, excerpt_hash=sha256:9ab5bdf75475789570aa6385666e8a580f726a5b55f7ba7de7520e00f44a9796

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071519-KTB3ME/blueprint/resolved-snapshot.json
    - old_digest: 67080a4b997917d7a80070c08dc696d39a0f8191a02633a133479c78d9e2eb4c
    - current_digest: 67080a4b997917d7a80070c08dc696d39a0f8191a02633a133479c78d9e2eb4c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612071519-KTB3ME

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612071519-KTB3ME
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
    - Command: from apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-range-finder,calc-pointer-selection,calc-ref-conversion,calc-options,calc-general-options,calc-presenters,calc-pane-commands,calc-auto-fill,calc-page-break-drag,calc-formula-autoinput,calc-matrix-entry}.test.tsx src/sc/source/ui/app/{inputhdl.rangefinder,inputhdl}.test.ts src/sc/source/ui/view/reference-input.test.ts src/sc/source/core/tool/{reffind,address.r1c1}.test.ts`.
      Initial result: 83 passed, one obsolete expectation in the formula/fill view lifetime suite. The previous AutoFill implementation added SC_REFTYPE_FILL. Updated the test to verify entry and cleanup for the actual native fill mode.
    - Command: same Vitest configuration for browser/presentation/calc-range-finder.test.tsx, source/ui/app/inputhdl.rangefinder.test.ts and source/ui/view/reference-input.test.ts.
      Final result: all 12 passed in three suites. Combined latest result: 85 scenarios passed across 16 affected suites. The two pinned Calc address validity cases are exercised through RangeFinder. Coverage includes original formula ownership, source spans/palette, real View option, pane clipping, mouse resize and cancellation, fixed absolute flags, and reference mode lifecycle.
    - Commands: `npm run typecheck`, scoped ESLint and Prettier, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:source-tree`, `git diff --check`.
      Result: pass. The resource check validated 520 commands.
    - Command: `node_modules/.bin/tsx output/calc-next/rangefinder-provenance.ts`.
      Result: pass. Evidence: 18 runtime/provenance modules, one capability record, 49 resolved markers and zero semantic violations.
    - CALC-1079 through CALC-1081 retain original horizontal overflow behavior, live replacement on tracking cancellation and different sheet-span eligibility for paint and pointer hits. Browser textarea paint uses the actual formula draft and native pointer capture projects source tracking. Desktop dark document and LibreOfficeKit services are outside this browser slice. Workbook/external references use the current address parser. The full suite was excluded per user instruction.
id_source: "generated"
---
## Summary

Connect Calc native formula RangeFinder highlights and drag editing

Wire the upstream input handler's parsed cell reference ranges, source colours and editing lifetime into Calc's formula line and worksheet. Port original active reference position ranges, corner and edge hit order, anchor-preserving text replacement, pane projection and pointer tracking. Preserve existing cell pointing and native formula syntax ownership.

## Scope

- In scope: Wire the upstream input handler's parsed cell reference ranges, source colours and editing lifetime into Calc's formula line and worksheet. Port original active reference position ranges, corner and edge hit order, anchor-preserving text replacement, pane projection and pointer tracking. Preserve existing cell pointing and native formula syntax ownership.
- Out of scope: unrelated refactors not required for "Connect Calc native formula RangeFinder highlights and drag editing".

## Plan

1. Port the original ScRangeFindData and ScRangeFindList owners, palette and duplicate/reference recolor policy. Port the native input-substring scanner and reference syntax/absolute flags through the existing Calc address parser. Preserve document ownership, the source 128-reference maximum, quoted text and sheet names, and the original input lifecycle and defaults.
2. Connect the upstream View options Show references in color control to Office.Calc/Input/ShowReference. Bind the ranges to the active Calc draft, native formula edit projections, and worksheet overlays clipped to each visible pane. Use the existing input editor's sole draft and selection.
3. Port native RangeFinder hit detection and edge/corner movement with pane-aware pointer capture, preserved absolute/mixed address flags, live source UpdateRange replacements, Escape/cancellation, and the original pointer priority. Keep formula pointing and native document navigation on their existing entry points.
4. Port applicable pinned upstream coverage and add focused scanner, duplicate color, quoted/R1C1 references, edit lifecycle, options, and mounted grid drag tests. Record confirmed source quirks. Run only affected suites with one worker and the static/provenance guards.

## Verify Steps

1. Verify source reference scanning, single and range endpoint flags, quoted strings and quoted sheet names, allowed address conventions, duplicate and edited ranges, constructor defaults and original input lifetime.
2. Verify color highlights, configured admission, actual formula line and cell edit drafts, projected pane outlines, corner/edge dragging, modifier and cancellation precedence, and formula pointing regression through the mounted Calc view.
3. Run related input, formula reference/editor, grid pointer, options and pane suites with one Vitest worker. Run TypeScript, scoped ESLint and Prettier, docs, resources, dependencies, file size, source tree, provenance and whitespace. Do not run the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-07T15:45:06.564Z — VERIFY — ok

By: CODER

Note: 85 scenarios across 16 affected suites including 12 final targeted checks after correcting the stale fill expectation; all static and scoped provenance checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T15:45:05.908Z, excerpt_hash=sha256:9ab5bdf75475789570aa6385666e8a580f726a5b55f7ba7de7520e00f44a9796

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071519-KTB3ME/blueprint/resolved-snapshot.json
- old_digest: 67080a4b997917d7a80070c08dc696d39a0f8191a02633a133479c78d9e2eb4c
- current_digest: 67080a4b997917d7a80070c08dc696d39a0f8191a02633a133479c78d9e2eb4c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612071519-KTB3ME

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612071519-KTB3ME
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

- Command: from apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-range-finder,calc-pointer-selection,calc-ref-conversion,calc-options,calc-general-options,calc-presenters,calc-pane-commands,calc-auto-fill,calc-page-break-drag,calc-formula-autoinput,calc-matrix-entry}.test.tsx src/sc/source/ui/app/{inputhdl.rangefinder,inputhdl}.test.ts src/sc/source/ui/view/reference-input.test.ts src/sc/source/core/tool/{reffind,address.r1c1}.test.ts`.
  Initial result: 83 passed, one obsolete expectation in the formula/fill view lifetime suite. The previous AutoFill implementation added SC_REFTYPE_FILL. Updated the test to verify entry and cleanup for the actual native fill mode.
- Command: same Vitest configuration for browser/presentation/calc-range-finder.test.tsx, source/ui/app/inputhdl.rangefinder.test.ts and source/ui/view/reference-input.test.ts.
  Final result: all 12 passed in three suites. Combined latest result: 85 scenarios passed across 16 affected suites. The two pinned Calc address validity cases are exercised through RangeFinder. Coverage includes original formula ownership, source spans/palette, real View option, pane clipping, mouse resize and cancellation, fixed absolute flags, and reference mode lifecycle.
- Commands: `npm run typecheck`, scoped ESLint and Prettier, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:source-tree`, `git diff --check`.
  Result: pass. The resource check validated 520 commands.
- Command: `node_modules/.bin/tsx output/calc-next/rangefinder-provenance.ts`.
  Result: pass. Evidence: 18 runtime/provenance modules, one capability record, 49 resolved markers and zero semantic violations.
- CALC-1079 through CALC-1081 retain original horizontal overflow behavior, live replacement on tracking cancellation and different sheet-span eligibility for paint and pointer hits. Browser textarea paint uses the actual formula draft and native pointer capture projects source tracking. Desktop dark document and LibreOfficeKit services are outside this browser slice. Workbook/external references use the current address parser. The full suite was excluded per user instruction.
