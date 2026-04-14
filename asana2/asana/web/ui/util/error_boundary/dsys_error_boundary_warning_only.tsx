import type CoreServiceSet from "asana/web/service_sets/core_service_set";
import DsysErrorBoundary from "asana/web/ui/util/error_boundary/dsys_error_boundary";
import type { ErrorNotificationParams } from "luna/web/error_reporting/error_notification_service";
import React from "react";
interface DsysErrorBoundaryWarningOnlyProps {
    error?: Error;
    errorNotificationParams?: ErrorNotificationParams;
    services: CoreServiceSet;
}
export const DsysErrorBoundaryWarningOnly: React.FC<DsysErrorBoundaryWarningOnlyProps> = ({ error, errorNotificationParams, services, }) => {
    return (<DsysErrorBoundary services={services} fallback={null} errorNotificationParams={errorNotificationParams}>
            <ThrowError error={error}/>
        </DsysErrorBoundary>);
};
DsysErrorBoundaryWarningOnly.displayName = "DsysErrorBoundaryWarningOnly";
interface ThrowErrorProps {
    error?: Error;
}
const ThrowError: React.FC<ThrowErrorProps> = ({ error }) => {
    if (error) {
        throw error;
    }
    return null;
};
ThrowError.displayName = "ThrowError";
