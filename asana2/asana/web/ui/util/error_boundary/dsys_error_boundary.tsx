import type CoreServiceSet from "asana/web/service_sets/core_service_set";
import type { ErrorNotificationParams } from "luna/web/error_reporting/error_notification_service";
import React from "react";
export interface DsysErrorBoundaryConfig {
    fallback?: React.ReactNode;
    errorNotificationParams?: ErrorNotificationParams;
}
interface DsysErrorBoundaryProps extends DsysErrorBoundaryConfig {
    children?: React.ReactNode;
    services: CoreServiceSet;
}
interface DsysErrorBoundaryState {
    hasError: boolean;
}
interface DsysError extends Error {
    component_stack_trace: string;
}
export default class DsysErrorBoundary extends React.Component<DsysErrorBoundaryProps, DsysErrorBoundaryState> {
    constructor(props: DsysErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false };
    }
    static getDerivedStateFromError(error: Error) {
        return { hasError: true };
    }
    componentDidCatch(error: DsysError, info: React.ErrorInfo): void {
        error.component_stack_trace = info.componentStack;
        this.props.services.errorNotification.recordWarning(error.message, {
            ...this.props.errorNotificationParams,
            error,
        });
    }
    render(): React.ReactNode {
        if (this.state.hasError) {
            return this.props.fallback;
        }
        return this.props.children;
    }
}
