---
id: "202611291010-ASZFE3"
title: "Connect Writer style visibility and common sidebar filters"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
  - "writer"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T10:10:09.154Z"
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
    body: "Start: continue direct-mode task in current checkout."
events:
  -
    type: "status"
    at: "2026-11-29T10:10:13.322Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T10:10:13.322Z"
doc_updated_by: "CODER"
description: "Bind native HideStyle and ShowStyle and per-family All, Hidden, Applied and Custom filters for the five implemented Writer style families. Preserve hidden state across existing style serialization paths and verify native family eligibility, command arguments and sidebar interaction."
sections:
  Summary: |-
    Connect Writer style visibility and common sidebar filters

    Bind native HideStyle and ShowStyle and per-family All, Hidden, Applied and Custom filters for the five implemented Writer style families. Preserve hidden state across existing style serialization paths and verify native family eligibility, command arguments and sidebar interaction.
  Scope: |-
    - In scope: Bind native HideStyle and ShowStyle and per-family All, Hidden, Applied and Custom filters for the five implemented Writer style families. Preserve hidden state across existing style serialization paths and verify native family eligibility, command arguments and sidebar interaction.
    - Out of scope: unrelated refactors not required for "Connect Writer style visibility and common sidebar filters".
  Plan: "Compare pinned Writer style owners, Sfx StyleList filtering and XML contracts. Bind named HideStyle and ShowStyle requests to physical style owners and project common per-family filter state in the sidebar. Persist the existing owned flags through supported ODT style definitions and the worker codec. Add focused regressions and close in direct mode with Graphify refresh."
  Verify Steps: "Build Writer browser and check generated command resources. Run focused Writer style pool, ODT and worker transport tests, plus Chromium sidebar scenarios for filtering and hide/show."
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

Connect Writer style visibility and common sidebar filters

Bind native HideStyle and ShowStyle and per-family All, Hidden, Applied and Custom filters for the five implemented Writer style families. Preserve hidden state across existing style serialization paths and verify native family eligibility, command arguments and sidebar interaction.

## Scope

- In scope: Bind native HideStyle and ShowStyle and per-family All, Hidden, Applied and Custom filters for the five implemented Writer style families. Preserve hidden state across existing style serialization paths and verify native family eligibility, command arguments and sidebar interaction.
- Out of scope: unrelated refactors not required for "Connect Writer style visibility and common sidebar filters".

## Plan

Compare pinned Writer style owners, Sfx StyleList filtering and XML contracts. Bind named HideStyle and ShowStyle requests to physical style owners and project common per-family filter state in the sidebar. Persist the existing owned flags through supported ODT style definitions and the worker codec. Add focused regressions and close in direct mode with Graphify refresh.

## Verify Steps

Build Writer browser and check generated command resources. Run focused Writer style pool, ODT and worker transport tests, plus Chromium sidebar scenarios for filtering and hide/show.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
