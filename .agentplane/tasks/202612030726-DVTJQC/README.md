---
id: "202612030726-DVTJQC"
title: "Connect Calc workbook structure protection"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "frontend"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T07:26:36.694Z"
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
    body: "Start: Connect the workbook protection dispatch, password workflow, structural state and history to the existing source model."
events:
  -
    type: "status"
    at: "2026-12-03T07:26:38.763Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Connect the workbook protection dispatch, password workflow, structural state and history to the existing source model."
doc_version: 3
doc_updated_at: "2026-12-03T07:26:38.763Z"
doc_updated_by: "CODER"
description: "Expose the existing Calc workbook protection owner through the native Tools command, password dialog, structural sheet admission and document undo, and verify document persistence."
sections:
  Summary: |-
    Connect Calc workbook structure protection

    Expose the existing Calc workbook protection owner through the native Tools command, password dialog, structural sheet admission and document undo, and verify document persistence.
  Scope: |-
    - In scope: Expose the existing Calc workbook protection owner through the native Tools command, password dialog, structural sheet admission and document undo, and verify document persistence.
    - Out of scope: unrelated refactors not required for "Connect Calc workbook structure protection".
  Plan: "Port the native FID_PROTECT_DOC menu and password request, document-function and undo owners, and admission of supported structural sheet commands, using the existing ScDocProtection and ODS codec. Verify modal and requests, sheet and cell behavior, and reopen. Document preserved upstream request completion on a rejected password."
  Verify Steps: |-
    1. Run focused Calc workbook and sheet protection, tab workflows and ODS tests on one worker.
    2. Exercise workbook protection and undo through Chromium.
    3. Run typechecking, scoped lint and format, boundaries, size, provenance and git diff checks.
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

Connect Calc workbook structure protection

Expose the existing Calc workbook protection owner through the native Tools command, password dialog, structural sheet admission and document undo, and verify document persistence.

## Scope

- In scope: Expose the existing Calc workbook protection owner through the native Tools command, password dialog, structural sheet admission and document undo, and verify document persistence.
- Out of scope: unrelated refactors not required for "Connect Calc workbook structure protection".

## Plan

Port the native FID_PROTECT_DOC menu and password request, document-function and undo owners, and admission of supported structural sheet commands, using the existing ScDocProtection and ODS codec. Verify modal and requests, sheet and cell behavior, and reopen. Document preserved upstream request completion on a rejected password.

## Verify Steps

1. Run focused Calc workbook and sheet protection, tab workflows and ODS tests on one worker.
2. Exercise workbook protection and undo through Chromium.
3. Run typechecking, scoped lint and format, boundaries, size, provenance and git diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
