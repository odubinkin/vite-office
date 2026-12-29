---
id: "202612291920-RN6XM1"
title: "Check Writer paragraph boundaries in vertically merged table cells"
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
  updated_at: "2026-12-29T19:21:02.201Z"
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
    body: "Start: Resolve paragraph travel over covered cells at the start of the adjacent available cell. Preserve ordinary paragraph travel and the separate word and character paths. Verify keyboard movement and selection in multi-paragraph cells."
events:
  -
    type: "status"
    at: "2026-12-29T19:21:02.557Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Resolve paragraph travel over covered cells at the start of the adjacent available cell. Preserve ordinary paragraph travel and the separate word and character paths. Verify keyboard movement and selection in multi-paragraph cells."
doc_version: 3
doc_updated_at: "2026-12-29T19:21:02.557Z"
doc_updated_by: "CODER"
description: "Compare arrow travel through multi-paragraph merged cells with the pinned Writer cursor implementation. Address confirmed differences in existing navigation and verify them in Chrome."
sections:
  Summary: |-
    Check Writer paragraph boundaries in vertically merged table cells

    Compare arrow travel through multi-paragraph merged cells with the pinned Writer cursor implementation. Address confirmed differences in existing navigation and verify them in Chrome.
  Scope: |-
    - In scope: Compare arrow travel through multi-paragraph merged cells with the pinned Writer cursor implementation. Address confirmed differences in existing navigation and verify them in Chrome.
    - Out of scope: unrelated refactors not required for "Check Writer paragraph boundaries in vertically merged table cells".
  Plan: "Resolve paragraph travel over covered cells at the start of the adjacent available cell. Preserve ordinary paragraph travel and the separate word and character paths. Verify keyboard movement and selection in multi-paragraph cells."
  Verify Steps: "Compare pinned MovePara, GoCurrPara and IsInProtectTable with the existing geometry path. Test backward and forward selection endpoints across covered rows and ordinary paragraph steps. Run targeted Writer cursor and geometry tests, Chrome navigation scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Check Writer paragraph boundaries in vertically merged table cells

Compare arrow travel through multi-paragraph merged cells with the pinned Writer cursor implementation. Address confirmed differences in existing navigation and verify them in Chrome.

## Scope

- In scope: Compare arrow travel through multi-paragraph merged cells with the pinned Writer cursor implementation. Address confirmed differences in existing navigation and verify them in Chrome.
- Out of scope: unrelated refactors not required for "Check Writer paragraph boundaries in vertically merged table cells".

## Plan

Resolve paragraph travel over covered cells at the start of the adjacent available cell. Preserve ordinary paragraph travel and the separate word and character paths. Verify keyboard movement and selection in multi-paragraph cells.

## Verify Steps

Compare pinned MovePara, GoCurrPara and IsInProtectTable with the existing geometry path. Test backward and forward selection endpoints across covered rows and ordinary paragraph steps. Run targeted Writer cursor and geometry tests, Chrome navigation scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
