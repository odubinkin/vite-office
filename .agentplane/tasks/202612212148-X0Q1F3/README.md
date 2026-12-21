---
id: "202612212148-X0Q1F3"
title: "Audit mounted Writer and Calc toolbar icon rendering"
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
  updated_at: "2026-12-21T21:48:54.642Z"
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
    body: "Start: inspect Writer and Calc mounted toolbar images and text at regular and narrow widths."
events:
  -
    type: "status"
    at: "2026-12-21T21:48:55.000Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc mounted toolbar images and text at regular and narrow widths."
doc_version: 3
doc_updated_at: "2026-12-21T21:48:55.000Z"
doc_updated_by: "CODER"
description: "Inspect connected toolbars at regular and narrow widths, including contextual controls. Compare visible labels, image assets and button rendering with LibreOffice and fix confirmed fallback mismatches without adding commands."
sections:
  Summary: |-
    Audit mounted Writer and Calc toolbar icon rendering

    Inspect connected toolbars at regular and narrow widths, including contextual controls. Compare visible labels, image assets and button rendering with LibreOffice and fix confirmed fallback mismatches without adding commands.
  Scope: |-
    - In scope: Inspect connected toolbars at regular and narrow widths, including contextual controls. Compare visible labels, image assets and button rendering with LibreOffice and fix confirmed fallback mismatches without adding commands.
    - Out of scope: unrelated refactors not required for "Audit mounted Writer and Calc toolbar icon rendering".
  Plan: "Check Writer and Calc mounted toolbar images and text at regular and narrow widths against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace LibreOffice toolbar configurations and icon themes. Run targeted Writer and Calc toolbar rendering and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit mounted Writer and Calc toolbar icon rendering

Inspect connected toolbars at regular and narrow widths, including contextual controls. Compare visible labels, image assets and button rendering with LibreOffice and fix confirmed fallback mismatches without adding commands.

## Scope

- In scope: Inspect connected toolbars at regular and narrow widths, including contextual controls. Compare visible labels, image assets and button rendering with LibreOffice and fix confirmed fallback mismatches without adding commands.
- Out of scope: unrelated refactors not required for "Audit mounted Writer and Calc toolbar icon rendering".

## Plan

Check Writer and Calc mounted toolbar images and text at regular and narrow widths against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace LibreOffice toolbar configurations and icon themes. Run targeted Writer and Calc toolbar rendering and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
