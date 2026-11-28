---
id: "202611281819-E4M16K"
title: "Connect Writer frame and image navigation"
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
verify:
  - "Run targeted Writer tests for native fly collection, Navigator categories, tracking, direction and Chromium rendering for anchored objects."
plan_approval:
  state: "approved"
  updated_at: "2026-11-28T18:19:20.414Z"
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
    at: "2026-11-28T18:19:26.511Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-28T18:19:26.511Z"
doc_updated_by: "CODER"
description: "Project native text frames and images into Writer Navigator with stable object identity, category order, root and tracking preferences. Connect GotoFly-shaped object activation and directional Navigator slots to represented anchored objects and reveal their actual browser paint owner."
sections:
  Summary: |-
    Connect Writer frame and image navigation

    Project native text frames and images into Writer Navigator with stable object identity, category order, root and tracking preferences. Connect GotoFly-shaped object activation and directional Navigator slots to represented anchored objects and reveal their actual browser paint owner.
  Scope: |-
    - In scope: Project native text frames and images into Writer Navigator with stable object identity, category order, root and tracking preferences. Connect GotoFly-shaped object activation and directional Navigator slots to represented anchored objects and reveal their actual browser paint owner.
    - Out of scope: unrelated refactors not required for "Connect Writer frame and image navigation".
  Plan: "Trace native GetFlyFrameFormats, GotoFly, directional fly selection and Navigator native category/tracking defaults. Reuse model identities and existing physical browser frame owners, connect native direction slots and scoped object selection, and check with targeted model and browser tests."
  Verify Steps: "Run focused Navigator, view navigation, fly layout and Writer graphic model tests. Verify native category IDs, anchored object identity, category preferences and directional selection. Run one Chromium scenario with an actual Writer object and recheck existing Navigator behavior. Run TypeScript, production build, resource checks if changed, lint, format, module boundaries and scoped provenance."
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

Connect Writer frame and image navigation

Project native text frames and images into Writer Navigator with stable object identity, category order, root and tracking preferences. Connect GotoFly-shaped object activation and directional Navigator slots to represented anchored objects and reveal their actual browser paint owner.

## Scope

- In scope: Project native text frames and images into Writer Navigator with stable object identity, category order, root and tracking preferences. Connect GotoFly-shaped object activation and directional Navigator slots to represented anchored objects and reveal their actual browser paint owner.
- Out of scope: unrelated refactors not required for "Connect Writer frame and image navigation".

## Plan

Trace native GetFlyFrameFormats, GotoFly, directional fly selection and Navigator native category/tracking defaults. Reuse model identities and existing physical browser frame owners, connect native direction slots and scoped object selection, and check with targeted model and browser tests.

## Verify Steps

Run focused Navigator, view navigation, fly layout and Writer graphic model tests. Verify native category IDs, anchored object identity, category preferences and directional selection. Run one Chromium scenario with an actual Writer object and recheck existing Navigator behavior. Run TypeScript, production build, resource checks if changed, lint, format, module boundaries and scoped provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
