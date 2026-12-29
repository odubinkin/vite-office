---
id: "202612292116-FJW950"
title: "Align Calc Delete Contents dialog interactions with upstream"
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
  updated_at: "2026-12-29T21:17:38.866Z"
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
    body: "Start: align keyboard press and release behavior and selection travel with VCL in the Calc Delete Contents dialog."
events:
  -
    type: "status"
    at: "2026-12-29T21:17:39.219Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align keyboard press and release behavior and selection travel with VCL in the Calc Delete Contents dialog."
doc_version: 3
doc_updated_at: "2026-12-29T21:17:39.219Z"
doc_updated_by: "CODER"
description: "Audit the connected Calc Delete Contents dialog against pinned LibreOffice, correct confirmed selection, persistence or keyboard discrepancies and cover with focused regressions."
sections:
  Summary: |-
    Align Calc Delete Contents dialog interactions with upstream

    Audit the connected Calc Delete Contents dialog against pinned LibreOffice, correct confirmed selection, persistence or keyboard discrepancies and cover with focused regressions.
  Scope: |-
    - In scope: Audit the connected Calc Delete Contents dialog against pinned LibreOffice, correct confirmed selection, persistence or keyboard discrepancies and cover with focused regressions.
    - Out of scope: unrelated refactors not required for "Align Calc Delete Contents dialog interactions with upstream".
  Plan: "Compare pinned Calc and VCL behavior, reproduce keyboard differences in Chrome, correct the connected Delete Contents dialog and checkbox travel, verify acceptance, cancellation, persistence and focus. No additional commands."
  Verify Steps: "Compare delcodlg.cxx and dlgctrl.cxx. Run targeted Calc clear contents unit and Chrome dialog scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check."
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

Align Calc Delete Contents dialog interactions with upstream

Audit the connected Calc Delete Contents dialog against pinned LibreOffice, correct confirmed selection, persistence or keyboard discrepancies and cover with focused regressions.

## Scope

- In scope: Audit the connected Calc Delete Contents dialog against pinned LibreOffice, correct confirmed selection, persistence or keyboard discrepancies and cover with focused regressions.
- Out of scope: unrelated refactors not required for "Align Calc Delete Contents dialog interactions with upstream".

## Plan

Compare pinned Calc and VCL behavior, reproduce keyboard differences in Chrome, correct the connected Delete Contents dialog and checkbox travel, verify acceptance, cancellation, persistence and focus. No additional commands.

## Verify Steps

Compare delcodlg.cxx and dlgctrl.cxx. Run targeted Calc clear contents unit and Chrome dialog scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
