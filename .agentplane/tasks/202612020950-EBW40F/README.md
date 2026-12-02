---
id: "202612020950-EBW40F"
title: "Preserve Writer style automatic update across document transport"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 8
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T09:50:55.709Z"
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
    at: "2026-12-02T09:51:11.312Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-02T09:51:11.312Z"
doc_updated_by: "CODER"
description: "Connect the existing Paragraph and Frame template flag to native UNO properties, ODF import/export, DOCX paragraph style import, and the Writer worker codec. Preserve native defaults and validate reopening without changing save policy."
sections:
  Summary: "Preserve the native automatic-update flag exposed by the Paragraph and Frame style organizers."
  Scope: "Writer style UNO properties, ODF named paragraph and frame styles, DOCX paragraph style import, browser worker codec and focused regression coverage. Keep document-open and saving policy unchanged."
  Plan: "Trace the native IsAutoUpdate style property. Bind ODF and DOCX import/export and the worker codec to the existing format field. Verify real template updates survive both transport and reopening, and preserve unsupported families and prior snapshot defaults."
  Verify Steps: "Run focused Writer UNO style, ODF/DOCX and worker codec tests and Office type/build checks. Exercise false and true, default values, legacy records, family admission and roundtrips from accepted style organizers. Run changed-source and registry checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the style transport and property changes without touching the style editors or file operations."
  Findings: ""
id_source: "generated"
---
## Summary

Preserve the native automatic-update flag exposed by the Paragraph and Frame style organizers.

## Scope

Writer style UNO properties, ODF named paragraph and frame styles, DOCX paragraph style import, browser worker codec and focused regression coverage. Keep document-open and saving policy unchanged.

## Plan

Trace the native IsAutoUpdate style property. Bind ODF and DOCX import/export and the worker codec to the existing format field. Verify real template updates survive both transport and reopening, and preserve unsupported families and prior snapshot defaults.

## Verify Steps

Run focused Writer UNO style, ODF/DOCX and worker codec tests and Office type/build checks. Exercise false and true, default values, legacy records, family admission and roundtrips from accepted style organizers. Run changed-source and registry checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the style transport and property changes without touching the style editors or file operations.

## Findings
