---
id: "202612030809-9KY3PD"
title: "Connect Calc column text completion and selection list"
result_summary: "Connected Calc native column text suggestion and selection through the UI and retained the independent AutoInput preference."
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
  updated_at: "2026-12-03T08:09:37.385Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-03T08:51:19.233Z"
  updated_by: "CODER"
  note: "60 unique focused tests passed across 11 Calc files, plus Chromium native input and candidate selection. Typecheck, scoped lint, formatting, JSDoc, boundaries, size, registry and diff passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-03T08:51:20.548Z"
  updated_by: "EVALUATOR"
  note: "Default Calc column AutoInput and original Data Select are wired and verified through the live browser document."
  evaluated_sha: "31fe9e3788d55c399c3f12797ed8e8e9bbaafda6"
  blueprint_digest: "7a7d68198bc83871ccab43168bd017768018e6c79f940893acd9a259bc74aeb4"
  evidence_refs:
    - ".agentplane/tasks/202612030809-9KY3PD/README.md"
    - ".agentplane/tasks/202612030809-9KY3PD/quality/20261203-085120548-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612030809-9KY3PD/quality/20261203-085120548-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612030809-9KY3PD/quality/20261203-085120548-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612030809-9KY3PD/blueprint/resolved-snapshot.json"
    - "output/calc-next/9KY3PD-verified-tests.log"
    - "output/calc-next/9KY3PD-editor-popup-final.log"
    - "output/calc-next/9KY3PD-chromium.log"
    - "output/calc-next/9KY3PD-provenance.log"
  findings:
    - "Focused fixtures cover original typed prefixes, line ends, application persistence, list ordering and AutoFilter pane selection. Chromium confirms the selected suffix and keyboard traversal."
commit:
  hash: "31fe9e3788d55c399c3f12797ed8e8e9bbaafda6"
  message: "✨ 9KY3PD calc: connect column AutoInput and selection list"
comments:
  -
    author: "CODER"
    body: "Start: connect native column text completion and selection list behavior."
  -
    author: "CODER"
    body: "Verified: 60 focused tests and Chromium cover original AutoInput, validation, filter list and browser edit behavior."
events:
  -
    type: "status"
    at: "2026-12-03T08:09:37.749Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native column text completion and selection list behavior."
  -
    type: "verify"
    at: "2026-12-03T08:51:19.233Z"
    author: "CODER"
    state: "ok"
    note: "60 unique focused tests passed across 11 Calc files, plus Chromium native input and candidate selection. Typecheck, scoped lint, formatting, JSDoc, boundaries, size, registry and diff passed."
  -
    type: "status"
    at: "2026-12-03T08:52:36.211Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 60 focused tests and Chromium cover original AutoInput, validation, filter list and browser edit behavior."
doc_version: 3
doc_updated_at: "2026-12-03T08:52:36.212Z"
doc_updated_by: "CODER"
description: "Connect the native AutoComplete preference and browser edit views to source column text candidates, and restore the original column fallback for the Data Select popup."
sections:
  Summary: |-
    Connect Calc column text completion and selection list

    Connect the native AutoComplete preference and browser edit views to source column text candidates, and restore the original column fallback for the Data Select popup.
  Scope: |-
    - In scope: Connect the native AutoComplete preference and browser edit views to source column text candidates, and restore the original column fallback for the Data Select popup.
    - Out of scope: unrelated refactors not required for "Connect Calc column text completion and selection list".
  Plan: "Connect ScAppOptions AutoInput and native module dispatch to browser input completion for column text. Restore the original sparse column text collector, Pick from Drop-down List fallback, typed validity precedence and keyboard traversal. Preserve current formula/reference paths and give formula-name completion a separate source owner. Verify mounted input line and cell editor behavior, option persistence and source candidate ordering using scoped tests and registry checks."
  Verify Steps: |-
    1. Run focused Calc autocomplete, validation, input editor and formula input tests.
    2. Verify the mounted Tools checkbox, same-column completion, input case and cycling, popup selection and persisted preference.
    3. Run office typecheck, scoped lint, format, JSDoc, boundaries, size, provenance and git diff checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-03T08:51:19.233Z — VERIFY — ok

    By: CODER

    Note: 60 unique focused tests passed across 11 Calc files, plus Chromium native input and candidate selection. Typecheck, scoped lint, formatting, JSDoc, boundaries, size, registry and diff passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T08:51:18.637Z, excerpt_hash=sha256:a837dbc6129ef3d64c547a58aa49202f45c614a67c3c9c20af5ba61267d5cdea

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030809-9KY3PD/blueprint/resolved-snapshot.json
    - old_digest: 7a7d68198bc83871ccab43168bd017768018e6c79f940893acd9a259bc74aeb4
    - current_digest: 7a7d68198bc83871ccab43168bd017768018e6c79f940893acd9a259bc74aeb4
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612030809-9KY3PD

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612030809-9KY3PD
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
    - Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-autoinput,calc-validity-dialog,calc-validation,calc-validation-input,calc-input-mode,calc-input-traversal,calc-formula-pointing,calc-autofilter}.test.tsx --testTimeout=90000 --maxWorkers=1 --reporter=verbose. Also ran the same configuration on {calc-autoinput,calc-autofilter,calc-edit-font,calc-edit-effects,calc-edit-clipboard}.test.tsx, and reran calc-autoinput.test.tsx after completing the native exact-match assertions.
      Result: pass.
      Evidence: 60 unique targeted tests across 11 files. Calc coverage includes tdf144308, tdf98913, testAutoInputStringBlock, all seven testAutoInputExactMatch assertions, settings, traversal, typed validation, shared rich editing and the AutoFilter keyboard popup.
    - Command: npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort then Playwright Chromium on /calc with real keyboard input.
      Result: pass.
      Evidence: S produced Si with a backward selection from offsets 1 to 2; Ctrl+Tab produced Simple, then Sing; Alt+Down presented the two original column values. The first Chromium pass identified a selection-direction loss in browser callbacks, fixed before rerun.
    - Command: npm run typecheck --workspace @vite-office/office -- --incremental --tsBuildInfoFile "$PWD/output/calc-next/typecheck.tsbuildinfo"; xargs node_modules/.bin/eslint < output/calc-next/9KY3PD-paths.txt; xargs node_modules/.bin/prettier --check < output/calc-next/9KY3PD-paths.txt; node output/calc-next/9KY3PD-jsdoc.mjs; node scripts/check-module-boundaries.mjs; node scripts/check-file-size.mjs; node_modules/.bin/tsx output/calc-next/9KY3PD-provenance.ts; node_modules/.bin/tsx output/calc-next/9KY3PD-semantics.ts; git diff --check.
      Result: pass.
      Evidence: 24 authored files, 23 runtime records and 57 pinned markers. The early AutoFilter keyboard check revealed that mouse-only popup anchoring needed the original pane identity. The header now renders by pane and window position.
    - Preserves original availability when the only string belongs to the selected cell, where the command opens no popup (CALC-993).
    - Scope: The browser column text recommendation and Data Select workflow. Formula-name tooltip completion and DataPilot field dropdowns still require their own source paths.
