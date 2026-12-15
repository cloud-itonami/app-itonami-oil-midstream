import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerDidDocument {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    didDocumentSizeBytes: {
      displayName: 'DidDocumentSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    didId: {
      displayName: 'DidId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isDnsResolvable: {
      displayName: 'IsDnsResolvable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    manifestId: {
      displayName: 'ManifestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    publishedAt: {
      displayName: 'PublishedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    verificationMethodCount: {
      displayName: 'VerificationMethodCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Register or update the DID document associated with this actor's identity.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly didDocumentSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly didId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDnsResolvable: ActionParam.PrimitiveType<'boolean'>;

    readonly manifestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly publishedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationMethodCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register or update the DID document associated with this actor's identity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerDidDocument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerDidDocument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register or update the DID document associated with this actor's identity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} didDocumentSizeBytes
 * @param {ActionParam.PrimitiveType<"string">} didId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isDnsResolvable
 * @param {ActionParam.PrimitiveType<"string">} [manifestId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [publishedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} verificationMethodCount
 */
export interface registerDidDocument extends ActionDefinition<registerDidDocument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerDidDocument';
    description: "Register or update the DID document associated with this actor's identity.";
    displayName: 'Register DID Document';
    modifiedEntities: {
      DidDocument: {
        created: true;
        modified: false;
      };
    };
    parameters: registerDidDocument.ParamsDefinition;
    rid: 'ri.action.register-did-document';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-did-document';

    signatures: registerDidDocument.Signatures;
  };
  apiName: 'registerDidDocument';
  type: 'action';
  unsanitizedApiName: 'register-did-document';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerDidDocument: registerDidDocument = {
  apiName: 'registerDidDocument',
  type: 'action',
  unsanitizedApiName: 'register-did-document',
  osdkMetadata: $osdkMetadata,
};
