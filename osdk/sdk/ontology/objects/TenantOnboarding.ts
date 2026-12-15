import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { WarehouseCapacityAllocation } from './WarehouseCapacityAllocation.js';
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

export namespace TenantOnboarding {
  export type PropertyKeys =
    | 'complianceStatus'
    | 'contractTier'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'jsicCode'
    | 'onboardingDate'
    | 'tenantName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly capacityAllocations: WarehouseCapacityAllocation.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ComplianceStatus'
     */
    readonly complianceStatus: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ContractTier'
     */
    readonly contractTier: $PropType['string'] | undefined;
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
     *   display name: 'JsicCode'
     */
    readonly jsicCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OnboardingDate'
     */
    readonly onboardingDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TenantName'
     */
    readonly tenantName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<TenantOnboarding, TenantOnboarding.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TenantOnboarding.Props = keyof TenantOnboarding.Props,
  > = $Osdk.Instance<TenantOnboarding, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TenantOnboarding.Props = keyof TenantOnboarding.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TenantOnboarding extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TenantOnboarding';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TenantOnboarding.ObjectSet;
    props: TenantOnboarding.Props;
    linksType: TenantOnboarding.Links;
    strictProps: TenantOnboarding.StrictProps;
    requiredProps: 'entityId';
    apiName: 'TenantOnboarding';
    description: 'Represents a registered tenant (food producer, distributor, or 3PL partner) that has completed onboarding into the refrigerated warehousing platform under JSIC 4721 classification.';
    displayName: 'Tenant Onboarding Record';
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
      capacityAllocations: $ObjectMetadata.Link<WarehouseCapacityAllocation, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ComplianceStatus'
       */
      complianceStatus: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ContractTier'
       */
      contractTier: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'JsicCode'
       */
      jsicCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OnboardingDate'
       */
      onboardingDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenantName'
       */
      tenantName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.TenantOnboarding';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const TenantOnboarding = {
  type: 'object',
  apiName: 'TenantOnboarding',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TenantOnboarding',
  },
} satisfies TenantOnboarding & { internalDoNotUseMetadata: { rid: string } } as TenantOnboarding;
