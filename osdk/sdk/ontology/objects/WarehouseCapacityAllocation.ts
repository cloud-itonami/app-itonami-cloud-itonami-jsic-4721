import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TenantOnboarding } from './TenantOnboarding.js';
import type { InboundReceipt } from './InboundReceipt.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace WarehouseCapacityAllocation {
  export type PropertyKeys =
    | 'allocationId'
    | 'allocationStart'
    | 'coldZoneId'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'palletPositions'
    | 'temperatureRangeMax'
    | 'temperatureRangeMin'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly inboundReceipts: InboundReceipt.ObjectSet;
    readonly tenant: $SingleLinkAccessor<TenantOnboarding>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllocationId'
     */
    readonly allocationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AllocationStart'
     */
    readonly allocationStart: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ColdZoneId'
     */
    readonly coldZoneId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PalletPositions'
     */
    readonly palletPositions: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TemperatureRangeMax'
     */
    readonly temperatureRangeMax: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TemperatureRangeMin'
     */
    readonly temperatureRangeMin: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WarehouseCapacityAllocation, WarehouseCapacityAllocation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WarehouseCapacityAllocation.Props = keyof WarehouseCapacityAllocation.Props,
  > = $Osdk.Instance<WarehouseCapacityAllocation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WarehouseCapacityAllocation.Props = keyof WarehouseCapacityAllocation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WarehouseCapacityAllocation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WarehouseCapacityAllocation';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WarehouseCapacityAllocation.ObjectSet;
    props: WarehouseCapacityAllocation.Props;
    linksType: WarehouseCapacityAllocation.Links;
    strictProps: WarehouseCapacityAllocation.StrictProps;
    requiredProps: 'entityId';
    apiName: 'WarehouseCapacityAllocation';
    description: 'Tracks the allocation of refrigerated warehouse space (pallet positions, cold zones) to a specific tenant for a defined period.';
    displayName: 'Warehouse Capacity Allocation';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      inboundReceipts: $ObjectMetadata.Link<InboundReceipt, true>;
      tenant: $ObjectMetadata.Link<TenantOnboarding, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllocationId'
       */
      allocationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AllocationStart'
       */
      allocationStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ColdZoneId'
       */
      coldZoneId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PalletPositions'
       */
      palletPositions: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TemperatureRangeMax'
       */
      temperatureRangeMax: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TemperatureRangeMin'
       */
      temperatureRangeMin: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.WarehouseCapacityAllocation';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const WarehouseCapacityAllocation = {
  type: 'object',
  apiName: 'WarehouseCapacityAllocation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WarehouseCapacityAllocation',
  },
} satisfies WarehouseCapacityAllocation & { internalDoNotUseMetadata: { rid: string } } as WarehouseCapacityAllocation;
