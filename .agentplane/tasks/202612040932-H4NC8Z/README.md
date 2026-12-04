---
id: "202612040932-H4NC8Z"
title: "Fix Calc paste confirmation and persist Office warning settings"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "writer"
task_kind: "code"
mutation_scope: "code"
verify:
  - "git diff --check"
  - "npm run check:dependencies"
  - "npm run test:calc -- calc-paste-options calc-general-options"
  - "npm run test:writer -- WriterSearchRanges WriterCommentDeletion native-insert-table-dialog"
  - "npm run typecheck --workspace @vite-office/office"
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T09:32:36.811Z"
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
    at: "2026-12-04T09:32:45.045Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-04T09:32:45.045Z"
doc_updated_by: "CODER"
description: "Give Calc clipboard confirmation a modal backdrop and store Calc and Writer warning preferences in a shared localStorage settings JSON matching the LibreOffice registry hierarchy with legacy key compatibility."
sections:
  Summary: |-
    Fix Calc paste confirmation and persist Office warning settings

    Give Calc clipboard confirmation a modal backdrop and store Calc and Writer warning preferences in a shared localStorage settings JSON matching the LibreOffice registry hierarchy with legacy key compatibility.
  Scope: |-
    - In scope: Give Calc clipboard confirmation a modal backdrop and store Calc and Writer warning preferences in a shared localStorage settings JSON matching the LibreOffice registry hierarchy with legacy key compatibility.
    - Out of scope: unrelated refactors not required for "Fix Calc paste confirmation and persist Office warning settings".
  Plan: |-
    1. Match the Calc paste confirmation to the existing Calc modal design and preserve its keyboard and clipboard behavior.
    2. Use a shared browser profile JSON for Calc and Writer warning preferences, mirroring LibreOffice component and group names and reading former per-property keys.
    3. Verify modal behavior, persisted preferences and reload compatibility in both applications, and record the task evidence.
  Verify Steps: |-
    1. Run npm run test:calc -- calc-paste-options calc-general-options to cover the Calc confirmation surface, remembered choice, legacy preference and General option.
    2. Run npm run test:writer -- WriterSearchRanges WriterCommentDeletion native-insert-table-dialog to cover Writer warning persistence, former values and shared settings coexistence.
    3. Run npm run typecheck --workspace @vite-office/office, npm run check:dependencies and git diff --check to validate the shared browser adapter and patch.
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

Fix Calc paste confirmation and persist Office warning settings

Give Calc clipboard confirmation a modal backdrop and store Calc and Writer warning preferences in a shared localStorage settings JSON matching the LibreOffice registry hierarchy with legacy key compatibility.

## Scope

- In scope: Give Calc clipboard confirmation a modal backdrop and store Calc and Writer warning preferences in a shared localStorage settings JSON matching the LibreOffice registry hierarchy with legacy key compatibility.
- Out of scope: unrelated refactors not required for "Fix Calc paste confirmation and persist Office warning settings".

## Plan

1. Match the Calc paste confirmation to the existing Calc modal design and preserve its keyboard and clipboard behavior.
2. Use a shared browser profile JSON for Calc and Writer warning preferences, mirroring LibreOffice component and group names and reading former per-property keys.
3. Verify modal behavior, persisted preferences and reload compatibility in both applications, and record the task evidence.

## Verify Steps

1. Run npm run test:calc -- calc-paste-options calc-general-options to cover the Calc confirmation surface, remembered choice, legacy preference and General option.
2. Run npm run test:writer -- WriterSearchRanges WriterCommentDeletion native-insert-table-dialog to cover Writer warning persistence, former values and shared settings coexistence.
3. Run npm run typecheck --workspace @vite-office/office, npm run check:dependencies and git diff --check to validate the shared browser adapter and patch.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
