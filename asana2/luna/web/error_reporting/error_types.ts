export interface StringableObject {
    toString: () => string;
}
export type ErrorMetadataValue = string | number | boolean | null | undefined;
export interface ErrorNotificationParams extends ErrorMetadata {
    error?: Error | unknown;
    additional_context_identifier?: string;
    extra_messages?: StringableObject[];
}
export interface ErrorMetadata extends ExecutionContextErrorMetadata, ExplicitSubscriptionErrorMetadata {
}
export interface ExecutionContextErrorMetadata {
    metadata?: Record<string, ErrorMetadataValue>;
    user_validation_error?: boolean;
    track_single_object_error?: boolean;
    potentially_transient?: boolean;
    infra_error?: boolean;
}
export interface ExplicitSubscriptionErrorMetadata {
    assignee_task_id?: string;
    additional_project_ids?: (string | number)[];
    subscriber_task_ids?: (string | number)[];
    notify_execution_context_owners?: boolean;
    group_only_on_leaf_execution_context?: boolean;
}
export const ErrorLevel = {
    EXCEPTION: "exception",
    NON_CRITICAL_EXCEPTION: "non_critical_exception",
    WARNING: "warning",
    INFO: "info",
    WATCHDOG: "watchdog",
} as const;
export type ErrorLevelT = (typeof ErrorLevel)[keyof typeof ErrorLevel];
