import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { InboundReceipt } from './InboundReceipt.js';
import type { OutboundDispatch } from './OutboundDispatch.js';
import type { GovernorVerdict } from './GovernorVerdict.js';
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

export namespace ColdChainCustody {
  export type PropertyKeys =
    | 'createdAt'
    | 'currentTemperature'
    | 'custodyId'
    | 'custodyPhase'
    | 'egressPermitted'
    | 'entityId'
    | 'excursionFlag'
    | 'executionMode'
    | 'governanceStatus'
    | 'measurementTimestamp'
    | 'sensorId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly dispatchOrders: OutboundDispatch.ObjectSet;
    readonly governingVerdict: $SingleLinkAccessor<GovernorVerdict>;
    readonly inboundReceipt: $SingleLinkAccessor<InboundReceipt>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrentTemperature'
     */
    readonly currentTemperature: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CustodyId'
     */
    readonly custodyId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CustodyPhase'
     */
    readonly custodyPhase: $PropType['string'] | undefined;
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
     *   display name: 'ExcursionFlag'
     */
    readonly excursionFlag: $PropType['boolean'] | undefined;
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
     *   display name: 'MeasurementTimestamp'
     */
    readonly measurementTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SensorId'
     */
    readonly sensorId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ColdChainCustody, ColdChainCustody.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ColdChainCustody.Props = keyof ColdChainCustody.Props,
  > = $Osdk.Instance<ColdChainCustody, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ColdChainCustody.Props = keyof ColdChainCustody.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ColdChainCustody extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ColdChainCustody';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ColdChainCustody.ObjectSet;
    props: ColdChainCustody.Props;
    linksType: ColdChainCustody.Links;
    strictProps: ColdChainCustody.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ColdChainCustody';
    description: 'Append-only custody ledger entry tracking the continuous temperature and handling state of goods within the cold-chain from receipt to dispatch.';
    displayName: 'Cold-Chain Custody Record';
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
      dispatchOrders: $ObjectMetadata.Link<OutboundDispatch, true>;
      governingVerdict: $ObjectMetadata.Link<GovernorVerdict, false>;
      inboundReceipt: $ObjectMetadata.Link<InboundReceipt, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrentTemperature'
       */
      currentTemperature: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CustodyId'
       */
      custodyId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CustodyPhase'
       */
      custodyPhase: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExcursionFlag'
       */
      excursionFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'MeasurementTimestamp'
       */
      measurementTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SensorId'
       */
      sensorId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ColdChainCustody';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ColdChainCustody = {
  type: 'object',
  apiName: 'ColdChainCustody',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ColdChainCustody',
  },
} satisfies ColdChainCustody & { internalDoNotUseMetadata: { rid: string } } as ColdChainCustody;
