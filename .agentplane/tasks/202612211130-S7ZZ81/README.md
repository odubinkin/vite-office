---
id: "202612211130-S7ZZ81"
title: "Audit remaining Writer and Calc toolbar button faces"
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
  updated_at: "2026-12-21T11:30:29.463Z"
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
    body: "Start: review connected toolbar button faces and native icon mappings."
events:
  -
    type: "status"
    at: "2026-12-21T11:30:29.825Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: review connected toolbar button faces and native icon mappings."
doc_version: 3
doc_updated_at: "2026-12-21T11:30:29.825Z"
doc_updated_by: "CODER"
description: "Inspect the built toolbar surfaces, including contextual controls and sidebar toolbars. Compare remaining text or generic icon substitutes with upstream UI definitions and correct mismatches. Exclude dialogs, file operations and new commands."
sections:
  Summary: |-
    Audit remaining Writer and Calc toolbar button faces

    Inspect the built toolbar surfaces, including contextual controls and sidebar toolbars. Compare remaining text or generic icon substitutes with upstream UI definitions and correct mismatches. Exclude dialogs, file operations and new commands.
  Scope: |-
    - In scope: Inspect the built toolbar surfaces, including contextual controls and sidebar toolbars. Compare remaining text or generic icon substitutes with upstream UI definitions and correct mismatches. Exclude dialogs, file operations and new commands.
    - Out of scope: unrelated refactors not required for "Audit remaining Writer and Calc toolbar button faces".
  Plan: "Check Writer and Calc toolbar faces and contextual controls against native resources, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Compare upstream toolbar and icon definitions. Inspect built controls and run targeted unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit remaining Writer and Calc toolbar button faces

Inspect the built toolbar surfaces, including contextual controls and sidebar toolbars. Compare remaining text or generic icon substitutes with upstream UI definitions and correct mismatches. Exclude dialogs, file operations and new commands.

## Scope

- In scope: Inspect the built toolbar surfaces, including contextual controls and sidebar toolbars. Compare remaining text or generic icon substitutes with upstream UI definitions and correct mismatches. Exclude dialogs, file operations and new commands.
- Out of scope: unrelated refactors not required for "Audit remaining Writer and Calc toolbar button faces".

## Plan

Check Writer and Calc toolbar faces and contextual controls against native resources, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Compare upstream toolbar and icon definitions. Inspect built controls and run targeted unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
