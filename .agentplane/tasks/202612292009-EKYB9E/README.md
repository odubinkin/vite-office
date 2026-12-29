---
id: "202612292009-EKYB9E"
title: "Align Calc sheet insertion and rename controls with upstream"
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
  updated_at: "2026-12-29T20:09:41.976Z"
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
    body: "Start: Repair sheet insertion keyboard controls, shared invalid name warning focus, rename travel and compact layouts. Verify draft recovery, count transitions, placement and acceptance without changing document file workflows."
events:
  -
    type: "status"
    at: "2026-12-29T20:09:42.333Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Repair sheet insertion keyboard controls, shared invalid name warning focus, rename travel and compact layouts. Verify draft recovery, count transitions, placement and acceptance without changing document file workflows."
doc_version: 3
doc_updated_at: "2026-12-29T20:09:42.333Z"
doc_updated_by: "CODER"
description: "Audit existing sheet name, count and placement controls against LibreOffice, correct confirmed behavior and compact dialog issues and add focused regressions."
sections:
  Summary: |-
    Align Calc sheet insertion and rename controls with upstream

    Audit existing sheet name, count and placement controls against LibreOffice, correct confirmed behavior and compact dialog issues and add focused regressions.
  Scope: |-
    - In scope: Audit existing sheet name, count and placement controls against LibreOffice, correct confirmed behavior and compact dialog issues and add focused regressions.
    - Out of scope: unrelated refactors not required for "Align Calc sheet insertion and rename controls with upstream".
  Plan: "Repair sheet insertion keyboard controls, shared invalid name warning focus, rename travel and compact layouts. Verify draft recovery, count transitions, placement and acceptance without changing document file workflows."
  Verify Steps: "Compare pinned Calc insertion and rename sources. Run targeted Calc sheet tests and Chrome regressions for keyboard placement, name retry, compact controls, cycling and acceptance. Run Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc sheet insertion and rename controls with upstream

Audit existing sheet name, count and placement controls against LibreOffice, correct confirmed behavior and compact dialog issues and add focused regressions.

## Scope

- In scope: Audit existing sheet name, count and placement controls against LibreOffice, correct confirmed behavior and compact dialog issues and add focused regressions.
- Out of scope: unrelated refactors not required for "Align Calc sheet insertion and rename controls with upstream".

## Plan

Repair sheet insertion keyboard controls, shared invalid name warning focus, rename travel and compact layouts. Verify draft recovery, count transitions, placement and acceptance without changing document file workflows.

## Verify Steps

Compare pinned Calc insertion and rename sources. Run targeted Calc sheet tests and Chrome regressions for keyboard placement, name retry, compact controls, cycling and acceptance. Run Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
