---
id: "202612040720-F72MTV"
title: "Connect Calc Sampling dialog and native worksheet sampling methods"
result_summary: "101 tests in 9 affected suites, 44 source markers and static checks passed"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "data"
  - "sampling"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T07:21:36.193Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T07:31:29.817Z"
  updated_by: "CODER"
  note: "101 tests in 9 affected suites passed, including both pinned Sampling UI cases. TypeScript, scoped ESLint, Prettier, JSDoc, resources, dependencies, file size, whitespace and 44 provenance markers passed. Preserved CALC-1053 through CALC-1055."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T07:31:49.505Z"
  updated_by: "EVALUATOR"
  note: "Verified the original modeless Sampling workflow, native selection methods and grouped worksheet history."
  evaluated_sha: "46d950def9eaa1869d7a9c19f6ce59a0a3349f17"
  blueprint_digest: "0f8ab59b08ead8142a0209867d0dd5eef5cd87d0e1924d812ec0e54c01af6b7d"
  evidence_refs:
    - ".agentplane/tasks/202612040720-F72MTV/README.md"
    - ".agentplane/tasks/202612040720-F72MTV/quality/20261204-073149505-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040720-F72MTV/quality/20261204-073149505-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040720-F72MTV/quality/20261204-073149505-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040720-F72MTV/blueprint/resolved-snapshot.json"
    - "101 tests in 9 affected Calc suites"
    - "44 evidence markers in 13 scoped runtime modules"
  findings:
    - "Both pinned Sampling cases and new control, draw, overlap and history scenarios pass. CALC-1053 through CALC-1055 retain original operation behavior."
commit:
  hash: "46d950def9eaa1869d7a9c19f6ce59a0a3349f17"
  message: "✨ F72MTV calc: connect native statistical Sampling and worksheet history"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: native modeless Sampling, original periodic and random modes, and grouped worksheet history."
events:
  -
    type: "status"
    at: "2026-12-04T07:22:10.543Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-04T07:31:29.817Z"
    author: "CODER"
    state: "ok"
    note: "101 tests in 9 affected suites passed, including both pinned Sampling UI cases. TypeScript, scoped ESLint, Prettier, JSDoc, resources, dependencies, file size, whitespace and 44 provenance markers passed. Preserved CALC-1053 through CALC-1055."
  -
    type: "status"
    at: "2026-12-04T07:33:04.905Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native modeless Sampling, original periodic and random modes, and grouped worksheet history."
