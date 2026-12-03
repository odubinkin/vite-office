---
id: "202612030726-DVTJQC"
title: "Connect Calc workbook structure protection"
result_summary: "Connected Calc workbook structure protection to the native Tools command and existing document ownership."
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
  - "frontend"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T07:26:36.694Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-03T07:35:29.392Z"
  updated_by: "CODER"
  note: "48 focused tests passed across 11 files. Chromium passed the workbook password, confirmation, wrong-password and Undo/Redo flow. Typecheck, scoped lint, format, JSDoc, boundaries, size, registry markers and diff passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-03T07:35:44.651Z"
  updated_by: "EVALUATOR"
  note: "The default browser workbook protection path is verified against the pinned LibreOffice command, request completion, history and saved-document behavior."
  evaluated_sha: "7b30e1126a66781d452405af71ebb899eae9d903"
  blueprint_digest: "303951da89439dea2f509e14081536679fbe7131e47091b9f3173e5b41f26795"
  evidence_refs:
    - ".agentplane/tasks/202612030726-DVTJQC/README.md"
    - ".agentplane/tasks/202612030726-DVTJQC/quality/20261203-073544651-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612030726-DVTJQC/quality/20261203-073544651-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612030726-DVTJQC/quality/20261203-073544651-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612030726-DVTJQC/blueprint/resolved-snapshot.json"
    - "output/calc-next/DVTJQC-focused.log"
    - "output/calc-next/DVTJQC-browser.log"
    - "output/calc-next/DVTJQC-provenance.log"
  findings:
    - "48 focused tests and Chromium cover native prompts, invalid-password completion, sheet structure admission, cell editability, verifier history and ODS reopen."
commit:
  hash: "7b30e1126a66781d452405af71ebb899eae9d903"
  message: "✨ DVTJQC calc: connect workbook structure protection"
comments:
  -
    author: "CODER"
    body: "Start: Connect the workbook protection dispatch, password workflow, structural state and history to the existing source model."
  -
    author: "CODER"
    body: "Verified: 48 focused tests and Chromium cover workbook protection, original prompt and request behavior, sheet admission, Undo/Redo and ODS reopen."
events:
  -
    type: "status"
    at: "2026-12-03T07:26:38.763Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Connect the workbook protection dispatch, password workflow, structural state and history to the existing source model."
  -
    type: "verify"
    at: "2026-12-03T07:35:29.392Z"
    author: "CODER"
    state: "ok"
    note: "48 focused tests passed across 11 files. Chromium passed the workbook password, confirmation, wrong-password and Undo/Redo flow. Typecheck, scoped lint, format, JSDoc, boundaries, size, registry markers and diff passed."
  -
    type: "status"
    at: "2026-12-03T07:37:07.878Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 48 focused tests and Chromium cover workbook protection, original prompt and request behavior, sheet admission, Undo/Redo and ODS reopen."
doc_version: 3
doc_updated_at: "2026-12-03T07:37:07.878Z"
doc_updated_by: "CODER"
description: "Expose the existing Calc workbook protection owner through the native Tools command, password dialog, structural sheet admission and document undo, and verify document persistence."
sections:
  Summary: |-
    Connect Calc workbook structure protection

    Expose the existing Calc workbook protection owner through the native Tools command, password dialog, structural sheet admission and document undo, and verify document persistence.
  Scope: |-
    - In scope: Expose the existing Calc workbook protection owner through the native Tools command, password dialog, structural sheet admission and document undo, and verify document persistence.
    - Out of scope: unrelated refactors not required for "Connect Calc workbook structure protection".
  Plan: "Port the native FID_PROTECT_DOC menu and password request, document-function and undo owners, and admission of supported structural sheet commands, using the existing ScDocProtection and ODS codec. Verify modal and requests, sheet and cell behavior, and reopen. Document preserved upstream request completion on a rejected password."
  Verify Steps: |-
    1. Run focused Calc workbook and sheet protection, tab workflows and ODS tests on one worker.
    2. Exercise workbook protection and undo through Chromium.
    3. Run typechecking, scoped lint and format, boundaries, size, provenance and git diff checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-03T07:35:29.392Z — VERIFY — ok

    By: CODER

    Note: 48 focused tests passed across 11 files. Chromium passed the workbook password, confirmation, wrong-password and Undo/Redo flow. Typecheck, scoped lint, format, JSDoc, boundaries, size, registry markers and diff passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T07:35:28.209Z, excerpt_hash=sha256:7616a6b807d7e7ccc8e395ba018e56720217137411c98d38df316466e9d0b8d3

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030726-DVTJQC/blueprint/resolved-snapshot.json
    - old_digest: 303951da89439dea2f509e14081536679fbe7131e47091b9f3173e5b41f26795
    - current_digest: 303951da89439dea2f509e14081536679fbe7131e47091b9f3173e5b41f26795
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612030726-DVTJQC

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612030726-DVTJQC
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
    - Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-workbook-protection,calc-sheet-protection,calc-cell-protection,calc-sheet-insert,calc-sheet-delete,calc-sheet-rename,calc-sheet-tab-dialogs}.test.tsx src/sc/source/filter/xml/{ods-workbook-protection,ods-sheet-protection}.test.ts src/sc/source/core/data/tabprotection.password.test.ts src/sc/source/ui/view/tabview2-protection.test.ts --testTimeout=90000 --maxWorkers=1 --reporter=verbose.
      Result: pass.
      Evidence: 48 tests across 11 files. The new mounted tests port protectSpreadsheet.py and cover confirmation, independent field visibility, cancellation, native request completion, structure commands, cell edits, history and ODS reopen.
    - Command: npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort, then Playwright Chromium on /calc.
      Result: pass.
      Evidence: Confirmation warning cleared the confirmation field. A wrong password preserved protection. The Tools checkbox state after accepted unlock, Undo and Redo was false, true and false.
    - Command: npm run typecheck --workspace @vite-office/office -- --incremental --tsBuildInfoFile "$PWD/output/calc-next/typecheck.tsbuildinfo"; xargs node_modules/.bin/eslint < output/calc-next/DVTJQC-paths.txt; xargs node_modules/.bin/prettier --check < output/calc-next/DVTJQC-paths.txt; node output/calc-next/DVTJQC-jsdoc.mjs; node scripts/check-module-boundaries.mjs; node scripts/check-file-size.mjs; node_modules/.bin/tsx output/calc-next/DVTJQC-provenance.ts; node_modules/.bin/tsx output/calc-next/DVTJQC-semantics.ts; git diff --check.
      Result: pass.
      Evidence: 12 authored files, 11 runtime entries, one capability and 27 resolved evidence markers. The initial scoped lint and JSDoc checks found missing documentation, added before successful reruns.
    - Preserves the upstream wrong-password completion with an unchanged protection model (CALC-988).
    - The optional desktop strength meter and configurable desktop password policy are outside the browser prompt's implemented profile.
