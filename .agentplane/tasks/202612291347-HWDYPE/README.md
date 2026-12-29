---
id: "202612291347-HWDYPE"
title: "Audit Calc toolbar controls and popup presentation"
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
  updated_at: "2026-12-29T13:48:13.764Z"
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
    body: "Start: Reproduce and correct Calc toolbar presentation and popup issues."
events:
  -
    type: "status"
    at: "2026-12-29T13:48:14.167Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Calc toolbar presentation and popup issues."
doc_version: 3
doc_updated_at: "2026-12-29T13:48:14.167Z"
doc_updated_by: "CODER"
description: "Compare connected toolbar controls and popup behavior to pinned Calc sources, fix confirmed presentation and interaction issues and verify with targeted tests."
sections:
  Summary: |-
    Audit Calc toolbar controls and popup presentation

    Compare connected toolbar controls and popup behavior to pinned Calc sources, fix confirmed presentation and interaction issues and verify with targeted tests.
  Scope: |-
    - In scope: Compare connected toolbar controls and popup behavior to pinned Calc sources, fix confirmed presentation and interaction issues and verify with targeted tests.
    - Out of scope: unrelated refactors not required for "Audit Calc toolbar controls and popup presentation".
  Plan: "Compare Calc toolbar controls to pinned LibreOffice, reproduce discrepancies in targeted tests, fix existing toolbar behavior and layout, run targeted checks and close."
  Verify Steps: |-
    1. Compare toolbar controls and popups with pinned LibreOffice resources.
    2. Run targeted Calc toolbar tests including browser coverage.
    3. Check changed code with ESLint, Prettier and git diff --check.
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

Audit Calc toolbar controls and popup presentation

Compare connected toolbar controls and popup behavior to pinned Calc sources, fix confirmed presentation and interaction issues and verify with targeted tests.

## Scope

- In scope: Compare connected toolbar controls and popup behavior to pinned Calc sources, fix confirmed presentation and interaction issues and verify with targeted tests.
- Out of scope: unrelated refactors not required for "Audit Calc toolbar controls and popup presentation".

## Plan

Compare Calc toolbar controls to pinned LibreOffice, reproduce discrepancies in targeted tests, fix existing toolbar behavior and layout, run targeted checks and close.

## Verify Steps

1. Compare toolbar controls and popups with pinned LibreOffice resources.
2. Run targeted Calc toolbar tests including browser coverage.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
