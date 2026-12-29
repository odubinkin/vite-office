---
id: "202612292028-V55H1E"
title: "Align Writer insert table dialog keyboard and layout behavior"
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
  updated_at: "2026-12-29T20:29:18.482Z"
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
    body: "Start: Reproduce Writer Insert Table focus, keyboard editing and sizing gaps. Align existing dialog, draft and editor return with pinned behavior and shared panel controls. Add targeted regressions without extending commands."
events:
  -
    type: "status"
    at: "2026-12-29T20:29:18.844Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce Writer Insert Table focus, keyboard editing and sizing gaps. Align existing dialog, draft and editor return with pinned behavior and shared panel controls. Add targeted regressions without extending commands."
doc_version: 3
doc_updated_at: "2026-12-29T20:29:18.844Z"
doc_updated_by: "CODER"
description: "Audit existing Writer Insert Table controls against pinned UI and VCL, correct confirmed editing, layout and focus discrepancies and cover them with targeted tests."
sections:
  Summary: |-
    Align Writer insert table dialog keyboard and layout behavior

    Audit existing Writer Insert Table controls against pinned UI and VCL, correct confirmed editing, layout and focus discrepancies and cover them with targeted tests.
  Scope: |-
    - In scope: Audit existing Writer Insert Table controls against pinned UI and VCL, correct confirmed editing, layout and focus discrepancies and cover them with targeted tests.
    - Out of scope: unrelated refactors not required for "Align Writer insert table dialog keyboard and layout behavior".
  Plan: "Reproduce Writer Insert Table focus, keyboard editing and sizing gaps. Align existing dialog, draft and editor return with pinned behavior and shared panel controls. Add targeted regressions without extending commands."
  Verify Steps: "Compare pinned inserttable.ui and instable.cxx. Run native insert dialog unit tests, focused Chrome insert dialog checks including compact keyboard handling, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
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

Align Writer insert table dialog keyboard and layout behavior

Audit existing Writer Insert Table controls against pinned UI and VCL, correct confirmed editing, layout and focus discrepancies and cover them with targeted tests.

## Scope

- In scope: Audit existing Writer Insert Table controls against pinned UI and VCL, correct confirmed editing, layout and focus discrepancies and cover them with targeted tests.
- Out of scope: unrelated refactors not required for "Align Writer insert table dialog keyboard and layout behavior".

## Plan

Reproduce Writer Insert Table focus, keyboard editing and sizing gaps. Align existing dialog, draft and editor return with pinned behavior and shared panel controls. Add targeted regressions without extending commands.

## Verify Steps

Compare pinned inserttable.ui and instable.cxx. Run native insert dialog unit tests, focused Chrome insert dialog checks including compact keyboard handling, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
