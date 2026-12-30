---
id: "202612300543-TG0Z2D"
title: "Audit Calc Delete Contents selection and repeated dialog behavior"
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
  updated_at: "2026-12-30T05:45:33.195Z"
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
    body: "Start: align the existing Delete Contents checkbox feedback with resource descriptions and VCL accelerator display while preserving native selection semantics."
events:
  -
    type: "status"
    at: "2026-12-30T05:45:33.564Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align the existing Delete Contents checkbox feedback with resource descriptions and VCL accelerator display while preserving native selection semantics."
doc_version: 3
doc_updated_at: "2026-12-30T05:45:33.564Z"
doc_updated_by: "CODER"
description: "Compare existing Calc Delete Contents options, defaults and dispatch against the pinned sources and repair confirmed discrepancies without adding commands."
sections:
  Summary: |-
    Audit Calc Delete Contents selection and repeated dialog behavior

    Compare existing Calc Delete Contents options, defaults and dispatch against the pinned sources and repair confirmed discrepancies without adding commands.
  Scope: |-
    - In scope: Compare existing Calc Delete Contents options, defaults and dispatch against the pinned sources and repair confirmed discrepancies without adding commands.
    - Out of scope: unrelated refactors not required for "Audit Calc Delete Contents selection and repeated dialog behavior".
  Plan: "1. CODER compare Delete Contents selection and dispatch including cancellation, repeated opening and disabled categories. 2. Restore resource descriptions and visible Alt cues for existing checkbox shortcuts where the audit found missing feedback. 3. Exercise keyboard behavior, repeated selections, responsive geometry and undo in focused tests."
  Verify Steps: "Compare pinned Delete Contents selection, UI resources and VCL accelerator handling. Run targeted deletion tests, Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit Calc Delete Contents selection and repeated dialog behavior

Compare existing Calc Delete Contents options, defaults and dispatch against the pinned sources and repair confirmed discrepancies without adding commands.

## Scope

- In scope: Compare existing Calc Delete Contents options, defaults and dispatch against the pinned sources and repair confirmed discrepancies without adding commands.
- Out of scope: unrelated refactors not required for "Audit Calc Delete Contents selection and repeated dialog behavior".

## Plan

1. CODER compare Delete Contents selection and dispatch including cancellation, repeated opening and disabled categories. 2. Restore resource descriptions and visible Alt cues for existing checkbox shortcuts where the audit found missing feedback. 3. Exercise keyboard behavior, repeated selections, responsive geometry and undo in focused tests.

## Verify Steps

Compare pinned Delete Contents selection, UI resources and VCL accelerator handling. Run targeted deletion tests, Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
