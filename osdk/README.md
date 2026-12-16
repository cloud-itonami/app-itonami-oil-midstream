<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-oil-midstream — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-oil-midstream-v1`
- **Display Name**: Oil Midstream Governance Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `oilMidstreamGovernanceToRepositoryAnchor` -> `gov.RepositoryAnchor`, `oilMidstreamGovernanceToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorManifest` (PK: `entityId`) — JSON-LD descriptor declaring what the midstream actor names itself, what it requires, and which pipeline segments it covers.
- `DidDocument` (PK: `entityId`) — Decentralized Identifier document published at .well-known/did.json for actor identity resolution.
- `AttestationRecord` (PK: `entityId`) — One of the seven required attestations that must be present before any gate decision permits effects.
- `GateDecision` (PK: `entityId`) — Outcome of the murakumo deny-by-default gate — permits or blocks effects based on attestation completeness.
- `CellPlan` (PK: `entityId`) — A declarative plan describing what would be written if effects were permitted — not an executor, only a plan.
- `PipelineSegment` (PK: `entityId`) — Declaration of a midstream pipeline segment (trunk pipeline, storage terminal, or inter-terminal flow) covered by this actor.
