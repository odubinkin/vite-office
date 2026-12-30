---
id: "202612300422-PHQVQ6"
title: "Align Writer table formatting cursor reveal for mixed selections"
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
  updated_at: "2026-12-30T04:22:26.630Z"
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
    body: "Start: Check Writer table formatting on later pages."
events:
  -
    type: "status"
    at: "2026-12-30T04:22:26.997Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Writer table formatting on later pages."
doc_version: 3
doc_updated_at: "2026-12-30T04:22:26.997Z"
doc_updated_by: "CODER"
description: "Audit existing cell alignment, background and border commands on later pages when the active cell already has the requested attributes. Fix confirmed cursor reveal and history differences."
sections:
  Summary: |-
    Align Writer table formatting cursor reveal for mixed selections

    Audit existing cell alignment, background and border commands on later pages when the active cell already has the requested attributes. Fix confirmed cursor reveal and history differences.
  Scope: |-
    - In scope: Audit existing cell alignment, background and border commands on later pages when the active cell already has the requested attributes. Fix confirmed cursor reveal and history differences.
    - Out of scope: unrelated refactors not required for "Align Writer table formatting cursor reveal for mixed selections".
  Plan: "Trace Writer alignment, background and border commands on mixed table selections and their history. Reproduce and repair discrepancies and cover boundary movements."
  Verify Steps: "Compare pinned Writer sources. Run targeted Writer table tests and Chrome formatting scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Writer table formatting cursor reveal for mixed selections

Audit existing cell alignment, background and border commands on later pages when the active cell already has the requested attributes. Fix confirmed cursor reveal and history differences.

## Scope

- In scope: Audit existing cell alignment, background and border commands on later pages when the active cell already has the requested attributes. Fix confirmed cursor reveal and history differences.
- Out of scope: unrelated refactors not required for "Align Writer table formatting cursor reveal for mixed selections".

## Plan

Trace Writer alignment, background and border commands on mixed table selections and their history. Reproduce and repair discrepancies and cover boundary movements.

## Verify Steps

Compare pinned Writer sources. Run targeted Writer table tests and Chrome formatting scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
