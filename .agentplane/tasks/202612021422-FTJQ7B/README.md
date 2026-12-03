---
id: "202612021422-FTJQ7B"
title: "Route Calc character emphasis commands through the active cell edit shell"
result_summary: "Connected Calc character emphasis to the native edit shell, rich run painting, and uniform cell attribute promotion."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 10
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
  state: "ok"
  updated_at: "2026-12-02T14:45:42.376Z"
  updated_by: "CODER"
  note: "55 targeted Calc and 26 shared EditEngine scenarios, real Chromium editing, both pinned format witnesses, Office typecheck, scoped provenance, inventory and module gates passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-02T14:45:43.435Z"
  updated_by: "EVALUATOR"
  note: "Calc text emphasis commands preserve the active cell edit and use original EditEngine item and cursor pattern owners."
  evaluated_sha: "16b860630e45318a09ddfcd5f2aa1d6aec13c0c0"
  blueprint_digest: "d5a2a4fdf0e4435437b3932efae974ac804ba8ff58af8195ac20d275327df22e"
  evidence_refs:
    - ".agentplane/tasks/202612021422-FTJQ7B/README.md"
    - ".agentplane/tasks/202612021422-FTJQ7B/quality/20261202-144543435-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612021422-FTJQ7B/quality/20261202-144543435-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612021422-FTJQ7B/quality/20261202-144543435-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612021422-FTJQ7B/blueprint/resolved-snapshot.json"
    - "55 Calc tests in 10 suites, 26 EditEngine tests in two suites, and Chromium combined underline and overline smoke."
  findings:
    - "Native effect precedence, selected and insertion attributes, separate uniform promotion Undo, worksheet and edit painting, and ODS/XLSX upstream witnesses passed."
commit:
  hash: "16b860630e45318a09ddfcd5f2aa1d6aec13c0c0"
  message: "🧩 FTJQ7B code: reuse native Calc script boundaries for cell editing"
comments:
  -
    author: "CODER"
    body: "Start: connect native Calc character emphasis commands to EditEngine input selections, cell promotion and browser paint."
  -
    author: "CODER"
    body: "Verified: 55 Calc tests, 26 shared EditEngine tests and Chromium combined formatting, plus scoped Office static gates."
events:
  -
    type: "status"
    at: "2026-12-02T14:22:36.955Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native Calc character emphasis commands to EditEngine input selections, cell promotion and browser paint."
  -
    type: "verify"
    at: "2026-12-02T14:45:42.376Z"
    author: "CODER"
    state: "ok"
    note: "55 targeted Calc and 26 shared EditEngine scenarios, real Chromium editing, both pinned format witnesses, Office typecheck, scoped provenance, inventory and module gates passed."
  -
    type: "status"
    at: "2026-12-02T14:46:52.589Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 55 Calc tests, 26 shared EditEngine tests and Chromium combined formatting, plus scoped Office static gates."
