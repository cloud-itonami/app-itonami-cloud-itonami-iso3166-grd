export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-grd" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.grdmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Grd" as const;
export const ONTOLOGY_DISPLAY_NAME = "Grenada Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent public-sector market-entry compliance service covering Grenada ISO 3166-1 GRD procurement registration, tax/business licensing, and regulatory compliance governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/grd-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementRegistration": "entityId",
  "TaxRegistration": "entityId",
  "BusinessLicense": "entityId",
  "ComplianceObligation": "entityId",
  "MarketEntryPhase": "entityId",
  "GovernanceDirective": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "file-procurement-registration": {
    "objectType": "ProcurementRegistration",
    "primaryKey": "entityId"
  },
  "renew-business-license": {
    "objectType": "BusinessLicense",
    "primaryKey": "entityId"
  },
  "fulfill-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  },
  "issue-governance-directive": {
    "objectType": "GovernanceDirective",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
