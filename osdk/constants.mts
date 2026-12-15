export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8211" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-821-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.officeadminservices" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8211" as const;
export const ONTOLOGY_DISPLAY_NAME = "Combined Office Administrative Service Activities" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8211 combined office administrative service activities covering task processing, staffing coordination, supply ordering, and confidentiality governance." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/office-admin-services-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "AdministrativeTask": "entityId",
  "StaffAssignment": "entityId",
  "SupplyOrder": "entityId",
  "ConfidentialityFlag": "entityId",
  "ProcessingPhase": "entityId",
  "OperatorConsole": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "log-task-completion": {
    "objectType": "AdministrativeTask",
    "primaryKey": "entityId"
  },
  "assign-staff-to-task": {
    "objectType": "StaffAssignment",
    "primaryKey": "entityId"
  },
  "raise-confidentiality-flag": {
    "objectType": "ConfidentialityFlag",
    "primaryKey": "entityId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "render-operator-console": {
    "objectType": "OperatorConsole",
    "primaryKey": "entityId"
  },
  "advance-processing-phase": {
    "objectType": "ProcessingPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
