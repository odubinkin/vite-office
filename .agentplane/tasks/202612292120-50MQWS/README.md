---
id: "202612292120-50MQWS"
title: "Align Calc sheet confirmation key activation and cancellation with VCL"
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
  updated_at: "2026-12-29T21:21:34.556Z"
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
    body: "Start: align keyboard press and release behavior and selection travel with VCL in the Calc sheet confirmation dialog."
events:
  -
    type: "status"
    at: "2026-12-29T21:21:34.912Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align keyboard press and release behavior and selection travel with VCL in the Calc sheet confirmation dialog."
doc_version: 3
doc_updated_at: "2026-12-29T21:21:34.912Z"
doc_updated_by: "CODER"
description: "Audit connected Calc sheet question keyboard handling, share deletion dialog key logic where appropriate and verify focus and data retention in Chrome."
sections:
  Summary: |-
    Align Calc sheet confirmation key activation and cancellation with VCL

    Audit connected Calc sheet question keyboard handling, share deletion dialog key logic where appropriate and verify focus and data retention in Chrome.
  Scope: |-
    - In scope: Audit connected Calc sheet question keyboard handling, share deletion dialog key logic where appropriate and verify focus and data retention in Chrome.
    - Out of scope: unrelated refactors not required for "Align Calc sheet confirmation key activation and cancellation with VCL".
  Plan: "Compare pinned Calc and VCL behavior, reproduce keyboard differences in Chrome, correct the connected sheet confirmation dialog and shared Delete Contents key handling, verify acceptance, cancellation, persistence and focus. No additional commands."
  Verify Steps: "Compare tabvwshf.cxx, button.cxx and dlgctrl.cxx. Run targeted Calc sheet confirmation caller and clear contents unit and Chrome dialog scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check."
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

Align Calc sheet confirmation key activation and cancellation with VCL

Audit connected Calc sheet question keyboard handling, share deletion dialog key logic where appropriate and verify focus and data retention in Chrome.

## Scope

- In scope: Audit connected Calc sheet question keyboard handling, share deletion dialog key logic where appropriate and verify focus and data retention in Chrome.
- Out of scope: unrelated refactors not required for "Align Calc sheet confirmation key activation and cancellation with VCL".

## Plan

Compare pinned Calc and VCL behavior, reproduce keyboard differences in Chrome, correct the connected sheet confirmation dialog and shared Delete Contents key handling, verify acceptance, cancellation, persistence and focus. No additional commands.

## Verify Steps

Compare tabvwshf.cxx, button.cxx and dlgctrl.cxx. Run targeted Calc sheet confirmation caller and clear contents unit and Chrome dialog scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
