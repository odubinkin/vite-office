---
id: "202701011452-K2KEAF"
title: "Audit Writer horizontal and pointer travel across inline fields"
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
  updated_at: "2027-01-01T14:52:30.366Z"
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
    body: "Start: Trace field pointer admission and horizontal travel. Exercise physical clicks and shifted arrows, fix observed discrepancies and verify model positions and editing."
events:
  -
    type: "status"
    at: "2027-01-01T14:52:31.612Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Trace field pointer admission and horizontal travel. Exercise physical clicks and shifted arrows, fix observed discrepancies and verify model positions and editing."
doc_version: 3
doc_updated_at: "2027-01-01T14:52:31.612Z"
doc_updated_by: "CODER"
description: "Compare wired Writer cursor and selection handling at inline fields with pinned native behavior, including mouse hits, horizontal arrows and Shift extension in table cells. Repair confirmed discrepancies only."
sections:
  Summary: |-
    Audit Writer horizontal and pointer travel across inline fields

    Compare wired Writer cursor and selection handling at inline fields with pinned native behavior, including mouse hits, horizontal arrows and Shift extension in table cells. Repair confirmed discrepancies only.
  Scope: "Horizontal navigation and pointer selection around existing Writer field portions in table paragraphs, preserving standard text and selection behavior. No new UI."
  Plan: "Trace field pointer admission and horizontal travel. Exercise physical clicks and shifted arrows, fix observed discrepancies and verify model positions and editing."
  Verify Steps: "Inspect native field hit testing and cursor steps. Verify with targeted Writer browser and unit tests, scoped TypeScript, formatting, lint, build and diff checks."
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

Audit Writer horizontal and pointer travel across inline fields

Compare wired Writer cursor and selection handling at inline fields with pinned native behavior, including mouse hits, horizontal arrows and Shift extension in table cells. Repair confirmed discrepancies only.

## Scope

Horizontal navigation and pointer selection around existing Writer field portions in table paragraphs, preserving standard text and selection behavior. No new UI.

## Plan

Trace field pointer admission and horizontal travel. Exercise physical clicks and shifted arrows, fix observed discrepancies and verify model positions and editing.

## Verify Steps

Inspect native field hit testing and cursor steps. Verify with targeted Writer browser and unit tests, scoped TypeScript, formatting, lint, build and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
