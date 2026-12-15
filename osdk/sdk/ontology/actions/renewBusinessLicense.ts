import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace renewBusinessLicense {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annualFeeAmount: {
      displayName: 'AnnualFeeAmount';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    businessActivityCode: {
      displayName: 'BusinessActivityCode';
      multiplicity: false;
      nullable: true;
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
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    issueDate: {
      displayName: 'IssueDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    licenseNumber: {
      displayName: 'LicenseNumber';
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
   * Renew an expiring business license by updating the expiry date and recalculating the annual fee.
   */
  export interface Params {
    readonly annualFeeAmount?: ActionParam.PrimitiveType<'double'> | null;

    readonly businessActivityCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issueDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly licenseNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Renew an expiring business license by updating the expiry date and recalculating the annual fee.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: renewBusinessLicense.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<renewBusinessLicense.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Renew an expiring business license by updating the expiry date and recalculating the annual fee.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [annualFeeAmount]
 * @param {ActionParam.PrimitiveType<"string">} [businessActivityCode]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} expiryDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issueDate
 * @param {ActionParam.PrimitiveType<"string">} licenseNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface renewBusinessLicense extends ActionDefinition<renewBusinessLicense.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'renewBusinessLicense';
    description: 'Renew an expiring business license by updating the expiry date and recalculating the annual fee.';
    displayName: 'Renew Business License';
    modifiedEntities: {
      BusinessLicense: {
        created: true;
        modified: false;
      };
    };
    parameters: renewBusinessLicense.ParamsDefinition;
    rid: 'ri.action.renew-business-license';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'renew-business-license';

    signatures: renewBusinessLicense.Signatures;
  };
  apiName: 'renewBusinessLicense';
  type: 'action';
  unsanitizedApiName: 'renew-business-license';
  osdkMetadata: typeof $osdkMetadata;
}

export const renewBusinessLicense: renewBusinessLicense = {
  apiName: 'renewBusinessLicense',
  type: 'action',
  unsanitizedApiName: 'renew-business-license',
  osdkMetadata: $osdkMetadata,
};
