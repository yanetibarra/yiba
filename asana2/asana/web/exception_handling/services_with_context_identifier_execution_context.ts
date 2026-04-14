import type ErrorNotificationService from "luna/web/error_reporting/error_notification_service";
import type { InternalErrorNotificationService } from "luna/web/error_reporting/error_notification_service";
import type { ExecutionContextStackFrame } from "luna/web/error_reporting/execution_context_stack_frame";
function supportServicesWithContextIdentifierExecutionContexts(service: ErrorNotificationService): service is InternalErrorNotificationService {
    return "executionContexts" in service && "cloneWithExecutionContext" in service;
}
export type ServiceSet = {
    errorNotification: ErrorNotificationService;
};
const memoizedServicesWithExecutionContext = new Map<string, ServiceSet>();
export function servicesWithContextIdentifierExecutionContext<S extends ServiceSet>(executionContextStackFrame: ExecutionContextStackFrame, services: S): S {
    if (!supportServicesWithContextIdentifierExecutionContexts(services.errorNotification)) {
        return services;
    }
    executionContextStackFrame = {
        context_identifier: executionContextStackFrame.context_identifier,
        metadata: executionContextStackFrame.metadata,
    };
    const parentExecutionContexts = (services.errorNotification as InternalErrorNotificationService).executionContexts || [];
    const memoizedKey = JSON.stringify([...parentExecutionContexts, executionContextStackFrame]);
    if (memoizedServicesWithExecutionContext.has(memoizedKey)) {
        return memoizedServicesWithExecutionContext.get(memoizedKey) as S;
    }
    const serviceSet = {
        ...services,
        errorNotification: services.errorNotification.cloneWithExecutionContext(executionContextStackFrame),
    };
    memoizedServicesWithExecutionContext.set(memoizedKey, serviceSet);
    return serviceSet;
}