doc_version: 3
doc_updated_at: "2026-12-02T14:46:52.590Z"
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
    ### 2026-12-02T14:45:42.376Z — VERIFY — ok

    By: CODER

    Note: 55 targeted Calc and 26 shared EditEngine scenarios, real Chromium editing, both pinned format witnesses, Office typecheck, scoped provenance, inventory and module gates passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T14:45:41.080Z, excerpt_hash=sha256:1c4d17956148793664e6b57a4575b7f13cae891661345b2c5e45fe2231c082c9

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021422-FTJQ7B/blueprint/resolved-snapshot.json
    - old_digest: d5a2a4fdf0e4435437b3932efae974ac804ba8ff58af8195ac20d275327df22e
    - current_digest: d5a2a4fdf0e4435437b3932efae974ac804ba8ff58af8195ac20d275327df22e
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612021422-FTJQ7B

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612021422-FTJQ7B
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert only this task implementation changes. Existing EditTextObject and pattern formats require no conversion."
  Findings: |-
    Calc's existing Bold, Italic, Underline, Single Underline, Double Underline, Overline and Strikeout controls use the active native edit selection and insertion attributes during cell entry. The original worksheet formatting owner still handles the same slots outside text input. The input engine starts with the cell's original EditEngine defaults and the edit shell resolves script-dependent checked state and all-script weight/posture writes from the native pool. Partial runs remain rich text. Uniform attributes are applied after the value is entered in the separate native cursor formatting action. CALC-954 records that deliberate reproduction of the pinned Undo ordering.

    The browser restores the actual UTF-16 selection for menu, toolbar and shortcut handling. Native section boundaries drive worksheet and active edit rendering, including an explicit run reset of an inherited underline. Browser line decorations render the modeled styles without undertaking a complete device-font port. In-cell line decorations use independent inline boxes to retain their individual style and color.

    Verification evidence

    - Command: from apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 src/sc/browser/presentation/calc-edit-emphasis.test.tsx src/sc/browser/presentation/calc-escapement.test.tsx src/sc/browser/presentation/calc-character-format.test.tsx src/sc/browser/presentation/calc-overline.test.tsx src/sc/browser/presentation/calc-strikeout.test.tsx src/sc/browser/presentation/calc-input-mode.test.tsx src/sc/browser/controller/calc-view-controller.test.ts src/sc/browser/controller/calc-input-modification.test.ts src/sc/source/filter/xml/ods-rich-text-fields.test.ts src/sc/source/core/data/edit-item-transfer.test.ts`.
    - Result: pass, 55 tests in 10 focused Calc suites on final sources. These cover the existing worksheet formatting paths, the new edit selections, caret insertion, native separate Undo actions, and both upstream file-format ports.
    - Command: same Vitest config and worker limits, `--project shared src/editeng/source/items/native-script-set-item.test.ts src/editeng/source/editeng/native-engine-object.test.ts`.
    - Result: pass, 26 scenarios in the two native EditEngine suites.
    - Command: scoped Calc edit suite re-run `src/sc/browser/presentation/calc-edit-emphasis.test.tsx`.
    - Result: pass. Its final run includes B2, B6 and B8 of testRichTextExportODS and testTdf124820 through the actual XLSX save and reopen.
    - Command: Playwright Chromium against the local Calc dev workspace.
    - Result: pass. The Bold toolbar, italic accelerator and Overline menu apply to the same selected bc substring of abcdef. Focus and selection survive the commands. The exact weight, posture, single overline and separate double underline appear both during editing and after accepting the input.
    - Command: scoped ESLint, Prettier, JSDoc, Office typecheck, scoped pinned provenance and semantics, Calc/shared inventory, module boundaries, file size, Calc resources, policy routing, doctor, and staged diff checks.
    - Result: pass. Scoped checks covered 20 authored code/test files and 15 provenance modules. AgentPlane doctor returned OK with zero errors and one existing managed shim readiness warning. No full test suite was run.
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
### 2026-12-02T14:45:42.376Z — VERIFY — ok

By: CODER

Note: 55 targeted Calc and 26 shared EditEngine scenarios, real Chromium editing, both pinned format witnesses, Office typecheck, scoped provenance, inventory and module gates passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-02T14:45:41.080Z, excerpt_hash=sha256:1c4d17956148793664e6b57a4575b7f13cae891661345b2c5e45fe2231c082c9

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612021422-FTJQ7B/blueprint/resolved-snapshot.json
- old_digest: d5a2a4fdf0e4435437b3932efae974ac804ba8ff58af8195ac20d275327df22e
- current_digest: d5a2a4fdf0e4435437b3932efae974ac804ba8ff58af8195ac20d275327df22e
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612021422-FTJQ7B

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612021422-FTJQ7B
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert only this task implementation changes. Existing EditTextObject and pattern formats require no conversion.

## Findings

Calc's existing Bold, Italic, Underline, Single Underline, Double Underline, Overline and Strikeout controls use the active native edit selection and insertion attributes during cell entry. The original worksheet formatting owner still handles the same slots outside text input. The input engine starts with the cell's original EditEngine defaults and the edit shell resolves script-dependent checked state and all-script weight/posture writes from the native pool. Partial runs remain rich text. Uniform attributes are applied after the value is entered in the separate native cursor formatting action. CALC-954 records that deliberate reproduction of the pinned Undo ordering.

The browser restores the actual UTF-16 selection for menu, toolbar and shortcut handling. Native section boundaries drive worksheet and active edit rendering, including an explicit run reset of an inherited underline. Browser line decorations render the modeled styles without undertaking a complete device-font port. In-cell line decorations use independent inline boxes to retain their individual style and color.

Verification evidence

- Command: from apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 src/sc/browser/presentation/calc-edit-emphasis.test.tsx src/sc/browser/presentation/calc-escapement.test.tsx src/sc/browser/presentation/calc-character-format.test.tsx src/sc/browser/presentation/calc-overline.test.tsx src/sc/browser/presentation/calc-strikeout.test.tsx src/sc/browser/presentation/calc-input-mode.test.tsx src/sc/browser/controller/calc-view-controller.test.ts src/sc/browser/controller/calc-input-modification.test.ts src/sc/source/filter/xml/ods-rich-text-fields.test.ts src/sc/source/core/data/edit-item-transfer.test.ts`.
- Result: pass, 55 tests in 10 focused Calc suites on final sources. These cover the existing worksheet formatting paths, the new edit selections, caret insertion, native separate Undo actions, and both upstream file-format ports.
- Command: same Vitest config and worker limits, `--project shared src/editeng/source/items/native-script-set-item.test.ts src/editeng/source/editeng/native-engine-object.test.ts`.
- Result: pass, 26 scenarios in the two native EditEngine suites.
- Command: scoped Calc edit suite re-run `src/sc/browser/presentation/calc-edit-emphasis.test.tsx`.
- Result: pass. Its final run includes B2, B6 and B8 of testRichTextExportODS and testTdf124820 through the actual XLSX save and reopen.
- Command: Playwright Chromium against the local Calc dev workspace.
- Result: pass. The Bold toolbar, italic accelerator and Overline menu apply to the same selected bc substring of abcdef. Focus and selection survive the commands. The exact weight, posture, single overline and separate double underline appear both during editing and after accepting the input.
- Command: scoped ESLint, Prettier, JSDoc, Office typecheck, scoped pinned provenance and semantics, Calc/shared inventory, module boundaries, file size, Calc resources, policy routing, doctor, and staged diff checks.
- Result: pass. Scoped checks covered 20 authored code/test files and 15 provenance modules. AgentPlane doctor returned OK with zero errors and one existing managed shim readiness warning. No full test suite was run.
