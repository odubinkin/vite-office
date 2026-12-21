---
id: "202612211033-15HWST"
title: "Keep Writer table travel and selection visible"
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
  updated_at: "2026-12-21T10:33:23.024Z"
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
    body: "Start: verify Writer keyboard travel through tall cells, selection and offscreen destinations."
events:
  -
    type: "status"
    at: "2026-12-21T10:33:23.390Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: verify Writer keyboard travel through tall cells, selection and offscreen destinations."
doc_version: 3
doc_updated_at: "2026-12-21T10:33:23.390Z"
doc_updated_by: "CODER"
description: "Compare existing Tab and arrow handling across Writer cell edges and tall paragraphs to upstream. Fix selection direction, preferred position and scrolling where reproduced."
sections:
  Summary: |-
    Keep Writer table travel and selection visible

    Compare existing Tab and arrow handling across Writer cell edges and tall paragraphs to upstream. Fix selection direction, preferred position and scrolling where reproduced.
  Scope: |-
    - In scope: Compare existing Tab and arrow handling across Writer cell edges and tall paragraphs to upstream. Fix selection direction, preferred position and scrolling where reproduced.
    - Out of scope: unrelated refactors not required for "Keep Writer table travel and selection visible".
  Plan: "Trace existing table travel and selection against native cursor code. Exercise long cell paragraphs and offscreen destinations through the mounted editor, fix confirmed movement and reveal defects and run targeted checks only. No new commands or file workflow changes."
  Verify Steps: "Compare native cursor handling, run focused Writer table keyboard unit and browser tests, typecheck, scoped lint and whitespace checks."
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

Keep Writer table travel and selection visible

Compare existing Tab and arrow handling across Writer cell edges and tall paragraphs to upstream. Fix selection direction, preferred position and scrolling where reproduced.

## Scope

- In scope: Compare existing Tab and arrow handling across Writer cell edges and tall paragraphs to upstream. Fix selection direction, preferred position and scrolling where reproduced.
- Out of scope: unrelated refactors not required for "Keep Writer table travel and selection visible".

## Plan

Trace existing table travel and selection against native cursor code. Exercise long cell paragraphs and offscreen destinations through the mounted editor, fix confirmed movement and reveal defects and run targeted checks only. No new commands or file workflow changes.

## Verify Steps

Compare native cursor handling, run focused Writer table keyboard unit and browser tests, typecheck, scoped lint and whitespace checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
