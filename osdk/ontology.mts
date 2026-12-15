import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-jsic-4721 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objTenantOnboarding = defineObject({
  apiName: "TenantOnboarding",
  displayName: "Tenant Onboarding Record",
  pluralDisplayName: "Tenant Onboarding Records",
  description: "Represents a registered tenant (food producer, distributor, or 3PL partner) that has completed onboarding into the refrigerated warehousing platform under JSIC 4721 classification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tenantName: str(),
    jsicCode: str(),
    onboardingDate: ts(),
    complianceStatus: bool(),
    contractTier: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWarehouseCapacityAllocation = defineObject({
  apiName: "WarehouseCapacityAllocation",
  displayName: "Warehouse Capacity Allocation",
  pluralDisplayName: "Warehouse Capacity Allocations",
  description: "Tracks the allocation of refrigerated warehouse space (pallet positions, cold zones) to a specific tenant for a defined period.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    allocationId: str(),
    coldZoneId: str(),
    palletPositions: int(),
    temperatureRangeMin: dbl(),
    temperatureRangeMax: dbl(),
    allocationStart: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInboundReceipt = defineObject({
  apiName: "InboundReceipt",
  displayName: "Inbound Goods Receipt",
  pluralDisplayName: "Inbound Goods Receipts",
  description: "Records the receipt of goods at the refrigerated warehouse dock, including temperature verification and compliance validation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    receiptNumber: str(),
    goodsDescription: str(),
    arrivalTemperature: dbl(),
    receiptTimestamp: ts(),
    complianceVerified: bool(),
    quantityPallets: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objColdChainCustody = defineObject({
  apiName: "ColdChainCustody",
  displayName: "Cold-Chain Custody Record",
  pluralDisplayName: "Cold-Chain Custody Records",
  description: "Append-only custody ledger entry tracking the continuous temperature and handling state of goods within the cold-chain from receipt to dispatch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    custodyId: str(),
    currentTemperature: dbl(),
    measurementTimestamp: ts(),
    sensorId: str(),
    excursionFlag: bool(),
    custodyPhase: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOutboundDispatch = defineObject({
  apiName: "OutboundDispatch",
  displayName: "Outbound Dispatch Order",
  pluralDisplayName: "Outbound Dispatch Orders",
  description: "Represents an outbound dispatch order for goods leaving the refrigerated warehouse, including staging readiness and dispatch authorization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dispatchOrderId: str(),
    destinationFacility: str(),
    dispatchTimestamp: ts(),
    stagingReady: bool(),
    carrierName: str(),
    totalPallets: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorVerdict = defineObject({
  apiName: "GovernorVerdict",
  displayName: "Governor Enforcement Verdict",
  pluralDisplayName: "Governor Enforcement Verdicts",
  description: "Immutable record of a Governor policy enforcement decision (approve, reject, escalate) applied to a cold-chain operation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verdictId: str(),
    decision: str(),
    policyRule: str(),
    verdictTimestamp: ts(),
    concentrationLimitBreached: bool(),
    evidenceHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTenantCapacityAllocation = defineLink({
  apiName: "tenantCapacityAllocation",
  one: {
    object: objTenantOnboarding,
    metadata: {
      apiName: "capacityAllocations",
      displayName: "capacityAllocations",
      pluralDisplayName: "capacityAllocations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWarehouseCapacityAllocation,
    metadata: {
      apiName: "tenant",
      displayName: "tenant",
      pluralDisplayName: "tenant",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAllocationInboundReceipt = defineLink({
  apiName: "allocationInboundReceipt",
  one: {
    object: objWarehouseCapacityAllocation,
    metadata: {
      apiName: "inboundReceipts",
      displayName: "inboundReceipts",
      pluralDisplayName: "inboundReceipts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInboundReceipt,
    metadata: {
      apiName: "capacityAllocation",
      displayName: "capacityAllocation",
      pluralDisplayName: "capacityAllocation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkInboundCustodyChain = defineLink({
  apiName: "inboundCustodyChain",
  one: {
    object: objInboundReceipt,
    metadata: {
      apiName: "custodyRecords",
      displayName: "custodyRecords",
      pluralDisplayName: "custodyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objColdChainCustody,
    metadata: {
      apiName: "inboundReceipt",
      displayName: "inboundReceipt",
      pluralDisplayName: "inboundReceipt",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCustodyDispatchOrder = defineLink({
  apiName: "custodyDispatchOrder",
  one: {
    object: objColdChainCustody,
    metadata: {
      apiName: "dispatchOrders",
      displayName: "dispatchOrders",
      pluralDisplayName: "dispatchOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOutboundDispatch,
    metadata: {
      apiName: "custodyRecord",
      displayName: "custodyRecord",
      pluralDisplayName: "custodyRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorVerdictTarget = defineLink({
  apiName: "governorVerdictTarget",
  one: {
    object: objGovernorVerdict,
    metadata: {
      apiName: "governedCustodyRecords",
      displayName: "governedCustodyRecords",
      pluralDisplayName: "governedCustodyRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objColdChainCustody,
    metadata: {
      apiName: "governingVerdict",
      displayName: "governingVerdict",
      pluralDisplayName: "governingVerdict",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterTenantOnboarding = defineCreateObjectAction({
  objectType: objTenantOnboarding,
  apiName: "register-tenant-onboarding",
  displayName: "Register Tenant Onboarding",
  description: "Creates a new tenant onboarding record, validates JSIC classification, and initiates compliance verification workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tenantName: reqStr(),
    jsicCode: reqStr(),
    onboardingDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAllocateWarehouseCapacity = defineCreateObjectAction({
  objectType: objWarehouseCapacityAllocation,
  apiName: "allocate-warehouse-capacity",
  displayName: "Allocate Warehouse Capacity",
  description: "Assigns refrigerated warehouse space (pallet positions in a cold zone) to a tenant, enforcing the capacity-concentration-limit invariant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    allocationId: reqStr(),
    coldZoneId: reqStr(),
    palletPositions: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordInboundReceipt = defineCreateObjectAction({
  objectType: objInboundReceipt,
  apiName: "record-inbound-receipt",
  displayName: "Record Inbound Goods Receipt",
  description: "Logs the arrival of goods at the dock, captures temperature at receipt, and triggers compliance verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    receiptNumber: reqStr(),
    goodsDescription: reqStr(),
    arrivalTemperature: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogCustodyMeasurement = defineCreateObjectAction({
  objectType: objColdChainCustody,
  apiName: "log-custody-measurement",
  displayName: "Log Cold-Chain Custody Measurement",
  description: "Appends an immutable temperature measurement to the custody ledger, flagging any excursion from the safe range.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    custodyId: reqStr(),
    currentTemperature: reqDbl(),
    measurementTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthorizeOutboundDispatch = defineCreateObjectAction({
  objectType: objOutboundDispatch,
  apiName: "authorize-outbound-dispatch",
  displayName: "Authorize Outbound Dispatch",
  description: "Creates and authorizes an outbound dispatch order after verifying staging readiness and custody compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dispatchOrderId: reqStr(),
    destinationFacility: reqStr(),
    dispatchTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueGovernorVerdict = defineCreateObjectAction({
  objectType: objGovernorVerdict,
  apiName: "issue-governor-verdict",
  displayName: "Issue Governor Verdict",
  description: "Records an independent Governor enforcement decision (approve/reject/escalate) against a cold-chain operation, enforcing policy invariants.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verdictId: reqStr(),
    decision: reqStr(),
    policyRule: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
