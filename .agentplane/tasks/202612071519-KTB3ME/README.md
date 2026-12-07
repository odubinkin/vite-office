---
id: "202612071519-KTB3ME"
title: "Connect Calc native formula RangeFinder highlights and drag editing"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "ui"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-07T15:21:12.980Z"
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
    at: "2026-12-07T15:21:20.589Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-07T15:21:20.589Z"
doc_updated_by: "CODER"
description: "Wire the upstream input handler's parsed cell reference ranges, source colours and editing lifetime into Calc's formula line and worksheet. Port original active reference position ranges, corner and edge hit order, anchor-preserving text replacement, pane projection and pointer tracking. Preserve existing cell pointing and native formula syntax ownership."
sections:
  Summary: |-
    Connect Calc native formula RangeFinder highlights and drag editing

    Wire the upstream input handler's parsed cell reference ranges, source colours and editing lifetime into Calc's formula line and worksheet. Port original active reference position ranges, corner and edge hit order, anchor-preserving text replacement, pane projection and pointer tracking. Preserve existing cell pointing and native formula syntax ownership.
  Scope: |-
    - In scope: Wire the upstream input handler's parsed cell reference ranges, source colours and editing lifetime into Calc's formula line and worksheet. Port original active reference position ranges, corner and edge hit order, anchor-preserving text replacement, pane projection and pointer tracking. Preserve existing cell pointing and native formula syntax ownership.
    - Out of scope: unrelated refactors not required for "Connect Calc native formula RangeFinder highlights and drag editing".
  Plan: |-
    1. Port the original ScRangeFindData and ScRangeFindList owners, palette and duplicate/reference recolor policy. Port the native input-substring scanner and reference syntax/absolute flags through the existing Calc address parser. Preserve document ownership, the source 128-reference maximum, quoted text and sheet names, and the original input lifecycle and defaults.
    2. Connect the upstream View options Show references in color control to Office.Calc/Input/ShowReference. Bind the ranges to the active Calc draft, native formula edit projections, and worksheet overlays clipped to each visible pane. Use the existing input editor's sole draft and selection.
    3. Port native RangeFinder hit detection and edge/corner movement with pane-aware pointer capture, preserved absolute/mixed address flags, live source UpdateRange replacements, Escape/cancellation, and the original pointer priority. Keep formula pointing and native document navigation on their existing entry points.
    4. Port applicable pinned upstream coverage and add focused scanner, duplicate color, quoted/R1C1 references, edit lifecycle, options, and mounted grid drag tests. Record confirmed source quirks. Run only affected suites with one worker and the static/provenance guards.
  Verify Steps: |-
    1. Verify source reference scanning, single and range endpoint flags, quoted strings and quoted sheet names, allowed address conventions, duplicate and edited ranges, constructor defaults and original input lifetime.
    2. Verify color highlights, configured admission, actual formula line and cell edit drafts, projected pane outlines, corner/edge dragging, modifier and cancellation precedence, and formula pointing regression through the mounted Calc view.
    3. Run related input, formula reference/editor, grid pointer, options and pane suites with one Vitest worker. Run TypeScript, scoped ESLint and Prettier, docs, resources, dependencies, file size, source tree, provenance and whitespace. Do not run the full suite.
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

Connect Calc native formula RangeFinder highlights and drag editing

Wire the upstream input handler's parsed cell reference ranges, source colours and editing lifetime into Calc's formula line and worksheet. Port original active reference position ranges, corner and edge hit order, anchor-preserving text replacement, pane projection and pointer tracking. Preserve existing cell pointing and native formula syntax ownership.

## Scope

- In scope: Wire the upstream input handler's parsed cell reference ranges, source colours and editing lifetime into Calc's formula line and worksheet. Port original active reference position ranges, corner and edge hit order, anchor-preserving text replacement, pane projection and pointer tracking. Preserve existing cell pointing and native formula syntax ownership.
- Out of scope: unrelated refactors not required for "Connect Calc native formula RangeFinder highlights and drag editing".

## Plan

1. Port the original ScRangeFindData and ScRangeFindList owners, palette and duplicate/reference recolor policy. Port the native input-substring scanner and reference syntax/absolute flags through the existing Calc address parser. Preserve document ownership, the source 128-reference maximum, quoted text and sheet names, and the original input lifecycle and defaults.
2. Connect the upstream View options Show references in color control to Office.Calc/Input/ShowReference. Bind the ranges to the active Calc draft, native formula edit projections, and worksheet overlays clipped to each visible pane. Use the existing input editor's sole draft and selection.
3. Port native RangeFinder hit detection and edge/corner movement with pane-aware pointer capture, preserved absolute/mixed address flags, live source UpdateRange replacements, Escape/cancellation, and the original pointer priority. Keep formula pointing and native document navigation on their existing entry points.
4. Port applicable pinned upstream coverage and add focused scanner, duplicate color, quoted/R1C1 references, edit lifecycle, options, and mounted grid drag tests. Record confirmed source quirks. Run only affected suites with one worker and the static/provenance guards.

## Verify Steps

1. Verify source reference scanning, single and range endpoint flags, quoted strings and quoted sheet names, allowed address conventions, duplicate and edited ranges, constructor defaults and original input lifetime.
2. Verify color highlights, configured admission, actual formula line and cell edit drafts, projected pane outlines, corner/edge dragging, modifier and cancellation precedence, and formula pointing regression through the mounted Calc view.
3. Run related input, formula reference/editor, grid pointer, options and pane suites with one Vitest worker. Run TypeScript, scoped ESLint and Prettier, docs, resources, dependencies, file size, source tree, provenance and whitespace. Do not run the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
