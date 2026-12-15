export const REPO_FULL_NAME = "cloud-itonami/app-itonami-oil-midstream" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-oil-midstream-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.oilmidstreamactordeclaration" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOilMidstream" as const;
export const ONTOLOGY_DISPLAY_NAME = "Oil Midstream Actor Declaration Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the oil-midstream actor's self-declaration, attestation gate, and pipeline segment coverage — a descriptor-only domain with no live pipeline data." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/oil-midstream-actor-declaration-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorManifest": "manifestId",
  "AttestationRecord": "attestationId",
  "PipelineSegment": "segmentId",
  "GateDecision": "decisionId",
  "CellPlan": "planId",
  "DidDocument": "didId"
} as const;
export const ACTION_BINDINGS = {
  "snapshot-manifest": {
    "objectType": "ActorManifest",
    "primaryKey": "manifestId"
  },
  "verify-attestation": {
    "objectType": "AttestationRecord",
    "primaryKey": "attestationId"
  },
  "evaluate-gate": {
    "objectType": "GateDecision",
    "primaryKey": "decisionId"
  },
  "generate-cell-plan": {
    "objectType": "CellPlan",
    "primaryKey": "planId"
  },
  "register-did-document": {
    "objectType": "DidDocument",
    "primaryKey": "didId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