doc_version: 3
doc_updated_at: "2026-12-04T07:33:04.910Z"
doc_updated_by: "CODER"
description: "Expose the original modeless reference dialog and numeric sample settings. Implement the original periodic and random methods with replacement, without replacement and retaining order by using existing numeric cell dispatch and history. Verify the pinned sampling scenarios and affected Calc suites only."
sections:
  Summary: |-
    Connect Calc Sampling dialog and native worksheet sampling methods

    Expose the original modeless reference dialog and numeric sample settings. Implement the original periodic and random methods with replacement, without replacement and retaining order by using existing numeric cell dispatch and history. Verify the pinned sampling scenarios and affected Calc suites only.
  Scope: |-
    - In scope: Expose the original modeless reference dialog and numeric sample settings. Implement the original periodic and random methods with replacement, without replacement and retaining order by using existing numeric cell dispatch and history. Verify the pinned sampling scenarios and affected Calc suites only.
    - Out of scope: unrelated refactors not required for "Connect Calc Sampling dialog and native worksheet sampling methods".
  Plan: |-
    1. Map the original Sampling slot and modeless reference interface. Reuse the native Calc reference parser, canvas selection and numeric spin controls for Input range, Results to, Period and Sample size.
    2. Implement original periodic row choice and all three random modes, including the native option coupling and per-column selection. Apply numeric results in source order through ScDocFunc::SetValueCell with original compound Sampling history and the existing dispatch.
    3. Preserve original reference, output shape and workbook state semantics. Document confirmed suspicious upstream behavior and keep the worksheet numeric layout close to the pinned source.
    4. Port both pinned Sampling scenarios and add focused checks for random mode constraints, selected output bounds, overlaps and grouped undo. Run only affected tests plus required static verification.
  Verify Steps: "Replay both pinned scenarios in sc/qa/uitest/statistics/sampling.py, including a 3-column periodic sample and 200 draws without replacement from the original Fill Series input. Exercise the native dialog widget defaults, input and output picking, output address cropping, checkbox coupling, the three random modes, Cancel and grouped history. Verify original source order and overlap behavior, per-column sampling and the preserved original affected range contract. Run only affected Sampling, Random Number Generator, Fill Series, worksheet reference and cell history suites with a single worker. Run TypeScript, scoped ESLint, Prettier, JSDoc, resources, dependencies, file size, provenance and whitespace checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T07:31:29.817Z — VERIFY — ok

    By: CODER

    Note: 101 tests in 9 affected suites passed, including both pinned Sampling UI cases. TypeScript, scoped ESLint, Prettier, JSDoc, resources, dependencies, file size, whitespace and 44 provenance markers passed. Preserved CALC-1053 through CALC-1055.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T07:31:29.196Z, excerpt_hash=sha256:54480aa6d3bd11303c6c62c987928f1de75d3f39bb204dbe19756a345b9e4c8d

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040720-F72MTV/blueprint/resolved-snapshot.json
    - old_digest: 0f8ab59b08ead8142a0209867d0dd5eef5cd87d0e1924d812ec0e54c01af6b7d
    - current_digest: 0f8ab59b08ead8142a0209867d0dd5eef5cd87d0e1924d812ec0e54c01af6b7d
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040720-F72MTV

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040720-F72MTV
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
    - Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-sampling,calc-random-fill,calc-fill-series,calc-consolidation,calc-database-range}.test.tsx src/sc/source/core/data/{column3.input,clipboard-undo-copy,document.reference-shift}.test.ts src/sc/source/core/tool/rangeutl.test.ts`.
    - Result: pass.
    - Evidence: 101 tests in 9 affected suites, including both pinned Sampling cases. Additional coverage verifies mode coupling, editable and picked area references, per-column draws, live overlapping values, native notification extent and one-action history.
    - Scope: worksheet Sampling, adjacent reference dialogs, shared native range parser and represented numeric cell history. Full suite omitted as instructed.

    - Command: `npm run typecheck`, `xargs node_modules/.bin/eslint < output/calc-next/sampling-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/sampling-paths.txt`, `node output/calc-next/sampling-jsdoc.mjs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/sampling-provenance.ts` and `git diff --check`.
    - Result: pass.
    - Evidence: 14 authored source files, 13 runtime modules, 44 resolved evidence markers and zero runtime semantic violations.
    - Scope: native browser range and spin inputs, worksheet statistical child windows and original numeric selection. The browser uses Math.random for sampling draws and shares the current disabled Help control.

    - Upstream findings: CALC-1053 preserves the nearest-unused draw order. CALC-1054 preserves the original repaint endpoint. CALC-1055 preserves live reads from overlapping input and output.
id_source: "generated"
---
## Summary

Connect Calc Sampling dialog and native worksheet sampling methods

Expose the original modeless reference dialog and numeric sample settings. Implement the original periodic and random methods with replacement, without replacement and retaining order by using existing numeric cell dispatch and history. Verify the pinned sampling scenarios and affected Calc suites only.

## Scope

- In scope: Expose the original modeless reference dialog and numeric sample settings. Implement the original periodic and random methods with replacement, without replacement and retaining order by using existing numeric cell dispatch and history. Verify the pinned sampling scenarios and affected Calc suites only.
- Out of scope: unrelated refactors not required for "Connect Calc Sampling dialog and native worksheet sampling methods".

## Plan

1. Map the original Sampling slot and modeless reference interface. Reuse the native Calc reference parser, canvas selection and numeric spin controls for Input range, Results to, Period and Sample size.
2. Implement original periodic row choice and all three random modes, including the native option coupling and per-column selection. Apply numeric results in source order through ScDocFunc::SetValueCell with original compound Sampling history and the existing dispatch.
3. Preserve original reference, output shape and workbook state semantics. Document confirmed suspicious upstream behavior and keep the worksheet numeric layout close to the pinned source.
4. Port both pinned Sampling scenarios and add focused checks for random mode constraints, selected output bounds, overlaps and grouped undo. Run only affected tests plus required static verification.

## Verify Steps

Replay both pinned scenarios in sc/qa/uitest/statistics/sampling.py, including a 3-column periodic sample and 200 draws without replacement from the original Fill Series input. Exercise the native dialog widget defaults, input and output picking, output address cropping, checkbox coupling, the three random modes, Cancel and grouped history. Verify original source order and overlap behavior, per-column sampling and the preserved original affected range contract. Run only affected Sampling, Random Number Generator, Fill Series, worksheet reference and cell history suites with a single worker. Run TypeScript, scoped ESLint, Prettier, JSDoc, resources, dependencies, file size, provenance and whitespace checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T07:31:29.817Z — VERIFY — ok

By: CODER

Note: 101 tests in 9 affected suites passed, including both pinned Sampling UI cases. TypeScript, scoped ESLint, Prettier, JSDoc, resources, dependencies, file size, whitespace and 44 provenance markers passed. Preserved CALC-1053 through CALC-1055.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T07:31:29.196Z, excerpt_hash=sha256:54480aa6d3bd11303c6c62c987928f1de75d3f39bb204dbe19756a345b9e4c8d

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040720-F72MTV/blueprint/resolved-snapshot.json
- old_digest: 0f8ab59b08ead8142a0209867d0dd5eef5cd87d0e1924d812ec0e54c01af6b7d
- current_digest: 0f8ab59b08ead8142a0209867d0dd5eef5cd87d0e1924d812ec0e54c01af6b7d
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040720-F72MTV

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040720-F72MTV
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

- Command: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-sampling,calc-random-fill,calc-fill-series,calc-consolidation,calc-database-range}.test.tsx src/sc/source/core/data/{column3.input,clipboard-undo-copy,document.reference-shift}.test.ts src/sc/source/core/tool/rangeutl.test.ts`.
- Result: pass.
- Evidence: 101 tests in 9 affected suites, including both pinned Sampling cases. Additional coverage verifies mode coupling, editable and picked area references, per-column draws, live overlapping values, native notification extent and one-action history.
- Scope: worksheet Sampling, adjacent reference dialogs, shared native range parser and represented numeric cell history. Full suite omitted as instructed.

- Command: `npm run typecheck`, `xargs node_modules/.bin/eslint < output/calc-next/sampling-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/sampling-paths.txt`, `node output/calc-next/sampling-jsdoc.mjs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/sampling-provenance.ts` and `git diff --check`.
- Result: pass.
- Evidence: 14 authored source files, 13 runtime modules, 44 resolved evidence markers and zero runtime semantic violations.
- Scope: native browser range and spin inputs, worksheet statistical child windows and original numeric selection. The browser uses Math.random for sampling draws and shares the current disabled Help control.

- Upstream findings: CALC-1053 preserves the nearest-unused draw order. CALC-1054 preserves the original repaint endpoint. CALC-1055 preserves live reads from overlapping input and output.
