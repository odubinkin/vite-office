---
id: "202612021033-8JDYH4"
title: "Connect Calc document properties to the native metadata owner"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on:
  - "202612021011-XTXE47"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T10:33:32.502Z"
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
    body: "Start: wire the native Calc document properties dialog and metadata updates."
events:
  -
    type: "status"
    at: "2026-12-02T10:33:33.085Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: wire the native Calc document properties dialog and metadata updates."
doc_version: 3
doc_updated_at: "2026-12-02T10:46:33.137Z"
doc_updated_by: "CODER"
description: "Wire File Properties through SID_DOCINFO and the native document properties owner. Implement General, Description, Custom Properties, Font and Calc Statistics pages, native UpdatedProperties prefix updates, and targeted ODS and UI verification. Keep existing browser file lifecycle and online tab availability."
sections:
  Summary: |-
    Connect Calc document properties to the native metadata owner

    Wire File Properties through SID_DOCINFO and the native document properties owner. Implement General, Description, Custom Properties, Font and Calc Statistics pages, native UpdatedProperties prefix updates, and targeted ODS and UI verification. Keep existing browser file lifecycle and online tab availability.
  Scope: |-
    - In scope: Wire File Properties through SID_DOCINFO and the native document properties owner. Implement General, Description, Custom Properties, Font and Calc Statistics pages, native UpdatedProperties prefix updates, and targeted ODS and UI verification. Keep existing browser file lifecycle and online tab availability.
    - Out of scope: unrelated refactors not required for "Connect Calc document properties to the native metadata owner".
  Plan: "Reuse the document metadata owner and native item slots; apply changes only when a notebook draft is accepted. Wire shared Sfx pages and Calc-specific font/statistics to the active workbook. Port prefix-update regression and check ODS persistence. Record source provenance and verify the task."
  Verify Steps: "Compare SID_DOCINFO, notebook order and source fields to pinned sfx2 and sc. Exercise actual File Properties dispatch, cancellation, document dirty state, Calc statistics, custom property replacement and selected font settings. Round-trip properties through the Calc ODS Worker. Run only affected Calc and shared tests, office typecheck and applicable scoped registry and repository checks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/browser/presentation/calc-{document-properties,files,workbench}.test.tsx src/sc/browser/filter/xml/ods-worker-boundaries.test.ts src/sc/source/filter/xml/ods-{native-fonts,embedded-fonts}.test.ts`
    - Result: pass.
    - Evidence: 30 passed in 6 files. The new acceptance opens the real File menu, verifies keyboard tab and cancel behavior, commits once, and reads native title, boolean and embedding options from a Worker-exported ODS. The typed prefix update ports `testSetDocumentPropertiesUpdate` and also checks a nonremovable entry.
    - Scope: Calc File Properties, workbook/workbench lifecycle, font and Worker boundaries.

    - Command: `cd apps/office && ../../node_modules/.bin/vitest run -c vitest.shared.config.ts --maxWorkers 1 src/sfx2/source/doc/SfxDocumentMetaData.{dom,owner,roundtrip,qa,values,services}.test.ts src/comphelper/source/property/opropertybag.test.ts`
    - Result: pass.
    - Evidence: 38 passed in 7 files.
    - Scope: Native metadata owner, XML converters and typed property bag.

    - Command: `npm run typecheck --workspace @vite-office/office`, `node .agentplane/policy/check-routing.mjs`, `npm run check:dependencies`, `npm run check:file-size`, `git diff --check`, scoped Prettier, ESLint, and JSDoc, `npm run inventory:parity:calc`, and scoped source provenance and semantics validation.
    - Result: pass.
    - Evidence: Calc inventory reports zero semantic violations. Eleven source provenance owners validate, including six pinned mappings. Twelve authored source files pass JSDoc.
    - Scope: Approved implementation and runtime registry records.

    The mounted fixture initially omitted the production libxml2 bootstrap and reopened while the preceding async cancel was settling. The fixture now runs the existing bootstrap and waits for completion. The registry initially lacked documentation evidence. The Calc readiness entry supplies the source marker.

    Calc uses its existing native metadata owner and the online Sfx notebook's page order. Native CMIS, signature and password controls, general-page author settings, preview thumbnail and image-resolution options require additional owners. The browser presents ODF lexical fields for custom numbers, dates and durations. Statistics uses the native no-printer page count.

    - Skipped: Full workspace test suite.
    - Reason: User directs affected test suites only because the full run overloads the workstation.
    - Risk: Unrelated modules do not get full execution coverage in this task.
    - Approval: User's active goal instructions.
