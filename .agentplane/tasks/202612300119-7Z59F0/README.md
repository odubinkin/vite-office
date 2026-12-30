---
id: "202612300119-7Z59F0"
title: "Align Calc Text Import modal keyboard travel with VCL"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-30T01:19:59.286Z"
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
    body: "Start: Compare resource order and VCL focus travel, preserving grid and ruler keyboard semantics."
events:
  -
    type: "status"
    at: "2026-12-30T01:19:59.640Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare resource order and VCL focus travel, preserving grid and ruler keyboard semantics."
doc_version: 3
doc_updated_at: "2026-12-30T01:19:59.640Z"
doc_updated_by: "CODER"
description: "Check modal Tab cycle, separator group arrows and confirmation in Calc Text Import. Preserve dedicated CSV preview and ruler keys in the shared dialog."
sections:
  Summary: |-
    Align Calc Text Import modal keyboard travel with VCL

    Check modal Tab cycle, separator group arrows and confirmation in Calc Text Import. Preserve dedicated CSV preview and ruler keys in the shared dialog.
  Scope: "Calc Text Import and Text to Columns form, shared VCL travel for composite controls and Calc Chrome tests. Leave import parsing, document I/O and supported formats intact."
  Plan: "Restore the modal Tab cycle, order separator choices and handle checkbox and response keys. Keep the preview a single Tab stop, route cursor and space keys to local handlers and Enter to default response. Verify data and cancellation."
  Verify Steps: "Check pinned textimportcsv.ui, csvgrid.cxx, csvruler.cxx, dlgctrl.cxx. Run targeted Calc Chrome and unit scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc Text Import modal keyboard travel with VCL

Check modal Tab cycle, separator group arrows and confirmation in Calc Text Import. Preserve dedicated CSV preview and ruler keys in the shared dialog.

## Scope

Calc Text Import and Text to Columns form, shared VCL travel for composite controls and Calc Chrome tests. Leave import parsing, document I/O and supported formats intact.

## Plan

Restore the modal Tab cycle, order separator choices and handle checkbox and response keys. Keep the preview a single Tab stop, route cursor and space keys to local handlers and Enter to default response. Verify data and cancellation.

## Verify Steps

Check pinned textimportcsv.ui, csvgrid.cxx, csvruler.cxx, dlgctrl.cxx. Run targeted Calc Chrome and unit scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
