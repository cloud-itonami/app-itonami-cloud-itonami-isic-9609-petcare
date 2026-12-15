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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9609-petcare under ADR-2608130100 and ADR-0093.",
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

export const objPetCareSession = defineObject({
  apiName: "PetCareSession",
  displayName: "Pet Care Session",
  pluralDisplayName: "Pet Care Sessions",
  description: "A single grooming, boarding, or training engagement for an animal, governed by the pet-care-governor phase machine.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    animalName: str(),
    species: str(),
    serviceType: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    isActive: bool(),
    operatorId: str(),
    registryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCarePhase = defineObject({
  apiName: "CarePhase",
  displayName: "Care Phase",
  pluralDisplayName: "Care Phases",
  description: "A discrete phase in the pet-care-governor state machine (intake, assessment, procedure, review, completion).",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isTerminal: bool(),
    enteredAt: ts(),
    exitedAt: ts(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimalFact = defineObject({
  apiName: "AnimalFact",
  displayName: "Animal Fact",
  pluralDisplayName: "Animal Facts",
  description: "A structured fact about an animal registered in the petcare.facts.kotoba registry for care planning.",
  primaryKeyPropertyApiName: "factId",
  titlePropertyApiName: "factId",
  implementsInterfaces: interfaceMapping,
  properties: {
    factId: str(),
    factCategory: str(),
    factValue: str(),
    isVerified: bool(),
    recordedAt: ts(),
    confidenceScore: dbl(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCareOperator = defineObject({
  apiName: "CareOperator",
  displayName: "Care Operator",
  pluralDisplayName: "Care Operators",
  description: "A human operator authorized to execute and govern pet care sessions through the operator console.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    operatorName: str(),
    certificationLevel: str(),
    isOnDuty: bool(),
    lastActiveAt: ts(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objServiceRegistry = defineObject({
  apiName: "ServiceRegistry",
  displayName: "Service Registry",
  pluralDisplayName: "Service Registrys",
  description: "A registry entry mapping available pet care services to ISIC 9609 sub-classifications and pricing tiers.",
  primaryKeyPropertyApiName: "registryId",
  titlePropertyApiName: "registryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registryId: str(),
    serviceName: str(),
    isicSubclass: str(),
    basePrice: dbl(),
    isActive: bool(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSessionHasPhase = defineLink({
  apiName: "sessionHasPhase",
  one: {
    object: objPetCareSession,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCarePhase,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkSessionInvolvesAnimal = defineLink({
  apiName: "sessionInvolvesAnimal",
  one: {
    object: objPetCareSession,
    metadata: {
      apiName: "facts",
      displayName: "facts",
      pluralDisplayName: "facts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimalFact,
    metadata: {
      apiName: "session",
      displayName: "session",
      pluralDisplayName: "session",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkOperatorManagesSession = defineLink({
  apiName: "operatorManagesSession",
  one: {
    object: objCareOperator,
    metadata: {
      apiName: "managedSessions",
      displayName: "managedSessions",
      pluralDisplayName: "managedSessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPetCareSession,
    metadata: {
      apiName: "managingOperator",
      displayName: "managingOperator",
      pluralDisplayName: "managingOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkRegistryProvidesService = defineLink({
  apiName: "registryProvidesService",
  one: {
    object: objServiceRegistry,
    metadata: {
      apiName: "sessions",
      displayName: "sessions",
      pluralDisplayName: "sessions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPetCareSession,
    metadata: {
      apiName: "registryEntry",
      displayName: "registryEntry",
      pluralDisplayName: "registryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "registryId",
});

export const linkPhaseAssignedToOperator = defineLink({
  apiName: "phaseAssignedToOperator",
  one: {
    object: objCarePhase,
    metadata: {
      apiName: "assignedPhases",
      displayName: "assignedPhases",
      pluralDisplayName: "assignedPhases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCareOperator,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const actionInitiateCareSession = defineCreateObjectAction({
  objectType: objPetCareSession,
  apiName: "initiate-care-session",
  displayName: "Initiate Care Session",
  description: "Creates a new pet care session and transitions it into the intake phase via the governor.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    animalName: reqStr(),
    species: reqStr(),
    serviceType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCarePhase = defineCreateObjectAction({
  objectType: objCarePhase,
  apiName: "advance-care-phase",
  displayName: "Advance Care Phase",
  description: "Transitions the session to the next phase in the governor state machine, enforcing phase-order invariants.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    isTerminal: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterAnimalFact = defineCreateObjectAction({
  objectType: objAnimalFact,
  apiName: "register-animal-fact",
  displayName: "Register Animal Fact",
  description: "Records a new fact about an animal into the facts registry with optional confidence scoring.",
  status: "active",
  parameterConfiguration: {
    factId: reqStr(),
    factCategory: reqStr(),
    factValue: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyAnimalFact = defineCreateObjectAction({
  objectType: objAnimalFact,
  apiName: "verify-animal-fact",
  displayName: "Verify Animal Fact",
  description: "Marks a previously recorded animal fact as verified by a certified operator.",
  status: "active",
  parameterConfiguration: {
    factId: reqStr(),
    factCategory: reqStr(),
    factValue: reqStr(),
    isVerified: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateServiceRegistry = defineCreateObjectAction({
  objectType: objServiceRegistry,
  apiName: "deactivate-service-registry",
  displayName: "Deactivate Service Registry",
  description: "Sets a service registry entry to inactive, preventing new sessions from referencing it.",
  status: "active",
  parameterConfiguration: {
    registryId: reqStr(),
    serviceName: reqStr(),
    isicSubclass: reqStr(),
    basePrice: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
