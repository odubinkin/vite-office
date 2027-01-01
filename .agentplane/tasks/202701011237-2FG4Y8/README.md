---
id: "202701011237-2FG4Y8"
title: "Audit interrupted Calc grid and header tracking"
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
  updated_at: "2027-01-01T12:38:35.756Z"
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
    body: "Start: Verify interrupted Calc grid selection, fill previews and header tracking against native cancellation behavior."
events:
  -
    type: "status"
    at: "2027-01-01T12:38:36.109Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify interrupted Calc grid selection, fill previews and header tracking against native cancellation behavior."
doc_version: 3
doc_updated_at: "2027-01-01T12:38:36.109Z"
doc_updated_by: "CODER"
description: "Verify range selection, fill and header drag cancellation against Calc tracking ownership. Repair observed discrepancies in existing pointer handling."
sections:
  Summary: |-
    Audit interrupted Calc grid and header tracking

    Verify range selection, fill and header drag cancellation against Calc tracking ownership. Repair observed discrepancies in existing pointer handling.
  Scope: "Shared VCL window tracking and targeted Calc grid, autofill and header browser tests, plus related tracking unit coverage. Preserve existing command and document behavior."
  Plan: "Reproduce pending gestures after lost capture or a missed primary release. Cancel affected tracking without applying stale coordinates. Verify range, fill, header and normal release paths."
  Verify Steps: "Compare pinned gridwin.cxx and hdrcont.cxx. Build Vite, run focused Chrome Calc tracking, shared tracking and affected Calc unit scenarios. Check scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit interrupted Calc grid and header tracking

Verify range selection, fill and header drag cancellation against Calc tracking ownership. Repair observed discrepancies in existing pointer handling.

## Scope

Shared VCL window tracking and targeted Calc grid, autofill and header browser tests, plus related tracking unit coverage. Preserve existing command and document behavior.

## Plan

Reproduce pending gestures after lost capture or a missed primary release. Cancel affected tracking without applying stale coordinates. Verify range, fill, header and normal release paths.

## Verify Steps

Compare pinned gridwin.cxx and hdrcont.cxx. Build Vite, run focused Chrome Calc tracking, shared tracking and affected Calc unit scenarios. Check scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
