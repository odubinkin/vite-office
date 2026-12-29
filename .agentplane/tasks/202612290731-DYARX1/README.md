---
id: "202612290731-DYARX1"
title: "Audit Calc dialog surfaces and viewport fit"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 8
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-29T07:31:31.620Z"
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
    body: "Start: Inspect and correct Calc dialog backgrounds and viewport constraints."
events:
  -
    type: "status"
    at: "2026-12-29T07:31:32.219Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect and correct Calc dialog backgrounds and viewport constraints."
doc_version: 3
doc_updated_at: "2026-12-29T07:31:32.219Z"
doc_updated_by: "CODER"
description: "Check connected Calc dialogs for inconsistent backgrounds and clipping, preserving intentional workflows."
sections:
  Summary: "Check Calc dialog surface consistency across viewports."
  Scope: "Existing Calc dialog presentation, shared dialog styles and focused regression tests."
  Plan: "Compare connected dialogs to the application panel style. Reproduce clipping or transparent surfaces in the browser. Repair confirmed layout deviations and add focused coverage."
  Verify Steps: "Inspect dialog styles, run focused Chromium dialog checks and scoped lint, then git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the scoped code commit and repeat dialog checks."
  Findings: ""
id_source: "generated"
---
## Summary

Check Calc dialog surface consistency across viewports.

## Scope

Existing Calc dialog presentation, shared dialog styles and focused regression tests.

## Plan

Compare connected dialogs to the application panel style. Reproduce clipping or transparent surfaces in the browser. Repair confirmed layout deviations and add focused coverage.

## Verify Steps

Inspect dialog styles, run focused Chromium dialog checks and scoped lint, then git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the scoped code commit and repeat dialog checks.

## Findings
