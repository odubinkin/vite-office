---
id: "202611291024-QHS3RF"
title: "Connect Calc scenario creation and range extension"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "scenarios"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T10:24:58.700Z"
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
    body: "Start: continue direct-mode task in current checkout."
events:
  -
    type: "status"
    at: "2026-11-29T10:25:06.725Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T10:25:06.725Z"
doc_updated_by: "CODER"
description: "Port Scenario Manager, copy and insertion lifecycle, scenario options, creation history and native extension through the existing saved-scenario model."
sections:
  Summary: |-
    Connect Calc scenario creation and range extension

    Port Scenario Manager, copy and insertion lifecycle, scenario options, creation history and native extension through the existing saved-scenario model.
  Scope: "Scenario Manager create and extend command, dialog and native defaults, selected versus whole-sheet copy, scenario marks/protection, adjacent insertion and reference/selection integrity, creation and extension Undo/Redo and ODS. Include relevant tests, registry and documented source findings. Existing saved selection and file policies remain as before."
  Plan: "Use pinned ScNewScenarioDlg, ScViewFunc, ScDocShell, TableContentCopier and original scenario history contracts. Reuse existing sheet copying, reference updates, pattern operations, sheet modal and ODS owners. Port native creation interaction and critical edge cases."
  Verify Steps: "Port both Scenario Manager calls from native scenarios.py, verify defaults and validation, named scenarios, copy bounds, copy-back, whole-sheet visibility and extension, source formulas and sheets after insertion, Undo/Redo and ODS. Run affected Vitest files with one worker, Office typecheck, scoped formatting lint JSDoc, dependencies, file size, policy routing, Calc inventory and provenance."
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

Connect Calc scenario creation and range extension

Port Scenario Manager, copy and insertion lifecycle, scenario options, creation history and native extension through the existing saved-scenario model.

## Scope

Scenario Manager create and extend command, dialog and native defaults, selected versus whole-sheet copy, scenario marks/protection, adjacent insertion and reference/selection integrity, creation and extension Undo/Redo and ODS. Include relevant tests, registry and documented source findings. Existing saved selection and file policies remain as before.

## Plan

Use pinned ScNewScenarioDlg, ScViewFunc, ScDocShell, TableContentCopier and original scenario history contracts. Reuse existing sheet copying, reference updates, pattern operations, sheet modal and ODS owners. Port native creation interaction and critical edge cases.

## Verify Steps

Port both Scenario Manager calls from native scenarios.py, verify defaults and validation, named scenarios, copy bounds, copy-back, whole-sheet visibility and extension, source formulas and sheets after insertion, Undo/Redo and ODS. Run affected Vitest files with one worker, Office typecheck, scoped formatting lint JSDoc, dependencies, file size, policy routing, Calc inventory and provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
