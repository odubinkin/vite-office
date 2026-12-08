/**
 * @fileoverview Enforces the approved LibreOffice-shaped runtime module dependency graph for Vite Office.
 */
import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import ts from "typescript";
import { isOriginalInputEventIdentifier } from "./module-boundaries/input-event-binding.mjs";
import { isOriginalEscapementConstantImport } from "./module-boundaries/escapement-imports.mjs";
export { isOriginalEscapementConstantImport } from "./module-boundaries/escapement-imports.mjs";
import { isOriginalCharacterValueImport } from "./module-boundaries/character-value-imports.mjs";
export { isOriginalCharacterValueImport } from "./module-boundaries/character-value-imports.mjs";
import { isSidebarPresentationImport } from "./module-boundaries/sidebar-imports.mjs";
import { isOriginalInlineDateImport } from "./module-boundaries/inline-date-imports.mjs";
import { isOriginalInlineSequenceImport } from "./module-boundaries/inline-sequence-imports.mjs";
const sourceRoot = path.resolve("apps/office/src");
const moduleNames = [
  "basegfx",
  "comphelper",
  "configmgr",
  "cppu",
  "cppuhelper",
  "cui",
  "desktop",
  "docmodel",
  "editeng",
  "external",
  "filter",
  "formula",
  "framework",
  "i18nlangtag",
  "i18npool",
  "i18nutil",
  "lingucomponent",
  "o3tl",
  "offapi",
  "oox",
  "package",
  "sal",
  "salhelper",
  "sax",
  "sc",
  "sfx2",
  "sot",
  "stoc",
  "svl",
  "svtools",
  "svx",
  "sw",
  "tools",
  "ucb",
  "ucbhelper",
  "udkapi",
  "unotools",
  "unoxml",
  "vcl",
  "xmloff",
  "xmlreader",
];
const knownModules = new Set(moduleNames);
import { allowedEdges } from "./module-boundaries/allowed-edges.mjs";
/** Reports whether a native module edge is outside the explicit allowlist. @param sourceModule - Importing owner. @param targetModule - Imported owner. @returns Forbidden flag. */
export function isForbiddenModuleEdge(sourceModule, targetModule) {
  return !allowedEdges.get(sourceModule)?.has(targetModule);
}
/** Retains the core/browser VCL gate and checks the source-backed value dependencies. @param relativeSource - Source-root-relative caller. @param relativeTarget - Source-root-relative target. @param typeOnly - Whether the import is erased from the runtime graph. @returns Forbidden flag. */
export function isForbiddenDomainVclImport(relativeSource, relativeTarget, typeOnly = false) {
  const source = relativeSource.split(path.sep).join("/"),
    target = relativeTarget.split(path.sep).join("/").replace(/\.ts$/u, "");
  if (!source.includes("/source/core/") || !target.startsWith("vcl/")) return false;
  if (source === "sw/source/core/doc/number-bullet.ts" && target === "vcl/source/font/font")
    return false;
  // ScPatternAttr::fillFontOnly in patattr.hxx receives a caller-owned vcl::Font reference.
  if (source === "sc/source/core/data/patattr.ts" && target === "vcl/source/font/font")
    return !typeOnly;
  // The original Writer graphic node, content API and reread history borrow a VCL Graphic value.
  if (
    target === "vcl/source/gdi/graph" &&
    [
      "sw/source/core/doc/DocumentContentOperationsManager.ts",
      "sw/source/core/docnode/nodes.ts",
      "sw/source/core/graphic/ndgrf.ts",
      "sw/source/core/undo/unins.ts",
      "sw/source/core/unocore/unosett.ts",
    ].includes(source)
  )
    return !typeOnly;
  // Native unosett.cxx exchanges XGraphic through Graphic::GetXGraphic, backed by UnoGraphic.cxx.
  if (
    source === "sw/source/core/unocore/unosett-properties.ts" &&
    target === "vcl/source/graphic/UnoGraphic"
  )
    return false;
  if (source === "sc/source/core/data/global.ts" && target === "vcl/source/app/svapp") return false;
  // chartlis.hxx/cxx consume native Idle,TaskPriority and Application queued-input admission.
  // These kernel contracts use an explicitly bound platform;they never import browser adapters.
  if (
    source === "sc/source/core/tool/chartlis.ts" &&
    ["vcl/inc/idle", "vcl/inc/task", "vcl/inc/scheduler"].includes(target)
  )
    return false;
  // Writer init.cxx constructs SvxCharReliefItem(FontRelief::NONE); fntstyle.hxx is a pure enum header.
  if (source === "sw/source/core/bastyp/init.ts" && target === "vcl/inc/fntstyle") return false;
  // docpool.cxx consumes FontRelief and GetDefaultFont; these represented modules contain no browser/device adapter.
  return (
    source !== "sc/source/core/data/docpool.ts" ||
    !["vcl/inc/fntstyle", "vcl/source/outdev/font"].includes(target)
  );
}
const suiteModules = new Set(["sw", "sc"]);
const browserPackageImports = ["lucide-react", "react", "react-dom"];
const protectedBrowserGlobalSymbols = new Set([
  "ClipboardEvent",
  "DedicatedWorkerGlobalScope",
  "IDBDatabase",
  "IDBFactory",
  "InputEvent",
  "Worker",
]);
const protectedBrowserStorageSymbols = new Set(["downloadTarget", "indexedDbKey"]);
const protectedBrowserStorageValues = new Set(["browser-local", "indexeddb"]);
const protectedWriterTransferSymbols = new Set([
  "WriterClipboardPaste",
  "WriterClipboardPasteParagraph",
]);
const upstreamMechanismLayers = new Set([
  "writer-model-api",
  "sfx",
  "upstream-mechanism",
  "writer-core",
  "writer-filter",
  "writer-uibase",
]);

