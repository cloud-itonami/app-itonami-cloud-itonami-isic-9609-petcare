export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9609-petcare" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-960-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.petcareservices" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9609Petcar" as const;
export const ONTOLOGY_DISPLAY_NAME = "Pet Care Services Ontology" as const;
export const ONTOLOGY_SUMMARY = "ISIC 9609 satellite ontology for pet care services (grooming, boarding, training) with governor-controlled phases, fact registries, and operator console workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/pet-care-services-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PetCareSession": "sessionId",
  "CarePhase": "phaseId",
  "AnimalFact": "factId",
  "CareOperator": "operatorId",
  "ServiceRegistry": "registryId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-care-session": {
    "objectType": "PetCareSession",
    "primaryKey": "sessionId"
  },
  "advance-care-phase": {
    "objectType": "CarePhase",
    "primaryKey": "phaseId"
  },
  "register-animal-fact": {
    "objectType": "AnimalFact",
    "primaryKey": "factId"
  },
  "verify-animal-fact": {
    "objectType": "AnimalFact",
    "primaryKey": "factId"
  },
  "deactivate-service-registry": {
    "objectType": "ServiceRegistry",
    "primaryKey": "registryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
