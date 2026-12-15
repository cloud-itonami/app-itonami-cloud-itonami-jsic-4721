import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueGovernorVerdict {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    concentrationLimitBreached: {
      displayName: 'ConcentrationLimitBreached';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decision: {
      displayName: 'Decision';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evidenceHash: {
      displayName: 'EvidenceHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    policyRule: {
      displayName: 'PolicyRule';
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
    verdictId: {
      displayName: 'VerdictId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verdictTimestamp: {
      displayName: 'VerdictTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Records an independent Governor enforcement decision (approve/reject/escalate) against a cold-chain operation, enforcing policy invariants.
   */
  export interface Params {
    readonly concentrationLimitBreached?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decision: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly policyRule: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verdictId: ActionParam.PrimitiveType<'string'>;

    readonly verdictTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records an independent Governor enforcement decision (approve/reject/escalate) against a cold-chain operation, enforcing policy invariants.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueGovernorVerdict.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueGovernorVerdict.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records an independent Governor enforcement decision (approve/reject/escalate) against a cold-chain operation, enforcing policy invariants.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [concentrationLimitBreached]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decision
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} [evidenceHash]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} policyRule
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verdictId
 * @param {ActionParam.PrimitiveType<"timestamp">} [verdictTimestamp]
 */
export interface issueGovernorVerdict extends ActionDefinition<issueGovernorVerdict.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueGovernorVerdict';
    description: 'Records an independent Governor enforcement decision (approve/reject/escalate) against a cold-chain operation, enforcing policy invariants.';
    displayName: 'Issue Governor Verdict';
    modifiedEntities: {
      GovernorVerdict: {
        created: true;
        modified: false;
      };
    };
    parameters: issueGovernorVerdict.ParamsDefinition;
    rid: 'ri.action.issue-governor-verdict';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-governor-verdict';

    signatures: issueGovernorVerdict.Signatures;
  };
  apiName: 'issueGovernorVerdict';
  type: 'action';
  unsanitizedApiName: 'issue-governor-verdict';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueGovernorVerdict: issueGovernorVerdict = {
  apiName: 'issueGovernorVerdict',
  type: 'action',
  unsanitizedApiName: 'issue-governor-verdict',
  osdkMetadata: $osdkMetadata,
};
