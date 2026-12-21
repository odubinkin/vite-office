---
id: "202612211318-JSS1SS"
title: "Audit Calc fill handle gestures and previews"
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
  updated_at: "2026-12-21T13:18:39.355Z"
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
    body: "Start: inspect Calc fill handle behavior."
events:
  -
    type: "status"
    at: "2026-12-21T13:18:39.736Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc fill handle behavior."
doc_version: 3
doc_updated_at: "2026-12-21T13:18:39.736Z"
doc_updated_by: "CODER"
description: "Compare the connected Calc autofill handle with native Calc. Check direction, preview, modifier tracking, cancellation and release. Fix verified discrepancies without adding UI commands."
sections:
  Summary: |-
    Audit Calc fill handle gestures and previews

    Compare the connected Calc autofill handle with native Calc. Check direction, preview, modifier tracking, cancellation and release. Fix verified discrepancies without adding UI commands.
  Scope: |-
    - In scope: Compare the connected Calc autofill handle with native Calc. Check direction, preview, modifier tracking, cancellation and release. Fix verified discrepancies without adding UI commands.
    - Out of scope: unrelated refactors not required for "Audit Calc fill handle gestures and previews".
  Plan: "Check fill handle direction, preview, modifiers, cancellation and release against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace native Calc fill handle behavior. Run targeted Calc unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc fill handle gestures and previews

Compare the connected Calc autofill handle with native Calc. Check direction, preview, modifier tracking, cancellation and release. Fix verified discrepancies without adding UI commands.

## Scope

- In scope: Compare the connected Calc autofill handle with native Calc. Check direction, preview, modifier tracking, cancellation and release. Fix verified discrepancies without adding UI commands.
- Out of scope: unrelated refactors not required for "Audit Calc fill handle gestures and previews".

## Plan

Check fill handle direction, preview, modifiers, cancellation and release against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace native Calc fill handle behavior. Run targeted Calc unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
