---
id: "202612040516-3Y742J"
title: "Connect Calc Duplicate Records dialog and native range actions"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "data"
  - "duplicates"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T05:16:17.830Z"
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
    body: "Start: connect the original Duplicate Records options and native range actions."
events:
  -
    type: "status"
    at: "2026-12-04T05:16:18.817Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the original Duplicate Records options and native range actions."
doc_version: 3
doc_updated_at: "2026-12-04T05:16:18.817Z"
doc_updated_by: "CODER"
description: "Expose the pinned Handle Duplicate Records dialog with native typed record comparisons, selection and undoable cell shifts. Use existing database range discovery and application configuration owners. Port tdf85976 and verify only affected Calc modules."
sections:
  Summary: |-
    Connect Calc Duplicate Records dialog and native range actions

    Expose the pinned Handle Duplicate Records dialog with native typed record comparisons, selection and undoable cell shifts. Use existing database range discovery and application configuration owners. Port tdf85976 and verify only affected Calc modules.
  Scope: |-
    - In scope: Expose the pinned Handle Duplicate Records dialog with native typed record comparisons, selection and undoable cell shifts. Use existing database range discovery and application configuration owners. Port tdf85976 and verify only affected Calc modules.
    - Out of scope: unrelated refactors not required for "Connect Calc Duplicate Records dialog and native range actions".
  Plan: "Port the pinned Duplicate Records dialog and command with original selection discovery, application option defaults and persistence, field checklist, native mixed cell data, typed request arguments, and Select and Remove actions. Reuse existing marked view and cell shift history owners. Preserve and document demonstrated upstream issues. Use browser-native form controls and the shared Calc modal host."
  Verify Steps: "Port tdf85976 using its original ODS and checked fields. Verify native defaults and cancel persistence, typed request ranges and options, typed cell equality, empty and error distinctions, row and column selection and removal, grouped undo, source range discovery and no-data warning. Run targeted Calc database ranges, cell shifts, selection and relevant shared dialog suites only. Check typecheck, scoped lint, format, JSDoc, resources, module boundaries, size, provenance and whitespace."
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

Connect Calc Duplicate Records dialog and native range actions

Expose the pinned Handle Duplicate Records dialog with native typed record comparisons, selection and undoable cell shifts. Use existing database range discovery and application configuration owners. Port tdf85976 and verify only affected Calc modules.

## Scope

- In scope: Expose the pinned Handle Duplicate Records dialog with native typed record comparisons, selection and undoable cell shifts. Use existing database range discovery and application configuration owners. Port tdf85976 and verify only affected Calc modules.
- Out of scope: unrelated refactors not required for "Connect Calc Duplicate Records dialog and native range actions".

## Plan

Port the pinned Duplicate Records dialog and command with original selection discovery, application option defaults and persistence, field checklist, native mixed cell data, typed request arguments, and Select and Remove actions. Reuse existing marked view and cell shift history owners. Preserve and document demonstrated upstream issues. Use browser-native form controls and the shared Calc modal host.

## Verify Steps

Port tdf85976 using its original ODS and checked fields. Verify native defaults and cancel persistence, typed request ranges and options, typed cell equality, empty and error distinctions, row and column selection and removal, grouped undo, source range discovery and no-data warning. Run targeted Calc database ranges, cell shifts, selection and relevant shared dialog suites only. Check typecheck, scoped lint, format, JSDoc, resources, module boundaries, size, provenance and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
