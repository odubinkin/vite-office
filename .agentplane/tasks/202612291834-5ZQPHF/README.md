---
id: "202612291834-5ZQPHF"
title: "Audit remaining custom dialog panels and compact layout"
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
  updated_at: "2026-12-29T18:35:19.557Z"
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
    body: "Start: Audit standalone panels and fix confirmed Calc Data Form clipping and interaction mismatches using existing controls. Verify dialog appearance and keyboard behavior at narrow and standard widths."
events:
  -
    type: "status"
    at: "2026-12-29T18:35:19.920Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit standalone panels and fix confirmed Calc Data Form clipping and interaction mismatches using existing controls. Verify dialog appearance and keyboard behavior at narrow and standard widths."
doc_version: 3
doc_updated_at: "2026-12-29T18:35:19.920Z"
doc_updated_by: "CODER"
description: "Review connected office dialog surfaces after shared background fixes. Correct residual panel, clipping and layout issues and verify in Chrome."
sections:
  Summary: |-
    Audit remaining custom dialog panels and compact layout

    Review connected office dialog surfaces after shared background fixes. Correct residual panel, clipping and layout issues and verify in Chrome.
  Scope: |-
    - In scope: Review connected office dialog surfaces after shared background fixes. Correct residual panel, clipping and layout issues and verify in Chrome.
    - Out of scope: unrelated refactors not required for "Audit remaining custom dialog panels and compact layout".
  Plan: "Audit standalone panels and fix confirmed Calc Data Form clipping and interaction mismatches using existing controls. Verify dialog appearance and keyboard behavior at narrow and standard widths."
  Verify Steps: "Compare dataform.ui and source event handlers, inspect connected dialog panel backgrounds, run targeted Calc Data Form model and Chrome checks with compact and desktop viewports, ESLint, Prettier and git diff --check."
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

Audit remaining custom dialog panels and compact layout

Review connected office dialog surfaces after shared background fixes. Correct residual panel, clipping and layout issues and verify in Chrome.

## Scope

- In scope: Review connected office dialog surfaces after shared background fixes. Correct residual panel, clipping and layout issues and verify in Chrome.
- Out of scope: unrelated refactors not required for "Audit remaining custom dialog panels and compact layout".

## Plan

Audit standalone panels and fix confirmed Calc Data Form clipping and interaction mismatches using existing controls. Verify dialog appearance and keyboard behavior at narrow and standard widths.

## Verify Steps

Compare dataform.ui and source event handlers, inspect connected dialog panel backgrounds, run targeted Calc Data Form model and Chrome checks with compact and desktop viewports, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