id_source: "generated"
---
## Summary

Connect Calc column text completion and selection list

Connect the native AutoComplete preference and browser edit views to source column text candidates, and restore the original column fallback for the Data Select popup.

## Scope

- In scope: Connect the native AutoComplete preference and browser edit views to source column text candidates, and restore the original column fallback for the Data Select popup.
- Out of scope: unrelated refactors not required for "Connect Calc column text completion and selection list".

## Plan

Connect ScAppOptions AutoInput and native module dispatch to browser input completion for column text. Restore the original sparse column text collector, Pick from Drop-down List fallback, typed validity precedence and keyboard traversal. Preserve current formula/reference paths and give formula-name completion a separate source owner. Verify mounted input line and cell editor behavior, option persistence and source candidate ordering using scoped tests and registry checks.

## Verify Steps

1. Run focused Calc autocomplete, validation, input editor and formula input tests.
2. Verify the mounted Tools checkbox, same-column completion, input case and cycling, popup selection and persisted preference.
3. Run office typecheck, scoped lint, format, JSDoc, boundaries, size, provenance and git diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-03T08:51:19.233Z — VERIFY — ok

By: CODER

Note: 60 unique focused tests passed across 11 Calc files, plus Chromium native input and candidate selection. Typecheck, scoped lint, formatting, JSDoc, boundaries, size, registry and diff passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T08:51:18.637Z, excerpt_hash=sha256:a837dbc6129ef3d64c547a58aa49202f45c614a67c3c9c20af5ba61267d5cdea

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030809-9KY3PD/blueprint/resolved-snapshot.json
- old_digest: 7a7d68198bc83871ccab43168bd017768018e6c79f940893acd9a259bc74aeb4
- current_digest: 7a7d68198bc83871ccab43168bd017768018e6c79f940893acd9a259bc74aeb4
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612030809-9KY3PD

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612030809-9KY3PD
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

- Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-autoinput,calc-validity-dialog,calc-validation,calc-validation-input,calc-input-mode,calc-input-traversal,calc-formula-pointing,calc-autofilter}.test.tsx --testTimeout=90000 --maxWorkers=1 --reporter=verbose. Also ran the same configuration on {calc-autoinput,calc-autofilter,calc-edit-font,calc-edit-effects,calc-edit-clipboard}.test.tsx, and reran calc-autoinput.test.tsx after completing the native exact-match assertions.
  Result: pass.
  Evidence: 60 unique targeted tests across 11 files. Calc coverage includes tdf144308, tdf98913, testAutoInputStringBlock, all seven testAutoInputExactMatch assertions, settings, traversal, typed validation, shared rich editing and the AutoFilter keyboard popup.
- Command: npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort then Playwright Chromium on /calc with real keyboard input.
  Result: pass.
  Evidence: S produced Si with a backward selection from offsets 1 to 2; Ctrl+Tab produced Simple, then Sing; Alt+Down presented the two original column values. The first Chromium pass identified a selection-direction loss in browser callbacks, fixed before rerun.
- Command: npm run typecheck --workspace @vite-office/office -- --incremental --tsBuildInfoFile "$PWD/output/calc-next/typecheck.tsbuildinfo"; xargs node_modules/.bin/eslint < output/calc-next/9KY3PD-paths.txt; xargs node_modules/.bin/prettier --check < output/calc-next/9KY3PD-paths.txt; node output/calc-next/9KY3PD-jsdoc.mjs; node scripts/check-module-boundaries.mjs; node scripts/check-file-size.mjs; node_modules/.bin/tsx output/calc-next/9KY3PD-provenance.ts; node_modules/.bin/tsx output/calc-next/9KY3PD-semantics.ts; git diff --check.
  Result: pass.
  Evidence: 24 authored files, 23 runtime records and 57 pinned markers. The early AutoFilter keyboard check revealed that mouse-only popup anchoring needed the original pane identity. The header now renders by pane and window position.
- Preserves original availability when the only string belongs to the selected cell, where the command opens no popup (CALC-993).
- Scope: The browser column text recommendation and Data Select workflow. Formula-name tooltip completion and DataPilot field dropdowns still require their own source paths.
