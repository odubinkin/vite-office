---
id: "202612292208-R45H2V"
title: "Audit Calc split pane cursor and selection visibility"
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
  updated_at: "2026-12-29T22:08:46.262Z"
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
    body: "Start: Compare keyboard behavior of existing Calc grid with pinned ScTabView and test in Chrome."
events:
  -
    type: "status"
    at: "2026-12-29T22:08:46.620Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare keyboard behavior of existing Calc grid with pinned ScTabView and test in Chrome."
doc_version: 3
doc_updated_at: "2026-12-29T22:08:46.620Z"
doc_updated_by: "CODER"
description: "Trace connected grid keyboard travel, active pane changes and cursor reveal in split windows against pinned LibreOffice. Repair confirmed mismatches and add focused tests."
sections:
  Summary: |-
    Audit Calc split pane cursor and selection visibility

    Trace connected grid keyboard travel, active pane changes and cursor reveal in split windows against pinned LibreOffice. Repair confirmed mismatches and add focused tests.
  Scope: |-
    - In scope: Trace connected grid keyboard travel, active pane changes and cursor reveal in split windows against pinned LibreOffice. Repair confirmed mismatches and add focused tests.
    - Out of scope: unrelated refactors not required for "Audit Calc split pane cursor and selection visibility".
  Plan: "Compare navigation and selection against pinned ScTabView. Reproduce differences in the Calc split pane navigation. Correct existing editing behavior and add regression coverage."
  Verify Steps: "Inspect pinned source. Run targeted Calc split pane navigation unit tests and Calc split pane navigation Chrome scenarios, scoped ESLint, Prettier and git diff --check."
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

Audit Calc split pane cursor and selection visibility

Trace connected grid keyboard travel, active pane changes and cursor reveal in split windows against pinned LibreOffice. Repair confirmed mismatches and add focused tests.

## Scope

- In scope: Trace connected grid keyboard travel, active pane changes and cursor reveal in split windows against pinned LibreOffice. Repair confirmed mismatches and add focused tests.
- Out of scope: unrelated refactors not required for "Audit Calc split pane cursor and selection visibility".

## Plan

Compare navigation and selection against pinned ScTabView. Reproduce differences in the Calc split pane navigation. Correct existing editing behavior and add regression coverage.

## Verify Steps

Inspect pinned source. Run targeted Calc split pane navigation unit tests and Calc split pane navigation Chrome scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
