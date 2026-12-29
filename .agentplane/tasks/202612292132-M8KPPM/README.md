---
id: "202612292132-M8KPPM"
title: "Match Calc position box viewport alignment to native jumps"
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
  updated_at: "2026-12-29T21:33:04.369Z"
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
    body: "Start: align viewport following for position box jumps and repeat address entry."
events:
  -
    type: "status"
    at: "2026-12-29T21:33:04.725Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align viewport following for position box jumps and repeat address entry."
doc_version: 3
doc_updated_at: "2026-12-29T21:33:04.725Z"
doc_updated_by: "CODER"
description: "Verify and correct the connected Name Box address and range jumps, including repeated targets after scrolling, visible targets and pane alignment. Cover with focused Calc tests."
sections:
  Summary: |-
    Match Calc position box viewport alignment to native jumps

    Verify and correct the connected Name Box address and range jumps, including repeated targets after scrolling, visible targets and pane alignment. Cover with focused Calc tests.
  Scope: |-
    - In scope: Verify and correct the connected Name Box address and range jumps, including repeated targets after scrolling, visible targets and pane alignment. Cover with focused Calc tests.
    - Out of scope: unrelated refactors not required for "Match Calc position box viewport alignment to native jumps".
  Plan: "Compare pinned Calc tabvwsh3 and tabview3 movement, reproduce keyboard differences in Chrome, correct the connected Name Box positioning, verify repeated, same-sheet and cross-sheet jumps and visible targets. No additional commands."
  Verify Steps: "Compare tabvwsh3.cxx and tabview3.cxx. Run targeted Calc name box and cursor unit and Chrome grid scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check."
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

Match Calc position box viewport alignment to native jumps

Verify and correct the connected Name Box address and range jumps, including repeated targets after scrolling, visible targets and pane alignment. Cover with focused Calc tests.

## Scope

- In scope: Verify and correct the connected Name Box address and range jumps, including repeated targets after scrolling, visible targets and pane alignment. Cover with focused Calc tests.
- Out of scope: unrelated refactors not required for "Match Calc position box viewport alignment to native jumps".

## Plan

Compare pinned Calc tabvwsh3 and tabview3 movement, reproduce keyboard differences in Chrome, correct the connected Name Box positioning, verify repeated, same-sheet and cross-sheet jumps and visible targets. No additional commands.

## Verify Steps

Compare tabvwsh3.cxx and tabview3.cxx. Run targeted Calc name box and cursor unit and Chrome grid scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
