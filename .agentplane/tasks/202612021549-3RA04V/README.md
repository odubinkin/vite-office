---
id: "202612021549-3RA04V"
title: "Connect Calc cell-edit clipboard commands and Paste Special to EditEngine selections"
result_summary: "Connected native Calc cell edit clipboard commands, formatted selection transfer and Paste Special without changing worksheet command routing."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T15:50:04.853Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-02T16:01:37.472Z"
  updated_by: "CODER"
  note: "Verified: 50 Calc and 36 shared native EditEngine tests, actual Chromium system clipboard Cut and Paste Special, and scoped static gates."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T16:01:38.808Z"
  updated_by: "EVALUATOR"
  note: "Calc clipboard commands now target live native edit selections and preserve the worksheet route."
  evaluated_sha: "fb85fb1e9e7b4428b050d7daf1f03b184de0d43e"
  blueprint_digest: "9e707f7dbce4f0ce7dbddca6c16c4a8dade8774213698e000d8e6a0546b4c9e9"
  evidence_refs:
    - ".agentplane/tasks/202612021549-3RA04V/README.md"
    - ".agentplane/tasks/202612021549-3RA04V/quality/20261202-160138808-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021549-3RA04V/quality/20261202-160138808-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021549-3RA04V/quality/20261202-160138808-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021549-3RA04V/blueprint/resolved-snapshot.json"
    - "output/calc-next/3RA04V-calc.log"
    - "output/calc-next/3RA04V-shared.log"
    - "output/calc-next/3RA04V-browser-final.json"
  findings:
    - "Real edit popup and Paste Special validated; native rich item ownership, URL fields, formula-line handling, write refusal, cancellation and stale reads were exercised."
commit:
  hash: "fb85fb1e9e7b4428b050d7daf1f03b184de0d43e"
  message: "🧩 3RA04V code: connect Calc edit selection clipboard and Paste Special"
comments:
  -
    author: "CODER"
    body: "Start: bind the native Calc edit selection to clipboard commands and browser events."
  -
    author: "CODER"
    body: "Verified: 50 Calc and 36 EditEngine tests and actual Chromium system clipboard with the native Cut and Paste Special actions."
events:
  -
    type: "status"
    at: "2026-12-02T15:50:05.464Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: bind the native Calc edit selection to clipboard commands and browser events."
  -
    type: "verify"
    at: "2026-12-02T16:01:37.472Z"
    author: "CODER"
    state: "ok"
    note: "Verified: 50 Calc and 36 shared native EditEngine tests, actual Chromium system clipboard Cut and Paste Special, and scoped static gates."
  -
    type: "status"
    at: "2026-12-02T16:02:50.124Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 50 Calc and 36 EditEngine tests and actual Chromium system clipboard with the native Cut and Paste Special actions."
