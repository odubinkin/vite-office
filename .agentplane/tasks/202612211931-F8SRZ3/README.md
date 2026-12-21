---
id: "202612211931-F8SRZ3"
title: "Align Writer clipboard placement in merged table rows"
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
  updated_at: "2026-12-21T19:31:39.436Z"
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
    body: "Start: inspect Writer table paste across horizontal and vertical merges."
events:
  -
    type: "status"
    at: "2026-12-21T19:31:39.798Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table paste across horizontal and vertical merges."
doc_version: 3
doc_updated_at: "2026-12-21T19:31:39.798Z"
doc_updated_by: "CODER"
description: "Compare relative table paste on uneven rows, covered boxes and selection boundaries against LibreOffice tblcpy. Correct connected Writer clipboard behavior and verify through targeted model and Chrome checks."
sections:
  Summary: |-
    Align Writer clipboard placement in merged table rows

    Compare relative table paste on uneven rows, covered boxes and selection boundaries against LibreOffice tblcpy. Correct connected Writer clipboard behavior and verify through targeted model and Chrome checks.
  Scope: |-
    - In scope: Compare relative table paste on uneven rows, covered boxes and selection boundaries against LibreOffice tblcpy. Correct connected Writer clipboard behavior and verify through targeted model and Chrome checks.
    - Out of scope: unrelated refactors not required for "Align Writer clipboard placement in merged table rows".
  Plan: "Check Writer table paste across horizontal and vertical merges against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer table clipboard mapping and merged cell boundaries. Run targeted Writer merged table unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Align Writer clipboard placement in merged table rows

Compare relative table paste on uneven rows, covered boxes and selection boundaries against LibreOffice tblcpy. Correct connected Writer clipboard behavior and verify through targeted model and Chrome checks.

## Scope

- In scope: Compare relative table paste on uneven rows, covered boxes and selection boundaries against LibreOffice tblcpy. Correct connected Writer clipboard behavior and verify through targeted model and Chrome checks.
- Out of scope: unrelated refactors not required for "Align Writer clipboard placement in merged table rows".

## Plan

Check Writer table paste across horizontal and vertical merges against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer table clipboard mapping and merged cell boundaries. Run targeted Writer merged table unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
