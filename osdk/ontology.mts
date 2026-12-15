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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8211 under ADR-2608130100 and ADR-0093.",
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

export const objAdministrativeTask = defineObject({
  apiName: "AdministrativeTask",
  displayName: "Administrative Task",
  pluralDisplayName: "Administrative Tasks",
  description: "A discrete back-office task (mail handling, reception, billing, records management, filing) processed under the combined service bundle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskCategory: str(),
    status: str(),
    priorityLevel: int(),
    completedAt: ts(),
    isConfidential: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStaffAssignment = defineObject({
  apiName: "StaffAssignment",
  displayName: "Staff Assignment",
  pluralDisplayName: "Staff Assignments",
  description: "A scheduling record linking a staff member to a specific administrative task or task group.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    staffName: str(),
    roleCode: str(),
    assignedAt: ts(),
    hoursAllocated: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "An office-supplies or equipment order coordinated with a registered vendor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    vendorName: str(),
    orderStatus: str(),
    totalCost: dbl(),
    orderedAt: ts(),
    isRecurring: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConfidentialityFlag = defineObject({
  apiName: "ConfidentialityFlag",
  displayName: "Confidentiality Flag",
  pluralDisplayName: "Confidentiality Flags",
  description: "A governance record flagging data-handling concerns or confidentiality obligations tied to a specific task or process.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    concernType: str(),
    severity: int(),
    flaggedAt: ts(),
    isResolved: bool(),
    resolutionNotes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcessingPhase = defineObject({
  apiName: "ProcessingPhase",
  displayName: "Processing Phase",
  pluralDisplayName: "Processing Phases",
  description: "A named phase in the office-administration workflow pipeline (intake, triage, processing, review, completion).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    sequenceOrder: int(),
    startedAt: ts(),
    isAutomated: bool(),
    governorStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperatorConsole = defineObject({
  apiName: "OperatorConsole",
  displayName: "Operator Console",
  pluralDisplayName: "Operator Consoles",
  description: "A rendered HTML console view providing the human operator with real-time visibility into tasks, assignments, and governance state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    consoleUrl: str(),
    lastRenderedAt: ts(),
    activeTaskCount: int(),
    isAccessible: bool(),
    skinVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTaskAssignedToStaff = defineLink({
  apiName: "taskAssignedToStaff",
  one: {
    object: objAdministrativeTask,
    metadata: {
      apiName: "staffAssignments",
      displayName: "staffAssignments",
      pluralDisplayName: "staffAssignments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStaffAssignment,
    metadata: {
      apiName: "tasks",
      displayName: "tasks",
      pluralDisplayName: "tasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskFlaggedForConfidentiality = defineLink({
  apiName: "taskFlaggedForConfidentiality",
  one: {
    object: objAdministrativeTask,
    metadata: {
      apiName: "confidentialityFlags",
      displayName: "confidentialityFlags",
      pluralDisplayName: "confidentialityFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objConfidentialityFlag,
    metadata: {
      apiName: "tasks",
      displayName: "tasks",
      pluralDisplayName: "tasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskExecutedInPhase = defineLink({
  apiName: "taskExecutedInPhase",
  one: {
    object: objAdministrativeTask,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcessingPhase,
    metadata: {
      apiName: "tasks",
      displayName: "tasks",
      pluralDisplayName: "tasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPhaseMonitoredByConsole = defineLink({
  apiName: "phaseMonitoredByConsole",
  one: {
    object: objProcessingPhase,
    metadata: {
      apiName: "consoles",
      displayName: "consoles",
      pluralDisplayName: "consoles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperatorConsole,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupplyOrderLinkedToTask = defineLink({
  apiName: "supplyOrderLinkedToTask",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "tasks",
      displayName: "tasks",
      pluralDisplayName: "tasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAdministrativeTask,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionLogTaskCompletion = defineCreateObjectAction({
  objectType: objAdministrativeTask,
  apiName: "log-task-completion",
  displayName: "Log Task Completion",
  description: "Records the completion timestamp and final status for an administrative task, triggering downstream phase advancement.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskCategory: reqStr(),
    status: reqStr(),
    priorityLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignStaffToTask = defineCreateObjectAction({
  objectType: objStaffAssignment,
  apiName: "assign-staff-to-task",
  displayName: "Assign Staff to Task",
  description: "Creates a new staff assignment linking a staff member to a specific administrative task with allocated hours.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    staffName: reqStr(),
    roleCode: reqStr(),
    assignedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRaiseConfidentialityFlag = defineCreateObjectAction({
  objectType: objConfidentialityFlag,
  apiName: "raise-confidentiality-flag",
  displayName: "Raise Confidentiality Flag",
  description: "Flags a data-handling concern on a task, setting severity and concern type for governance review.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    concernType: reqStr(),
    severity: reqInt(),
    flaggedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "place-supply-order",
  displayName: "Place Supply Order",
  description: "Creates a new supply order with vendor details, cost estimate, and recurring flag for office supplies or equipment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    vendorName: reqStr(),
    orderStatus: reqStr(),
    totalCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenderOperatorConsole = defineCreateObjectAction({
  objectType: objOperatorConsole,
  apiName: "render-operator-console",
  displayName: "Render Operator Console",
  description: "Generates or refreshes the HTML operator console view with current task, assignment, and governance state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    consoleUrl: reqStr(),
    lastRenderedAt: reqTs(),
    activeTaskCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProcessingPhase = defineCreateObjectAction({
  objectType: objProcessingPhase,
  apiName: "advance-processing-phase",
  displayName: "Advance Processing Phase",
  description: "Transitions a task to the next workflow phase, updating the governor oversight status and recording the transition timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    sequenceOrder: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
