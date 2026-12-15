import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace snapshotManifest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorName: {
      displayName: 'ActorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isExecutor: {
      displayName: 'IsExecutor';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastSnapshotTimestamp: {
      displayName: 'LastSnapshotTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    manifestSizeBytes: {
      displayName: 'ManifestSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    segmentDeclaration: {
      displayName: 'SegmentDeclaration';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Capture a new snapshot of the actor-manifest.jsonld descriptor for version tracking.
   */
  export interface Params {
    readonly actorName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isExecutor?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastSnapshotTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly manifestId: ActionParam.PrimitiveType<'string'>;

    readonly manifestSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly segmentDeclaration: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Capture a new snapshot of the actor-manifest.jsonld descriptor for version tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: snapshotManifest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<snapshotManifest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Capture a new snapshot of the actor-manifest.jsonld descriptor for version tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isExecutor]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSnapshotTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} manifestId
 * @param {ActionParam.PrimitiveType<"integer">} manifestSizeBytes
 * @param {ActionParam.PrimitiveType<"string">} segmentDeclaration
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface snapshotManifest extends ActionDefinition<snapshotManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'snapshotManifest';
    description: 'Capture a new snapshot of the actor-manifest.jsonld descriptor for version tracking.';
    displayName: 'Snapshot Manifest';
    modifiedEntities: {
      ActorManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: snapshotManifest.ParamsDefinition;
    rid: 'ri.action.snapshot-manifest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'snapshot-manifest';

    signatures: snapshotManifest.Signatures;
  };
  apiName: 'snapshotManifest';
  type: 'action';
  unsanitizedApiName: 'snapshot-manifest';
  osdkMetadata: typeof $osdkMetadata;
}

export const snapshotManifest: snapshotManifest = {
  apiName: 'snapshotManifest',
  type: 'action',
  unsanitizedApiName: 'snapshot-manifest',
  osdkMetadata: $osdkMetadata,
};
