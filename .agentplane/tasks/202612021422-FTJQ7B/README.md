---
id: "202612021422-FTJQ7B"
title: "Route Calc character emphasis commands through the active cell edit shell"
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
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T14:22:36.321Z"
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
    body: "Start: connect native Calc character emphasis commands to EditEngine input selections, cell promotion and browser paint."
events:
  -
    type: "status"
    at: "2026-12-02T14:22:36.955Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native Calc character emphasis commands to EditEngine input selections, cell promotion and browser paint."
doc_version: 3
doc_updated_at: "2026-12-02T14:22:36.955Z"
doc_updated_by: "CODER"
description: "Connect Bold, Italic, Underline variants, Overline and Strikeout to native Calc edit selections and insertion attributes. Respect cell inherited values, mixed and script state, native common-attribute promotion, original worksheet command routes, and rich text browser projection."
sections:
  Summary: |-
    Route Calc character emphasis commands through the active cell edit shell

    Connect Bold, Italic, Underline variants, Overline and Strikeout to native Calc edit selections and insertion attributes. Respect cell inherited values, mixed and script state, native common-attribute promotion, original worksheet command routes, and rich text browser projection.
  Scope: |-
    - In scope: Connect Bold, Italic, Underline variants, Overline and Strikeout to native Calc edit selections and insertion attributes. Respect cell inherited values, mixed and script state, native common-attribute promotion, original worksheet command routes, and rich text browser projection.
    - Out of scope: unrelated refactors not required for "Route Calc character emphasis commands through the active cell edit shell".
  Plan: |-
    1. Reuse EditEngine item sets and Calc edit defaults in the cell input handler. Route the original character emphasis slot setters and checked state to the native edit shell for active input.
    2. Transfer common native text attributes to the cell using existing pattern and history owners at commit; retain mixed runs and other source attributes in the edit object.
    3. Render the consumed run properties in the worksheet and browser edit view. Verify native slot behavior, inherited and mixed values, caret formatting, commit and file-format regressions with focused checks, then close through AgentPlane.
  Verify Steps: "Run focused Calc mounted character, underline, overline, strikeout, escapement, input mode and editing tests, Calc ODS rich text port for the pinned export witness and touched EditEngine item/test modules. Verify selected versus whole-cell operations, inherited defaults, mixed state, selection versus typing, uniform promotion and undo, mixed physical run painting, cancel, and formula mode. Run Office typecheck, scoped lint, format and JSDoc, pinned source provenance, inventories, resource, module boundaries, file-size and routing checks. No full suite."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert only this task implementation changes. Existing EditTextObject and pattern formats require no conversion."
  Findings: ""
id_source: "generated"
---
## Summary

Route Calc character emphasis commands through the active cell edit shell

Connect Bold, Italic, Underline variants, Overline and Strikeout to native Calc edit selections and insertion attributes. Respect cell inherited values, mixed and script state, native common-attribute promotion, original worksheet command routes, and rich text browser projection.

## Scope

- In scope: Connect Bold, Italic, Underline variants, Overline and Strikeout to native Calc edit selections and insertion attributes. Respect cell inherited values, mixed and script state, native common-attribute promotion, original worksheet command routes, and rich text browser projection.
- Out of scope: unrelated refactors not required for "Route Calc character emphasis commands through the active cell edit shell".

## Plan

1. Reuse EditEngine item sets and Calc edit defaults in the cell input handler. Route the original character emphasis slot setters and checked state to the native edit shell for active input.
2. Transfer common native text attributes to the cell using existing pattern and history owners at commit; retain mixed runs and other source attributes in the edit object.
3. Render the consumed run properties in the worksheet and browser edit view. Verify native slot behavior, inherited and mixed values, caret formatting, commit and file-format regressions with focused checks, then close through AgentPlane.

## Verify Steps

Run focused Calc mounted character, underline, overline, strikeout, escapement, input mode and editing tests, Calc ODS rich text port for the pinned export witness and touched EditEngine item/test modules. Verify selected versus whole-cell operations, inherited defaults, mixed state, selection versus typing, uniform promotion and undo, mixed physical run painting, cancel, and formula mode. Run Office typecheck, scoped lint, format and JSDoc, pinned source provenance, inventories, resource, module boundaries, file-size and routing checks. No full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert only this task implementation changes. Existing EditTextObject and pattern formats require no conversion.

## Findings
