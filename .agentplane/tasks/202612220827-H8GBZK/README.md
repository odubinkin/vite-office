---
id: "202612220827-H8GBZK"
title: "Align Calc color toolbar and recent swatches with upstream"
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
  updated_at: "2026-12-22T08:27:48.115Z"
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
    body: "Start: compare Calc paint slots and palette behavior against upstream."
events:
  -
    type: "status"
    at: "2026-12-22T08:27:48.477Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Calc paint slots and palette behavior against upstream."
doc_version: 3
doc_updated_at: "2026-12-22T08:27:48.477Z"
doc_updated_by: "CODER"
description: "Audit existing font, background and border palette selection and repeat controls, including remounts and recent colors."
sections:
  Summary: |-
    Align Calc color toolbar and recent swatches with upstream

    Audit existing font, background and border palette selection and repeat controls, including remounts and recent colors.
  Scope: |-
    - In scope: Audit existing font, background and border palette selection and repeat controls, including remounts and recent colors.
    - Out of scope: unrelated refactors not required for "Align Calc color toolbar and recent swatches with upstream".
  Plan: "Compare existing Calc color controls with upstream, including slot defaults, observer lifecycle and profile recent choices. Correct confirmed differences in connected controls and check shared Writer behavior. Preserve dialog and file workflows."
  Verify Steps: "Trace toolbox color activation and palette history in upstream. Verify focused color tests, real Calc toolbar actions in Chrome, types, scoped lint and whitespace."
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

Align Calc color toolbar and recent swatches with upstream

Audit existing font, background and border palette selection and repeat controls, including remounts and recent colors.

## Scope

- In scope: Audit existing font, background and border palette selection and repeat controls, including remounts and recent colors.
- Out of scope: unrelated refactors not required for "Align Calc color toolbar and recent swatches with upstream".

## Plan

Compare existing Calc color controls with upstream, including slot defaults, observer lifecycle and profile recent choices. Correct confirmed differences in connected controls and check shared Writer behavior. Preserve dialog and file workflows.

## Verify Steps

Trace toolbox color activation and palette history in upstream. Verify focused color tests, real Calc toolbar actions in Chrome, types, scoped lint and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
