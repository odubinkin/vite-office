---
id: "202612292158-8Q3A6H"
title: "Match Writer comment formatting at the caret to EditEngine"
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
  updated_at: "2026-12-29T21:58:44.017Z"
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
    body: "Start: Compare word formatting behavior of existing Writer comment editor with pinned EditEngine and test in Chrome."
events:
  -
    type: "status"
    at: "2026-12-29T21:58:44.377Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare word formatting behavior of existing Writer comment editor with pinned EditEngine and test in Chrome."
doc_version: 3
doc_updated_at: "2026-12-29T21:58:44.377Z"
doc_updated_by: "CODER"
description: "Check existing Writer annotation formatting commands against pinned LibreOffice for collapsed selections, correct confirmed differences and cover word boundaries, undo and typing."
sections:
  Summary: |-
    Match Writer comment formatting at the caret to EditEngine

    Check existing Writer annotation formatting commands against pinned LibreOffice for collapsed selections, correct confirmed differences and cover word boundaries, undo and typing.
  Scope: |-
    - In scope: Check existing Writer annotation formatting commands against pinned LibreOffice for collapsed selections, correct confirmed differences and cover word boundaries, undo and typing.
    - Out of scope: unrelated refactors not required for "Match Writer comment formatting at the caret to EditEngine".
  Plan: "Compare collapsed selection formatting against pinned EditEngine. Reproduce differences in the Writer sidebar. Correct existing editing behavior and add regression coverage."
  Verify Steps: "Inspect pinned source. Run targeted Writer sidebar unit tests and comment Chrome scenarios, scoped ESLint, Prettier and git diff --check."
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

Match Writer comment formatting at the caret to EditEngine

Check existing Writer annotation formatting commands against pinned LibreOffice for collapsed selections, correct confirmed differences and cover word boundaries, undo and typing.

## Scope

- In scope: Check existing Writer annotation formatting commands against pinned LibreOffice for collapsed selections, correct confirmed differences and cover word boundaries, undo and typing.
- Out of scope: unrelated refactors not required for "Match Writer comment formatting at the caret to EditEngine".

## Plan

Compare collapsed selection formatting against pinned EditEngine. Reproduce differences in the Writer sidebar. Correct existing editing behavior and add regression coverage.

## Verify Steps

Inspect pinned source. Run targeted Writer sidebar unit tests and comment Chrome scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
