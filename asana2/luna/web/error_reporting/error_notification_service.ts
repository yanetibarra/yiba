import type { ExecutionContextStackFrame } from "luna/web/error_reporting/execution_context_stack_frame";
export interface StringableObject {
    toString: () => string;
}
export interface ErrorNotificationParams extends ExplicitNotificationParams {
    extraMessages?: StringableObject[];
    metadata?: Record<string, string | number | boolean | null | undefined>;
    allowMultiple?: boolean;
    error?: Error | unknown;
}
export interface ExplicitNotificationParams {
    assigneeTaskId?: string;
    additionalProjectIds?: string[];
    subscriberTaskIds?: string[];
    notifyExecutionContextOwners?: boolean;
    groupOnlyOnLeafExecutionContext?: boolean;
    trackSingleObjectError?: boolean;
}
export default interface ErrorNotificationService {
    panic(nameForGrouping: string, notificationParams?: ErrorNotificationParams): never;
    recordInfo(nameForGrouping: string, notificationParams?: ErrorNotificationParams): void;
    recordWarning(nameForGrouping: string, notificationParams?: ErrorNotificationParams): void;
    reportExecutionContextActivity(context_identifier: string): void;
}
export interface InternalErrorNotificationService extends ErrorNotificationService {
    executionContexts: ExecutionContextStackFrame[];
    cloneWithExecutionContext(executionContextStackFrame: ExecutionContextStackFrame): InternalErrorNotificationService;
}
