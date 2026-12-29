---
id: "202612292141-8VBTGZ"
title: "Keep Calc comment captions usable at worksheet boundaries"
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
  updated_at: "2026-12-29T21:42:21.361Z"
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
    body: "Start: align Calc comment placement at worksheet edges."
events:
  -
    type: "status"
    at: "2026-12-29T21:42:21.717Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align Calc comment placement at worksheet edges."
doc_version: 3
doc_updated_at: "2026-12-29T21:42:21.717Z"
doc_updated_by: "CODER"
description: "Audit the existing Calc comment caption and editor placement against pinned LibreOffice. Correct verified clipping and focus issues in normal and compact panes and test the connected flows."
sections:
  Summary: |-
    Keep Calc comment captions usable at worksheet boundaries

    Audit the existing Calc comment caption and editor placement against pinned LibreOffice. Correct verified clipping and focus issues in normal and compact panes and test the connected flows.
  Scope: |-
    - In scope: Audit the existing Calc comment caption and editor placement against pinned LibreOffice. Correct verified clipping and focus issues in normal and compact panes and test the connected flows.
    - Out of scope: unrelated refactors not required for "Keep Calc comment captions usable at worksheet boundaries".
  Plan: "Compare pinned Calc caption positioning and EditNote visibility, reproduce edge clipping in Chrome, correct the connected comment captions and editor, verify readable bounds, focus, compact sizing and persistence. No additional commands."
  Verify Steps: "Compare postit.cxx and viewfun6.cxx. Run targeted Calc comment and Navigator unit and Chrome grid scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check."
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

Keep Calc comment captions usable at worksheet boundaries

Audit the existing Calc comment caption and editor placement against pinned LibreOffice. Correct verified clipping and focus issues in normal and compact panes and test the connected flows.

## Scope

- In scope: Audit the existing Calc comment caption and editor placement against pinned LibreOffice. Correct verified clipping and focus issues in normal and compact panes and test the connected flows.
- Out of scope: unrelated refactors not required for "Keep Calc comment captions usable at worksheet boundaries".

## Plan

Compare pinned Calc caption positioning and EditNote visibility, reproduce edge clipping in Chrome, correct the connected comment captions and editor, verify readable bounds, focus, compact sizing and persistence. No additional commands.

## Verify Steps

Compare postit.cxx and viewfun6.cxx. Run targeted Calc comment and Navigator unit and Chrome grid scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
