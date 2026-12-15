import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace allocateWarehouseCapacity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allocationId: {
      displayName: 'AllocationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    allocationStart: {
      displayName: 'AllocationStart';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    coldZoneId: {
      displayName: 'ColdZoneId';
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
    palletPositions: {
      displayName: 'PalletPositions';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    temperatureRangeMax: {
      displayName: 'TemperatureRangeMax';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    temperatureRangeMin: {
      displayName: 'TemperatureRangeMin';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Assigns refrigerated warehouse space (pallet positions in a cold zone) to a tenant, enforcing the capacity-concentration-limit invariant.
   */
  export interface Params {
    readonly allocationId: ActionParam.PrimitiveType<'string'>;

    readonly allocationStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly coldZoneId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly palletPositions: ActionParam.PrimitiveType<'integer'>;

    readonly temperatureRangeMax?: ActionParam.PrimitiveType<'double'> | null;

    readonly temperatureRangeMin?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns refrigerated warehouse space (pallet positions in a cold zone) to a tenant, enforcing the capacity-concentration-limit invariant.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: allocateWarehouseCapacity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<allocateWarehouseCapacity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns refrigerated warehouse space (pallet positions in a cold zone) to a tenant, enforcing the capacity-concentration-limit invariant.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} allocationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [allocationStart]
 * @param {ActionParam.PrimitiveType<"string">} coldZoneId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} palletPositions
 * @param {ActionParam.PrimitiveType<"double">} [temperatureRangeMax]
 * @param {ActionParam.PrimitiveType<"double">} [temperatureRangeMin]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface allocateWarehouseCapacity extends ActionDefinition<allocateWarehouseCapacity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'allocateWarehouseCapacity';
    description: 'Assigns refrigerated warehouse space (pallet positions in a cold zone) to a tenant, enforcing the capacity-concentration-limit invariant.';
    displayName: 'Allocate Warehouse Capacity';
    modifiedEntities: {
      WarehouseCapacityAllocation: {
        created: true;
        modified: false;
      };
    };
    parameters: allocateWarehouseCapacity.ParamsDefinition;
    rid: 'ri.action.allocate-warehouse-capacity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'allocate-warehouse-capacity';

    signatures: allocateWarehouseCapacity.Signatures;
  };
  apiName: 'allocateWarehouseCapacity';
  type: 'action';
  unsanitizedApiName: 'allocate-warehouse-capacity';
  osdkMetadata: typeof $osdkMetadata;
}

export const allocateWarehouseCapacity: allocateWarehouseCapacity = {
  apiName: 'allocateWarehouseCapacity',
  type: 'action',
  unsanitizedApiName: 'allocate-warehouse-capacity',
  osdkMetadata: $osdkMetadata,
};
