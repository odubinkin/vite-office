---
id: "202612300516-XC4J2C"
title: "Audit remaining text substitutes in connected office toolbar controls"
result_summary: "Restore Colibre icons and quick help for Calc AutoFilter current-item actions"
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
  updated_at: "2026-12-30T05:17:32.903Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-30T05:19:03.954Z"
  updated_by: "CODER"
  note: "Passed both asset comparisons, 29 targeted Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-30T05:19:04.557Z"
  updated_by: "EVALUATOR"
  note: "Restore Colibre icons and quick help for Calc AutoFilter current-item actions"
  evaluated_sha: "e73f8d7573b65f65fb49905a54647e39d79a51a7"
  blueprint_digest: "2fc27186d6e57efce7de85d0af2563dc17e8058fcaa86653380b4bb11f632c83"
  evidence_refs:
    - ".agentplane/tasks/202612300516-XC4J2C/README.md"
    - ".agentplane/tasks/202612300516-XC4J2C/quality/20261230-051904557-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612300516-XC4J2C/quality/20261230-051904557-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612300516-XC4J2C/quality/20261230-051904557-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612300516-XC4J2C/blueprint/resolved-snapshot.json"
    - "e73f8d7573b65f65fb49905a54647e39d79a51a7"
  findings:
    - "Passed both asset comparisons, 29 targeted Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "e73f8d7573b65f65fb49905a54647e39d79a51a7"
  message: "🐛 XC4J2C code: Restore Colibre icons and quick help for Calc AutoFilter current-item actions"
comments:
  -
    author: "CODER"
    body: "Start: restore the two confirmed text substitutes on the AutoFilter action row using the pinned Colibre glyphs and existing control styles."
  -
    author: "CODER"
    body: "Verified: Passed both asset comparisons, 29 targeted Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-30T05:17:33.301Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: restore the two confirmed text substitutes on the AutoFilter action row using the pinned Colibre glyphs and existing control styles."
  -
    type: "verify"
    at: "2026-12-30T05:19:03.954Z"
    author: "CODER"
    state: "ok"
    note: "Passed both asset comparisons, 29 targeted Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-30T05:20:22.399Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed both asset comparisons, 29 targeted Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-30T05:20:22.399Z"
doc_updated_by: "CODER"
description: "Compare existing Writer and Calc command surfaces to pinned references and restore missing native icons without expanding connected actions."
sections:
  Summary: |-
    Audit remaining text substitutes in connected office toolbar controls

    Compare existing Writer and Calc command surfaces to pinned references and restore missing native icons without expanding connected actions.
  Scope: |-
    - In scope: Compare existing Writer and Calc command surfaces to pinned references and restore missing native icons without expanding connected actions.
    - Out of scope: unrelated refactors not required for "Audit remaining text substitutes in connected office toolbar controls".
  Plan: "1. CODER compare existing toolbar renderers with pinned resources. 2. Restore both missing Calc AutoFilter current-item action icons and help text using the shared Colibre renderer. 3. Verify image decoding, layout and existing filter behavior in targeted tests."
  Verify Steps: "Compare pinned filterdropdown.ui and both icon sources. Check the built images in Chrome, run targeted AutoFilter tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-30T05:19:03.954Z — VERIFY — ok

    By: CODER

    Note: Passed both asset comparisons, 29 targeted Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T05:19:03.198Z, excerpt_hash=sha256:f5102fdc48b4f5738f3b373245a25bffe4b9b0d0f12f8a43b9d322ad51975548

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300516-XC4J2C/blueprint/resolved-snapshot.json
    - old_digest: 2fc27186d6e57efce7de85d0af2563dc17e8058fcaa86653380b4bb11f632c83
    - current_digest: 2fc27186d6e57efce7de85d0af2563dc17e8058fcaa86653380b4bb11f632c83
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612300516-XC4J2C

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612300516-XC4J2C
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
    Command: node_modules/.bin/playwright test --config apps/office/playwright.XC4J2C.config.ts --project calc --workers=1 --timeout=30000 calc/autofilter-button.spec.ts -g "marks the filtered header"
    Result: fail before fix. Expected 2 glyphs and received 0.
    Command: for icon in popup_select_current.svg popup_unselect_current.svg; do cmp vendor/libreoffice-reference/icon-themes/colibre_svg/sc/res/$icon apps/office/src/icon-themes/colibre_svg/sc/res/$icon || exit 1; done
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: node_modules/.bin/playwright test --config apps/office/playwright.XC4J2C.config.ts --project calc --workers=1 --timeout=30000 calc/autofilter-button.spec.ts
    Command: cd apps/office && npm run test:calc -- calc-autofilter.test table1.cursor.test calc-filtered-formatting.test --maxWorkers=1
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx apps/office/e2e/calc/autofilter-button.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx apps/office/e2e/calc/autofilter-button.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx apps/office/e2e/calc/autofilter-button.spec.ts
    Result: pass. 29 Calc tests and 7 Chrome scenarios including decoded distinct 16px glyphs, no visible fallback text, both hover tips and active date selection.
    Evidence: Pinned sc/uiconfig/scalc/ui/filterdropdown.ui assigns image1 and image2 to select_current and unselect_current. Both packaged SVGs match their Colibre originals byte for byte.
    Scope: Existing Calc AutoFilter actions. Compared pinned resources without desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
