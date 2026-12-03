/**
 * @fileoverview Verifies strict parity-mapping CLI composition with local manifests and owned marker evidence, independently of upstream source availability.
 */

import { describe, expect, it } from "vitest";

import { createMarkerEvidenceFixture } from "../test-fixtures/inventory-reference";

import {
  parseParityMappingCliOptions,
  readUtf8File,
  runParityMappingCli,
} from "./parity-mapping-cli";

/** Defines the complete real command argument sequence used by production validation. */
const validArguments = [
  "--baseline",
  "docs/program/libreoffice-baseline.json",
  "--mappings",
  "docs/program/parity/writer-command-slice.json",
  "--runtime-inventory",
  "docs/program/parity/runtime-inventory.json",
  "--runtime-root",
  "apps/office/src",
  "--local-root",
  ".",
  "--upstream-root",
  "fixture-upstream",
] as const;

describe("parity mapping CLI" /**
 * Groups strict command option and production read-only validation tests.
 *
 * @returns Nothing; Vitest registers enclosed tests.
 */, function defineParityMappingCliTests(): void {
  it("accepts complete flags and rejects unknown, repeated, and incomplete arguments" /**
   * Verifies callers must identify every root explicitly and cannot silently reuse an ambiguous path.
   *
   * @returns Nothing; valid options and expected failures are asserted.
   */, function parsesStrictOptions(): void {
    expect(parseParityMappingCliOptions(validArguments)).toMatchObject({ localRoot: "." });
    expectInvalidOptions(["--unknown", "x"]);
    expectInvalidOptions(["--baseline", "x"]);
    expectInvalidOptions([
      "--baseline",
      "x",
      "--baseline",
      "y",
      "--mappings",
      "z",
      "--runtime-inventory",
      "r",
      "--runtime-root",
      "src",
      "--local-root",
      ".",
      "--upstream-root",
      "u",
    ]);
    expectInvalidOptions([
      "--baseline",
      "--mappings",
      "z",
      "--runtime-inventory",
      "r",
      "--runtime-root",
      "src",
      "--local-root",
      ".",
      "--upstream-root",
      "u",
    ]);
  });

  it("composes the Writer mapping report with owned upstream marker evidence" /**
   * Verifies CLI report composition and local runtime validation without treating synthetic markers as a check of actual upstream source parity.
   *
   * @returns A promise resolving after the report is captured and inspected.
   */, async function runsProductionValidation(): Promise<void> {
    let output = "";
    const { runtimeDeclaration, readOwnedEvidence } = await ownedEvidence();
    await runParityMappingCli(
      validArguments,
      readOwnedEvidence,
      /**
       * Captures the canonical report emitted by the read-only CLI.
       *
       * @param nextOutput - Canonical report JSON with a trailing newline.
       * @returns Nothing after replacing the test-owned output buffer.
       */
      function captureOutput(nextOutput: string): void {
        output = nextOutput;
      },
    );
    expect(JSON.parse(output)).toMatchObject({
      baselineCommit: "9bc445578031fecf56086729d8e4940c77e14d65",
      behaviorParityCount: 38,
      classifiedDivergenceCount: 92,
      contractParityCount: 38,
      defaultParityCount: 38,
      differentialParityCount: 38,
      exceptionCount: 2,
      gapCount: 23,
      implementedCount: 50,
      ownershipParityCount: 38,
      parityReady: false,
      recordCount: 54,
      runtime: {
        commandCount: 110,
        placeholderSuiteCount: runtimeDeclaration.placeholderSuites.length,
        schemaVersion: 3,
        semanticViolationCount: 0,
      },
      schemaVersion: 6,
      scopeLimitationCount: 92,
      serializationParityCount: 38,
      unclassifiedDivergenceCount: 0,
      unresolvedParityCount: 12,
      verifiedCount: 38,
    });
    expect(JSON.parse(output).runtime.modules).toContainEqual(
      expect.objectContaining({
        path: "apps/office/src/sc/inc/address.ts",
        suite: "calc",
        capabilityIds: expect.arrayContaining(["CAP-80646669-70d5-4641-9fe5-29b1639adab9"]),
      }),
    );
    // Full coverage also instruments the complete owned runtime registry.
  }, 600_000);

  it("rejects unknown global operation capabilities before emitting output", /** Exercises missing global registry evidence independently of successful report composition. @returns Completion after rejection. */ async () => {
    const { runtimeDeclaration, readOwnedEvidence } = await ownedEvidence();
    const firstOperation = runtimeDeclaration.internalOperations[0];
    expect(firstOperation).toBeDefined();
    await expect(
      runParityMappingCli(
        validArguments,
        readOwnedEvidence,
        /** Rejects unexpected output from invalid capability linkage. @returns Never. */
        () => {
          throw new Error("Invalid global capability linkage emitted a report.");
        },
        undefined,
        /** Supplies an explicitly missing global capability registry. @returns Empty known-ID set. */
        async () => new Set<string>(),
      ),
    ).rejects.toThrow(
      `${firstOperation.id} references unknown capability ${firstOperation.capabilityId}.`,
    );
  }, 30_000);

  it("rejects unknown module capabilities after admitting operation and UI capabilities", /** Keeps runtime module linkage validation independent of operation linkage. @returns Completion after rejection. */ async () => {
    const { runtimeDeclaration, readOwnedEvidence } = await ownedEvidence();
    await expect(
      runParityMappingCli(
        validArguments,
        readOwnedEvidence,
        /** Rejects reports with unknown runtime module capabilities. @returns Never. */
        () => {
          throw new Error("Invalid module capability linkage emitted a report.");
        },
        undefined,
        /** Admits declared operation/UI links while leaving module capability validation independently required. @returns Known item IDs. */
        async () =>
          new Set<string>(
            [...runtimeDeclaration.internalOperations, ...runtimeDeclaration.uiBehaviors].map(
              /** Keeps actual declared item capability IDs. @param item - Registry item. @returns Capability ID. */ (item: {
                capabilityId: string;
              }) => item.capabilityId,
            ),
          ),
      ),
    ).rejects.toThrow(/^apps\/office\/src\/.* references unknown capability CAP-/u);
  }, 30_000);

  it("retains pinned ODT fixture evidence and the ZIP parity gap in the umbrella record" /**
   * Checks that bounded semantic fixtures remain linked beside the open mechanism-level gap.
   * @returns A promise resolving after the production manifest is inspected.
   */, async function checksUmbrellaOdtEvidence(): Promise<void> {
    const manifest = JSON.parse(
      await readUtf8File("docs/program/parity/writer-command-slice.json"),
    ) as Readonly<{ records: readonly Record<string, unknown>[] }>;
    const umbrella = manifest.records.find(
      /** Finds the compatibility umbrella. @param record - Candidate manifest record. @returns Whether this is CAP-0130. */ (
        record,
      ) => record.id === "LO-WRITER-0130",
    );
    expect(umbrella).toMatchObject({
      local: {
        tests: expect.arrayContaining([
          {
            marker: "pinned LibreOffice ODT feature fixtures",
            path: "scripts/libreoffice-inventory/odt-upstream-fixtures.test.ts",
          },
        ]),
      },
      gaps: expect.arrayContaining([expect.stringContaining("ZIP")]),
      behaviorParity: false,
      contractParity: false,
      defaultParity: false,
      implemented: true,
      maturity: "implemented",
      verified: false,
    });
  });
});

