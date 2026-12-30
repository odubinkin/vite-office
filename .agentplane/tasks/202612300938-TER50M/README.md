---
id: "202612300938-TER50M"
title: "Align Writer and Calc frame selector keyboard interaction"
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
  updated_at: "2026-12-30T09:39:08.969Z"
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
    body: "Start: Check frame selector focus, markers and hit regions in Writer and Calc."
events:
  -
    type: "status"
    at: "2026-12-30T09:39:09.329Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check frame selector focus, markers and hit regions in Writer and Calc."
doc_version: 3
doc_updated_at: "2026-12-30T09:39:09.329Z"
doc_updated_by: "CODER"
description: "Check native border preview focus, edge navigation and keyboard edits in existing border dialogs. Correct discrepancies and cover them with targeted tests."
sections:
  Summary: |-
    Align Writer and Calc frame selector keyboard interaction

    Check native border preview focus, edge navigation and keyboard edits in existing border dialogs. Correct discrepancies and cover them with targeted tests.
  Scope: |-
    - In scope: Check native border preview focus, edge navigation and keyboard edits in existing border dialogs. Correct discrepancies and cover them with targeted tests.
    - Out of scope: unrelated refactors not required for "Align Writer and Calc frame selector keyboard interaction".
  Plan: "Compare the native frame selector with connected border previews. Restore selection markers, shared pointer and keyboard geometry, diagonal cell regions and multi-edge interaction."
  Verify Steps: "Compare pinned SVX sources. Run targeted Writer and Calc border tests and Chrome preview scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Writer and Calc frame selector keyboard interaction

Check native border preview focus, edge navigation and keyboard edits in existing border dialogs. Correct discrepancies and cover them with targeted tests.

## Scope

- In scope: Check native border preview focus, edge navigation and keyboard edits in existing border dialogs. Correct discrepancies and cover them with targeted tests.
- Out of scope: unrelated refactors not required for "Align Writer and Calc frame selector keyboard interaction".

## Plan

Compare the native frame selector with connected border previews. Restore selection markers, shared pointer and keyboard geometry, diagonal cell regions and multi-edge interaction.

## Verify Steps

Compare pinned SVX sources. Run targeted Writer and Calc border tests and Chrome preview scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
