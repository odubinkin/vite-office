---
id: "202612212122-JF6GJC"
title: "Align existing Calc formula indicators with upstream"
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
  updated_at: "2026-12-21T21:22:47.545Z"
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
    body: "Start: inspect Calc formula indicator sizing and help activation across zoom levels."
events:
  -
    type: "status"
    at: "2026-12-21T21:22:47.905Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc formula indicator sizing and help activation across zoom levels."
doc_version: 3
doc_updated_at: "2026-12-21T21:22:47.905Z"
doc_updated_by: "CODER"
description: "Review existing Calc grid formula marks and hover help against LibreOffice and correct rendering and interaction mismatches without adding commands."
sections:
  Summary: |-
    Align existing Calc formula indicators with upstream

    Review existing Calc grid formula marks and hover help against LibreOffice and correct rendering and interaction mismatches without adding commands.
  Scope: |-
    - In scope: Review existing Calc grid formula marks and hover help against LibreOffice and correct rendering and interaction mismatches without adding commands.
    - Out of scope: unrelated refactors not required for "Align existing Calc formula indicators with upstream".
  Plan: "Check Calc formula indicator sizing and help activation across zoom levels against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc DrawFormulaMarks and ScGridWindow RequestHelp. Run targeted Calc indicator rendering and browser interaction checks. Run scoped lint, typecheck and whitespace validation."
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

Align existing Calc formula indicators with upstream

Review existing Calc grid formula marks and hover help against LibreOffice and correct rendering and interaction mismatches without adding commands.

## Scope

- In scope: Review existing Calc grid formula marks and hover help against LibreOffice and correct rendering and interaction mismatches without adding commands.
- Out of scope: unrelated refactors not required for "Align existing Calc formula indicators with upstream".

## Plan

Check Calc formula indicator sizing and help activation across zoom levels against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc DrawFormulaMarks and ScGridWindow RequestHelp. Run targeted Calc indicator rendering and browser interaction checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
