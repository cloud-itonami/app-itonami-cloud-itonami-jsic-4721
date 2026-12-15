import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerTenantOnboarding {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceStatus: {
      displayName: 'ComplianceStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    contractTier: {
      displayName: 'ContractTier';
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
    jsicCode: {
      displayName: 'JsicCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    onboardingDate: {
      displayName: 'OnboardingDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    tenantName: {
      displayName: 'TenantName';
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
  };

  /**
   * Creates a new tenant onboarding record, validates JSIC classification, and initiates compliance verification workflow.
   */
  export interface Params {
    readonly complianceStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly contractTier?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jsicCode: ActionParam.PrimitiveType<'string'>;

    readonly onboardingDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly tenantName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new tenant onboarding record, validates JSIC classification, and initiates compliance verification workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerTenantOnboarding.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerTenantOnboarding.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new tenant onboarding record, validates JSIC classification, and initiates compliance verification workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [complianceStatus]
 * @param {ActionParam.PrimitiveType<"string">} [contractTier]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jsicCode
 * @param {ActionParam.PrimitiveType<"timestamp">} onboardingDate
 * @param {ActionParam.PrimitiveType<"string">} tenantName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerTenantOnboarding extends ActionDefinition<registerTenantOnboarding.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerTenantOnboarding';
    description: 'Creates a new tenant onboarding record, validates JSIC classification, and initiates compliance verification workflow.';
    displayName: 'Register Tenant Onboarding';
    modifiedEntities: {
      TenantOnboarding: {
        created: true;
        modified: false;
      };
    };
    parameters: registerTenantOnboarding.ParamsDefinition;
    rid: 'ri.action.register-tenant-onboarding';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-tenant-onboarding';

    signatures: registerTenantOnboarding.Signatures;
  };
  apiName: 'registerTenantOnboarding';
  type: 'action';
  unsanitizedApiName: 'register-tenant-onboarding';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerTenantOnboarding: registerTenantOnboarding = {
  apiName: 'registerTenantOnboarding',
  type: 'action',
  unsanitizedApiName: 'register-tenant-onboarding',
  osdkMetadata: $osdkMetadata,
};
