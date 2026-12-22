---
id: "202612220639-DSKX9E"
title: "Check mirrored and uneven Calc edit growth"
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
  updated_at: "2026-12-22T06:39:25.731Z"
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
    body: "Start: compare Calc mirrored and centered editor growth with upstream."
events:
  -
    type: "status"
    at: "2026-12-22T06:39:26.094Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Calc mirrored and centered editor growth with upstream."
doc_version: 3
doc_updated_at: "2026-12-22T06:39:26.094Z"
doc_updated_by: "CODER"
description: "Verify live Calc draft alignment on RTL sheets and uneven columns, including pane edges, against upstream EditGrowX."
sections:
  Summary: |-
    Check mirrored and uneven Calc edit growth

    Verify live Calc draft alignment on RTL sheets and uneven columns, including pane edges, against upstream EditGrowX.
  Scope: |-
    - In scope: Verify live Calc draft alignment on RTL sheets and uneven columns, including pane edges, against upstream EditGrowX.
    - Out of scope: unrelated refactors not required for "Check mirrored and uneven Calc edit growth".
  Plan: "Compare Calc edit growth with native logical and physical column geometry on mirrored sheets and centered unequal columns, correct verified mismatches, exercise limited pane space. Preserve file and dialog behavior."
  Verify Steps: "Trace EditGrowX. Run focused Chrome mirrored and uneven column geometry checks, targeted Calc tests, scoped lint, types and whitespace."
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

Check mirrored and uneven Calc edit growth

Verify live Calc draft alignment on RTL sheets and uneven columns, including pane edges, against upstream EditGrowX.

## Scope

- In scope: Verify live Calc draft alignment on RTL sheets and uneven columns, including pane edges, against upstream EditGrowX.
- Out of scope: unrelated refactors not required for "Check mirrored and uneven Calc edit growth".

## Plan

Compare Calc edit growth with native logical and physical column geometry on mirrored sheets and centered unequal columns, correct verified mismatches, exercise limited pane space. Preserve file and dialog behavior.

## Verify Steps

Trace EditGrowX. Run focused Chrome mirrored and uneven column geometry checks, targeted Calc tests, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
