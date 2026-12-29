---
id: "202612292357-31HQG7"
title: "Respect Writer Navigator selection when focus moves independently"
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
  updated_at: "2026-12-29T23:59:35.134Z"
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
    body: "Start: Correct the existing Writer Navigator tree selection handling and verify it against pinned resources."
events:
  -
    type: "status"
    at: "2026-12-29T23:59:35.491Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Correct the existing Writer Navigator tree selection handling and verify it against pinned resources."
doc_version: 3
doc_updated_at: "2026-12-29T23:59:35.491Z"
doc_updated_by: "CODER"
description: "Audit existing Writer Navigator selection-based keyboard actions against SwContentTree and VCL, especially selection-cleared and multiple-heading states. Correct verified mismatches and test real document effects."
sections:
  Summary: |-
    Respect Writer Navigator selection when focus moves independently

    Audit existing Writer Navigator selection-based keyboard actions against SwContentTree and VCL, especially selection-cleared and multiple-heading states. Correct verified mismatches and test real document effects.
  Scope: |-
    - In scope: Audit existing Writer Navigator selection-based keyboard actions against SwContentTree and VCL, especially selection-cleared and multiple-heading states. Correct verified mismatches and test real document effects.
    - Out of scope: unrelated refactors not required for "Respect Writer Navigator selection when focus moves independently".
  Plan: "Compare Writer Navigator keyboard selection and cursor scopes with SwContentTree and VCL. Fix action dispatch for cleared or multiple heading selections and verify key modifiers, focus and document effects."
  Verify Steps: "Compare SwContentTree, weld and SvImpLBox keyboard and selection handlers. Run targeted Writer Navigator unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Respect Writer Navigator selection when focus moves independently

Audit existing Writer Navigator selection-based keyboard actions against SwContentTree and VCL, especially selection-cleared and multiple-heading states. Correct verified mismatches and test real document effects.

## Scope

- In scope: Audit existing Writer Navigator selection-based keyboard actions against SwContentTree and VCL, especially selection-cleared and multiple-heading states. Correct verified mismatches and test real document effects.
- Out of scope: unrelated refactors not required for "Respect Writer Navigator selection when focus moves independently".

## Plan

Compare Writer Navigator keyboard selection and cursor scopes with SwContentTree and VCL. Fix action dispatch for cleared or multiple heading selections and verify key modifiers, focus and document effects.

## Verify Steps

Compare SwContentTree, weld and SvImpLBox keyboard and selection handlers. Run targeted Writer Navigator unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
