---
id: "202612021626-D2SWMT"
title: "Connect native Calc character insertion commands and picker"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "frontend"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Run focused Calc symbol and formatting-mark, Writer character picker and shared font-map tests, plus scoped TypeScript, lint and source checks."
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T16:26:19.842Z"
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
    body: "Start: Connect native character insertion and share the browser map picker."
events:
  -
    type: "status"
    at: "2026-12-02T16:26:20.208Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Connect native character insertion and share the browser map picker."
doc_version: 3
doc_updated_at: "2026-12-02T16:26:20.208Z"
doc_updated_by: "CODER"
description: "Expose Calc Insert Symbol, the standard toolbar character history popup, and all eight native formatting-mark commands. Share the existing browser character-map implementation with the Writer bracket picker, keeping its existing fixed-font behavior. Route symbols and font attributes through native Calc worksheet and edit selections and verify the affected browser surfaces and rich-text storage."
sections:
  Summary: |-
    Connect native Calc character insertion commands and picker

    Expose Calc Insert Symbol, the standard toolbar character history popup, and all eight native formatting-mark commands. Share the existing browser character-map implementation with the Writer bracket picker, keeping its existing fixed-font behavior. Route symbols and font attributes through native Calc worksheet and edit selections and verify the affected browser surfaces and rich-text storage.
  Scope: |-
    - In scope: Expose Calc Insert Symbol, the standard toolbar character history popup, and all eight native formatting-mark commands. Share the existing browser character-map implementation with the Writer bracket picker, keeping its existing fixed-font behavior. Route symbols and font attributes through native Calc worksheet and edit selections and verify the affected browser surfaces and rich-text storage.
    - Out of scope: unrelated refactors not required for "Connect native Calc character insertion commands and picker".
  Plan: "Share the current native character picker and data across Calc and Writer. Preserve the Calc toolbar history popup and edit-only formatting marks, and use native typed symbol/font requests and script item sets. Prove insertion, replacement and persistence with focused application and shared tests."
  Verify Steps: |-
    1. Verify menu and toolbar picker entry, native typed symbol dispatch, formatting marks and selection behavior in focused Calc tests.
    2. Replay Writer enclosure-picker and shared font character-map tests.
    3. Run office TypeScript and changed-source lint, JSDoc, registry, file-size and dependency checks.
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

Connect native Calc character insertion commands and picker

Expose Calc Insert Symbol, the standard toolbar character history popup, and all eight native formatting-mark commands. Share the existing browser character-map implementation with the Writer bracket picker, keeping its existing fixed-font behavior. Route symbols and font attributes through native Calc worksheet and edit selections and verify the affected browser surfaces and rich-text storage.

## Scope

- In scope: Expose Calc Insert Symbol, the standard toolbar character history popup, and all eight native formatting-mark commands. Share the existing browser character-map implementation with the Writer bracket picker, keeping its existing fixed-font behavior. Route symbols and font attributes through native Calc worksheet and edit selections and verify the affected browser surfaces and rich-text storage.
- Out of scope: unrelated refactors not required for "Connect native Calc character insertion commands and picker".

## Plan

Share the current native character picker and data across Calc and Writer. Preserve the Calc toolbar history popup and edit-only formatting marks, and use native typed symbol/font requests and script item sets. Prove insertion, replacement and persistence with focused application and shared tests.

## Verify Steps

1. Verify menu and toolbar picker entry, native typed symbol dispatch, formatting marks and selection behavior in focused Calc tests.
2. Replay Writer enclosure-picker and shared font character-map tests.
3. Run office TypeScript and changed-source lint, JSDoc, registry, file-size and dependency checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
