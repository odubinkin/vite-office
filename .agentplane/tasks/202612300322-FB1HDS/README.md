---
id: "202612300322-FB1HDS"
title: "Align Calc What-If input warnings and focus with upstream"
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
  updated_at: "2026-12-30T03:22:34.888Z"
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
    body: "Start: Check Calc what-if input warnings."
events:
  -
    type: "status"
    at: "2026-12-30T03:22:35.253Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc what-if input warnings."
doc_version: 3
doc_updated_at: "2026-12-30T03:22:35.253Z"
doc_updated_by: "CODER"
description: "Compare existing Goal Seek and Multiple Operations validation dialogs to pinned Calc. Fix confirmed modal, keyboard and correction focus differences and exercise both workflows."
sections:
  Summary: |-
    Align Calc What-If input warnings and focus with upstream

    Compare existing Goal Seek and Multiple Operations validation dialogs to pinned Calc. Fix confirmed modal, keyboard and correction focus differences and exercise both workflows.
  Scope: |-
    - In scope: Compare existing Goal Seek and Multiple Operations validation dialogs to pinned Calc. Fix confirmed modal, keyboard and correction focus differences and exercise both workflows.
    - Out of scope: unrelated refactors not required for "Align Calc What-If input warnings and focus with upstream".
  Plan: "Audit Goal Seek and Multiple Operations warnings. Correct existing error dialogs, focus restoration and draft handling."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc what-if unit tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc What-If input warnings and focus with upstream

Compare existing Goal Seek and Multiple Operations validation dialogs to pinned Calc. Fix confirmed modal, keyboard and correction focus differences and exercise both workflows.

## Scope

- In scope: Compare existing Goal Seek and Multiple Operations validation dialogs to pinned Calc. Fix confirmed modal, keyboard and correction focus differences and exercise both workflows.
- Out of scope: unrelated refactors not required for "Align Calc What-If input warnings and focus with upstream".

## Plan

Audit Goal Seek and Multiple Operations warnings. Correct existing error dialogs, focus restoration and draft handling.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc what-if unit tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
