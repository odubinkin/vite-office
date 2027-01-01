---
id: "202701011013-M4TXWX"
title: "Align Calc selection list horizontal arrows with SvImpLBox"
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
  updated_at: "2027-01-01T10:13:55.715Z"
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
    body: "Start: Compare native Calc dropdown keyboard handling, reproduce horizontal arrow behavior, align mirrored scrolling and event consumption and verify focused cases."
events:
  -
    type: "status"
    at: "2027-01-01T10:13:56.076Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare native Calc dropdown keyboard handling, reproduce horizontal arrow behavior, align mirrored scrolling and event consumption and verify focused cases."
doc_version: 3
doc_updated_at: "2027-01-01T10:13:56.076Z"
doc_updated_by: "CODER"
description: "Verify that left and right keys stay in the active Calc validation list, apply native scrollbar increments and preserve tentative selection and sheet focus."
sections:
  Summary: |-
    Align Calc selection list horizontal arrows with SvImpLBox

    Verify that left and right keys stay in the active Calc validation list, apply native scrollbar increments and preserve tentative selection and sheet focus.
  Scope: |-
    - In scope: Verify that left and right keys stay in the active Calc validation list, apply native scrollbar increments and preserve tentative selection and sheet focus.
    - Out of scope: unrelated refactors not required for "Align Calc selection list horizontal arrows with SvImpLBox".
  Plan: "Compare native Calc dropdown keyboard handling, reproduce horizontal arrow behavior, align mirrored scrolling and event consumption and verify focused cases."
  Verify Steps: "Run focused Chrome validation list tests including both sheet directions, selection and focus, Calc validation tests, scoped TypeScript, build, lint, format and diff checks."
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

Align Calc selection list horizontal arrows with SvImpLBox

Verify that left and right keys stay in the active Calc validation list, apply native scrollbar increments and preserve tentative selection and sheet focus.

## Scope

- In scope: Verify that left and right keys stay in the active Calc validation list, apply native scrollbar increments and preserve tentative selection and sheet focus.
- Out of scope: unrelated refactors not required for "Align Calc selection list horizontal arrows with SvImpLBox".

## Plan

Compare native Calc dropdown keyboard handling, reproduce horizontal arrow behavior, align mirrored scrolling and event consumption and verify focused cases.

## Verify Steps

Run focused Chrome validation list tests including both sheet directions, selection and focus, Calc validation tests, scoped TypeScript, build, lint, format and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
