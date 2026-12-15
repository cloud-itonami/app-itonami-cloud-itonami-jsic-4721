import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordInboundReceipt {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    arrivalTemperature: {
      displayName: 'ArrivalTemperature';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    complianceVerified: {
      displayName: 'ComplianceVerified';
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
    goodsDescription: {
      displayName: 'GoodsDescription';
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
    quantityPallets: {
      displayName: 'QuantityPallets';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    receiptNumber: {
      displayName: 'ReceiptNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    receiptTimestamp: {
      displayName: 'ReceiptTimestamp';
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
  };

  /**
   * Logs the arrival of goods at the dock, captures temperature at receipt, and triggers compliance verification.
   */
  export interface Params {
    readonly arrivalTemperature: ActionParam.PrimitiveType<'double'>;

    readonly complianceVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly goodsDescription: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly quantityPallets?: ActionParam.PrimitiveType<'integer'> | null;

    readonly receiptNumber: ActionParam.PrimitiveType<'string'>;

    readonly receiptTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs the arrival of goods at the dock, captures temperature at receipt, and triggers compliance verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordInboundReceipt.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordInboundReceipt.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs the arrival of goods at the dock, captures temperature at receipt, and triggers compliance verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} arrivalTemperature
 * @param {ActionParam.PrimitiveType<"boolean">} [complianceVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} goodsDescription
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [quantityPallets]
 * @param {ActionParam.PrimitiveType<"string">} receiptNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [receiptTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordInboundReceipt extends ActionDefinition<recordInboundReceipt.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordInboundReceipt';
    description: 'Logs the arrival of goods at the dock, captures temperature at receipt, and triggers compliance verification.';
    displayName: 'Record Inbound Goods Receipt';
    modifiedEntities: {
      InboundReceipt: {
        created: true;
        modified: false;
      };
    };
    parameters: recordInboundReceipt.ParamsDefinition;
    rid: 'ri.action.record-inbound-receipt';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-inbound-receipt';

    signatures: recordInboundReceipt.Signatures;
  };
  apiName: 'recordInboundReceipt';
  type: 'action';
  unsanitizedApiName: 'record-inbound-receipt';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordInboundReceipt: recordInboundReceipt = {
  apiName: 'recordInboundReceipt',
  type: 'action',
  unsanitizedApiName: 'record-inbound-receipt',
  osdkMetadata: $osdkMetadata,
};
