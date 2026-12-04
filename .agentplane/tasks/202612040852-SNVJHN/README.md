---
id: "202612040852-SNVJHN"
title: "Connect Calc Paired t-test with native matrix formulas and Student probabilities"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "statistics"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T08:52:27.777Z"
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
    at: "2026-12-04T08:52:38.693Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-04T08:52:38.693Z"
doc_updated_by: "CODER"
description: "Connect the original paired two-variable statistics report, live explicit matrix masks and conditional arithmetic, Student distributions, worksheet range selection and compound history."
sections:
  Summary: |-
    Connect Calc Paired t-test with native matrix formulas and Student probabilities

    Connect the original paired two-variable statistics report, live explicit matrix masks and conditional arithmetic, Student distributions, worksheet range selection and compound history.
  Scope: |-
    - In scope: Connect the original paired two-variable statistics report, live explicit matrix masks and conditional arithmetic, Student distributions, worksheet range selection and compound history.
    - Out of scope: unrelated refactors not required for "Connect Calc Paired t-test with native matrix formulas and Student probabilities".
  Plan: "Connect the original modeless Paired t-test using the existing two-variable statistics lifecycle, preserving the original selection, grouping, output layout, live worksheet formulas, editable significance and mean difference, and compound history. Implement the original array condition and branch evaluation responsibilities used by the report's three explicit matrix formulas, including typed range materialization, matrix arithmetic, ISNUMBER and ISODD, and existing SUM, AVERAGE and VAR reducers. Add the pinned Student t right-tail probability and inverse responsibilities and their formula aliases. Preserve original errors, defaults and cross-sheet references. Document confirmed original issues and validate the original report and represented worksheet fixture cases."
  Verify Steps: |-
    1. Port the pinned Paired t-test dialog case and verify all headings and worksheet results, native queue and grouping, typed live recalculation with missing values and errors, exact array mode and compound Undo/Redo.
    2. Verify explicit matrix IF branch selection, nested typed array operators, scalar/array broadcasting, matrix errors and original integer parity behavior. Compare represented Student probability and inverse cases with the pinned FODS fixtures and numerical boundaries.
    3. Run affected Calc tests with one worker, then typecheck, scoped lint and formatting, JSDoc, Calc resources, module boundaries, file size, scoped provenance and git diff --check. Skip the full suite.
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

Connect Calc Paired t-test with native matrix formulas and Student probabilities

Connect the original paired two-variable statistics report, live explicit matrix masks and conditional arithmetic, Student distributions, worksheet range selection and compound history.

## Scope

- In scope: Connect the original paired two-variable statistics report, live explicit matrix masks and conditional arithmetic, Student distributions, worksheet range selection and compound history.
- Out of scope: unrelated refactors not required for "Connect Calc Paired t-test with native matrix formulas and Student probabilities".

## Plan

Connect the original modeless Paired t-test using the existing two-variable statistics lifecycle, preserving the original selection, grouping, output layout, live worksheet formulas, editable significance and mean difference, and compound history. Implement the original array condition and branch evaluation responsibilities used by the report's three explicit matrix formulas, including typed range materialization, matrix arithmetic, ISNUMBER and ISODD, and existing SUM, AVERAGE and VAR reducers. Add the pinned Student t right-tail probability and inverse responsibilities and their formula aliases. Preserve original errors, defaults and cross-sheet references. Document confirmed original issues and validate the original report and represented worksheet fixture cases.

## Verify Steps

1. Port the pinned Paired t-test dialog case and verify all headings and worksheet results, native queue and grouping, typed live recalculation with missing values and errors, exact array mode and compound Undo/Redo.
2. Verify explicit matrix IF branch selection, nested typed array operators, scalar/array broadcasting, matrix errors and original integer parity behavior. Compare represented Student probability and inverse cases with the pinned FODS fixtures and numerical boundaries.
3. Run affected Calc tests with one worker, then typecheck, scoped lint and formatting, JSDoc, Calc resources, module boundaries, file size, scoped provenance and git diff --check. Skip the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