id_source: "generated"
---
## Summary

Audit remaining text substitutes in connected office toolbar controls

Compare existing Writer and Calc command surfaces to pinned references and restore missing native icons without expanding connected actions.

## Scope

- In scope: Compare existing Writer and Calc command surfaces to pinned references and restore missing native icons without expanding connected actions.
- Out of scope: unrelated refactors not required for "Audit remaining text substitutes in connected office toolbar controls".

## Plan

1. CODER compare existing toolbar renderers with pinned resources. 2. Restore both missing Calc AutoFilter current-item action icons and help text using the shared Colibre renderer. 3. Verify image decoding, layout and existing filter behavior in targeted tests.

## Verify Steps

Compare pinned filterdropdown.ui and both icon sources. Check the built images in Chrome, run targeted AutoFilter tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-30T05:19:03.954Z — VERIFY — ok

By: CODER

Note: Passed both asset comparisons, 29 targeted Calc tests, 7 Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-30T05:19:03.198Z, excerpt_hash=sha256:f5102fdc48b4f5738f3b373245a25bffe4b9b0d0f12f8a43b9d322ad51975548

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612300516-XC4J2C/blueprint/resolved-snapshot.json
- old_digest: 2fc27186d6e57efce7de85d0af2563dc17e8058fcaa86653380b4bb11f632c83
- current_digest: 2fc27186d6e57efce7de85d0af2563dc17e8058fcaa86653380b4bb11f632c83
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612300516-XC4J2C

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612300516-XC4J2C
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

Command: node_modules/.bin/playwright test --config apps/office/playwright.XC4J2C.config.ts --project calc --workers=1 --timeout=30000 calc/autofilter-button.spec.ts -g "marks the filtered header"
Result: fail before fix. Expected 2 glyphs and received 0.
Command: for icon in popup_select_current.svg popup_unselect_current.svg; do cmp vendor/libreoffice-reference/icon-themes/colibre_svg/sc/res/$icon apps/office/src/icon-themes/colibre_svg/sc/res/$icon || exit 1; done
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: node_modules/.bin/playwright test --config apps/office/playwright.XC4J2C.config.ts --project calc --workers=1 --timeout=30000 calc/autofilter-button.spec.ts
Command: cd apps/office && npm run test:calc -- calc-autofilter.test table1.cursor.test calc-filtered-formatting.test --maxWorkers=1
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx apps/office/e2e/calc/autofilter-button.spec.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx apps/office/e2e/calc/autofilter-button.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/ScAutoFilterPopup.tsx apps/office/e2e/calc/autofilter-button.spec.ts
Result: pass. 29 Calc tests and 7 Chrome scenarios including decoded distinct 16px glyphs, no visible fallback text, both hover tips and active date selection.
Evidence: Pinned sc/uiconfig/scalc/ui/filterdropdown.ui assigns image1 and image2 to select_current and unselect_current. Both packaged SVGs match their Colibre originals byte for byte.
Scope: Existing Calc AutoFilter actions. Compared pinned resources without desktop execution. Temporary Chrome config copied from .agentplane/tmp/playwright.local.config.ts and removed.
