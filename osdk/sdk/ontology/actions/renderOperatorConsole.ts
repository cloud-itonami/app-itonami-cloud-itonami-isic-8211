import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renderOperatorConsole {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeTaskCount: {
      displayName: 'ActiveTaskCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    consoleUrl: {
      displayName: 'ConsoleUrl';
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
    isAccessible: {
      displayName: 'IsAccessible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastRenderedAt: {
      displayName: 'LastRenderedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    skinVersion: {
      displayName: 'SkinVersion';
      multiplicity: false;
      nullable: true;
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
   * Generates or refreshes the HTML operator console view with current task, assignment, and governance state.
   */
  export interface Params {
    readonly activeTaskCount: ActionParam.PrimitiveType<'integer'>;

    readonly consoleUrl: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAccessible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastRenderedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly skinVersion?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generates or refreshes the HTML operator console view with current task, assignment, and governance state.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renderOperatorConsole.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renderOperatorConsole.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generates or refreshes the HTML operator console view with current task, assignment, and governance state.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} activeTaskCount
 * @param {ActionParam.PrimitiveType<"string">} consoleUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAccessible]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastRenderedAt
 * @param {ActionParam.PrimitiveType<"string">} [skinVersion]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renderOperatorConsole extends ActionDefinition<renderOperatorConsole.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renderOperatorConsole';
    description: 'Generates or refreshes the HTML operator console view with current task, assignment, and governance state.';
    displayName: 'Render Operator Console';
    modifiedEntities: {
      OperatorConsole: {
        created: true;
        modified: false;
      };
    };
    parameters: renderOperatorConsole.ParamsDefinition;
    rid: 'ri.action.render-operator-console';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'render-operator-console';

    signatures: renderOperatorConsole.Signatures;
  };
  apiName: 'renderOperatorConsole';
  type: 'action';
  unsanitizedApiName: 'render-operator-console';
  osdkMetadata: typeof $osdkMetadata;
}

export const renderOperatorConsole: renderOperatorConsole = {
  apiName: 'renderOperatorConsole',
  type: 'action',
  unsanitizedApiName: 'render-operator-console',
  osdkMetadata: $osdkMetadata,
};
