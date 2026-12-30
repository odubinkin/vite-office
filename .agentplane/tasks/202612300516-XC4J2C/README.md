---
id: "202612300516-XC4J2C"
title: "Audit remaining text substitutes in connected office toolbar controls"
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
  updated_at: "2026-12-30T05:17:32.903Z"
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
    body: "Start: restore the two confirmed text substitutes on the AutoFilter action row using the pinned Colibre glyphs and existing control styles."
events:
  -
    type: "status"
    at: "2026-12-30T05:17:33.301Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: restore the two confirmed text substitutes on the AutoFilter action row using the pinned Colibre glyphs and existing control styles."
doc_version: 3
doc_updated_at: "2026-12-30T05:17:33.301Z"
doc_updated_by: "CODER"
description: "Compare existing Writer and Calc command surfaces to pinned references and restore missing native icons without expanding connected actions."
sections:
  Summary: |-
    Audit remaining text substitutes in connected office toolbar controls

    Compare existing Writer and Calc command surfaces to pinned references and restore missing native icons without expanding connected actions.
  Scope: |-
    - In scope: Compare existing Writer and Calc command surfaces to pinned references and restore missing native icons without expanding connected actions.
    - Out of scope: unrelated refactors not required for "Audit remaining text substitutes in connected office toolbar controls".
  Plan: "1. CODER compare existing toolbar renderers with pinned resources. 2. Restore both missing Calc AutoFilter current-item action icons and help text using the shared Colibre renderer. 3. Verify image decoding, layout and existing filter behavior in targeted tests."
  Verify Steps: "Compare pinned filterdropdown.ui and both icon sources. Check the built images in Chrome, run targeted AutoFilter tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit remaining text substitutes in connected office toolbar controls

Compare existing Writer and Calc command surfaces to pinned references and restore missing native icons without expanding connected actions.

## Scope

- In scope: Compare existing Writer and Calc command surfaces to pinned references and restore missing native icons without expanding connected actions.
- Out of scope: unrelated refactors not required for "Audit remaining text substitutes in connected office toolbar controls".

## Plan

1. CODER compare existing toolbar renderers with pinned resources. 2. Restore both missing Calc AutoFilter current-item action icons and help text using the shared Colibre renderer. 3. Verify image decoding, layout and existing filter behavior in targeted tests.

## Verify Steps

Compare pinned filterdropdown.ui and both icon sources. Check the built images in Chrome, run targeted AutoFilter tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
