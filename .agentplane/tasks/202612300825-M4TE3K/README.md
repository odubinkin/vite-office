---
id: "202612300825-M4TE3K"
title: "Keep Calc EditEngine line travel across modifier changes"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-30T08:25:14.564Z"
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
    body: "Start: Replay modifier changes during Calc line movement and correct the remembered coordinate against EditEngine."
events:
  -
    type: "status"
    at: "2026-12-30T08:25:14.960Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Replay modifier changes during Calc line movement and correct the remembered coordinate against EditEngine."
doc_version: 3
doc_updated_at: "2026-12-30T08:25:14.960Z"
doc_updated_by: "CODER"
description: "Compare VCL and EditEngine preferred coordinates with browser Calc input in the grid, formula bar and vertical text. Verify real command resets after standalone modifier presses."
sections:
  Summary: |-
    Keep Calc EditEngine line travel across modifier changes

    Compare VCL and EditEngine preferred coordinates with browser Calc input in the grid, formula bar and vertical text. Verify real command resets after standalone modifier presses.
  Scope: |-
    - In scope: Compare VCL and EditEngine preferred coordinates with browser Calc input in the grid, formula bar and vertical text. Verify real command resets after standalone modifier presses.
    - Out of scope: unrelated refactors not required for "Keep Calc EditEngine line travel across modifier changes".
  Plan: "Keep standalone modifier presses outside the travel reset in Calc edit surfaces while retaining resets on edits, pointer changes and actual commands. Verify with text insertion and replacement in both orientations."
  Verify Steps: "Compare VCL ModKeyChange and EditEngine mnTravelXPos. Reproduce misplaced edits and verify caret retention through empty and short lines in both Calc input surfaces and vertical text. Run targeted Chrome checks, build, scoped TypeScript, lint, formatting and diff checks."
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

Keep Calc EditEngine line travel across modifier changes

Compare VCL and EditEngine preferred coordinates with browser Calc input in the grid, formula bar and vertical text. Verify real command resets after standalone modifier presses.

## Scope

- In scope: Compare VCL and EditEngine preferred coordinates with browser Calc input in the grid, formula bar and vertical text. Verify real command resets after standalone modifier presses.
- Out of scope: unrelated refactors not required for "Keep Calc EditEngine line travel across modifier changes".

## Plan

Keep standalone modifier presses outside the travel reset in Calc edit surfaces while retaining resets on edits, pointer changes and actual commands. Verify with text insertion and replacement in both orientations.

## Verify Steps

Compare VCL ModKeyChange and EditEngine mnTravelXPos. Reproduce misplaced edits and verify caret retention through empty and short lines in both Calc input surfaces and vertical text. Run targeted Chrome checks, build, scoped TypeScript, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
