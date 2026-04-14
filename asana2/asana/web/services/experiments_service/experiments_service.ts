import type { ExperimentalFeatureStatus, FlexibleVariant, } from "asana/shared/experiments/experiment_config";
import type * as ObjectId from "asana/web/datastore/object_model/object_id";
export type FeaturePreviewStatus = ExperimentalFeatureStatus | "not_applicable" | "rolled_out";
export type Subject = ObjectId.T<"Domain"> | ObjectId.T<"User"> | ObjectId.T<"DomainUser">;
export interface ExperimentCheckOptions {
    log_enrollment?: boolean;
    subject_id?: Subject;
    enrollment_site_tag?: string;
}
export interface ScopedExperimentsService<ExperimentNames extends string> {
    enabled: (name: ExperimentNames, opts?: ExperimentCheckOptions) => boolean;
    hasFlag: (featureName: ExperimentNames) => boolean;
    variant: (name: ExperimentNames, opts?: ExperimentCheckOptions) => FlexibleVariant;
    variantDueToDogfooding?: (name: ExperimentNames, subject?: Subject) => FlexibleVariant | null;
    getFeaturePreviewStatus: (name: ExperimentNames) => FeaturePreviewStatus;
    featureFlagEnabledIgnoringExperiments: (name: ExperimentNames, subject?: Subject) => boolean;
}
export interface ExperimentsService extends ScopedExperimentsService<string> {
}
export type { ExperimentsService as default };
