import type CoreServiceSet from "asana/web/service_sets/core_service_set";
import DsysErrorBoundary, { type DsysErrorBoundaryConfig, } from "asana/web/ui/util/error_boundary/dsys_error_boundary";
import React from "react";
interface WithErrorBoundaryProps {
    services: CoreServiceSet;
}
export function withErrorBoundary<T extends WithErrorBoundaryProps>(Component: React.ComponentType<T>, config?: DsysErrorBoundaryConfig): React.FC<T> {
    const { fallback, ...rest } = config ?? {};
    return function EnhancedComponent(props: T) {
        return (<DsysErrorBoundary services={props.services} fallback={fallback ?? "An error occured"} {...rest}>
                <Component {...props}/>
            </DsysErrorBoundary>);
    };
}
