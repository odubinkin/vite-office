---
id: "202612071205-M24HEP"
title: "Connect Calc cycle cell reference types in the grid and formula editor"
result_summary: "Calc switches reference types from the Sheet menu and F4 using native commands and history."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "formula-references"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-07T12:06:22.657Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-07T12:18:07.789Z"
  updated_by: "CODER"
  note: "160 distinct tests across 16 affected suites with one worker; 40 provenance markers and all static checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-07T12:18:23.481Z"
  updated_by: "EVALUATOR"
  note: "The original reference finder and worksheet and edit-shell paths are connected and tested."
  evaluated_sha: "50845ca0ff0a09bbc543fa097f7716e7c11388e6"
  blueprint_digest: "5df88dc6e08ff0990eedea4f2cb172a2a2d9495fb99131140fe6a1b15f386e12"
  evidence_refs:
    - ".agentplane/tasks/202612071205-M24HEP/README.md"
    - ".agentplane/tasks/202612071205-M24HEP/quality/20261207-121823481-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612071205-M24HEP/quality/20261207-121823481-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612071205-M24HEP/quality/20261207-121823481-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612071205-M24HEP/blueprint/resolved-snapshot.json"
    - "160 distinct tests across 16 affected suites, each run with one worker"
    - "40 validated markers across 11 runtime modules"
  findings:
    - "Pinned reference cycles and editing selections pass; original no-reference history and string scan behavior are retained."
commit:
  hash: "50845ca0ff0a09bbc543fa097f7716e7c11388e6"
  message: "✨ M24HEP calc: connect native formula reference cycling"
comments:
  -
    author: "CODER"
    body: "Start: port native ScRefFinder and connect grid and edit-view reference cycling."
  -
    author: "CODER"
    body: "Verified: original address cycles and Calc worksheet, editor and history contracts."
events:
  -
    type: "status"
    at: "2026-12-07T12:06:29.941Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: port native ScRefFinder and connect grid and edit-view reference cycling."
  -
    type: "verify"
    at: "2026-12-07T12:18:07.789Z"
    author: "CODER"
    state: "ok"
    note: "160 distinct tests across 16 affected suites with one worker; 40 provenance markers and all static checks passed."
  -
    type: "status"
    at: "2026-12-07T12:20:13.438Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: original address cycles and Calc worksheet, editor and history contracts."
