---
id: "202612300051-57QPXX"
title: "Align Calc Zoom and Fill Series keyboard travel with VCL"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-30T00:52:12.078Z"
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
    body: "Start: Align existing Zoom and Fill Series dialogs with pinned VCL and verify resulting worksheet changes."
events:
  -
    type: "status"
    at: "2026-12-30T00:52:12.433Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Align existing Zoom and Fill Series dialogs with pinned VCL and verify resulting worksheet changes."
doc_version: 3
doc_updated_at: "2026-12-30T00:52:12.433Z"
doc_updated_by: "CODER"
description: "Review existing radio navigation, modal focus and confirmation in Zoom and Fill Series. Test sheet effects with targeted browser coverage."
sections:
  Summary: |-
    Align Calc Zoom and Fill Series keyboard travel with VCL

    Review existing radio navigation, modal focus and confirmation in Zoom and Fill Series. Test sheet effects with targeted browser coverage.
  Scope: "Existing Calc Zoom and Fill Series forms and targeted Calc dialog browser tests. Preserve commands, zoom flags, disabled choices and warning recovery."
  Plan: "Reuse shared radio, Tab and response handling. Match explicit Fill Series mnemonics and warning isolation. Check modified arrows, disabled fields, focus and worksheet values."
  Verify Steps: "Compare pinned Zoom and Fill Series resources, handlers and VCL. Run targeted Calc dialog Chrome scenarios, zoom and fill series units, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc Zoom and Fill Series keyboard travel with VCL

Review existing radio navigation, modal focus and confirmation in Zoom and Fill Series. Test sheet effects with targeted browser coverage.

## Scope

Existing Calc Zoom and Fill Series forms and targeted Calc dialog browser tests. Preserve commands, zoom flags, disabled choices and warning recovery.

## Plan

Reuse shared radio, Tab and response handling. Match explicit Fill Series mnemonics and warning isolation. Check modified arrows, disabled fields, focus and worksheet values.

## Verify Steps

Compare pinned Zoom and Fill Series resources, handlers and VCL. Run targeted Calc dialog Chrome scenarios, zoom and fill series units, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
