---
id: "202612211009-GF084G"
title: "Align Writer Table panel More Options command and distinguish the object toolbar"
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
  updated_at: "2026-12-21T10:10:05.906Z"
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
    body: "Start: use the shared panel title button for Writer table properties and update affected selectors."
events:
  -
    type: "status"
    at: "2026-12-21T10:10:06.274Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: use the shared panel title button for Writer table properties and update affected selectors."
doc_version: 3
doc_updated_at: "2026-12-21T10:10:06.274Z"
doc_updated_by: "CODER"
description: "Use the native panel title control in TableEditPanel and migrate its direct consumers in approximately 46 focused Writer unit and browser test files to identify the panel toolbox. Keep object toolbar and dialog names unchanged."
sections:
  Summary: |-
    Align Writer Table panel More Options command and distinguish the object toolbar

    Use the native panel title control in TableEditPanel and migrate its direct consumers in approximately 46 focused Writer unit and browser test files to identify the panel toolbox. Keep object toolbar and dialog names unchanged.
  Scope: |-
    - In scope: Use the native panel title control in TableEditPanel and migrate its direct consumers in approximately 46 focused Writer unit and browser test files to identify the panel toolbox. Keep object toolbar and dialog names unchanged.
    - Out of scope: unrelated refactors not required for "Align Writer Table panel More Options command and distinguish the object toolbar".
  Plan: "Verify native panel trigger resources. Reuse SidebarMoreOptions in TableEditPanel, update only the directly affected table panel selectors in Writer unit and E2E tests, and verify title, activation, context changes and keyboard entry."
  Verify Steps: "Run targeted Writer unit checks on the affected table panel consumers, Chrome table sidebar and selection checks, scoped ESLint, office types and diff whitespace. Inspect test selector changes for unintended edits."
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

Align Writer Table panel More Options command and distinguish the object toolbar

Use the native panel title control in TableEditPanel and migrate its direct consumers in approximately 46 focused Writer unit and browser test files to identify the panel toolbox. Keep object toolbar and dialog names unchanged.

## Scope

- In scope: Use the native panel title control in TableEditPanel and migrate its direct consumers in approximately 46 focused Writer unit and browser test files to identify the panel toolbox. Keep object toolbar and dialog names unchanged.
- Out of scope: unrelated refactors not required for "Align Writer Table panel More Options command and distinguish the object toolbar".

## Plan

Verify native panel trigger resources. Reuse SidebarMoreOptions in TableEditPanel, update only the directly affected table panel selectors in Writer unit and E2E tests, and verify title, activation, context changes and keyboard entry.

## Verify Steps

Run targeted Writer unit checks on the affected table panel consumers, Chrome table sidebar and selection checks, scoped ESLint, office types and diff whitespace. Inspect test selector changes for unintended edits.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
