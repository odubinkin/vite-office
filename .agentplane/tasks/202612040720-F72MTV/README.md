---
id: "202612040720-F72MTV"
title: "Connect Calc Sampling dialog and native worksheet sampling methods"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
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
  state: "pending"
  updated_at: null
  updated_by: null
  note: null
  attempts: 0
commit: null
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
events:
  -
    type: "status"
    at: "2026-12-04T07:22:10.543Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-04T07:22:10.543Z"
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
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: ""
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
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
