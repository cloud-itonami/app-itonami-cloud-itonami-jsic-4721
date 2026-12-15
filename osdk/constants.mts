export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-jsic-4721" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-jsic-472-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.coldchain3plwarehousing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiJsic4721" as const;
export const ONTOLOGY_DISPLAY_NAME = "Refrigerated Warehousing Cold-Chain Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for autonomous, compliant coordination of refrigerated-warehouse tenant operations spanning onboarding, capacity allocation, inbound receiving, cold-chain custody, and outbound dispatch under" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/coldchain-3pl-warehousing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TenantOnboarding": "entityId",
  "WarehouseCapacityAllocation": "entityId",
  "InboundReceipt": "entityId",
  "ColdChainCustody": "entityId",
  "OutboundDispatch": "entityId",
  "GovernorVerdict": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-tenant-onboarding": {
    "objectType": "TenantOnboarding",
    "primaryKey": "entityId"
  },
  "allocate-warehouse-capacity": {
    "objectType": "WarehouseCapacityAllocation",
    "primaryKey": "entityId"
  },
  "record-inbound-receipt": {
    "objectType": "InboundReceipt",
    "primaryKey": "entityId"
  },
  "log-custody-measurement": {
    "objectType": "ColdChainCustody",
    "primaryKey": "entityId"
  },
  "authorize-outbound-dispatch": {
    "objectType": "OutboundDispatch",
    "primaryKey": "entityId"
  },
  "issue-governor-verdict": {
    "objectType": "GovernorVerdict",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