id_source: "generated"
---
## Summary

Connect Calc workbook structure protection

Expose the existing Calc workbook protection owner through the native Tools command, password dialog, structural sheet admission and document undo, and verify document persistence.

## Scope

- In scope: Expose the existing Calc workbook protection owner through the native Tools command, password dialog, structural sheet admission and document undo, and verify document persistence.
- Out of scope: unrelated refactors not required for "Connect Calc workbook structure protection".

## Plan

Port the native FID_PROTECT_DOC menu and password request, document-function and undo owners, and admission of supported structural sheet commands, using the existing ScDocProtection and ODS codec. Verify modal and requests, sheet and cell behavior, and reopen. Document preserved upstream request completion on a rejected password.

## Verify Steps

1. Run focused Calc workbook and sheet protection, tab workflows and ODS tests on one worker.
2. Exercise workbook protection and undo through Chromium.
3. Run typechecking, scoped lint and format, boundaries, size, provenance and git diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-03T07:35:29.392Z — VERIFY — ok

By: CODER

Note: 48 focused tests passed across 11 files. Chromium passed the workbook password, confirmation, wrong-password and Undo/Redo flow. Typecheck, scoped lint, format, JSDoc, boundaries, size, registry markers and diff passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T07:35:28.209Z, excerpt_hash=sha256:7616a6b807d7e7ccc8e395ba018e56720217137411c98d38df316466e9d0b8d3

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030726-DVTJQC/blueprint/resolved-snapshot.json
- old_digest: 303951da89439dea2f509e14081536679fbe7131e47091b9f3173e5b41f26795
- current_digest: 303951da89439dea2f509e14081536679fbe7131e47091b9f3173e5b41f26795
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612030726-DVTJQC

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612030726-DVTJQC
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

- Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-workbook-protection,calc-sheet-protection,calc-cell-protection,calc-sheet-insert,calc-sheet-delete,calc-sheet-rename,calc-sheet-tab-dialogs}.test.tsx src/sc/source/filter/xml/{ods-workbook-protection,ods-sheet-protection}.test.ts src/sc/source/core/data/tabprotection.password.test.ts src/sc/source/ui/view/tabview2-protection.test.ts --testTimeout=90000 --maxWorkers=1 --reporter=verbose.
  Result: pass.
  Evidence: 48 tests across 11 files. The new mounted tests port protectSpreadsheet.py and cover confirmation, independent field visibility, cancellation, native request completion, structure commands, cell edits, history and ODS reopen.
- Command: npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort, then Playwright Chromium on /calc.
  Result: pass.
  Evidence: Confirmation warning cleared the confirmation field. A wrong password preserved protection. The Tools checkbox state after accepted unlock, Undo and Redo was false, true and false.
- Command: npm run typecheck --workspace @vite-office/office -- --incremental --tsBuildInfoFile "$PWD/output/calc-next/typecheck.tsbuildinfo"; xargs node_modules/.bin/eslint < output/calc-next/DVTJQC-paths.txt; xargs node_modules/.bin/prettier --check < output/calc-next/DVTJQC-paths.txt; node output/calc-next/DVTJQC-jsdoc.mjs; node scripts/check-module-boundaries.mjs; node scripts/check-file-size.mjs; node_modules/.bin/tsx output/calc-next/DVTJQC-provenance.ts; node_modules/.bin/tsx output/calc-next/DVTJQC-semantics.ts; git diff --check.
  Result: pass.
  Evidence: 12 authored files, 11 runtime entries, one capability and 27 resolved evidence markers. The initial scoped lint and JSDoc checks found missing documentation, added before successful reruns.
- Preserves the upstream wrong-password completion with an unchanged protection model (CALC-988).
- The optional desktop strength meter and configurable desktop password policy are outside the browser prompt's implemented profile.