doc_version: 3
doc_updated_at: "2026-12-07T12:20:13.440Z"
doc_updated_by: "CODER"
description: "Expose native Toggle Relative from Sheet and the assigned keyboard accelerator. Reuse Calc address conventions, selected-range editing, the live input edit owner, matrix mode and native history. Add the source reference finder and worksheet command glue."
sections:
  Summary: |-
    Connect Calc cycle cell reference types in the grid and formula editor

    Expose native Toggle Relative from Sheet and the assigned keyboard accelerator. Reuse Calc address conventions, selected-range editing, the live input edit owner, matrix mode and native history. Add the source reference finder and worksheet command glue.
  Scope: |-
    - In scope: Expose native Toggle Relative from Sheet and the assigned keyboard accelerator. Reuse Calc address conventions, selected-range editing, the live input edit owner, matrix mode and native history. Add the source reference finder and worksheet command glue.
    - Out of scope: unrelated refactors not required for "Connect Calc cycle cell reference types in the grid and formula editor".
  Plan: "Expose the pinned SID_TOGGLE_REL in the original Sheet menu and keyboard routing while using the current grid or edit subshell. Port ScRefFinder around the implemented Calc address parser/formatter and native conventions. Preserve UTF-16 selection expansion, separators, quoting, A1/R1C1 flag cycles and recognized external reference qualifiers. On the worksheet use the existing marks, edit admission, formula and matrix owners, snapshots and ScUndoRefConversion history. In the live editor update the native input and converted reference selection. Port the pinned testToggleRefFlag table and cover original no-reference behavior, browser command state, worksheet history and active editor selection. Check affected suites with one worker, static checks, and scoped upstream provenance."
  Verify Steps: |-
    1. Port testToggleRefFlag and verify A1/R1C1, local/qualified references, selection edges, multi-line drafts, live editor state, protected worksheets, matrix admission, and grouped worksheet undo/redo through the real menu/keyboard dispatch.
    2. Run only affected Calc reference parsing, formula editor and worksheet history suites with one worker. Run typecheck, scoped lint/format, docs, Calc resources, dependency and file-size checks, scoped provenance, and diff checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-07T12:18:07.789Z — VERIFY — ok

    By: CODER

    Note: 160 distinct tests across 16 affected suites with one worker; 40 provenance markers and all static checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T12:18:07.148Z, excerpt_hash=sha256:05eff33f0de4ab171cae6eb36c0fc7b81384bb602ba79b03d1ebda655adbfca7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071205-M24HEP/blueprint/resolved-snapshot.json
    - old_digest: 5df88dc6e08ff0990eedea4f2cb172a2a2d9495fb99131140fe6a1b15f386e12
    - current_digest: 5df88dc6e08ff0990eedea4f2cb172a2a2d9495fb99131140fe6a1b15f386e12
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612071205-M24HEP

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612071205-M24HEP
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
    - Commands: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 src/sc/browser/presentation/calc-{ref-conversion,input-mode,matrix-selection,formula-reference,recalculation,options,unicode-notation}.test.tsx src/sc/source/core/tool/{reffind,address.r1c1,address.xl-a1,compiler.external}.test.ts src/sc/source/core/data/{native-table-undo,clipboard-undo-init}.test.ts src/sc/source/ui/app/inputhdl.test.ts src/sc/uiconfig/scalc/ui-resources.test.tsx`. Follow-up, same runner and options with `src/sc/browser/presentation/calc-formula-{pointing,autoinput}.test.tsx src/sc/source/core/tool/reffind.test.ts`.
    - Result: pass. 152 tests in 14 suites followed by 15 tests in 3 suites, including 7 finder tests repeated after the lint correction. 160 distinct tests across 16 affected suites. The formula-reference filter had no separate matching file; formula pointing was covered by the follow-up.
    - Evidence: All five original testToggleRefFlag sequences pass. Sheet menu and default F4 work in the grid and both editors. Selection restoration, selected-sheet history, Repeat, matrix integrity, protection, and several formula conventions are covered.
    - Scope: Native reference finder, worksheet and input editing, before/after snapshots, surrounding address grammar and Calc command resources.

    - Commands: `npm run typecheck`, `xargs node_modules/.bin/eslint < output/calc-next/ref-toggle-source-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/ref-toggle-source-paths.txt`, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/ref-toggle-provenance.ts`, `git diff --check`.
    - Result: pass. Scoped provenance resolves 40 markers across 11 runtime modules with zero semantic violations.
    - Upstream findings: CALC-1067 records a modified document and Input history entry on an admitted range with no references. CALC-1068 records the original scan of whitespace-delimited addresses inside double-quoted strings. Both behaviors are preserved and covered.
    - Scope limitations: the implemented address codecs recognize the represented sheet and workbook headers. Live change tracking and the legacy accelerator profile require their application owners.
    - Skipped: full suite. Reason: user requires affected suites only to avoid machine overload. Risk: unrelated suites were outside the verification scope. Approval: user.
id_source: "generated"
---
## Summary

Connect Calc cycle cell reference types in the grid and formula editor

Expose native Toggle Relative from Sheet and the assigned keyboard accelerator. Reuse Calc address conventions, selected-range editing, the live input edit owner, matrix mode and native history. Add the source reference finder and worksheet command glue.

## Scope

- In scope: Expose native Toggle Relative from Sheet and the assigned keyboard accelerator. Reuse Calc address conventions, selected-range editing, the live input edit owner, matrix mode and native history. Add the source reference finder and worksheet command glue.
- Out of scope: unrelated refactors not required for "Connect Calc cycle cell reference types in the grid and formula editor".

## Plan

