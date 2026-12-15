import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-oil-midstream under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "The JSON-LD descriptor that declares what the oil-midstream actor is, what it requires, and which pipeline segments it covers.",
  primaryKeyPropertyApiName: "manifestId",
  titlePropertyApiName: "manifestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    manifestId: str(),
    actorName: str(),
    segmentDeclaration: str(),
    manifestSizeBytes: int(),
    lastSnapshotTimestamp: ts(),
    isExecutor: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestationRecord = defineObject({
  apiName: "AttestationRecord",
  displayName: "Attestation Record",
  pluralDisplayName: "Attestation Records",
  description: "A single attestation that must be present for the deny-by-default gate to allow any effect emission.",
  primaryKeyPropertyApiName: "attestationId",
  titlePropertyApiName: "attestationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    attestationId: str(),
    attestationType: str(),
    issuerDid: str(),
    issuedAt: ts(),
    isVerified: bool(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelineSegment = defineObject({
  apiName: "PipelineSegment",
  displayName: "Pipeline Segment",
  pluralDisplayName: "Pipeline Segments",
  description: "A named segment of the oil supply chain (upstream, midstream, refining, trading, shipping, distribution) that an actor may declare coverage for.",
  primaryKeyPropertyApiName: "segmentId",
  titlePropertyApiName: "segmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    segmentId: str(),
    segmentName: str(),
    segmentOrder: int(),
    hasLiveData: bool(),
    coverageActorName: str(),
    manifestId: str(),
    didId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGateDecision = defineObject({
  apiName: "GateDecision",
  displayName: "Gate Decision",
  pluralDisplayName: "Gate Decisions",
  description: "The outcome of the murakumo.kotoba deny-by-default gate — whether all required attestations are present and effects may be emitted.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    requiredAttestationCount: int(),
    presentAttestationCount: int(),
    gatePassed: bool(),
    evaluatedAt: ts(),
    effectCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCellPlan = defineObject({
  apiName: "CellPlan",
  displayName: "Cell Plan",
  pluralDisplayName: "Cell Plans",
  description: "The plan returned by cell-plan describing what would be written and where — a plan, not an execution.",
  primaryKeyPropertyApiName: "planId",
  titlePropertyApiName: "planId",
  implementsInterfaces: interfaceMapping,
  properties: {
    planId: str(),
    targetNamespace: str(),
    plannedEffectCount: int(),
    isExecuted: bool(),
    generatedAt: ts(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDidDocument = defineObject({
  apiName: "DidDocument",
  displayName: "DID Document",
  pluralDisplayName: "DID Documents",
  description: "The Decentralized Identifier document published at .well-known/did.json for this actor.",
  primaryKeyPropertyApiName: "didId",
  titlePropertyApiName: "didId",
  implementsInterfaces: interfaceMapping,
  properties: {
    didId: str(),
    didDocumentSizeBytes: int(),
    isDnsResolvable: bool(),
    verificationMethodCount: int(),
    publishedAt: ts(),
    manifestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDeclaresSegment = defineLink({
  apiName: "declaresSegment",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "declaredSegments",
      displayName: "declaredSegments",
      pluralDisplayName: "declaredSegments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipelineSegment,
    metadata: {
      apiName: "declaringManifest",
      displayName: "declaringManifest",
      pluralDisplayName: "declaringManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const linkRequiresAttestation = defineLink({
  apiName: "requiresAttestation",
  one: {
    object: objGateDecision,
    metadata: {
      apiName: "requiredAttestations",
      displayName: "requiredAttestations",
      pluralDisplayName: "requiredAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestationRecord,
    metadata: {
      apiName: "requiredByDecision",
      displayName: "requiredByDecision",
      pluralDisplayName: "requiredByDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkGatesCellPlan = defineLink({
  apiName: "gatesCellPlan",
  one: {
    object: objGateDecision,
    metadata: {
      apiName: "gatedPlans",
      displayName: "gatedPlans",
      pluralDisplayName: "gatedPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellPlan,
    metadata: {
      apiName: "gatingDecision",
      displayName: "gatingDecision",
      pluralDisplayName: "gatingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkIdentifiesActor = defineLink({
  apiName: "identifiesActor",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "didDocuments",
      displayName: "didDocuments",
      pluralDisplayName: "didDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDidDocument,
    metadata: {
      apiName: "identifiedBy",
      displayName: "identifiedBy",
      pluralDisplayName: "identifiedBy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const linkCoversSegment = defineLink({
  apiName: "coversSegment",
  one: {
    object: objDidDocument,
    metadata: {
      apiName: "coveredSegments",
      displayName: "coveredSegments",
      pluralDisplayName: "coveredSegments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipelineSegment,
    metadata: {
      apiName: "coveredBy",
      displayName: "coveredBy",
      pluralDisplayName: "coveredBy",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "didId",
});

export const actionSnapshotManifest = defineCreateObjectAction({
  objectType: objActorManifest,
  apiName: "snapshot-manifest",
  displayName: "Snapshot Manifest",
  description: "Capture a new snapshot of the actor-manifest.jsonld descriptor for version tracking.",
  status: "active",
  parameterConfiguration: {
    manifestId: reqStr(),
    actorName: reqStr(),
    segmentDeclaration: reqStr(),
    manifestSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyAttestation = defineCreateObjectAction({
  objectType: objAttestationRecord,
  apiName: "verify-attestation",
  displayName: "Verify Attestation",
  description: "Cryptographically verify a single attestation record and update its verified status.",
  status: "active",
  parameterConfiguration: {
    attestationId: reqStr(),
    attestationType: reqStr(),
    issuerDid: reqStr(),
    issuedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateGate = defineCreateObjectAction({
  objectType: objGateDecision,
  apiName: "evaluate-gate",
  displayName: "Evaluate Gate",
  description: "Run the deny-by-default gate check: count present attestations against the required 7 and record the decision.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    requiredAttestationCount: reqInt(),
    presentAttestationCount: reqInt(),
    gatePassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateCellPlan = defineCreateObjectAction({
  objectType: objCellPlan,
  apiName: "generate-cell-plan",
  displayName: "Generate Cell Plan",
  description: "Produce a cell-plan describing what would be written and where, without executing any writes.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    targetNamespace: reqStr(),
    plannedEffectCount: reqInt(),
    isExecuted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterDidDocument = defineCreateObjectAction({
  objectType: objDidDocument,
  apiName: "register-did-document",
  displayName: "Register DID Document",
  description: "Register or update the DID document associated with this actor's identity.",
  status: "active",
  parameterConfiguration: {
    didId: reqStr(),
    didDocumentSizeBytes: reqInt(),
    isDnsResolvable: reqBool(),
    verificationMethodCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