doc_version: 3
doc_updated_at: "2026-12-02T16:02:50.124Z"
doc_updated_by: "CODER"
description: "Route original Cut, Copy, Paste, Paste Unformatted and Paste Special commands from menu, keyboard and native clipboard events to the active Calc edit selection. Retain independently owned formatted Calc fragments, use the browser text fallback and native formula-line projection, and protect the pending draft from cancelled or stale clipboard actions. Preserve worksheet clipboard behavior."
sections:
  Summary: |-
    Connect Calc cell-edit clipboard commands and Paste Special to EditEngine selections

    Route original Cut, Copy, Paste, Paste Unformatted and Paste Special commands from menu, keyboard and native clipboard events to the active Calc edit selection. Retain independently owned formatted Calc fragments, use the browser text fallback and native formula-line projection, and protect the pending draft from cancelled or stale clipboard actions. Preserve worksheet clipboard behavior.
  Scope: |-
    - In scope: Route original Cut, Copy, Paste, Paste Unformatted and Paste Special commands from menu, keyboard and native clipboard events to the active Calc edit selection. Retain independently owned formatted Calc fragments, use the browser text fallback and native formula-line projection, and protect the pending draft from cancelled or stale clipboard actions. Preserve worksheet clipboard behavior.
    - Out of scope: unrelated refactors not required for "Connect Calc cell-edit clipboard commands and Paste Special to EditEngine selections".
  Plan: "Use the native edit selection and independently owned EditTextObject for clipboard transfer, route active edit slots and actual clipboard events through the same workflow, report only available paste formats and preserve async selection admission. Keep worksheet operations and workbook clipboard transfer intact."
  Verify Steps: "Run focused Calc clipboard, cell-edit, format and rich text suites and native EditEngine selection tests. Verify copy/cut/paste via menu and browser events, native rich and plain selections, original formula-line newline rules, selected text before and after asynchronous clipboard calls, cancel and failure, Paste Special supported formats, fields, commit/cancel, and existing worksheet clipboard operations. Run scoped lint, format and JSDoc, Office typecheck, scoped provenance, module boundaries, resources, file size and policy routing. No full suite."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-02T16:01:37.472Z — VERIFY — ok

    By: CODER

    Note: Verified: 50 Calc and 36 shared native EditEngine tests, actual Chromium system clipboard Cut and Paste Special, and scoped static gates.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T16:01:36.777Z, excerpt_hash=sha256:733d2ab64514866d230b867531e2c5efbb40b6eb25a030276656e53854b9deaf

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021549-3RA04V/blueprint/resolved-snapshot.json
    - old_digest: 9e707f7dbce4f0ce7dbddca6c16c4a8dade8774213698e000d8e6a0546b4c9e9
    - current_digest: 9e707f7dbce4f0ce7dbddca6c16c4a8dade8774213698e000d8e6a0546b4c9e9
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021549-3RA04V

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021549-3RA04V
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    Calc EditShell Cut, Copy, Paste, Paste Unformatted and Paste Special now act on the live cell edit selection. The shared browser clipboard read/write owner preserves portable text and the workspace's custom Calc transfer identity. The local formatted transfer carries a detached native EditTextObject, retaining hard attributes, inherited source typography and native inline fields. The regular worksheet paste workflow and its Text Import format remain separate. Native text editing, actual DOM clipboard events and explicit menu commands share selection handling. Formula-line paste normalizes line breaks to spaces. A failed clipboard write never deletes the source selection. Asynchronous clipboard or format requests cannot overwrite a different draft or edit generation.

    The browser exposes formatted edit transfer inside the Calc session using a matching custom clipboard token. External desktop RTF or EditEngine ODF clipboard flavors lack a browser importer in this slice. Portable external plain text follows the existing Clipboard API lane.

    Verification evidence

    - Command: from apps/office, `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-edit-clipboard.test.tsx src/sc/browser/presentation/calc-cell-clipboard.test.tsx src/sc/browser/presentation/calc-clipboard-text-import.test.tsx src/sc/browser/presentation/calc-character-dialog.test.tsx src/sc/browser/presentation/calc-edit-effects.test.tsx src/sc/browser/presentation/calc-edit-font.test.tsx src/sc/source/filter/xml/ods-rich-text-fields.test.ts --maxWorkers=2`.
    - Result: pass, 50 cases across 7 Calc suites. Coverage includes native formatting and source defaults across drafts, ODS URL field transfer, native browser Copy/Cut/Paste events, source modes, cancelled paste chooser, write refusal, stale generation and existing worksheet paste and Text Import. The local config admits the already approved pinned-reference symlink.
    - Command: from apps/office, `../../node_modules/.bin/vitest run -c vitest.shared.config.ts src/editeng/source/editeng/native-engine-object.test.ts src/editeng/source/editeng/native-content-transfer.test.ts src/editeng/source/editeng/native-edit-text-object.test.ts --maxWorkers=2`.
    - Result: pass, 36 native EditEngine cases in 3 suites. No full suite ran.
    - Command: Chromium against `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort`.
    - Result: pass. Context-menu Cut copied bc from abcd to the real browser clipboard. The caret moved to the end of ad, Ctrl+Shift+V opened Paste Special, Formatted Text pasted bc at that exact position, and the visible bold run survived Enter in adbc. Browser console had zero errors.
    - Command: scoped ESLint, Prettier, JSDoc and source provenance, Office typecheck, Calc inventory and resources, module boundaries, file size, policy routing, doctor and staged diff checks.
    - Result: pass, 12 authored files, 9 scoped source ownership records, 496 generated command resources, zero inventory semantic violations, and doctor OK with its existing managed shim readiness warning.
id_source: "generated"
---
## Summary

Connect Calc cell-edit clipboard commands and Paste Special to EditEngine selections

Route original Cut, Copy, Paste, Paste Unformatted and Paste Special commands from menu, keyboard and native clipboard events to the active Calc edit selection. Retain independently owned formatted Calc fragments, use the browser text fallback and native formula-line projection, and protect the pending draft from cancelled or stale clipboard actions. Preserve worksheet clipboard behavior.

## Scope

