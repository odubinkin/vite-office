---
id: "202612220629-PWPCJ9"
title: "Align Calc horizontal in-cell edit growth with EditGrowX"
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
  updated_at: "2026-12-22T06:29:47.919Z"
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
    body: "Start: compare Calc horizontal editor growth with upstream."
events:
  -
    type: "status"
    at: "2026-12-22T06:29:48.299Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Calc horizontal editor growth with upstream."
doc_version: 3
doc_updated_at: "2026-12-22T06:29:48.299Z"
doc_updated_by: "CODER"
description: "Audit existing live Calc edit width, directional growth, adjacent contents and pane constraints against upstream."
sections:
  Summary: |-
    Align Calc horizontal in-cell edit growth with EditGrowX

    Audit existing live Calc edit width, directional growth, adjacent contents and pane constraints against upstream.
  Scope: |-
    - In scope: Audit existing live Calc edit width, directional growth, adjacent contents and pane constraints against upstream.
    - Out of scope: unrelated refactors not required for "Align Calc horizontal in-cell edit growth with EditGrowX".
  Plan: "Compare existing Calc in-cell draft layout with EditGrowX, correct verified differences in horizontal sizing, alignment and bounds, cover real editor and pane behavior. Preserve file and dialog behavior."
  Verify Steps: "Trace EditGrowX. Run focused Chrome horizontal editor geometry, neighboring content and pane checks, targeted Calc input tests, scoped lint, types and whitespace."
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

Align Calc horizontal in-cell edit growth with EditGrowX

Audit existing live Calc edit width, directional growth, adjacent contents and pane constraints against upstream.

## Scope

- In scope: Audit existing live Calc edit width, directional growth, adjacent contents and pane constraints against upstream.
- Out of scope: unrelated refactors not required for "Align Calc horizontal in-cell edit growth with EditGrowX".

## Plan

Compare existing Calc in-cell draft layout with EditGrowX, correct verified differences in horizontal sizing, alignment and bounds, cover real editor and pane behavior. Preserve file and dialog behavior.

## Verify Steps

Trace EditGrowX. Run focused Chrome horizontal editor geometry, neighboring content and pane checks, targeted Calc input tests, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
