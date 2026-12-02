---
id: "202612021138-9ZSVTD"
title: "Connect Calc page and visible-screen cursor navigation"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202612021125-CCTTZT"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T11:38:50.218Z"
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
    body: "Start: connect native viewport-sized cursor commands and their selection and scroll behavior."
events:
  -
    type: "status"
    at: "2026-12-02T11:38:50.580Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native viewport-sized cursor commands and their selection and scroll behavior."
doc_version: 3
doc_updated_at: "2026-12-02T11:38:50.580Z"
doc_updated_by: "CODER"
description: "Connect native Page Up, Page Down, horizontal Alt+Page keys, selected variants and viewport-edge Sfx commands. Use the actual active split/frozen pane dimensions and native directional geometry; preserve cursor-relative page scrolling, typed repetition, selection locks and sheet accelerators. Port relevant test behavior and document the pinned selected RTL direction asymmetry."
sections:
  Summary: |-
    Connect Calc page and visible-screen cursor navigation

    Connect native Page Up, Page Down, horizontal Alt+Page keys, selected variants and viewport-edge Sfx commands. Use the actual active split/frozen pane dimensions and native directional geometry; preserve cursor-relative page scrolling, typed repetition, selection locks and sheet accelerators. Port relevant test behavior and document the pinned selected RTL direction asymmetry.
  Scope: |-
    - In scope: Connect native Page Up, Page Down, horizontal Alt+Page keys, selected variants and viewport-edge Sfx commands. Use the actual active split/frozen pane dimensions and native directional geometry; preserve cursor-relative page scrolling, typed repetition, selection locks and sheet accelerators. Port relevant test behavior and document the pinned selected RTL direction asymmetry.
    - Out of scope: unrelated refactors not required for "Connect Calc page and visible-screen cursor navigation".
  Plan: "Port ScViewData directional fit, ScTabView page/screen movement and fixed follow policy. Supply the active pane through the existing viewport projection. Register native cell-shell slots and original keyboard combinations through the mounted worksheet, including typed arguments and locks. Reuse browser scroll tracks, record the pinned horizontal RTL asymmetry and verify targeted Calc behavior."
  Verify Steps: "Run focused Calc page geometry, mounted page and split navigation, cursor boundaries, selection locks, workbench and grid tests with a single worker. Verify exact and clipped fits, hidden geometry, modified row/column sizes, active fixed/normal panes, page scroll origins, selected RTL direction and source UNO slots. Run office typecheck, scoped code and source provenance checks, Calc resource and parity checks, routing, dependency and file-size gates."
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

Connect Calc page and visible-screen cursor navigation

Connect native Page Up, Page Down, horizontal Alt+Page keys, selected variants and viewport-edge Sfx commands. Use the actual active split/frozen pane dimensions and native directional geometry; preserve cursor-relative page scrolling, typed repetition, selection locks and sheet accelerators. Port relevant test behavior and document the pinned selected RTL direction asymmetry.

## Scope

- In scope: Connect native Page Up, Page Down, horizontal Alt+Page keys, selected variants and viewport-edge Sfx commands. Use the actual active split/frozen pane dimensions and native directional geometry; preserve cursor-relative page scrolling, typed repetition, selection locks and sheet accelerators. Port relevant test behavior and document the pinned selected RTL direction asymmetry.
- Out of scope: unrelated refactors not required for "Connect Calc page and visible-screen cursor navigation".

## Plan

Port ScViewData directional fit, ScTabView page/screen movement and fixed follow policy. Supply the active pane through the existing viewport projection. Register native cell-shell slots and original keyboard combinations through the mounted worksheet, including typed arguments and locks. Reuse browser scroll tracks, record the pinned horizontal RTL asymmetry and verify targeted Calc behavior.

## Verify Steps

Run focused Calc page geometry, mounted page and split navigation, cursor boundaries, selection locks, workbench and grid tests with a single worker. Verify exact and clipped fits, hidden geometry, modified row/column sizes, active fixed/normal panes, page scroll origins, selected RTL direction and source UNO slots. Run office typecheck, scoped code and source provenance checks, Calc resource and parity checks, routing, dependency and file-size gates.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
