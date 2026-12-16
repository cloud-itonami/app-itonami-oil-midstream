import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "JSON-LD descriptor declaring what the midstream actor names itself, what it requires, and which pipeline segments it covers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorId: str(),
    manifestDigest: str(),
    manifestSizeBytes: int(),
    snapshotTimestamp: ts(),
    isCurrent: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDidDocument = defineObject({
  apiName: "DidDocument",
  displayName: "DID Document",
  pluralDisplayName: "DID Documents",
  description: "Decentralized Identifier document published at .well-known/did.json for actor identity resolution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didValue: str(),
    verificationMethodCount: int(),
    documentDigest: str(),
    registeredTimestamp: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestationRecord = defineObject({
  apiName: "AttestationRecord",
  displayName: "Attestation Record",
  pluralDisplayName: "Attestation Records",
  description: "One of the seven required attestations that must be present before any gate decision permits effects.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationType: str(),
    issuerDid: str(),
    issuedTimestamp: ts(),
    expiresTimestamp: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGateDecision = defineObject({
  apiName: "GateDecision",
  displayName: "Gate Decision",
  pluralDisplayName: "Gate Decisions",
  description: "Outcome of the murakumo deny-by-default gate — permits or blocks effects based on attestation completeness.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    attestationCount: int(),
    requiredCount: int(),
    evaluationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCellPlan = defineObject({
  apiName: "CellPlan",
  displayName: "Cell Plan",
  pluralDisplayName: "Cell Plans",
  description: "A declarative plan describing what would be written if effects were permitted — not an executor, only a plan.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planDigest: str(),
    operationCount: int(),
    generatedTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelineSegment = defineObject({
  apiName: "PipelineSegment",
  displayName: "Pipeline Segment",
  pluralDisplayName: "Pipeline Segments",
  description: "Declaration of a midstream pipeline segment (trunk pipeline, storage terminal, or inter-terminal flow) covered by this actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    segmentType: str(),
    capacityBblPerDay: dbl(),
    coverageLevel: str(),
    declaredTimestamp: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorManifestHasDidDocument = defineLink({
  apiName: "actorManifestHasDidDocument",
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
      apiName: "manifestRecord",
      displayName: "manifestRecord",
      pluralDisplayName: "manifestRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDidDocumentIssuedAttestation = defineLink({
  apiName: "didDocumentIssuedAttestation",
  one: {
    object: objDidDocument,
    metadata: {
      apiName: "attestationRecords",
      displayName: "attestationRecords",
      pluralDisplayName: "attestationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestationRecord,
    metadata: {
      apiName: "issuerDocument",
      displayName: "issuerDocument",
      pluralDisplayName: "issuerDocument",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGateDecisionEvaluatedAttestations = defineLink({
  apiName: "gateDecisionEvaluatedAttestations",
  one: {
    object: objGateDecision,
    metadata: {
      apiName: "evaluatedAttestations",
      displayName: "evaluatedAttestations",
      pluralDisplayName: "evaluatedAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestationRecord,
    metadata: {
      apiName: "decisionRecord",
      displayName: "decisionRecord",
      pluralDisplayName: "decisionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellPlanGeneratedFromManifest = defineLink({
  apiName: "cellPlanGeneratedFromManifest",
  one: {
    object: objCellPlan,
    metadata: {
      apiName: "sourceManifests",
      displayName: "sourceManifests",
      pluralDisplayName: "sourceManifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifest,
    metadata: {
      apiName: "planRecord",
      displayName: "planRecord",
      pluralDisplayName: "planRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorManifestDeclaresSegment = defineLink({
  apiName: "actorManifestDeclaresSegment",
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
      apiName: "manifestRecord",
      displayName: "manifestRecord",
      pluralDisplayName: "manifestRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "oilMidstreamGovernanceToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "oilMidstreamGovernanceGovernedRecords",
      displayName: "oilMidstreamGovernanceGovernedRecords",
      pluralDisplayName: "oilMidstreamGovernanceGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifest,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "oilMidstreamGovernanceToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "oilMidstreamGovernanceDomainItems",
      displayName: "oilMidstreamGovernanceDomainItems",
      pluralDisplayName: "oilMidstreamGovernanceDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifest,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterDidDocument = defineCreateObjectAction({
  objectType: objDidDocument,
  apiName: "register-did-document",
  displayName: "Register DID Document",
  description: "Registers a new DID document in the ontology from the .well-known/did.json artifact.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didValue: reqStr(),
    verificationMethodCount: reqInt(),
    documentDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSnapshotManifest = defineCreateObjectAction({
  objectType: objActorManifest,
  apiName: "snapshot-manifest",
  displayName: "Snapshot Actor Manifest",
  description: "Captures a point-in-time snapshot of the actor-manifest.jsonld descriptor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorId: reqStr(),
    manifestDigest: reqStr(),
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
  description: "Cryptographically verifies a single attestation record and updates its isVerified flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationType: reqStr(),
    issuerDid: reqStr(),
    issuedTimestamp: reqTs(),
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
  description: "Runs the murakumo deny-by-default gate logic and produces a GateDecision record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    attestationCount: reqInt(),
    requiredCount: reqInt(),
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
  description: "Produces a declarative cell plan describing what would be written if effects were permitted.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planDigest: reqStr(),
    operationCount: reqInt(),
    generatedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
