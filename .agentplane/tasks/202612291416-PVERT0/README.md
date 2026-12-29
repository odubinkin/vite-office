---
id: "202612291416-PVERT0"
title: "Audit remaining office dialog surfaces and compact layout"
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
  updated_at: "2026-12-29T14:17:31.121Z"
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
    body: "Start: Inspect standalone office surfaces and fix verified dialog visibility and layout problems."
events:
  -
    type: "status"
    at: "2026-12-29T14:17:31.478Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect standalone office surfaces and fix verified dialog visibility and layout problems."
doc_version: 3
doc_updated_at: "2026-12-29T14:17:31.478Z"
doc_updated_by: "CODER"
description: "Inspect connected Calc and Writer dialog surfaces against shared app styles. Repair confirmed background, clipping and action layout issues and cover the affected dialogs without altering file workflows."
sections:
  Summary: |-
    Audit remaining office dialog surfaces and compact layout

    Inspect connected Calc and Writer dialog surfaces against shared app styles. Repair confirmed background, clipping and action layout issues and cover the affected dialogs without altering file workflows.
  Scope: |-
    - In scope: Inspect connected Calc and Writer dialog surfaces against shared app styles. Repair confirmed background, clipping and action layout issues and cover the affected dialogs without altering file workflows.
    - Out of scope: unrelated refactors not required for "Audit remaining office dialog surfaces and compact layout".
  Plan: "Inventory standalone dialog panels in Calc and Writer. Exercise the contour editor and confirmation surfaces on compact screens, align affected controls with common dialog styles, and preserve their native actions."
  Verify Steps: |-
    1. Inspect modal markup against office dialog styles and existing action contracts.
    2. Run targeted dialog component and Chrome checks including compact geometry.
    3. Run ESLint, Prettier and git diff --check on changes.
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

Audit remaining office dialog surfaces and compact layout

Inspect connected Calc and Writer dialog surfaces against shared app styles. Repair confirmed background, clipping and action layout issues and cover the affected dialogs without altering file workflows.

## Scope

- In scope: Inspect connected Calc and Writer dialog surfaces against shared app styles. Repair confirmed background, clipping and action layout issues and cover the affected dialogs without altering file workflows.
- Out of scope: unrelated refactors not required for "Audit remaining office dialog surfaces and compact layout".

## Plan

Inventory standalone dialog panels in Calc and Writer. Exercise the contour editor and confirmation surfaces on compact screens, align affected controls with common dialog styles, and preserve their native actions.

## Verify Steps

1. Inspect modal markup against office dialog styles and existing action contracts.
2. Run targeted dialog component and Chrome checks including compact geometry.
3. Run ESLint, Prettier and git diff --check on changes.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
