import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WarehouseCapacityAllocation } from './WarehouseCapacityAllocation.js';
import type { ColdChainCustody } from './ColdChainCustody.js';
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

export namespace InboundReceipt {
  export type PropertyKeys =
    | 'arrivalTemperature'
    | 'complianceVerified'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'goodsDescription'
    | 'governanceStatus'
    | 'quantityPallets'
    | 'receiptNumber'
    | 'receiptTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly capacityAllocation: $SingleLinkAccessor<WarehouseCapacityAllocation>;
    readonly custodyRecords: ColdChainCustody.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArrivalTemperature'
     */
    readonly arrivalTemperature: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ComplianceVerified'
     */
    readonly complianceVerified: $PropType['boolean'] | undefined;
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
     *   display name: 'GoodsDescription'
     */
    readonly goodsDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuantityPallets'
     */
    readonly quantityPallets: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReceiptNumber'
     */
    readonly receiptNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReceiptTimestamp'
     */
    readonly receiptTimestamp: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<InboundReceipt, InboundReceipt.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InboundReceipt.Props = keyof InboundReceipt.Props,
  > = $Osdk.Instance<InboundReceipt, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InboundReceipt.Props = keyof InboundReceipt.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface InboundReceipt extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'InboundReceipt';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: InboundReceipt.ObjectSet;
    props: InboundReceipt.Props;
    linksType: InboundReceipt.Links;
    strictProps: InboundReceipt.StrictProps;
    requiredProps: 'entityId';
    apiName: 'InboundReceipt';
    description: 'Records the receipt of goods at the refrigerated warehouse dock, including temperature verification and compliance validation.';
    displayName: 'Inbound Goods Receipt';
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
      capacityAllocation: $ObjectMetadata.Link<WarehouseCapacityAllocation, false>;
      custodyRecords: $ObjectMetadata.Link<ColdChainCustody, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArrivalTemperature'
       */
      arrivalTemperature: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ComplianceVerified'
       */
      complianceVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'GoodsDescription'
       */
      goodsDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantityPallets'
       */
      quantityPallets: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReceiptNumber'
       */
      receiptNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReceiptTimestamp'
       */
      receiptTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.InboundReceipt';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const InboundReceipt = {
  type: 'object',
  apiName: 'InboundReceipt',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.InboundReceipt',
  },
} satisfies InboundReceipt & { internalDoNotUseMetadata: { rid: string } } as InboundReceipt;
