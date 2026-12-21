---
id: "202612211841-NF3A5S"
title: "Audit rendered toolbar and sidebar controls for residual text icons"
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
  updated_at: "2026-12-21T18:41:34.204Z"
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
    body: "Start: inspect Writer and Calc rendered toolbar and sidebar image presentation."
events:
  -
    type: "status"
    at: "2026-12-21T18:41:34.567Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc rendered toolbar and sidebar image presentation."
doc_version: 3
doc_updated_at: "2026-12-21T18:41:34.567Z"
doc_updated_by: "CODER"
description: "Inspect existing Writer and Calc controls in browser and compare text glyphs, icon ownership and labels with upstream UI resources. Repair confirmed discrepancies without adding controls."
sections:
  Summary: |-
    Audit rendered toolbar and sidebar controls for residual text icons

    Inspect existing Writer and Calc controls in browser and compare text glyphs, icon ownership and labels with upstream UI resources. Repair confirmed discrepancies without adding controls.
  Scope: |-
    - In scope: Inspect existing Writer and Calc controls in browser and compare text glyphs, icon ownership and labels with upstream UI resources. Repair confirmed discrepancies without adding controls.
    - Out of scope: unrelated refactors not required for "Audit rendered toolbar and sidebar controls for residual text icons".
  Plan: "Check Writer and Calc rendered toolbar and sidebar image presentation against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace LibreOffice UI resources for buttons rendered with text glyphs. Run targeted icon and presentation tests, inspect rendered Writer and Calc controls in Chrome. Run scoped lint, typecheck and whitespace validation."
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

Audit rendered toolbar and sidebar controls for residual text icons

Inspect existing Writer and Calc controls in browser and compare text glyphs, icon ownership and labels with upstream UI resources. Repair confirmed discrepancies without adding controls.

## Scope

- In scope: Inspect existing Writer and Calc controls in browser and compare text glyphs, icon ownership and labels with upstream UI resources. Repair confirmed discrepancies without adding controls.
- Out of scope: unrelated refactors not required for "Audit rendered toolbar and sidebar controls for residual text icons".

## Plan

Check Writer and Calc rendered toolbar and sidebar image presentation against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace LibreOffice UI resources for buttons rendered with text glyphs. Run targeted icon and presentation tests, inspect rendered Writer and Calc controls in Chrome. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
