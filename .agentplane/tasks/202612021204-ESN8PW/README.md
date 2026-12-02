---
id: "202612021204-ESN8PW"
title: "Connect Calc General input settings to navigation and worksheet behavior"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202612021149-B2ZR4R"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T12:04:16.526Z"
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
    body: "Start: connect the represented Calc General input settings to the live module and worksheet."
events:
  -
    type: "status"
    at: "2026-12-02T12:04:16.881Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the represented Calc General input settings to the live module and worksheet."
doc_version: 3
doc_updated_at: "2026-12-02T12:04:16.881Z"
doc_updated_by: "CODER"
description: "Port the represented ScInputCfg and ScTpLayoutOptions input group into the native-shaped General page, preserving typed item IDs and profile defaults. Apply Enter movement/direction and edit mode, legacy area reference origin, header highlighting, and expansion of references in the existing core. Verify dialog transactions, profile persistence and consumer behavior."
sections:
  Summary: |-
    Connect Calc General input settings to navigation and worksheet behavior

    Port the represented ScInputCfg and ScTpLayoutOptions input group into the native-shaped General page, preserving typed item IDs and profile defaults. Apply Enter movement/direction and edit mode, legacy area reference origin, header highlighting, and expansion of references in the existing core. Verify dialog transactions, profile persistence and consumer behavior.
  Scope: |-
    - In scope: Port the represented ScInputCfg and ScTpLayoutOptions input group into the native-shaped General page, preserving typed item IDs and profile defaults. Apply Enter movement/direction and edit mode, legacy area reference origin, header highlighting, and expansion of references in the existing core. Verify dialog transactions, profile persistence and consumer behavior.
    - Out of scope: unrelated refactors not required for "Connect Calc General input settings to navigation and worksheet behavior".
  Plan: "Bind represented ScInputOptions via the source Office.Calc/Input config and typed ScTpLayoutOptions items. Add the General page in the existing Options tree and connect accepted values to the native-style module and real worksheet consumers. Preserve general source ordering and page draft semantics. Validate profile, cursor and document behavior with affected tests."
  Verify Steps: "Run targeted Calc General/View/Calculate and input/page/cursor/traversal, headers and formula range regression suites with one worker. Check native item direction and boolean typing, default and persisted profile values, Reset versus Cancel/OK, all Enter directions and edit behavior, header range changes, legacy selection origin, and active/reopened document reference policy. Run office typecheck, scoped lint/format/JSDoc/provenance, Calc resources and parity, routing, dependency and file-size validation."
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

Connect Calc General input settings to navigation and worksheet behavior

Port the represented ScInputCfg and ScTpLayoutOptions input group into the native-shaped General page, preserving typed item IDs and profile defaults. Apply Enter movement/direction and edit mode, legacy area reference origin, header highlighting, and expansion of references in the existing core. Verify dialog transactions, profile persistence and consumer behavior.

## Scope

- In scope: Port the represented ScInputCfg and ScTpLayoutOptions input group into the native-shaped General page, preserving typed item IDs and profile defaults. Apply Enter movement/direction and edit mode, legacy area reference origin, header highlighting, and expansion of references in the existing core. Verify dialog transactions, profile persistence and consumer behavior.
- Out of scope: unrelated refactors not required for "Connect Calc General input settings to navigation and worksheet behavior".

## Plan

Bind represented ScInputOptions via the source Office.Calc/Input config and typed ScTpLayoutOptions items. Add the General page in the existing Options tree and connect accepted values to the native-style module and real worksheet consumers. Preserve general source ordering and page draft semantics. Validate profile, cursor and document behavior with affected tests.

## Verify Steps

Run targeted Calc General/View/Calculate and input/page/cursor/traversal, headers and formula range regression suites with one worker. Check native item direction and boolean typing, default and persisted profile values, Reset versus Cancel/OK, all Enter directions and edit behavior, header range changes, legacy selection origin, and active/reopened document reference policy. Run office typecheck, scoped lint/format/JSDoc/provenance, Calc resources and parity, routing, dependency and file-size validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
