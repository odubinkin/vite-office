---
id: "202612211734-FQD930"
title: "Audit remaining Writer and Calc toolbar images and text fallbacks"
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
  updated_at: "2026-12-21T17:34:35.399Z"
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
    body: "Start: inspect remaining Writer and Calc toolbar symbols and text fallbacks."
events:
  -
    type: "status"
    at: "2026-12-21T17:34:35.758Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect remaining Writer and Calc toolbar symbols and text fallbacks."
doc_version: 3
doc_updated_at: "2026-12-21T17:34:35.758Z"
doc_updated_by: "CODER"
description: "Compare connected toolbar controls and visible text and symbol fallbacks against upstream toolbar definitions and stock images. Correct existing presentation and verify rendered controls without changing dialogs or file workflows."
sections:
  Summary: |-
    Audit remaining Writer and Calc toolbar images and text fallbacks

    Compare connected toolbar controls and visible text and symbol fallbacks against upstream toolbar definitions and stock images. Correct existing presentation and verify rendered controls without changing dialogs or file workflows.
  Scope: |-
    - In scope: Compare connected toolbar controls and visible text and symbol fallbacks against upstream toolbar definitions and stock images. Correct existing presentation and verify rendered controls without changing dialogs or file workflows.
    - Out of scope: unrelated refactors not required for "Audit remaining Writer and Calc toolbar images and text fallbacks".
  Plan: "Check remaining Writer and Calc toolbar symbols and text fallbacks against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL and module toolbar definitions and images. Run targeted toolbar unit and browser checks for the affected controls. Run scoped lint, typecheck and whitespace validation."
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

Audit remaining Writer and Calc toolbar images and text fallbacks

Compare connected toolbar controls and visible text and symbol fallbacks against upstream toolbar definitions and stock images. Correct existing presentation and verify rendered controls without changing dialogs or file workflows.

## Scope

- In scope: Compare connected toolbar controls and visible text and symbol fallbacks against upstream toolbar definitions and stock images. Correct existing presentation and verify rendered controls without changing dialogs or file workflows.
- Out of scope: unrelated refactors not required for "Audit remaining Writer and Calc toolbar images and text fallbacks".

## Plan

Check remaining Writer and Calc toolbar symbols and text fallbacks against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL and module toolbar definitions and images. Run targeted toolbar unit and browser checks for the affected controls. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
