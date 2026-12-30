---
id: "202612300537-WV6FCQ"
title: "Align Calc Calculate spin controls and precision toggling with upstream"
result_summary: "Restore Calc iteration and decimal spin controls with VCL boundary keys"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-30T05:38:57.933Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T05:42:11.906Z"
  updated_by: "CODER"
  note: "Passed 63 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T05:42:12.453Z"
  updated_by: "EVALUATOR"
  note: "Restore Calc iteration and decimal spin controls with VCL boundary keys"
  evaluated_sha: "5a97d09aa231197732e2861b83f8faa3c3f14c01"
  blueprint_digest: "f0c54bea7a602d61b681775e76ea23ec20b5a10394473f23036548f5f48a72a8"
  evidence_refs:
    - ".agentplane/tasks/202612300537-WV6FCQ/README.md"
    - ".agentplane/tasks/202612300537-WV6FCQ/quality/20261230-054212453-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300537-WV6FCQ/quality/20261230-054212453-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300537-WV6FCQ/quality/20261230-054212453-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300537-WV6FCQ/blueprint/resolved-snapshot.json"
    - "5a97d09aa231197732e2861b83f8faa3c3f14c01"
  findings:
    - "Passed 63 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "5a97d09aa231197732e2861b83f8faa3c3f14c01"
  message: "🐛 WV6FCQ code: Restore Calc iteration and decimal spin controls with VCL boundary keys"
comments:
  -
    author: "CODER"
    body: "Start: align the existing Calc iteration count and general precision entries with the pinned integer spin controls and adjustment bounds."
  -
    author: "CODER"
    body: "Verified: Passed 63 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T05:38:58.309Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align the existing Calc iteration count and general precision entries with the pinned integer spin controls and adjustment bounds."
  -
    type: "verify"
    at: "2026-12-30T05:42:11.906Z"
    author: "CODER"
    state: "ok"
    note: "Passed 63 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T05:43:23.326Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 63 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T05:43:23.326Z"
doc_updated_by: "CODER"
description: "Compare iteration count and general decimal precision controls with Calc and VCL. Restore native draft, bounds and focus behavior for existing settings."
sections:
  Summary: |-
    Align Calc Calculate spin controls and precision toggling with upstream

    Compare iteration count and general decimal precision controls with Calc and VCL. Restore native draft, bounds and focus behavior for existing settings.
  Scope: |-
    - In scope: Compare iteration count and general decimal precision controls with Calc and VCL. Restore native draft, bounds and focus behavior for existing settings.
    - Out of scope: unrelated refactors not required for "Align Calc Calculate spin controls and precision toggling with upstream".
  Plan: "1. CODER confirm source adjustments, spin keys and draft normalization. 2. Restore formatted integer entry behavior, shared pointer and wheel controls for iteration count and decimal precision, preserving enable, reset and save semantics. 3. Verify with targeted browser and Calc checks."
  Verify Steps: "Compare pinned optcalculatepage, Calc and VCL spin handling. Run targeted Calc options tests, Chrome settings scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T05:42:11.906Z — VERIFY — ok

    By: CODER

    Note: Passed 63 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T05:42:11.211Z, excerpt_hash=sha256:5b8b604b644db931f7e7e46b75a5dabd192ee02628b5a831200127e865a703be

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300537-WV6FCQ/blueprint/resolved-snapshot.json
    - old_digest: f0c54bea7a602d61b681775e76ea23ec20b5a10394473f23036548f5f48a72a8
    - current_digest: f0c54bea7a602d61b681775e76ea23ec20b5a10394473f23036548f5f48a72a8
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300537-WV6FCQ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300537-WV6FCQ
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.WV6FCQ.config.ts --project calc --workers=1 --timeout=30000 calc/view-display.spec.ts calc/dialog-surfaces.spec.ts -g "Calculate spin fields"
    Result: fail before fix. Steps displayed 48000 after Tab instead of the maximum 32767.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.WV6FCQ.config.ts --project calc --workers=1 --timeout=30000 calc/view-display.spec.ts calc/dialog-surfaces.spec.ts -g "Calc keeps Options|Options tree|colors the actual formula"
    Command: cd apps/office && npm run test:calc -- calc-options.test calc-sort-lists.test calc-worksheet-aids.test calc-range-finder.test calc-zoom.test calc-general-options.test calc-label-ranges.test calc-named-ranges.test calc-paste-options.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx apps/office/src/sc/source/ui/optdlg/tpcalc.ts apps/office/src/sc/browser/presentation/optdlg/ScOptionSpin.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx apps/office/src/sc/source/ui/optdlg/tpcalc.ts apps/office/src/sc/browser/presentation/optdlg/ScOptionSpin.tsx
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx apps/office/src/sc/source/ui/optdlg/tpcalc.ts apps/office/src/sc/browser/presentation/optdlg/ScOptionSpin.tsx
    Result: pass. 63 tests across 9 Calc files and 6 Chrome scenarios. Verified range clamping, rounding with German and English decimal separators, toggling, Reset, saved values, pointer, keyboard and focused wheel travel.
    Evidence: Pinned sc/uiconfig/scalc/ui/optcalculatepage.ui defines steps 1..32767 and precision 0..20. tpcalc.cxx preserves disabled values. vcl/source/control/spinfld.cxx and FormattedField.cxx implement First/Last on page keys, vcl/source/weld/SpinButton.cxx rounds to integer digits.
    Scope: Two existing Calculate fields only. Compared pinned sources without desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Align Calc Calculate spin controls and precision toggling with upstream

