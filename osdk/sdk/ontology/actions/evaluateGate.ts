import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateGate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decisionId: {
      displayName: 'DecisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    effectCount: {
      displayName: 'EffectCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    evaluatedAt: {
      displayName: 'EvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gatePassed: {
      displayName: 'GatePassed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    presentAttestationCount: {
      displayName: 'PresentAttestationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    requiredAttestationCount: {
      displayName: 'RequiredAttestationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Run the deny-by-default gate check: count present attestations against the required 7 and record the decision.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decisionId: ActionParam.PrimitiveType<'string'>;

    readonly effectCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gatePassed: ActionParam.PrimitiveType<'boolean'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly presentAttestationCount: ActionParam.PrimitiveType<'integer'>;

    readonly requiredAttestationCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run the deny-by-default gate check: count present attestations against the required 7 and record the decision.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateGate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateGate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run the deny-by-default gate check: count present attestations against the required 7 and record the decision.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decisionId
 * @param {ActionParam.PrimitiveType<"integer">} [effectCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluatedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} gatePassed
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} presentAttestationCount
 * @param {ActionParam.PrimitiveType<"integer">} requiredAttestationCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateGate extends ActionDefinition<evaluateGate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateGate';
    description: 'Run the deny-by-default gate check: count present attestations against the required 7 and record the decision.';
    displayName: 'Evaluate Gate';
    modifiedEntities: {
      GateDecision: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateGate.ParamsDefinition;
    rid: 'ri.action.evaluate-gate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-gate';

    signatures: evaluateGate.Signatures;
  };
  apiName: 'evaluateGate';
  type: 'action';
  unsanitizedApiName: 'evaluate-gate';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateGate: evaluateGate = {
  apiName: 'evaluateGate',
  type: 'action',
  unsanitizedApiName: 'evaluate-gate',
  osdkMetadata: $osdkMetadata,
};
