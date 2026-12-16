export const REPO_FULL_NAME = "cloud-itonami/app-itonami-oil-midstream" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-oil-midstream-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.oilmidstreamgovernance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOilMidstream" as const;
export const ONTOLOGY_DISPLAY_NAME = "Oil Midstream Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the oil-midstream actor descriptor, attestation gate, and pipeline segment declarations — covering actor identity, DID resolution, cell-plan generation, and deny-by-default gate" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "oilMidstreamGovernanceToRepositoryAnchor",
    "fromObject": "ActorManifest",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "oilMidstreamGovernanceToCanonicalParent",
    "fromObject": "ActorManifest",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/oil-midstream-governance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorManifest": "entityId",
  "DidDocument": "entityId",
  "AttestationRecord": "entityId",
  "GateDecision": "entityId",
  "CellPlan": "entityId",
  "PipelineSegment": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-did-document": {
    "objectType": "DidDocument",
    "primaryKey": "entityId"
  },
  "snapshot-manifest": {
    "objectType": "ActorManifest",
    "primaryKey": "entityId"
  },
  "verify-attestation": {
    "objectType": "AttestationRecord",
    "primaryKey": "entityId"
  },
  "evaluate-gate": {
    "objectType": "GateDecision",
    "primaryKey": "entityId"
  },
  "generate-cell-plan": {
    "objectType": "CellPlan",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
