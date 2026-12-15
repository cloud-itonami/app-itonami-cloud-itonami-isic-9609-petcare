import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateCareSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    animalName: {
      displayName: 'AnimalName';
      multiplicity: false;
      nullable: false;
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registryId: {
      displayName: 'RegistryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scheduledEnd: {
      displayName: 'ScheduledEnd';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    serviceType: {
      displayName: 'ServiceType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    species: {
      displayName: 'Species';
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
   * Creates a new pet care session and transitions it into the intake phase via the governor.
   */
  export interface Params {
    readonly animalName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly registryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scheduledEnd?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scheduledStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly serviceType: ActionParam.PrimitiveType<'string'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly species: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new pet care session and transitions it into the intake phase via the governor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateCareSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateCareSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new pet care session and transitions it into the intake phase via the governor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} animalName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"string">} [registryId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledEnd]
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledStart]
 * @param {ActionParam.PrimitiveType<"string">} serviceType
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"string">} species
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateCareSession extends ActionDefinition<initiateCareSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateCareSession';
    description: 'Creates a new pet care session and transitions it into the intake phase via the governor.';
    displayName: 'Initiate Care Session';
    modifiedEntities: {
      PetCareSession: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateCareSession.ParamsDefinition;
    rid: 'ri.action.initiate-care-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-care-session';

    signatures: initiateCareSession.Signatures;
  };
  apiName: 'initiateCareSession';
  type: 'action';
  unsanitizedApiName: 'initiate-care-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateCareSession: initiateCareSession = {
  apiName: 'initiateCareSession',
  type: 'action',
  unsanitizedApiName: 'initiate-care-session',
  osdkMetadata: $osdkMetadata,
};
