---
id: "202612211709-G1P2Y4"
title: "Align Calc status press and zoom slider interactions"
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
  updated_at: "2026-12-21T17:09:51.322Z"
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
    body: "Start: inspect Calc status fields and zoom slider interaction timing and focus."
events:
  -
    type: "status"
    at: "2026-12-21T17:09:51.684Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc status fields and zoom slider interaction timing and focus."
doc_version: 3
doc_updated_at: "2026-12-21T17:09:51.684Z"
doc_updated_by: "CODER"
description: "Review already connected Calc status fields and zoom handling against VCL and svx. Correct input timing, focus and slider discrepancies without dialog or file workflow changes."
sections:
  Summary: |-
    Align Calc status press and zoom slider interactions

    Review already connected Calc status fields and zoom handling against VCL and svx. Correct input timing, focus and slider discrepancies without dialog or file workflow changes.
  Scope: |-
    - In scope: Review already connected Calc status fields and zoom handling against VCL and svx. Correct input timing, focus and slider discrepancies without dialog or file workflow changes.
    - Out of scope: unrelated refactors not required for "Align Calc status press and zoom slider interactions".
  Plan: "Check Calc status fields and zoom slider interaction timing and focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL and svx status handlers. Run targeted Calc status and zoom unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Align Calc status press and zoom slider interactions

Review already connected Calc status fields and zoom handling against VCL and svx. Correct input timing, focus and slider discrepancies without dialog or file workflow changes.

## Scope

- In scope: Review already connected Calc status fields and zoom handling against VCL and svx. Correct input timing, focus and slider discrepancies without dialog or file workflow changes.
- Out of scope: unrelated refactors not required for "Align Calc status press and zoom slider interactions".

## Plan

Check Calc status fields and zoom slider interaction timing and focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL and svx status handlers. Run targeted Calc status and zoom unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