- In scope: Route original Cut, Copy, Paste, Paste Unformatted and Paste Special commands from menu, keyboard and native clipboard events to the active Calc edit selection. Retain independently owned formatted Calc fragments, use the browser text fallback and native formula-line projection, and protect the pending draft from cancelled or stale clipboard actions. Preserve worksheet clipboard behavior.
- Out of scope: unrelated refactors not required for "Connect Calc cell-edit clipboard commands and Paste Special to EditEngine selections".

## Plan

Use the native edit selection and independently owned EditTextObject for clipboard transfer, route active edit slots and actual clipboard events through the same workflow, report only available paste formats and preserve async selection admission. Keep worksheet operations and workbook clipboard transfer intact.

## Verify Steps

Run focused Calc clipboard, cell-edit, format and rich text suites and native EditEngine selection tests. Verify copy/cut/paste via menu and browser events, native rich and plain selections, original formula-line newline rules, selected text before and after asynchronous clipboard calls, cancel and failure, Paste Special supported formats, fields, commit/cancel, and existing worksheet clipboard operations. Run scoped lint, format and JSDoc, Office typecheck, scoped provenance, module boundaries, resources, file size and policy routing. No full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-02T16:01:37.472Z — VERIFY — ok

By: CODER

Note: Verified: 50 Calc and 36 shared native EditEngine tests, actual Chromium system clipboard Cut and Paste Special, and scoped static gates.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T16:01:36.777Z, excerpt_hash=sha256:733d2ab64514866d230b867531e2c5efbb40b6eb25a030276656e53854b9deaf

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021549-3RA04V/blueprint/resolved-snapshot.json
- old_digest: 9e707f7dbce4f0ce7dbddca6c16c4a8dade8774213698e000d8e6a0546b4c9e9
- current_digest: 9e707f7dbce4f0ce7dbddca6c16c4a8dade8774213698e000d8e6a0546b4c9e9
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021549-3RA04V

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021549-3RA04V
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

Calc EditShell Cut, Copy, Paste, Paste Unformatted and Paste Special now act on the live cell edit selection. The shared browser clipboard read/write owner preserves portable text and the workspace's custom Calc transfer identity. The local formatted transfer carries a detached native EditTextObject, retaining hard attributes, inherited source typography and native inline fields. The regular worksheet paste workflow and its Text Import format remain separate. Native text editing, actual DOM clipboard events and explicit menu commands share selection handling. Formula-line paste normalizes line breaks to spaces. A failed clipboard write never deletes the source selection. Asynchronous clipboard or format requests cannot overwrite a different draft or edit generation.

The browser exposes formatted edit transfer inside the Calc session using a matching custom clipboard token. External desktop RTF or EditEngine ODF clipboard flavors lack a browser importer in this slice. Portable external plain text follows the existing Clipboard API lane.

Verification evidence

- Command: from apps/office, `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-edit-clipboard.test.tsx src/sc/browser/presentation/calc-cell-clipboard.test.tsx src/sc/browser/presentation/calc-clipboard-text-import.test.tsx src/sc/browser/presentation/calc-character-dialog.test.tsx src/sc/browser/presentation/calc-edit-effects.test.tsx src/sc/browser/presentation/calc-edit-font.test.tsx src/sc/source/filter/xml/ods-rich-text-fields.test.ts --maxWorkers=2`.
- Result: pass, 50 cases across 7 Calc suites. Coverage includes native formatting and source defaults across drafts, ODS URL field transfer, native browser Copy/Cut/Paste events, source modes, cancelled paste chooser, write refusal, stale generation and existing worksheet paste and Text Import. The local config admits the already approved pinned-reference symlink.
- Command: from apps/office, `../../node_modules/.bin/vitest run -c vitest.shared.config.ts src/editeng/source/editeng/native-engine-object.test.ts src/editeng/source/editeng/native-content-transfer.test.ts src/editeng/source/editeng/native-edit-text-object.test.ts --maxWorkers=2`.
- Result: pass, 36 native EditEngine cases in 3 suites. No full suite ran.
- Command: Chromium against `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort`.
- Result: pass. Context-menu Cut copied bc from abcd to the real browser clipboard. The caret moved to the end of ad, Ctrl+Shift+V opened Paste Special, Formatted Text pasted bc at that exact position, and the visible bold run survived Enter in adbc. Browser console had zero errors.
- Command: scoped ESLint, Prettier, JSDoc and source provenance, Office typecheck, Calc inventory and resources, module boundaries, file size, policy routing, doctor and staged diff checks.
- Result: pass, 12 authored files, 9 scoped source ownership records, 496 generated command resources, zero inventory semantic violations, and doctor OK with its existing managed shim readiness warning.