id_source: "generated"
---
## Summary

Connect Calc document properties to the native metadata owner

Wire File Properties through SID_DOCINFO and the native document properties owner. Implement General, Description, Custom Properties, Font and Calc Statistics pages, native UpdatedProperties prefix updates, and targeted ODS and UI verification. Keep existing browser file lifecycle and online tab availability.

## Scope

- In scope: Wire File Properties through SID_DOCINFO and the native document properties owner. Implement General, Description, Custom Properties, Font and Calc Statistics pages, native UpdatedProperties prefix updates, and targeted ODS and UI verification. Keep existing browser file lifecycle and online tab availability.
- Out of scope: unrelated refactors not required for "Connect Calc document properties to the native metadata owner".

## Plan

Reuse the document metadata owner and native item slots; apply changes only when a notebook draft is accepted. Wire shared Sfx pages and Calc-specific font/statistics to the active workbook. Port prefix-update regression and check ODS persistence. Record source provenance and verify the task.

## Verify Steps

Compare SID_DOCINFO, notebook order and source fields to pinned sfx2 and sc. Exercise actual File Properties dispatch, cancellation, document dirty state, Calc statistics, custom property replacement and selected font settings. Round-trip properties through the Calc ODS Worker. Run only affected Calc and shared tests, office typecheck and applicable scoped registry and repository checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command: `cd apps/office && ../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 src/sc/browser/presentation/calc-{document-properties,files,workbench}.test.tsx src/sc/browser/filter/xml/ods-worker-boundaries.test.ts src/sc/source/filter/xml/ods-{native-fonts,embedded-fonts}.test.ts`
- Result: pass.
- Evidence: 30 passed in 6 files. The new acceptance opens the real File menu, verifies keyboard tab and cancel behavior, commits once, and reads native title, boolean and embedding options from a Worker-exported ODS. The typed prefix update ports `testSetDocumentPropertiesUpdate` and also checks a nonremovable entry.
- Scope: Calc File Properties, workbook/workbench lifecycle, font and Worker boundaries.

- Command: `cd apps/office && ../../node_modules/.bin/vitest run -c vitest.shared.config.ts --maxWorkers 1 src/sfx2/source/doc/SfxDocumentMetaData.{dom,owner,roundtrip,qa,values,services}.test.ts src/comphelper/source/property/opropertybag.test.ts`
- Result: pass.
- Evidence: 38 passed in 7 files.
- Scope: Native metadata owner, XML converters and typed property bag.

- Command: `npm run typecheck --workspace @vite-office/office`, `node .agentplane/policy/check-routing.mjs`, `npm run check:dependencies`, `npm run check:file-size`, `git diff --check`, scoped Prettier, ESLint, and JSDoc, `npm run inventory:parity:calc`, and scoped source provenance and semantics validation.
- Result: pass.
- Evidence: Calc inventory reports zero semantic violations. Eleven source provenance owners validate, including six pinned mappings. Twelve authored source files pass JSDoc.
- Scope: Approved implementation and runtime registry records.

The mounted fixture initially omitted the production libxml2 bootstrap and reopened while the preceding async cancel was settling. The fixture now runs the existing bootstrap and waits for completion. The registry initially lacked documentation evidence. The Calc readiness entry supplies the source marker.

Calc uses its existing native metadata owner and the online Sfx notebook's page order. Native CMIS, signature and password controls, general-page author settings, preview thumbnail and image-resolution options require additional owners. The browser presents ODF lexical fields for custom numbers, dates and durations. Statistics uses the native no-printer page count.

- Skipped: Full workspace test suite.
- Reason: User directs affected test suites only because the full run overloads the workstation.
- Risk: Unrelated modules do not get full execution coverage in this task.
- Approval: User's active goal instructions.
