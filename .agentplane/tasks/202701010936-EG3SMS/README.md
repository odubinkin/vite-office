---
id: "202701010936-EG3SMS"
title: "Match Calc list prefixes across character widths and case"
result_summary: "Match Calc validation prefixes across case and character widths"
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
  updated_at: "2027-01-01T09:37:03.985Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2027-01-01T09:39:16.869Z"
  updated_by: "CODER"
  note: "Passed 6 focused Calc tests, 7 shared comparison tests and 7 Chrome list cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2027-01-01T09:39:17.405Z"
  updated_by: "EVALUATOR"
  note: "Match Calc validation prefixes across case and character widths"
  evaluated_sha: "f2dd6f8b119b81d126c8a7ff69a4ecc40a6bde06"
  blueprint_digest: "d51c058cc4b0f0052a68819ae2cc72947b27f7d34e849996d7722f3e72855925"
  evidence_refs:
    - ".agentplane/tasks/202701010936-EG3SMS/README.md"
    - ".agentplane/tasks/202701010936-EG3SMS/quality/20270101-093917405-recovery-context/quality-report.json"
    - ".agentplane/tasks/202701010936-EG3SMS/quality/20270101-093917405-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202701010936-EG3SMS/quality/20270101-093917405-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202701010936-EG3SMS/blueprint/resolved-snapshot.json"
    - "f2dd6f8b119b81d126c8a7ff69a4ecc40a6bde06"
  findings:
    - "Passed 6 focused Calc tests, 7 shared comparison tests and 7 Chrome list cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
commit:
  hash: "f2dd6f8b119b81d126c8a7ff69a4ecc40a6bde06"
  message: "🐛 EG3SMS code: Match Calc validation prefixes across case and character widths"
comments:
  -
    author: "CODER"
    body: "Start: Apply existing native case and width comparison to Calc selection list search, verify VCL matching and original label preservation with focused regression tests."
  -
    author: "CODER"
    body: "Verified: Passed 6 focused Calc tests, 7 shared comparison tests and 7 Chrome list cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2027-01-01T09:37:04.343Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Apply existing native case and width comparison to Calc selection list search, verify VCL matching and original label preservation with focused regression tests."
  -
    type: "verify"
    at: "2027-01-01T09:39:16.869Z"
    author: "CODER"
    state: "ok"
    note: "Passed 6 focused Calc tests, 7 shared comparison tests and 7 Chrome list cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2027-01-01T09:40:22.599Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 6 focused Calc tests, 7 shared comparison tests and 7 Chrome list cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2027-01-01T09:40:22.599Z"
doc_updated_by: "CODER"
description: "Use VCL MatchString semantics in existing Calc selection list typeahead with native width and case folding and verify typed labels, history and cursor cycling."
sections:
  Summary: |-
    Match Calc list prefixes across character widths and case

    Use VCL MatchString semantics in existing Calc selection list typeahead with native width and case folding and verify typed labels, history and cursor cycling.
  Scope: |-
    - In scope: Use VCL MatchString semantics in existing Calc selection list typeahead with native width and case folding and verify typed labels, history and cursor cycling.
    - Out of scope: unrelated refactors not required for "Match Calc list prefixes across character widths and case".
  Plan: "Apply existing native case and width comparison to Calc selection list search, verify VCL matching and original label preservation with focused regression tests."
  Verify Steps: "Reproduce the width mismatch with focused list unit tests and Chrome, check typed prefix extension, duplicate cycling and original label commit, build, scoped types, lint and diff."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2027-01-01T09:39:16.869Z — VERIFY — ok

    By: CODER

    Note: Passed 6 focused Calc tests, 7 shared comparison tests and 7 Chrome list cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T09:39:16.197Z, excerpt_hash=sha256:490253e317630a6af06fa6edbc1a2ced50b22934e557ba0a7de244bdebd7bc4c

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701010936-EG3SMS/blueprint/resolved-snapshot.json
    - old_digest: d51c058cc4b0f0052a68819ae2cc72947b27f7d34e849996d7722f3e72855925
    - current_digest: d51c058cc4b0f0052a68819ae2cc72947b27f7d34e849996d7722f3e72855925
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202701010936-EG3SMS

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202701010936-EG3SMS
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
    Compared pinned vcl/source/control/quickselectionengine.cxx, vcl/source/app/i18nhelp.cxx, i18npool/source/transliteration/transliterationImpl.cxx and i18nutil/source/utility/widthfolding_data.h without desktop execution.
    Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.EG3SMS.config.ts
    Command: cd apps/office && npm run test:calc -- calc-validation.test.tsx validation-list-search.test.ts validation-selection.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.EG3SMS.config.ts --project calc --workers=1 --timeout=90000 validation-button.spec.ts -g "dropdown travel by prefix"
    Result: fail before fix. Evidence: typing bi retained Beta instead of the fullwidth Bison. Initial kana expectation corrected against native FF9E to 309B mapping and 3099 composition in casefolding.cxx.
    Command: cd apps/office && ../../node_modules/.bin/vite build
    Command: cd apps/office && npm run test:calc -- calc-validation.test.tsx validation-list-search.test.ts validation-selection.test.ts --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:shared -- transliterationwrapper.test.ts native-wrapper-failures.test.ts --maxWorkers=1 --testTimeout=120000
    Command: node_modules/.bin/playwright test --config apps/office/playwright.EG3SMS.config.ts --project calc --workers=1 --timeout=90000 validation-button.spec.ts cell-selection.spec.ts -g "dropdown travel|validity dropdown|data selection list"
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/validation-list-search.ts apps/office/src/sc/browser/presentation/validation-list-search.test.ts apps/office/src/unotools/source/i18n/transliterationwrapper.ts apps/office/e2e/calc/validation-button.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/validation-list-search.ts apps/office/src/sc/browser/presentation/validation-list-search.test.ts apps/office/src/unotools/source/i18n/transliterationwrapper.ts apps/office/e2e/calc/validation-button.spec.ts
    Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/validation-list-search.ts apps/office/src/sc/browser/presentation/validation-list-search.test.ts apps/office/src/unotools/source/i18n/transliterationwrapper.ts apps/office/e2e/calc/validation-button.spec.ts
    Result: pass. Evidence: 13 tests and 7 Chrome cases covering width variants, cycling, original text entry and undo. Temporary Chrome config removed.
