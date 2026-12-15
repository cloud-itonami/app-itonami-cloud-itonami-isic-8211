import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace assignStaffToTask {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assignedAt: {
      displayName: 'AssignedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    hoursAllocated: {
      displayName: 'HoursAllocated';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    roleCode: {
      displayName: 'RoleCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    staffName: {
      displayName: 'StaffName';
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
   * Creates a new staff assignment linking a staff member to a specific administrative task with allocated hours.
   */
  export interface Params {
    readonly assignedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hoursAllocated?: ActionParam.PrimitiveType<'double'> | null;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly roleCode: ActionParam.PrimitiveType<'string'>;

    readonly staffName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new staff assignment linking a staff member to a specific administrative task with allocated hours.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: assignStaffToTask.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<assignStaffToTask.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new staff assignment linking a staff member to a specific administrative task with allocated hours.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assignedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [hoursAllocated]
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} roleCode
 * @param {ActionParam.PrimitiveType<"string">} staffName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface assignStaffToTask extends ActionDefinition<assignStaffToTask.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'assignStaffToTask';
    description: 'Creates a new staff assignment linking a staff member to a specific administrative task with allocated hours.';
    displayName: 'Assign Staff to Task';
    modifiedEntities: {
      StaffAssignment: {
        created: true;
        modified: false;
      };
    };
    parameters: assignStaffToTask.ParamsDefinition;
    rid: 'ri.action.assign-staff-to-task';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'assign-staff-to-task';

    signatures: assignStaffToTask.Signatures;
  };
  apiName: 'assignStaffToTask';
  type: 'action';
  unsanitizedApiName: 'assign-staff-to-task';
  osdkMetadata: typeof $osdkMetadata;
}

export const assignStaffToTask: assignStaffToTask = {
  apiName: 'assignStaffToTask',
  type: 'action',
  unsanitizedApiName: 'assign-staff-to-task',
  osdkMetadata: $osdkMetadata,
};
