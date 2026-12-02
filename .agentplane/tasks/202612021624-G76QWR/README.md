---
id: "202612021624-G76QWR"
title: "Connect Writer physical page navigation and status"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
  - "writer"
verify:
  - "npm run test:writer -- --maxWorkers 2 WriterGotoPage WriterNavigator WriterMenuBar WriterPageLayout view-navigation"
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T16:24:16.506Z"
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
    body: "Start: attach the native physical page dialog, slot, existing Navigator navigation, status and viewport."
events:
  -
    type: "status"
    at: "2026-12-02T16:24:16.883Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: attach the native physical page dialog, slot, existing Navigator navigation, status and viewport."
doc_version: 3
doc_updated_at: "2026-12-02T16:24:16.883Z"
doc_updated_by: "CODER"
description: "Connect the native Go to Page command and dialog, the status bar page control, Navigator page entry and native adjacent-page shortcuts to the existing Writer page layout and cursor. Preserve viewport-only navigation as a separate path and use focused tests including the original LibreOffice cases."
sections:
  Summary: |-
    Connect Writer physical page navigation and status

    Connect the native Go to Page command and dialog, the status bar page control, Navigator page entry and native adjacent-page shortcuts to the existing Writer page layout and cursor. Preserve viewport-only navigation as a separate path and use focused tests including the original LibreOffice cases.
  Scope: |-
    - In scope: Connect the native Go to Page command and dialog, the status bar page control, Navigator page entry and native adjacent-page shortcuts to the existing Writer page layout and cursor. Preserve viewport-only navigation as a separate path and use focused tests including the original LibreOffice cases.
    - Out of scope: unrelated refactors not required for "Connect Writer physical page navigation and status".
  Plan: "Register the original page slots and bindings, implement the source bounded Go to Page dialog, route the menu and status control through the actual view, unify Navigator page movement with the viewport binding, and port original page navigation regressions."
  Verify Steps: |-
    1. Run `npm run test:writer -- --maxWorkers 2 WriterGotoPage WriterNavigator WriterMenuBar WriterPageLayout view-navigation`. Expected: native dialog fixtures, status and viewport, direct commands and neighboring flows pass.
    2. Run `npm run build`, `npm run check:writer-resources`, the source tree, provenance, dependencies, JSDoc, file-size, scoped ESLint and Prettier, diff and routing checks. Expected: all pass.
    3. Run `ap doctor`, record verification and evaluator evidence and close via Graphify finish. Use targeted tests only.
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

Connect Writer physical page navigation and status

Connect the native Go to Page command and dialog, the status bar page control, Navigator page entry and native adjacent-page shortcuts to the existing Writer page layout and cursor. Preserve viewport-only navigation as a separate path and use focused tests including the original LibreOffice cases.

## Scope

- In scope: Connect the native Go to Page command and dialog, the status bar page control, Navigator page entry and native adjacent-page shortcuts to the existing Writer page layout and cursor. Preserve viewport-only navigation as a separate path and use focused tests including the original LibreOffice cases.
- Out of scope: unrelated refactors not required for "Connect Writer physical page navigation and status".

## Plan

Register the original page slots and bindings, implement the source bounded Go to Page dialog, route the menu and status control through the actual view, unify Navigator page movement with the viewport binding, and port original page navigation regressions.

## Verify Steps

1. Run `npm run test:writer -- --maxWorkers 2 WriterGotoPage WriterNavigator WriterMenuBar WriterPageLayout view-navigation`. Expected: native dialog fixtures, status and viewport, direct commands and neighboring flows pass.
2. Run `npm run build`, `npm run check:writer-resources`, the source tree, provenance, dependencies, JSDoc, file-size, scoped ESLint and Prettier, diff and routing checks. Expected: all pass.
3. Run `ap doctor`, record verification and evaluator evidence and close via Graphify finish. Use targeted tests only.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
