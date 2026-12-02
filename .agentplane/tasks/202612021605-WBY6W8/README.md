---
id: "202612021605-WBY6W8"
title: "Connect native Calc URL fields to hyperlink commands and dialog"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 4
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "ui"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Run focused Vitest coverage for Calc hyperlink editing, cell command dialogs, clipboard and ODS rich text fields."
  - "Run scoped TypeScript and registry checks and verify the dialog and command flow in Chromium."
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T16:05:58.812Z"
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
    body: "Start: Connect native Calc URL field actions and hyperlink dialog."
events:
  -
    type: "status"
    at: "2026-12-02T16:05:59.205Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Connect native Calc URL field actions and hyperlink dialog."
doc_version: 3
doc_updated_at: "2026-12-02T16:05:59.205Z"
doc_updated_by: "CODER"
description: "Route Calc hyperlink insertion, opening, editing, copying and removal through native EditEngine fields in cell editing and worksheet views. Project the pinned hyperlink commands and dialog into the browser UI and verify rich field persistence, text projection and command state with focused tests."
sections:
  Summary: |-
    Connect native Calc URL fields to hyperlink commands and dialog

    Route Calc hyperlink insertion, opening, editing, copying and removal through native EditEngine fields in cell editing and worksheet views. Project the pinned hyperlink commands and dialog into the browser UI and verify rich field persistence, text projection and command state with focused tests.
  Scope: |-
    - In scope: Route Calc hyperlink insertion, opening, editing, copying and removal through native EditEngine fields in cell editing and worksheet views. Project the pinned hyperlink commands and dialog into the browser UI and verify rich field persistence, text projection and command state with focused tests.
    - Out of scope: unrelated refactors not required for "Connect native Calc URL fields to hyperlink commands and dialog".
  Plan: "Port native EditView field selection and Sheet/Edit Shell hyperlink command behavior. Reuse URLField items, clipboard and shared dialog structures. Keep URL activation and cell editing browser-native. Validate command availability and action lifecycles, rich field round-trip and adjacent clipboard regressions, plus scoped static and browser checks."
  Verify Steps: |-
    PLANNER fallback scaffold for "Connect native Calc URL fields to hyperlink commands and dialog". Replace with task-specific acceptance checks when PLANNER context is available.

    1. Review the requested outcome for "Connect native Calc URL fields to hyperlink commands and dialog". Expected: the visible result matches ## Summary and stays inside approved scope.
    2. Run the most relevant validation step for this task. Expected: it succeeds without unexpected regressions in touched behavior.
    3. Compare the final result against ## Scope and record any residual follow-up in ## Findings. Expected: open edges are explicit rather than implicit.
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

Connect native Calc URL fields to hyperlink commands and dialog

Route Calc hyperlink insertion, opening, editing, copying and removal through native EditEngine fields in cell editing and worksheet views. Project the pinned hyperlink commands and dialog into the browser UI and verify rich field persistence, text projection and command state with focused tests.

## Scope

- In scope: Route Calc hyperlink insertion, opening, editing, copying and removal through native EditEngine fields in cell editing and worksheet views. Project the pinned hyperlink commands and dialog into the browser UI and verify rich field persistence, text projection and command state with focused tests.
- Out of scope: unrelated refactors not required for "Connect native Calc URL fields to hyperlink commands and dialog".

## Plan

Port native EditView field selection and Sheet/Edit Shell hyperlink command behavior. Reuse URLField items, clipboard and shared dialog structures. Keep URL activation and cell editing browser-native. Validate command availability and action lifecycles, rich field round-trip and adjacent clipboard regressions, plus scoped static and browser checks.

## Verify Steps

PLANNER fallback scaffold for "Connect native Calc URL fields to hyperlink commands and dialog". Replace with task-specific acceptance checks when PLANNER context is available.

1. Review the requested outcome for "Connect native Calc URL fields to hyperlink commands and dialog". Expected: the visible result matches ## Summary and stays inside approved scope.
2. Run the most relevant validation step for this task. Expected: it succeeds without unexpected regressions in touched behavior.
3. Compare the final result against ## Scope and record any residual follow-up in ## Findings. Expected: open edges are explicit rather than implicit.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
