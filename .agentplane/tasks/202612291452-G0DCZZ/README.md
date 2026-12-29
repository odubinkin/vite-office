---
id: "202612291452-G0DCZZ"
title: "Align Writer frame and wrap property dialog navigation and layout"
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
  updated_at: "2026-12-29T14:53:10.621Z"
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
    body: "Start: Inspect native and browser frame property transitions and wrap controls."
events:
  -
    type: "status"
    at: "2026-12-29T14:53:11.006Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect native and browser frame property transitions and wrap controls."
doc_version: 3
doc_updated_at: "2026-12-29T14:53:11.006Z"
doc_updated_by: "CODER"
description: "Verify existing frame and wrap property tabs against VCL. Repair keyboard and compact layout issues and retain pending edits."
sections:
  Summary: |-
    Align Writer frame and wrap property dialog navigation and layout

    Verify existing frame and wrap property tabs against VCL. Repair keyboard and compact layout issues and retain pending edits.
  Scope: |-
    - In scope: Verify existing frame and wrap property tabs against VCL. Repair keyboard and compact layout issues and retain pending edits.
    - Out of scope: unrelated refactors not required for "Align Writer frame and wrap property dialog navigation and layout".
  Plan: "Compare connected frame, image and wrap property controls to pinned VCL. Repair confirmed focus, scrolling and geometry defects and exercise existing controls in Chrome."
  Verify Steps: |-
    1. Inspect upstream keyboard handling and Writer page transitions.
    2. Run focused Writer frame tests and Chrome checks including compact layout.
    3. Run ESLint, Prettier and git diff --check on the change.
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

Align Writer frame and wrap property dialog navigation and layout

Verify existing frame and wrap property tabs against VCL. Repair keyboard and compact layout issues and retain pending edits.

## Scope

- In scope: Verify existing frame and wrap property tabs against VCL. Repair keyboard and compact layout issues and retain pending edits.
- Out of scope: unrelated refactors not required for "Align Writer frame and wrap property dialog navigation and layout".

## Plan

Compare connected frame, image and wrap property controls to pinned VCL. Repair confirmed focus, scrolling and geometry defects and exercise existing controls in Chrome.

## Verify Steps

1. Inspect upstream keyboard handling and Writer page transitions.
2. Run focused Writer frame tests and Chrome checks including compact layout.
3. Run ESLint, Prettier and git diff --check on the change.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