/** Shares immutable evidence bytes while each case runs the complete CLI validation. */
const fixtureSource = new Map<string, Promise<string>>();

/** Reads each fixture path once across acceptance cases. @param file - Repository-relative evidence path. @returns Fixture text. */
function readFixtureSource(file: string): Promise<string> {
  let source = fixtureSource.get(file);
  if (source === undefined) {
    source = readUtf8File(file);
    fixtureSource.set(file, source);
  }
  return source;
}

/** Creates an upstream marker fixture and reader for one CLI acceptance case. @returns Runtime declaration and evidence reader. */
async function ownedEvidence() {
  const [writerMapping, runtimeInventory] = await Promise.all([
    readFixtureSource("docs/program/parity/writer-command-slice.json"),
    readFixtureSource("docs/program/parity/runtime-inventory.json"),
  ]);
  const evidence = createMarkerEvidenceFixture(JSON.parse(writerMapping));
  const runtimeDeclaration = JSON.parse(runtimeInventory);
  expect(runtimeDeclaration.placeholderSuites).not.toContain("calc");
  /** Reads local project files and supplies owned upstream marker text. @param file - Requested evidence path. @returns Local source or synthetic marker contents. */
  async function readOwnedEvidence(file: string): Promise<string> {
    if (file.startsWith("fixture-upstream/")) {
      const text = evidence.get(file.slice("fixture-upstream/".length));
      if (text === undefined) throw new Error(`Undeclared fixture evidence: ${file}`);
      return text;
    }
    return readFixtureSource(file);
  }
  return { runtimeDeclaration, readOwnedEvidence };
}

/**
 * Expects an invalid CLI argument sequence to throw a strict usage error.
 *
 * @param argumentsList - Invalid candidate command arguments.
 * @returns Nothing; the expectation records the parser failure.
 */
function expectInvalidOptions(argumentsList: readonly string[]): void {
  expect(
    /**
     * Parses invalid command arguments under the expected failure assertion.
     *
     * @returns A parsing result that never returns for invalid arguments.
     */
    function parseInvalidOptions(): unknown {
      return parseParityMappingCliOptions(argumentsList);
    },
  ).toThrowError();
}