Compare iteration count and general decimal precision controls with Calc and VCL. Restore native draft, bounds and focus behavior for existing settings.

## Scope

- In scope: Compare iteration count and general decimal precision controls with Calc and VCL. Restore native draft, bounds and focus behavior for existing settings.
- Out of scope: unrelated refactors not required for "Align Calc Calculate spin controls and precision toggling with upstream".

## Plan

1. CODER confirm source adjustments, spin keys and draft normalization. 2. Restore formatted integer entry behavior, shared pointer and wheel controls for iteration count and decimal precision, preserving enable, reset and save semantics. 3. Verify with targeted browser and Calc checks.

## Verify Steps

Compare pinned optcalculatepage, Calc and VCL spin handling. Run targeted Calc options tests, Chrome settings scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T05:42:11.906Z — VERIFY — ok

By: CODER

Note: Passed 63 targeted Calc tests, 6 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T05:42:11.211Z, excerpt_hash=sha256:5b8b604b644db931f7e7e46b75a5dabd192ee02628b5a831200127e865a703be

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300537-WV6FCQ/blueprint/resolved-snapshot.json
- old_digest: f0c54bea7a602d61b681775e76ea23ec20b5a10394473f23036548f5f48a72a8
- current_digest: f0c54bea7a602d61b681775e76ea23ec20b5a10394473f23036548f5f48a72a8
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300537-WV6FCQ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300537-WV6FCQ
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.WV6FCQ.config.ts --project calc --workers=1 --timeout=30000 calc/view-display.spec.ts calc/dialog-surfaces.spec.ts -g "Calculate spin fields"
Result: fail before fix. Steps displayed 48000 after Tab instead of the maximum 32767.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.WV6FCQ.config.ts --project calc --workers=1 --timeout=30000 calc/view-display.spec.ts calc/dialog-surfaces.spec.ts -g "Calc keeps Options|Options tree|colors the actual formula"
Command: cd apps/office && npm run test:calc -- calc-options.test calc-sort-lists.test calc-worksheet-aids.test calc-range-finder.test calc-zoom.test calc-general-options.test calc-label-ranges.test calc-named-ranges.test calc-paste-options.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx apps/office/src/sc/source/ui/optdlg/tpcalc.ts apps/office/src/sc/browser/presentation/optdlg/ScOptionSpin.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx apps/office/src/sc/source/ui/optdlg/tpcalc.ts apps/office/src/sc/browser/presentation/optdlg/ScOptionSpin.tsx
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/optdlg/ScCalcOptionsDialog.tsx apps/office/e2e/calc/view-display.spec.ts apps/office/src/sc/browser/presentation/calc-options.test.tsx apps/office/src/sc/source/ui/optdlg/tpcalc.ts apps/office/src/sc/browser/presentation/optdlg/ScOptionSpin.tsx
Result: pass. 63 tests across 9 Calc files and 6 Chrome scenarios. Verified range clamping, rounding with German and English decimal separators, toggling, Reset, saved values, pointer, keyboard and focused wheel travel.
Evidence: Pinned sc/uiconfig/scalc/ui/optcalculatepage.ui defines steps 1..32767 and precision 0..20. tpcalc.cxx preserves disabled values. vcl/source/control/spinfld.cxx and FormattedField.cxx implement First/Last on page keys, vcl/source/weld/SpinButton.cxx rounds to integer digits.
Scope: Two existing Calculate fields only. Compared pinned sources without desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
