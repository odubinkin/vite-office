---
id: "202611291044-TG12M1"
title: "Connect native style previews to the Writer Styles sidebar"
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
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T10:44:47.484Z"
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
    at: "2026-11-29T10:44:55.864Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T10:44:55.864Z"
doc_updated_by: "CODER"
description: "Connect the default-enabled Preview setting and native style-sheet preview item acquisition to both flat and hierarchical Styles lists. Share the existing font and script ports, preserve separate common-style color rules, show plain fallbacks for unsupported preview families, and verify no temporary pool styles leak into document state."
sections:
  Summary: |-
    Connect native style previews to the Writer Styles sidebar

    Connect the default-enabled Preview setting and native style-sheet preview item acquisition to both flat and hierarchical Styles lists. Share the existing font and script ports, preserve separate common-style color rules, show plain fallbacks for unsupported preview families, and verify no temporary pool styles leak into document state.
  Scope: |-
    - In scope: Connect the default-enabled Preview setting and native style-sheet preview item acquisition to both flat and hierarchical Styles lists. Share the existing font and script ports, preserve separate common-style color rules, show plain fallbacks for unsupported preview families, and verify no temporary pool styles leak into document state.
    - Out of scope: unrelated refactors not required for "Connect native style previews to the Writer Styles sidebar".
  Plan: "Compare CommonStylePreviewRenderer, native style sheet preview families, shared Preview configuration and pinned tests. Extend native preview acquisition without retained factory styles. Reuse existing browser font/script/device ops, preserve common renderer color and row-size behavior, and connect the persisted Preview setting to both list modes. Migrate focused sidebar regressions and verify there is no modification or history on preview."
  Verify Steps: "Run targeted Writer preview ownership, browser style selection and native style-pool tests, build the office workspace and verify preview toggle, paint, row activation and keyboard behavior in targeted Chromium sidebar and related dialog scenarios. Check source provenance, boundaries, lint and formatting."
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

Connect native style previews to the Writer Styles sidebar

Connect the default-enabled Preview setting and native style-sheet preview item acquisition to both flat and hierarchical Styles lists. Share the existing font and script ports, preserve separate common-style color rules, show plain fallbacks for unsupported preview families, and verify no temporary pool styles leak into document state.

## Scope

- In scope: Connect the default-enabled Preview setting and native style-sheet preview item acquisition to both flat and hierarchical Styles lists. Share the existing font and script ports, preserve separate common-style color rules, show plain fallbacks for unsupported preview families, and verify no temporary pool styles leak into document state.
- Out of scope: unrelated refactors not required for "Connect native style previews to the Writer Styles sidebar".

## Plan

Compare CommonStylePreviewRenderer, native style sheet preview families, shared Preview configuration and pinned tests. Extend native preview acquisition without retained factory styles. Reuse existing browser font/script/device ops, preserve common renderer color and row-size behavior, and connect the persisted Preview setting to both list modes. Migrate focused sidebar regressions and verify there is no modification or history on preview.

## Verify Steps

Run targeted Writer preview ownership, browser style selection and native style-pool tests, build the office workspace and verify preview toggle, paint, row activation and keyboard behavior in targeted Chromium sidebar and related dialog scenarios. Check source provenance, boundaries, lint and formatting.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
