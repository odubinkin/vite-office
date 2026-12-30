---
id: "202612300416-GP816N"
title: "Align Writer table edit viewport and cursor restoration"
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
  updated_at: "2026-12-30T04:16:58.378Z"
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
    body: "Start: Check Writer table editing, viewport and history."
events:
  -
    type: "status"
    at: "2026-12-30T04:16:58.748Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Writer table editing, viewport and history."
doc_version: 3
doc_updated_at: "2026-12-30T04:16:58.748Z"
doc_updated_by: "CODER"
description: "Audit connected Writer table editing and history actions below the first viewport for cursor and scroll jumps. Repair confirmed discrepancies and cover with targeted checks."
sections:
  Summary: |-
    Align Writer table edit viewport and cursor restoration

    Audit connected Writer table editing and history actions below the first viewport for cursor and scroll jumps. Repair confirmed discrepancies and cover with targeted checks.
  Scope: |-
    - In scope: Audit connected Writer table editing and history actions below the first viewport for cursor and scroll jumps. Repair confirmed discrepancies and cover with targeted checks.
    - Out of scope: unrelated refactors not required for "Align Writer table edit viewport and cursor restoration".
  Plan: "Trace Writer table edit and history viewport and cursor changes below the first screen. Reproduce and repair discrepancies and cover boundary movements."
  Verify Steps: "Compare pinned Writer sources. Run targeted Writer table tests and Chrome editing scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Writer table edit viewport and cursor restoration

Audit connected Writer table editing and history actions below the first viewport for cursor and scroll jumps. Repair confirmed discrepancies and cover with targeted checks.

## Scope

- In scope: Audit connected Writer table editing and history actions below the first viewport for cursor and scroll jumps. Repair confirmed discrepancies and cover with targeted checks.
- Out of scope: unrelated refactors not required for "Align Writer table edit viewport and cursor restoration".

## Plan

Trace Writer table edit and history viewport and cursor changes below the first screen. Reproduce and repair discrepancies and cover boundary movements.

## Verify Steps

Compare pinned Writer sources. Run targeted Writer table tests and Chrome editing scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