id_source: "generated"
---
## Summary

Match Calc list prefixes across character widths and case

Use VCL MatchString semantics in existing Calc selection list typeahead with native width and case folding and verify typed labels, history and cursor cycling.

## Scope

- In scope: Use VCL MatchString semantics in existing Calc selection list typeahead with native width and case folding and verify typed labels, history and cursor cycling.
- Out of scope: unrelated refactors not required for "Match Calc list prefixes across character widths and case".

## Plan

Apply existing native case and width comparison to Calc selection list search, verify VCL matching and original label preservation with focused regression tests.

## Verify Steps

Reproduce the width mismatch with focused list unit tests and Chrome, check typed prefix extension, duplicate cycling and original label commit, build, scoped types, lint and diff.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2027-01-01T09:39:16.869Z — VERIFY — ok

By: CODER

Note: Passed 6 focused Calc tests, 7 shared comparison tests and 7 Chrome list cases, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2027-01-01T09:39:16.197Z, excerpt_hash=sha256:490253e317630a6af06fa6edbc1a2ced50b22934e557ba0a7de244bdebd7bc4c

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202701010936-EG3SMS/blueprint/resolved-snapshot.json
- old_digest: d51c058cc4b0f0052a68819ae2cc72947b27f7d34e849996d7722f3e72855925
- current_digest: d51c058cc4b0f0052a68819ae2cc72947b27f7d34e849996d7722f3e72855925
- route_changed: no
- safe_command: agentplane blueprint snapshot 202701010936-EG3SMS

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202701010936-EG3SMS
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

Compared pinned vcl/source/control/quickselectionengine.cxx, vcl/source/app/i18nhelp.cxx, i18npool/source/transliteration/transliterationImpl.cxx and i18nutil/source/utility/widthfolding_data.h without desktop execution.
Command: cp .agentplane/tmp/playwright.local.config.ts apps/office/playwright.EG3SMS.config.ts
Command: cd apps/office && npm run test:calc -- calc-validation.test.tsx validation-list-search.test.ts validation-selection.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.EG3SMS.config.ts --project calc --workers=1 --timeout=90000 validation-button.spec.ts -g "dropdown travel by prefix"
Result: fail before fix. Evidence: typing bi retained Beta instead of the fullwidth Bison. Initial kana expectation corrected against native FF9E to 309B mapping and 3099 composition in casefolding.cxx.
Command: cd apps/office && ../../node_modules/.bin/vite build
Command: cd apps/office && npm run test:calc -- calc-validation.test.tsx validation-list-search.test.ts validation-selection.test.ts --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:shared -- transliterationwrapper.test.ts native-wrapper-failures.test.ts --maxWorkers=1 --testTimeout=120000
Command: node_modules/.bin/playwright test --config apps/office/playwright.EG3SMS.config.ts --project calc --workers=1 --timeout=90000 validation-button.spec.ts cell-selection.spec.ts -g "dropdown travel|validity dropdown|data selection list"
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sc/browser/presentation/validation-list-search.ts apps/office/src/sc/browser/presentation/validation-list-search.test.ts apps/office/src/unotools/source/i18n/transliterationwrapper.ts apps/office/e2e/calc/validation-button.spec.ts && node_modules/.bin/prettier --check apps/office/src/sc/browser/presentation/validation-list-search.ts apps/office/src/sc/browser/presentation/validation-list-search.test.ts apps/office/src/unotools/source/i18n/transliterationwrapper.ts apps/office/e2e/calc/validation-button.spec.ts
Command: node -e 'const ts=require("typescript"), path=require("path"), cf=ts.readConfigFile("apps/office/tsconfig.json",ts.sys.readFile), config=ts.parseJsonConfigFileContent(cf.config,ts.sys,path.resolve("apps/office")), names=process.argv.slice(1).map(f=>path.resolve(f)), prog=ts.createProgram([...names,"apps/office/src/test/setup.ts",...config.fileNames.filter(x=>x.endsWith(".d.ts"))],{...config.options,types:[...config.options.types,"node"],noEmit:true}); for(const n of names){const f=prog.getSourceFile(n);for(const d of [...prog.getSyntacticDiagnostics(f),...prog.getSemanticDiagnostics(f)]){console.log(n,d.code,ts.flattenDiagnosticMessageText(d.messageText," "));process.exitCode=1}}' apps/office/src/sc/browser/presentation/validation-list-search.ts apps/office/src/sc/browser/presentation/validation-list-search.test.ts apps/office/src/unotools/source/i18n/transliterationwrapper.ts apps/office/e2e/calc/validation-button.spec.ts
Result: pass. Evidence: 13 tests and 7 Chrome cases covering width variants, cycling, original text entry and undo. Temporary Chrome config removed.
