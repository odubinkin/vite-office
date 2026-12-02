---
id: "202612021638-F0WGSE"
title: "Connect Writer live word count and selection statistics"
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
  - "npm run test:writer -- --maxWorkers 2 WriterWordCount WriterGotoPage WriterMenuBar odt-document-metadata"
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T16:39:04.094Z"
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
    body: "Start: connect document, selection, and cursor statistics to the native Writer word count surfaces."
events:
  -
    type: "status"
    at: "2026-12-02T16:39:04.474Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect document, selection, and cursor statistics to the native Writer word count surfaces."
doc_version: 3
doc_updated_at: "2026-12-02T16:39:04.474Z"
doc_updated_by: "CODER"
description: "Expose native word and character statistics via the selected ranges, status bar and modeless Word Count dialog. Reuse the existing Writer counter for displayed text, preserve cursor-relative native counts and port affected upstream regressions."
sections:
  Summary: |-
    Connect Writer live word count and selection statistics

    Expose native word and character statistics via the selected ranges, status bar and modeless Word Count dialog. Reuse the existing Writer counter for displayed text, preserve cursor-relative native counts and port affected upstream regressions.
  Scope: |-
    - In scope: Expose native word and character statistics via the selected ranges, status bar and modeless Word Count dialog. Reuse the existing Writer counter for displayed text, preserve cursor-relative native counts and port affected upstream regressions.
    - Out of scope: unrelated refactors not required for "Connect Writer live word count and selection statistics".
  Plan: "Reuse the native text counts for original selection rings and document statistics. Project native status and modeless window state with cursor-relative counts, port the original UI fixtures, and run targeted regression gates."
  Verify Steps: |-
    1. Run `npm run test:writer -- --maxWorkers 2 WriterWordCount WriterGotoPage WriterMenuBar odt-document-metadata`. Expected: document, selected range, modeless updates, status binding and original count cases pass.
    2. Run `npm run check:writer-resources`, `npm run build`, source tree and provenance checks, dependencies, JSDoc, file size, scoped lint and format, diff and routing checks. Expected: pass.
    3. Run `ap doctor`, record evidence, close via Graphify, and verify a clean checkout. No full suite.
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

Connect Writer live word count and selection statistics

Expose native word and character statistics via the selected ranges, status bar and modeless Word Count dialog. Reuse the existing Writer counter for displayed text, preserve cursor-relative native counts and port affected upstream regressions.

## Scope

- In scope: Expose native word and character statistics via the selected ranges, status bar and modeless Word Count dialog. Reuse the existing Writer counter for displayed text, preserve cursor-relative native counts and port affected upstream regressions.
- Out of scope: unrelated refactors not required for "Connect Writer live word count and selection statistics".

## Plan

Reuse the native text counts for original selection rings and document statistics. Project native status and modeless window state with cursor-relative counts, port the original UI fixtures, and run targeted regression gates.

## Verify Steps

1. Run `npm run test:writer -- --maxWorkers 2 WriterWordCount WriterGotoPage WriterMenuBar odt-document-metadata`. Expected: document, selected range, modeless updates, status binding and original count cases pass.
2. Run `npm run check:writer-resources`, `npm run build`, source tree and provenance checks, dependencies, JSDoc, file size, scoped lint and format, diff and routing checks. Expected: pass.
3. Run `ap doctor`, record evidence, close via Graphify, and verify a clean checkout. No full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
