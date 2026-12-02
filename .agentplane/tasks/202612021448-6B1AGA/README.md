---
id: "202612021448-6B1AGA"
title: "Connect Calc font family, size and text color to active cell editing"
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
  updated_at: "2026-12-02T14:48:37.028Z"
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
    body: "Start: route Calc font, height, size steps and text color through the original active edit selection."
events:
  -
    type: "status"
    at: "2026-12-02T14:48:38.542Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: route Calc font, height, size steps and text color through the original active edit selection."
doc_version: 3
doc_updated_at: "2026-12-02T14:48:38.542Z"
doc_updated_by: "CODER"
description: "Route existing font family, font height, grow and shrink and text foreground color to Calc EditEngine selections. Retain script and metric rules, recent color, native size steps and render the direct text properties in the edit control and worksheet."
sections:
  Summary: |-
    Connect Calc font family, size and text color to active cell editing

    Route existing font family, font height, grow and shrink and text foreground color to Calc EditEngine selections. Retain script and metric rules, recent color, native size steps and render the direct text properties in the edit control and worksheet.
  Scope: |-
    - In scope: Route existing font family, font height, grow and shrink and text foreground color to Calc EditEngine selections. Retain script and metric rules, recent color, native size steps and render the direct text properties in the edit control and worksheet.
    - Out of scope: unrelated refactors not required for "Connect Calc font family, size and text color to active cell editing".
  Plan: |-
    1. Route the existing text family, size, foreground color and grow/shrink slots to active EditEngine selection state and original typed attributes.
    2. Use the pinned size resource and EditEngine word/portion ownership for size steps, preserve script and unit conversions, and project direct font family, height and color through the native browser editor and worksheet.
    3. Verify script sets, selected and caret state, different-size portion steps, recent text color, uniform promotion, Undo and ODS/XLSX witnesses with focused tests, then close through AgentPlane.
  Verify Steps: "Run focused Calc font family/size/step/color, cell edit and rich text filter tests plus affected native EditEngine/font resource tests. Confirm mixed/selected and caret state, per-script family, converted size, native steps, recent text color, cell-background routing and inherited/reset values, commit/Cancel, worksheet/direct preview and native serialization witnesses. Run Office typecheck, scoped lint, format and JSDoc, source provenance, Calc/shared inventory, resource, module boundary, file-size and policy routing checks. No full suite."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert this task implementation and verification commits. Existing workbook model and stored font/color formats need no migration."
  Findings: ""
id_source: "generated"
---
## Summary

Connect Calc font family, size and text color to active cell editing

Route existing font family, font height, grow and shrink and text foreground color to Calc EditEngine selections. Retain script and metric rules, recent color, native size steps and render the direct text properties in the edit control and worksheet.

## Scope

- In scope: Route existing font family, font height, grow and shrink and text foreground color to Calc EditEngine selections. Retain script and metric rules, recent color, native size steps and render the direct text properties in the edit control and worksheet.
- Out of scope: unrelated refactors not required for "Connect Calc font family, size and text color to active cell editing".

## Plan

1. Route the existing text family, size, foreground color and grow/shrink slots to active EditEngine selection state and original typed attributes.
2. Use the pinned size resource and EditEngine word/portion ownership for size steps, preserve script and unit conversions, and project direct font family, height and color through the native browser editor and worksheet.
3. Verify script sets, selected and caret state, different-size portion steps, recent text color, uniform promotion, Undo and ODS/XLSX witnesses with focused tests, then close through AgentPlane.

## Verify Steps

Run focused Calc font family/size/step/color, cell edit and rich text filter tests plus affected native EditEngine/font resource tests. Confirm mixed/selected and caret state, per-script family, converted size, native steps, recent text color, cell-background routing and inherited/reset values, commit/Cancel, worksheet/direct preview and native serialization witnesses. Run Office typecheck, scoped lint, format and JSDoc, source provenance, Calc/shared inventory, resource, module boundary, file-size and policy routing checks. No full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert this task implementation and verification commits. Existing workbook model and stored font/color formats need no migration.

## Findings
