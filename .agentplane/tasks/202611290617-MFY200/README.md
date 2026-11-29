---
id: "202611290617-MFY200"
title: "Connect Calc Detective Fill Mode to the auditing shell and sheet"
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
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T06:17:33.712Z"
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
    at: "2026-11-29T06:17:42.497Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T06:17:42.497Z"
doc_updated_by: "CODER"
description: "Port the native active auditing subshell, four selected trace operations, single unmodified pointer dispatch, Fill cursor, Escape and exit, and generated auditing popup. Reuse existing drawing and undo. Preserve existing clipboard admission and fix the Graphify parsing issue in the Detective Worker record using equivalent TypeScript."
sections:
  Summary: |-
    Connect Calc Detective Fill Mode to the auditing shell and sheet

    Port the native active auditing subshell, four selected trace operations, single unmodified pointer dispatch, Fill cursor, Escape and exit, and generated auditing popup. Reuse existing drawing and undo. Preserve existing clipboard admission and fix the Graphify parsing issue in the Detective Worker record using equivalent TypeScript.
  Scope: |-
    - In scope: Port the native active auditing subshell, four selected trace operations, single unmodified pointer dispatch, Fill cursor, Escape and exit, and generated auditing popup. Reuse existing drawing and undo. Preserve existing clipboard admission and fix the Graphify parsing issue in the Detective Worker record using equivalent TypeScript.
    - Out of scope: unrelated refactors not required for "Connect Calc Detective Fill Mode to the auditing shell and sheet".
  Plan: "Port the pinned auditing command owner and context popup registration. Keep per-view tool state across mode toggles and new-document replacement behavior. Route unmodified left cell clicks through typed source slot arguments and consume pointer gestures and double-click editing while active. Connect mode entry, Escape, checked operation and exit in the active view stack and render the original popup through shared commands. Reuse existing Detective drawing, undo and clipboard admission. Adjust the Worker record syntax for the Graphify parser without changing the data contract. Add affected registry evidence and document suspicious upstream behavior if found."
  Verify Steps: "Compare pinned auditsh, tabvwsh, gridwin, SDI and audit.xml. Run affected Calc popup, pointer, command, Detective and pane tests with one worker. Cover default tool, selector state and persistence, signed coordinate argument types, unmodified or modified clicks, no drag/edit on a click, correct marks and arrows, Escape, popup exit, toggle, undo, regular behavior on leaving and document replacement. Check generated Calc resources, Office types, scoped lint, format and JSDoc, file size, dependency boundaries, routing, Calc inventory and affected provenance. Refresh Graphify on close. Do not run a full suite."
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

Connect Calc Detective Fill Mode to the auditing shell and sheet

Port the native active auditing subshell, four selected trace operations, single unmodified pointer dispatch, Fill cursor, Escape and exit, and generated auditing popup. Reuse existing drawing and undo. Preserve existing clipboard admission and fix the Graphify parsing issue in the Detective Worker record using equivalent TypeScript.

## Scope

- In scope: Port the native active auditing subshell, four selected trace operations, single unmodified pointer dispatch, Fill cursor, Escape and exit, and generated auditing popup. Reuse existing drawing and undo. Preserve existing clipboard admission and fix the Graphify parsing issue in the Detective Worker record using equivalent TypeScript.
- Out of scope: unrelated refactors not required for "Connect Calc Detective Fill Mode to the auditing shell and sheet".

## Plan

Port the pinned auditing command owner and context popup registration. Keep per-view tool state across mode toggles and new-document replacement behavior. Route unmodified left cell clicks through typed source slot arguments and consume pointer gestures and double-click editing while active. Connect mode entry, Escape, checked operation and exit in the active view stack and render the original popup through shared commands. Reuse existing Detective drawing, undo and clipboard admission. Adjust the Worker record syntax for the Graphify parser without changing the data contract. Add affected registry evidence and document suspicious upstream behavior if found.

## Verify Steps

Compare pinned auditsh, tabvwsh, gridwin, SDI and audit.xml. Run affected Calc popup, pointer, command, Detective and pane tests with one worker. Cover default tool, selector state and persistence, signed coordinate argument types, unmodified or modified clicks, no drag/edit on a click, correct marks and arrows, Escape, popup exit, toggle, undo, regular behavior on leaving and document replacement. Check generated Calc resources, Office types, scoped lint, format and JSDoc, file size, dependency boundaries, routing, Calc inventory and affected provenance. Refresh Graphify on close. Do not run a full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
