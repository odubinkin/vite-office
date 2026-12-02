---
id: "202612021149-B2ZR4R"
title: "Connect Calc arrow, Tab and Enter cursor commands"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202612021138-9ZSVTD"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T11:49:39.257Z"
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
    body: "Start: bind relative cursor slots and source traversal for Enter and Tab."
events:
  -
    type: "status"
    at: "2026-12-02T11:49:39.615Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: bind relative cursor slots and source traversal for Enter and Tab."
doc_version: 3
doc_updated_at: "2026-12-02T11:49:39.615Z"
doc_updated_by: "CODER"
description: "Expose native relative cursor and selected slots through Sfx. Port Calc cell traversal for Tab and Enter, marked and protected ranges, directional wrapping and the Tab start column. Preserve edit commits, typed repetition, fixed pane and RTL behavior; port applicable native regressions and document suspicious source edge conditions."
sections:
  Summary: |-
    Connect Calc arrow, Tab and Enter cursor commands

    Expose native relative cursor and selected slots through Sfx. Port Calc cell traversal for Tab and Enter, marked and protected ranges, directional wrapping and the Tab start column. Preserve edit commits, typed repetition, fixed pane and RTL behavior; port applicable native regressions and document suspicious source edge conditions.
  Scope: |-
    - In scope: Expose native relative cursor and selected slots through Sfx. Port Calc cell traversal for Tab and Enter, marked and protected ranges, directional wrapping and the Tab start column. Preserve edit commits, typed repetition, fixed pane and RTL behavior; port applicable native regressions and document suspicious source edge conditions.
    - Out of scope: unrelated refactors not required for "Connect Calc arrow, Tab and Enter cursor commands".
  Plan: "Bind the native relative and input-navigation commands to the current Calc shell and mounted grid/editor. Port ScTable row/column traversal and the ScTabView Tab/Enter origin through native cursor selection owners. Preserve known schema defaults and original typed requests, document source edge conditions, and verify the focused workbench and core paths."
  Verify Steps: "Run focused Calc keyboard, merged and protected cursor, input validation, selection mode, and page regression suites with one worker. Verify typed repeats, selected variants, Tab origin and mark retention, wrapped protected traversal, RTL and keyboard versus API selection behavior. Run office typecheck and scoped lint, format, docs, source provenance, dependency, file-size, pinned Calc resources and parity checks."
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

Connect Calc arrow, Tab and Enter cursor commands

Expose native relative cursor and selected slots through Sfx. Port Calc cell traversal for Tab and Enter, marked and protected ranges, directional wrapping and the Tab start column. Preserve edit commits, typed repetition, fixed pane and RTL behavior; port applicable native regressions and document suspicious source edge conditions.

## Scope

- In scope: Expose native relative cursor and selected slots through Sfx. Port Calc cell traversal for Tab and Enter, marked and protected ranges, directional wrapping and the Tab start column. Preserve edit commits, typed repetition, fixed pane and RTL behavior; port applicable native regressions and document suspicious source edge conditions.
- Out of scope: unrelated refactors not required for "Connect Calc arrow, Tab and Enter cursor commands".

## Plan

Bind the native relative and input-navigation commands to the current Calc shell and mounted grid/editor. Port ScTable row/column traversal and the ScTabView Tab/Enter origin through native cursor selection owners. Preserve known schema defaults and original typed requests, document source edge conditions, and verify the focused workbench and core paths.

## Verify Steps

Run focused Calc keyboard, merged and protected cursor, input validation, selection mode, and page regression suites with one worker. Verify typed repeats, selected variants, Tab origin and mark retention, wrapped protected traversal, RTL and keyboard versus API selection behavior. Run office typecheck and scoped lint, format, docs, source provenance, dependency, file-size, pinned Calc resources and parity checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