/** Returns the responsibility layer for one source-relative runtime path. @param relativePath - Path below apps/office/src. @returns Ownership layer or undefined. */
export function getRuntimeOwnershipLayer(relativePath) {
  const portablePath = relativePath.split(path.sep).join("/");
  if (/(?:^|\/)browser\//u.test(portablePath)) return "browser";
  if (portablePath.startsWith("sw/source/core/")) return "writer-core";
  if (portablePath.startsWith("sw/source/filter/")) return "writer-filter";
  // Native SwXTextDocument is implemented in uibase/uno but supplies the format-neutral model, not UI state.
  if (portablePath.startsWith("sw/source/uibase/uno/")) return "writer-model-api";
  if (portablePath.startsWith("sw/source/uibase/")) return "writer-uibase";
  if (portablePath.startsWith("sfx2/source/")) return "sfx";
  if (portablePath.startsWith("desktop/source/")) return "upstream-mechanism";
  if (portablePath.startsWith("basegfx/source/")) return "upstream-mechanism";
  if (portablePath.startsWith("comphelper/inc/") || portablePath.startsWith("svl/inc/"))
    return "upstream-mechanism";
  if (portablePath.startsWith("docmodel/inc/")) return "upstream-mechanism";
  if (portablePath.startsWith("editeng/inc/")) return "upstream-mechanism";
  if (portablePath.startsWith("svx/inc/")) return "upstream-mechanism";
  if (portablePath.startsWith("xmlreader/inc/")) return "upstream-mechanism";
  if (portablePath.startsWith("unoxml/inc/")) return "upstream-mechanism";
  if (portablePath.startsWith("tools/inc/")) return "upstream-mechanism";
  if (portablePath.startsWith("formula/inc/")) return "upstream-mechanism";
  if (portablePath.startsWith("o3tl/inc/")) return "upstream-mechanism";
  if (portablePath.startsWith("cppu/inc/")) return "upstream-mechanism";
  if (portablePath.startsWith("cppuhelper/inc/") || portablePath.startsWith("cppuhelper/source/"))
    return "upstream-mechanism";
  if (
    portablePath.startsWith("i18nlangtag/inc/") ||
    portablePath.startsWith("i18nutil/inc/") ||
    portablePath.startsWith("udkapi/") ||
    portablePath.startsWith("offapi/com/")
  )
    return "upstream-mechanism";
  if (portablePath.startsWith("external/mdds/include/")) return "upstream-mechanism";
  if (portablePath.startsWith("external/harfbuzz/src/")) return "upstream-mechanism";
  if (portablePath.startsWith("external/md4c/src/")) return "upstream-mechanism";
  if (
    portablePath.startsWith("sal/rtl/") ||
    portablePath.startsWith("sal/inc/rtl/") ||
    portablePath.startsWith("sal/osl/") ||
    portablePath.startsWith("sal/inc/osl/")
  )
    return "upstream-mechanism";
  if (/^[^/]+\/source\//u.test(portablePath)) return "upstream-mechanism";
  return undefined;
}

/** Reports a forbidden reverse dependency between runtime responsibility layers. @param sourcePath - Importing source-relative path. @param targetPath - Imported source-relative path. @param importName - Authored import specifier. @returns Diagnostic or undefined. */
export function getRuntimeOwnershipViolation(sourcePath, targetPath, importName) {
  const sourceLayer = getRuntimeOwnershipLayer(sourcePath);
  if (!upstreamMechanismLayers.has(sourceLayer)) return undefined;
  if (
    browserPackageImports.some(
      /** Matches one browser-presentation package or its subpath. @param packageName - Package root. @returns Whether the import is browser-owned. */ (
        packageName,
      ) => importName === packageName || importName.startsWith(`${packageName}/`),
    )
  )
    return `${sourceLayer} must not import browser presentation package ${importName}`;
  const portableTargetPath = targetPath
    .split(path.sep)
    .join("/")
    .replace(/\.[cm]?[jt]sx?$/u, "");
  if (portableTargetPath === "framework/source/services/worker-protocol")
    return `${sourceLayer} must receive worker protocol through a browser adapter`;
  const targetLayer = getRuntimeOwnershipLayer(targetPath);
  if (targetLayer === "browser")
    return `${sourceLayer} must receive browser adapters through an injected contract`;
  // Original docnew.cxx injects SwModule's attribute package into SwAttrPool;
  // hints.cxx's GetDfltAttr reads that same module-global package directly.
  const portableSourcePath = sourcePath.split(path.sep).join("/");
  const writerDefaultModuleRead =
    (portableSourcePath === "sw/source/core/doc/doc.ts" ||
      portableSourcePath === "sw/source/core/attr/hints.ts") &&
    portableTargetPath === "sw/source/uibase/app/swmodule";
  if (
    sourceLayer === "writer-core" &&
    !writerDefaultModuleRead &&
    (targetLayer === "writer-filter" ||
      targetLayer === "writer-uibase" ||
      targetLayer === "writer-model-api")
  )
    return `Writer core must not depend on ${targetLayer.replace("writer-", "")}`;
  if (
    sourceLayer === "writer-model-api" &&
    (targetLayer === "writer-filter" || targetLayer === "writer-uibase")
  )
    return "Writer model API must not depend on UI or format filters";
  if (sourceLayer === "writer-filter" && targetLayer === "writer-uibase")
    return "Writer filter must not depend on uibase";
  return undefined;
}

/** Finds browser-global identifiers that must remain behind adapters. Comments and larger domain names are ignored by parsing the source AST. @param sourceText - Authored TypeScript source. @param relativePath - Optional original source owner. @returns Stable forbidden symbol names. */
export function getProtectedBrowserGlobalReferences(sourceText, relativePath = "") {
  const sourceFile = ts.createSourceFile(
    "protected-source.ts",
    sourceText,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const references = new Set();
  /** Visits identifiers in the parsed source. @param node - Current syntax node. @returns Nothing. */
  function visit(node) {
    if (
      ts.isIdentifier(node) &&
      protectedBrowserGlobalSymbols.has(node.text) &&
      !isOriginalInputEventIdentifier(sourceFile, node, relativePath)
    )
      references.add(node.text);
    ts.forEachChild(node, visit);
  }
  visit(sourceFile);
  return [...references].sort();
}

/** Finds browser/storage DTO identities that must be converted before entering an upstream-shaped source layer. @param relativePath - Source-relative path. @param sourceText - Authored TypeScript. @returns Stable forbidden symbol names. */
export function getProtectedOwnershipReferences(relativePath, sourceText) {
  const layer = getRuntimeOwnershipLayer(relativePath);
  if (!upstreamMechanismLayers.has(layer)) return [];
  const protectedSymbols = new Set(protectedBrowserStorageSymbols);
  if (layer !== "writer-filter")
    for (const symbol of protectedWriterTransferSymbols) protectedSymbols.add(symbol);
  const references = new Set();
  const sourceFile = ts.createSourceFile(
    relativePath,
    sourceText,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  /** Visits source identifiers without matching comments or string documentation. @param node - Current syntax node. @returns Nothing. */
  function visit(node) {
    if (ts.isIdentifier(node) && protectedSymbols.has(node.text)) references.add(node.text);
    if (ts.isStringLiteral(node) && protectedBrowserStorageValues.has(node.text))
      references.add(node.text);
    ts.forEachChild(node, visit);
  }
  visit(sourceFile);
  return [...references].sort();
}

/** Recursively collects runtime TypeScript sources in deterministic path order. @param directory - Directory to scan. @returns Ordered absolute source paths. */
function collectRuntimeSources(directory) {
  return fs
    .readdirSync(directory, { withFileTypes: true })
    .flatMap(
      /** Expands one directory entry into its recursively collected source files. @param entry - Filesystem entry to inspect. @returns Nested or direct file paths. */
      (entry) => {
        const entryPath = path.join(directory, entry.name);
        return entry.isDirectory() ? collectRuntimeSources(entryPath) : [entryPath];
      },
    )
    .filter(
      /** Keeps authored runtime TypeScript while excluding colocated and shared tests. @param file - Candidate absolute path. @returns True for runtime source. */
      (file) =>
        /\.tsx?$/.test(file) &&
        !/\.test\.tsx?$/.test(file) &&
        !file.includes(`${path.sep}test${path.sep}`),
    )
    .sort();
}

/** Returns the configured module owning a source-relative path, or undefined for the composition root. @param relativePath - Path below apps/office/src. @returns Known module name or undefined. */
function getModule(relativePath) {
  const [candidate] = relativePath.split(path.sep);
  return candidate !== undefined && knownModules.has(candidate) ? candidate : undefined;
}

/** Formats one source path relative to the repository root. @param absolutePath - Absolute source path. @returns Portable repository-relative path. */
function displayPath(absolutePath) {
  return path.relative(process.cwd(), absolutePath).split(path.sep).join("/");
}

/** Adds a directed edge to the module graph. @param graph - Mutable module adjacency map. @param source - Importing module. @param target - Imported module. @returns Nothing. */
function addGraphEdge(graph, source, target) {
  const targets = graph.get(source);
  if (targets === undefined) throw new Error(`Dependency checker has no graph node for ${source}.`);
  targets.add(target);
}

/** Finds a directed module cycle, if one exists. @param graph - Complete module adjacency map. @returns Ordered cycle or undefined. */
function findCycle(graph) {
  const visited = new Set();
  const active = new Set();
  const stack = [];

  /** Visits one graph node depth-first. @param moduleName - Module to inspect. @returns Cycle when found. */
  function visit(moduleName) {
    if (active.has(moduleName)) {
      const cycleStart = stack.indexOf(moduleName);
      return [...stack.slice(cycleStart), moduleName];
    }
    if (visited.has(moduleName)) return undefined;
    visited.add(moduleName);
    active.add(moduleName);
    stack.push(moduleName);
    for (const target of graph.get(moduleName) ?? []) {
      const cycle = visit(target);
      if (cycle !== undefined) return cycle;
    }
    stack.pop();
    active.delete(moduleName);
    return undefined;
  }

  for (const moduleName of graph.keys()) {
    const cycle = visit(moduleName);
    if (cycle !== undefined) return cycle;
  }
  return undefined;
}

const originalSalO3tlBindings = new Map([
  // Original sal/osl/unx/file.cxx::setAllowedPaths calls o3tl::getToken.
  ["sal/osl/unx/file.access.ts -> o3tl/inc/string_view.ts", ["getToken"]],
  // Original o3tl/string_view.hxx::iterateCodePoints calls exactly these rtl/character.hxx helpers.
  [
    "o3tl/inc/string_view.ts -> sal/inc/rtl/character.ts",
    ["isHighSurrogate", "isLowSurrogate", "combineSurrogates"],
  ],
  // Original o3tl/string_view.hxx::toDouble byte/UTF16 overloads call exactly these rtl/math.h functions.
  [
    "o3tl/inc/string_view.ts -> sal/inc/rtl/math.h.ts",
    ["rtl_math_uStringToDouble", "rtl_math_stringToDouble"],
  ],
  // Original unit_conversion.hxx uses these exact SAL signed64 bounds.
  ["o3tl/inc/unit_conversion.ts -> sal/inc/types.ts", ["SAL_MIN_INT64", "SAL_MAX_INT64"]],
  ["sal/rtl/strtmpl.ts -> o3tl/inc/string_view.ts", ["implIsWhitespace"]],
  // Original sal/rtl/ustring.cxx uses exactly o3tl::iterateCodePoints.
  ["sal/rtl/ustring.ts -> o3tl/inc/string_view.ts", ["iterateCodePoints"]],
  // Original toInt32 and matchIgnoreAsciiCase call exactly these Unicode C entries.
  [
    "o3tl/inc/string_view.ts -> sal/inc/rtl/ustring.h.ts",
    ["rtl_ustr_toInt64_WithLength", "rtl_ustr_shortenedCompareIgnoreAsciiCase_WithLength"],
  ],
  // Original byte view overloads call the SAL byte signed64 entry point.
  ["o3tl/inc/string_view.ts -> sal/inc/rtl/string.h.ts", ["rtl_str_toInt64_WithLength"]],
  ["o3tl/inc/string_view.ts -> sal/inc/types.ts", ["SAL_MIN_INT32", "SAL_MAX_INT32"]],
]);

/** Checks the exact original mutual header dependency using named value-import syntax. @param sourcePath - Source-relative importer. @param targetPath - Resolved source-relative target. @param sourceText - Authored source. @param importName - Import specifier under inspection. @returns Whether every matching import is an approved original binding. */
export function isOriginalSalO3tlImport(sourcePath, targetPath, sourceText, importName) {
  const portableSource = sourcePath.split(path.sep).join("/");
  const portableTarget = targetPath.split(path.sep).join("/");
  const expected = originalSalO3tlBindings.get(
    `${portableSource} -> ${portableTarget.endsWith(".ts") ? portableTarget : `${portableTarget}.ts`}`,
  );
  if (expected === undefined) return false;
  const parsed = ts.createSourceFile(
    portableSource,
    sourceText,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );
  const bindings = new Set();
  let valid = true;
  /** Checks matching module references, rejecting every non-named-value import form. @param node - Current syntax node. @returns Nothing. */
  function visit(node) {
    if (ts.isStringLiteralLike(node) && node.text === importName) {
      const parent = node.parent;
      if (ts.isImportDeclaration(parent) && parent.moduleSpecifier === node) {
        const clause = parent.importClause;
        if (
          clause === undefined ||
          clause.isTypeOnly ||
          clause.name !== undefined ||
          clause.namedBindings === undefined ||
          !ts.isNamedImports(clause.namedBindings) ||
          clause.namedBindings.elements.length === 0
        ) {
          valid = false;
        } else {
          for (const binding of clause.namedBindings.elements) {
            if (
              binding.isTypeOnly ||
              binding.propertyName !== undefined ||
              !expected.includes(binding.name.text)
            )
              valid = false;
            bindings.add(binding.name.text);
          }
        }
      } else if (
        ts.isExportDeclaration(parent) ||
        ts.isExternalModuleReference(parent) ||
        ts.isLiteralTypeNode(parent) ||
        (ts.isCallExpression(parent) &&
          (parent.expression.kind === ts.SyntaxKind.ImportKeyword ||
            (ts.isIdentifier(parent.expression) && parent.expression.text === "require")))
      ) {
        valid = false;
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(parsed);
  return (
    valid &&
    bindings.size === expected.length &&
    expected.every(
      /** Requires all original named bindings rather than an empty witness. @param binding - Original symbol. @returns Whether present. */
      (binding) => bindings.has(binding),
    )
  );
}

/** Collects all reachable graph owners including the initial owner. @param graph - Module graph. @param start - Initial owner. @returns Reachable owners. */
function reachableModules(graph, start) {
  const reachable = new Set([start]);
  for (const owner of reachable) for (const target of graph.get(owner) ?? []) reachable.add(target);
  return reachable;
}

/** Finds forbidden cycles while admitting only the witnessed original two-owner SAL/o3tl component. @param graph - Complete module adjacency map. @param imports - All cross-owner SAL/o3tl witnesses with sourceModule, targetModule and approved fields. @returns Ordered forbidden cycle or undefined. */
export function findUnapprovedModuleCycle(graph, imports) {
  const reverse = new Map();
  for (const [source, targets] of graph)
    for (const target of targets) {
      if (!reverse.has(target)) reverse.set(target, new Set());
      reverse.get(target).add(source);
    }
  const forward = reachableModules(graph, "sal");
  const backward = reachableModules(reverse, "sal");
  const component = [...forward].filter(
    /** Selects the complete strongly connected component containing SAL. @param owner - Reachable owner. @returns Whether it can reach SAL. */
    (owner) => backward.has(owner),
  );
  if (
    component.length !== 2 ||
    !component.includes("o3tl") ||
    imports.length === 0 ||
    !imports.every(
      /** Requires every original cross-owner witness to pass syntax and binding checks. @param witness - Import observation. @returns Whether approved. */
      (witness) => witness.approved,
    ) ||
    !["sal", "o3tl"].every(
      /** Requires observed imports in both directions of the original component. @param owner - Importing owner. @returns Whether witnessed. */
      (owner) =>
        imports.some(
          /** Matches one correctly directed original edge. @param witness - Import observation. @returns Whether it belongs to this direction. */
          (witness) =>
            witness.sourceModule === owner &&
            witness.targetModule === (owner === "sal" ? "o3tl" : "sal"),
        ),
    )
  )
    return findCycle(graph);
  const projection = new Map();
  for (const [owner, targets] of graph) projection.set(owner, new Set(targets));
  projection.get("sal").delete("o3tl");
  return findCycle(projection);
}

/** Collects value-capable module imports, excluding fully erased import/export type clauses. Named type-only specifiers are conservatively retained because verbatim-module emit can preserve their empty side-effect import. Owner allowlisting still inspects all declarations. @param source - Authored TypeScript source. @returns Potential runtime module specifiers. */
export function getRuntimeImportSpecifiers(source) {
  const result = new Set();
  const parsed = ts.createSourceFile(
    "source.ts",
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );
  /** Selects value-capable imports/exports, side effects and dynamic imports; full type declarations/queries emit no module load. @param node - Current syntax node. @returns Nothing. */
  function visitRuntimeImport(node) {
    if (ts.isImportDeclaration(node) && ts.isStringLiteralLike(node.moduleSpecifier)) {
      if (node.importClause === undefined || !node.importClause.isTypeOnly)
        result.add(node.moduleSpecifier.text);
    } else if (
      ts.isExportDeclaration(node) &&
      node.moduleSpecifier !== undefined &&
      ts.isStringLiteralLike(node.moduleSpecifier) &&
      !node.isTypeOnly
    ) {
      result.add(node.moduleSpecifier.text);
    } else if (
      ts.isImportEqualsDeclaration(node) &&
      !node.isTypeOnly &&
      ts.isExternalModuleReference(node.moduleReference) &&
      node.moduleReference.expression !== undefined &&
      ts.isStringLiteralLike(node.moduleReference.expression)
    ) {
      result.add(node.moduleReference.expression.text);
    } else if (
      ts.isCallExpression(node) &&
      (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
        (ts.isIdentifier(node.expression) && node.expression.text === "require")) &&
      node.arguments.length > 0 &&
      ts.isStringLiteralLike(node.arguments[0])
    ) {
      result.add(node.arguments[0].text);
    }
    ts.forEachChild(node, visitRuntimeImport);
  }
  visitRuntimeImport(parsed);
  return result;
}

const failures = [];
const graph = new Map(
  moduleNames.map(
    /** Creates one initially empty adjacency entry. @param moduleName - Known module name. @returns Module and mutable target set. */
    (moduleName) => [moduleName, new Set()],
  ),
);
const runtimeSources = collectRuntimeSources(sourceRoot);
const salO3tlImports = [];
let checkedImports = 0;

for (const sourceFile of runtimeSources) {
  const relativeSource = path.relative(sourceRoot, sourceFile);
  const sourceModule = getModule(relativeSource);
  if (sourceModule === undefined && relativeSource.includes(path.sep)) {
    failures.push(`${displayPath(sourceFile)}: unclassified runtime module`);
    continue;
  }
  const sourceText = fs.readFileSync(sourceFile, "utf8");
  const runtimeImports = getRuntimeImportSpecifiers(sourceText);
  if (upstreamMechanismLayers.has(getRuntimeOwnershipLayer(relativeSource))) {
    for (const browserProjectionSymbol of [
      "WriterPresentationProjection",
      "WriterViewSnapshot",
      "clipboardHandled",
      "paragraphId",
      "useSyncExternalStore",
    ])
      if (sourceText.includes(browserProjectionSymbol))
        failures.push(
          `${displayPath(sourceFile)}: Writer source layers must not declare browser projection symbol ${browserProjectionSymbol}`,
        );
    for (const browserGlobalSymbol of getProtectedBrowserGlobalReferences(
      sourceText,
      relativeSource.split(path.sep).join("/"),
    ))
      failures.push(
        `${displayPath(sourceFile)}: protected source layers must not reference browser global ${browserGlobalSymbol}`,
      );
    for (const ownershipSymbol of getProtectedOwnershipReferences(relativeSource, sourceText))
      failures.push(
        `${displayPath(sourceFile)}: protected source layers must receive ${ownershipSymbol} through an outer adapter`,
      );
  }
  const imports = ts.preProcessFile(sourceText, true, true).importedFiles;
  for (const imported of imports) {
    if (!imported.fileName.startsWith(".")) {
      const ownershipViolation = getRuntimeOwnershipViolation(
        relativeSource,
        "",
        imported.fileName,
      );
      if (ownershipViolation !== undefined)
        failures.push(`${displayPath(sourceFile)}: ${ownershipViolation}`);
      continue;
    }
    checkedImports += 1;
    const targetPath = path.resolve(path.dirname(sourceFile), imported.fileName);
    const relativeTarget = path.relative(sourceRoot, targetPath);
    if (relativeTarget.startsWith("..")) {
      failures.push(
        `${displayPath(sourceFile)}: relative import escapes runtime source root: ${imported.fileName}`,
      );
      continue;
    }
    const targetModule = getModule(relativeTarget);
    const ownershipViolation = getRuntimeOwnershipViolation(
      relativeSource,
      relativeTarget,
      imported.fileName,
    );
    if (ownershipViolation !== undefined) {
      failures.push(`${displayPath(sourceFile)}: ${ownershipViolation}`);
      continue;
    }
    if (sourceModule === undefined || targetModule === undefined || sourceModule === targetModule)
      continue;
    const constantHeader = isOriginalEscapementConstantImport(
      relativeSource,
      relativeTarget,
      relativeSource.split(path.sep).join("/") === "xmloff/source/style/escphdl.ts"
        ? fs.readFileSync(
            path.resolve(sourceRoot, "editeng/inc/escapementitem.constants.ts"),
            "utf8",
          )
        : "",
    );
    const inlineDate = isOriginalInlineDateImport(
      relativeSource.split(path.sep).join("/"),
      relativeTarget.split(path.sep).join("/"),
      sourceText,
      relativeSource.split(path.sep).join("/") === "sax/source/tools/converter.datetime.ts" &&
        relativeTarget.split(path.sep).join("/").replace(/\.ts$/u, "") ===
          "comphelper/source/misc/date"
        ? fs.readFileSync(path.resolve(sourceRoot, "comphelper/source/misc/date.ts"), "utf8")
        : "",
    );
    const inlineSequence = isOriginalInlineSequenceImport(
      relativeSource.split(path.sep).join("/"),
      relativeTarget.split(path.sep).join("/"),
      sourceText,
      ["sax/source/expatwrap/xml2utf.ts", "cppuhelper/source/component_context.ts"].includes(
        relativeSource.split(path.sep).join("/"),
      ) &&
        relativeTarget.split(path.sep).join("/").replace(/\.ts$/u, "") === "comphelper/inc/sequence"
        ? fs.readFileSync(path.resolve(sourceRoot, "comphelper/inc/sequence.ts"), "utf8")
        : "",
    );
    if (runtimeImports.has(imported.fileName) && !constantHeader && !inlineDate && !inlineSequence)
      addGraphEdge(graph, sourceModule, targetModule);
    if (
      (sourceModule === "sal" && targetModule === "o3tl") ||
      (sourceModule === "o3tl" && targetModule === "sal")
    ) {
      const approved = isOriginalSalO3tlImport(
        relativeSource,
        relativeTarget,
        sourceText,
        imported.fileName,
      );
      salO3tlImports.push({ sourceModule, targetModule, approved });
      if (!approved)
        failures.push(
          `${displayPath(sourceFile)}: non-original SAL/o3tl import ${imported.fileName}`,
        );
    }
    if (sourceModule === "framework" && suiteModules.has(targetModule)) {
      failures.push(
        `${displayPath(sourceFile)}: framework core must receive ${targetModule} through a registered module factory`,
      );
      continue;
    }
    if (
      isForbiddenDomainVclImport(
        relativeSource,
        relativeTarget,
        !runtimeImports.has(imported.fileName),
      )
    ) {
      failures.push(
        `${displayPath(sourceFile)}: domain core must receive browser adapters through an injected contract`,
      );
      continue;
    }
    // LibreOffice's scfilt uses msfilter::util::PaperSizeConv in PageSettingsConverter.
    const calcPaperSizeImport =
      relativeSource.split(path.sep).join("/") === "sc/source/filter/oox/pagesettings.ts" &&
      relativeTarget.split(path.sep).join("/").replace(/\.ts$/u, "") ===
        "filter/source/msfilter/util";
    // Browser entry points supply the TextSearch service that native unotools resolves through UNO.
    const calcBrowserRegexBinding =
      relativeTarget.split(path.sep).join("/").replace(/\.ts$/u, "") ===
        "i18npool/browser/regex-matcher" &&
      [
        "sc/browser/composition/calc-module.tsx",
        "sc/browser/filter/xml/calc-document-codec.ts",
        "sc/browser/filter/xml/ods-worker-runtime.ts",
      ].includes(relativeSource.split(path.sep).join("/"));
    if (
      isForbiddenModuleEdge(sourceModule, targetModule) &&
      !calcPaperSizeImport &&
      !calcBrowserRegexBinding &&
      !inlineSequence &&
      !isOriginalCharacterValueImport(relativeSource, relativeTarget) &&
      !isSidebarPresentationImport(relativeSource, relativeTarget)
    )
      failures.push(
        `${displayPath(sourceFile)}: non-allowlisted module edge ${sourceModule} -> ${targetModule}`,
      );
  }
}

const cycle = findUnapprovedModuleCycle(graph, salO3tlImports);
if (cycle !== undefined) failures.push(`runtime module cycle: ${cycle.join(" -> ")}`);

if (failures.length > 0) {
  console.error(
    `Module boundary check failed:\n${failures
      .map(
        /** Formats one boundary failure for command-line output. @param failure - Failure message. @returns Bulleted diagnostic. */
        (failure) => `- ${failure}`,
      )
      .join("\n")}`,
  );
  process.exitCode = 1;
} else {
  const edgeCount = [...graph.values()].reduce(
    /** Adds one module adjacency count to the graph total. @param total - Accumulated edge count. @param targets - Current module targets. @returns Updated count. */
    (total, targets) => total + targets.size,
    0,
  );
  console.log(
    `Module boundary check passed: ${runtimeSources.length} runtime sources, ${checkedImports} relative imports, ${edgeCount} allowed cross-module edges.`,
  );
}