Expose the pinned SID_TOGGLE_REL in the original Sheet menu and keyboard routing while using the current grid or edit subshell. Port ScRefFinder around the implemented Calc address parser/formatter and native conventions. Preserve UTF-16 selection expansion, separators, quoting, A1/R1C1 flag cycles and recognized external reference qualifiers. On the worksheet use the existing marks, edit admission, formula and matrix owners, snapshots and ScUndoRefConversion history. In the live editor update the native input and converted reference selection. Port the pinned testToggleRefFlag table and cover original no-reference behavior, browser command state, worksheet history and active editor selection. Check affected suites with one worker, static checks, and scoped upstream provenance.

## Verify Steps

1. Port testToggleRefFlag and verify A1/R1C1, local/qualified references, selection edges, multi-line drafts, live editor state, protected worksheets, matrix admission, and grouped worksheet undo/redo through the real menu/keyboard dispatch.
2. Run only affected Calc reference parsing, formula editor and worksheet history suites with one worker. Run typecheck, scoped lint/format, docs, Calc resources, dependency and file-size checks, scoped provenance, and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-07T12:18:07.789Z — VERIFY — ok

By: CODER

Note: 160 distinct tests across 16 affected suites with one worker; 40 provenance markers and all static checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T12:18:07.148Z, excerpt_hash=sha256:05eff33f0de4ab171cae6eb36c0fc7b81384bb602ba79b03d1ebda655adbfca7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071205-M24HEP/blueprint/resolved-snapshot.json
- old_digest: 5df88dc6e08ff0990eedea4f2cb172a2a2d9495fb99131140fe6a1b15f386e12
- current_digest: 5df88dc6e08ff0990eedea4f2cb172a2a2d9495fb99131140fe6a1b15f386e12
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612071205-M24HEP

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612071205-M24HEP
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

- Commands: From apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 src/sc/browser/presentation/calc-{ref-conversion,input-mode,matrix-selection,formula-reference,recalculation,options,unicode-notation}.test.tsx src/sc/source/core/tool/{reffind,address.r1c1,address.xl-a1,compiler.external}.test.ts src/sc/source/core/data/{native-table-undo,clipboard-undo-init}.test.ts src/sc/source/ui/app/inputhdl.test.ts src/sc/uiconfig/scalc/ui-resources.test.tsx`. Follow-up, same runner and options with `src/sc/browser/presentation/calc-formula-{pointing,autoinput}.test.tsx src/sc/source/core/tool/reffind.test.ts`.
- Result: pass. 152 tests in 14 suites followed by 15 tests in 3 suites, including 7 finder tests repeated after the lint correction. 160 distinct tests across 16 affected suites. The formula-reference filter had no separate matching file; formula pointing was covered by the follow-up.
- Evidence: All five original testToggleRefFlag sequences pass. Sheet menu and default F4 work in the grid and both editors. Selection restoration, selected-sheet history, Repeat, matrix integrity, protection, and several formula conventions are covered.
- Scope: Native reference finder, worksheet and input editing, before/after snapshots, surrounding address grammar and Calc command resources.

- Commands: `npm run typecheck`, `xargs node_modules/.bin/eslint < output/calc-next/ref-toggle-source-paths.txt`, `xargs node_modules/.bin/prettier --check < output/calc-next/ref-toggle-source-paths.txt`, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `node_modules/.bin/tsx output/calc-next/ref-toggle-provenance.ts`, `git diff --check`.
- Result: pass. Scoped provenance resolves 40 markers across 11 runtime modules with zero semantic violations.
- Upstream findings: CALC-1067 records a modified document and Input history entry on an admitted range with no references. CALC-1068 records the original scan of whitespace-delimited addresses inside double-quoted strings. Both behaviors are preserved and covered.
- Scope limitations: the implemented address codecs recognize the represented sheet and workbook headers. Live change tracking and the legacy accelerator profile require their application owners.
- Skipped: full suite. Reason: user requires affected suites only to avoid machine overload. Risk: unrelated suites were outside the verification scope. Approval: user.
