export type Variant = "enabled" | "disabled" | "not_in_experiment";
export type ExperimentalFeatureStatus = "feature_preview_available" | "force_disabled";
export type FlexibleVariant = Variant | string;
export interface ExperimentConfig {
    weights?: string;
    min_creation_time?: number | null;
    max_creation_time?: number | null;
    always_shown_variant?: Variant | null;
    minimum_release_revision?: string | null;
    rollout?: number | null;
    experimental_feature_status?: ExperimentalFeatureStatus | null;
}
export interface EnabledInfo {
    isEnabled: boolean;
    enrollmentEvents: EnrollmentEvent[];
    isNewStyleWithValidVariants?: boolean;
}
export interface VariantInfo {
    variant: FlexibleVariant;
    enrollmentEvents: EnrollmentEvent[];
    variantDueToDogfooding?: FlexibleVariant;
}
export type EnrollmentEvent = {
    name: string;
    [key: string]: any;
};
export type SpeculativeEnrollmentEvent = EnrollmentEvent & {
    is_speculative_enrollment: true;
};
