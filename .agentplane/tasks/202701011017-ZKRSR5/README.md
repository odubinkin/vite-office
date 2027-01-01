---
id: "202701011017-ZKRSR5"
title: "Restore Calc list cursor visibility and page scroll increments"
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
  updated_at: "2027-01-01T10:17:33.502Z"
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
    body: "Start: Reproduce hidden cursor and partial page scrolling in long selection lists, compare native list navigation, correct row visibility and verify targeted cases."
events:
  -
    type: "status"
    at: "2027-01-01T10:17:33.859Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce hidden cursor and partial page scrolling in long selection lists, compare native list navigation, correct row visibility and verify targeted cases."
doc_version: 3
doc_updated_at: "2027-01-01T10:17:33.859Z"
doc_updated_by: "CODER"
description: "Check arrow navigation after independent vertical scrolling and repeated page keys against SvImpLBox. Preserve sheet position and tentative selection in the existing popup."
sections:
  Summary: |-
    Restore Calc list cursor visibility and page scroll increments

    Check arrow navigation after independent vertical scrolling and repeated page keys against SvImpLBox. Preserve sheet position and tentative selection in the existing popup.
  Scope: |-
    - In scope: Check arrow navigation after independent vertical scrolling and repeated page keys against SvImpLBox. Preserve sheet position and tentative selection in the existing popup.
    - Out of scope: unrelated refactors not required for "Restore Calc list cursor visibility and page scroll increments".
  Plan: "Reproduce hidden cursor and partial page scrolling in long selection lists, compare native list navigation, correct row visibility and verify targeted cases."
  Verify Steps: "Exercise long Calc lists with repeated page keys and manual scrolling at both ends, focus and selection, related dropdown browser and Calc unit tests, build and scoped static checks."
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

Restore Calc list cursor visibility and page scroll increments

Check arrow navigation after independent vertical scrolling and repeated page keys against SvImpLBox. Preserve sheet position and tentative selection in the existing popup.

## Scope

- In scope: Check arrow navigation after independent vertical scrolling and repeated page keys against SvImpLBox. Preserve sheet position and tentative selection in the existing popup.
- Out of scope: unrelated refactors not required for "Restore Calc list cursor visibility and page scroll increments".

## Plan

Reproduce hidden cursor and partial page scrolling in long selection lists, compare native list navigation, correct row visibility and verify targeted cases.

## Verify Steps

Exercise long Calc lists with repeated page keys and manual scrolling at both ends, focus and selection, related dropdown browser and Calc unit tests, build and scoped static checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
