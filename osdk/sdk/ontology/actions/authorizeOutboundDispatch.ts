import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace authorizeOutboundDispatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    carrierName: {
      displayName: 'CarrierName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationFacility: {
      displayName: 'DestinationFacility';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchOrderId: {
      displayName: 'DispatchOrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchTimestamp: {
      displayName: 'DispatchTimestamp';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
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
    stagingReady: {
      displayName: 'StagingReady';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    totalPallets: {
      displayName: 'TotalPallets';
      multiplicity: false;
      nullable: true;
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
   * Creates and authorizes an outbound dispatch order after verifying staging readiness and custody compliance.
   */
  export interface Params {
    readonly carrierName?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationFacility: ActionParam.PrimitiveType<'string'>;

    readonly dispatchOrderId: ActionParam.PrimitiveType<'string'>;

    readonly dispatchTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly stagingReady?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly totalPallets?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates and authorizes an outbound dispatch order after verifying staging readiness and custody compliance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: authorizeOutboundDispatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<authorizeOutboundDispatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates and authorizes an outbound dispatch order after verifying staging readiness and custody compliance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [carrierName]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationFacility
 * @param {ActionParam.PrimitiveType<"string">} dispatchOrderId
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [stagingReady]
 * @param {ActionParam.PrimitiveType<"integer">} [totalPallets]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authorizeOutboundDispatch extends ActionDefinition<authorizeOutboundDispatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authorizeOutboundDispatch';
    description: 'Creates and authorizes an outbound dispatch order after verifying staging readiness and custody compliance.';
    displayName: 'Authorize Outbound Dispatch';
    modifiedEntities: {
      OutboundDispatch: {
        created: true;
        modified: false;
      };
    };
    parameters: authorizeOutboundDispatch.ParamsDefinition;
    rid: 'ri.action.authorize-outbound-dispatch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'authorize-outbound-dispatch';

    signatures: authorizeOutboundDispatch.Signatures;
  };
  apiName: 'authorizeOutboundDispatch';
  type: 'action';
  unsanitizedApiName: 'authorize-outbound-dispatch';
  osdkMetadata: typeof $osdkMetadata;
}

export const authorizeOutboundDispatch: authorizeOutboundDispatch = {
  apiName: 'authorizeOutboundDispatch',
  type: 'action',
  unsanitizedApiName: 'authorize-outbound-dispatch',
  osdkMetadata: $osdkMetadata,
};
