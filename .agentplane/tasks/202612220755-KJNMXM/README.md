---
id: "202612220755-KJNMXM"
title: "Align Writer font controls on mixed selections"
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
  updated_at: "2026-12-22T07:55:41.051Z"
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
    body: "Start: trace Writer selection font state and native field updates."
events:
  -
    type: "status"
    at: "2026-12-22T07:55:41.411Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace Writer selection font state and native field updates."
doc_version: 3
doc_updated_at: "2026-12-22T07:55:41.411Z"
doc_updated_by: "CODER"
description: "Compare existing font name and height state in Writer toolbar and sidebar with upstream for mixed text, cells, history and caret transitions."
sections:
  Summary: |-
    Align Writer font controls on mixed selections

    Compare existing font name and height state in Writer toolbar and sidebar with upstream for mixed text, cells, history and caret transitions.
  Scope: |-
    - In scope: Compare existing font name and height state in Writer toolbar and sidebar with upstream for mixed text, cells, history and caret transitions.
    - Out of scope: unrelated refactors not required for "Align Writer font controls on mixed selections".
  Plan: "Compare Writer toolbar and sidebar font fields with native mixed and uniform state. Reproduce and fix connected control mismatches. Preserve other commands, dialog and file behavior."
  Verify Steps: "Trace upstream font name and height state through Writer shell and controls. Exercise focused command tests and Chrome for mixed text and table selections, history and caret. Check scoped lint, types and whitespace."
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

Align Writer font controls on mixed selections

Compare existing font name and height state in Writer toolbar and sidebar with upstream for mixed text, cells, history and caret transitions.

## Scope

- In scope: Compare existing font name and height state in Writer toolbar and sidebar with upstream for mixed text, cells, history and caret transitions.
- Out of scope: unrelated refactors not required for "Align Writer font controls on mixed selections".

## Plan

Compare Writer toolbar and sidebar font fields with native mixed and uniform state. Reproduce and fix connected control mismatches. Preserve other commands, dialog and file behavior.

## Verify Steps

Trace upstream font name and height state through Writer shell and controls. Exercise focused command tests and Chrome for mixed text and table selections, history and caret. Check scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
