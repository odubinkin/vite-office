---
id: "202701010922-6JFM95"
title: "Preserve Writer floating table headings through oversized layout"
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
  updated_at: "2027-01-01T09:22:51.066Z"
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
    body: "Start: Reproduce oversized floating heading loss, preserve authored repetition in split fly layout, verify reflow and ordinary fallback against pinned Writer."
events:
  -
    type: "status"
    at: "2027-01-01T09:22:51.431Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce oversized floating heading loss, preserve authored repetition in split fly layout, verify reflow and ordinary fallback against pinned Writer."
doc_version: 3
doc_updated_at: "2027-01-01T09:22:51.431Z"
doc_updated_by: "CODER"
description: "Match SwTabFrame handling of split fly headings that do not fit. Verify original heading ownership, no repeated overflow and recovery after reflow while ordinary table fallback is unchanged."
sections:
  Summary: |-
    Preserve Writer floating table headings through oversized layout

    Match SwTabFrame handling of split fly headings that do not fit. Verify original heading ownership, no repeated overflow and recovery after reflow while ordinary table fallback is unchanged.
  Scope: |-
    - In scope: Match SwTabFrame handling of split fly headings that do not fit. Verify original heading ownership, no repeated overflow and recovery after reflow while ordinary table fallback is unchanged.
    - Out of scope: unrelated refactors not required for "Preserve Writer floating table headings through oversized layout".
  Plan: "Reproduce oversized floating heading loss, preserve authored repetition in split fly layout, verify reflow and ordinary fallback against pinned Writer."
  Verify Steps: "Run focused native headline and table split tests including oversized and recovered layout, Chrome floating table cases, build, scoped TypeScript, lint and diff checks."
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

Preserve Writer floating table headings through oversized layout

Match SwTabFrame handling of split fly headings that do not fit. Verify original heading ownership, no repeated overflow and recovery after reflow while ordinary table fallback is unchanged.

## Scope

- In scope: Match SwTabFrame handling of split fly headings that do not fit. Verify original heading ownership, no repeated overflow and recovery after reflow while ordinary table fallback is unchanged.
- Out of scope: unrelated refactors not required for "Preserve Writer floating table headings through oversized layout".

## Plan

Reproduce oversized floating heading loss, preserve authored repetition in split fly layout, verify reflow and ordinary fallback against pinned Writer.

## Verify Steps

Run focused native headline and table split tests including oversized and recovered layout, Chrome floating table cases, build, scoped TypeScript, lint and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
