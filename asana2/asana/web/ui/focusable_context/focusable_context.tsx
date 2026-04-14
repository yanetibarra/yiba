import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { DsysErrorBoundaryWarningOnly } from "asana/web/ui/util/error_boundary/dsys_error_boundary_warning_only";
import { mergeProps } from "asana/web/ui/util/merge_props";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import { useEventCallback } from "asana/web/ui/util/use_event_callback";
import React from "react";
export type FocusableContextContext = {
    domProps: React.HTMLAttributes<HTMLElement>;
    focusableRef: React.Ref<HTMLElement>;
    registerConsumer: () => void;
    releaseConsumer: () => void;
};
export const FocusableContextReactContext: React.Context<FocusableContextContext | null> = React.createContext<FocusableContextContext | null>(null);
export type FocusableContextProps = {
    providerComponentName: string;
    domProps?: React.HTMLAttributes<HTMLElement>;
    focusableRef: React.Ref<HTMLElement>;
    children?: React.ReactNode;
    services: UiServiceSet;
};
export const FocusableContext: React.FC<FocusableContextProps> = ({ providerComponentName, domProps, focusableRef, services, children, }) => {
    const errorBoundariesEnabled = services.experiments.enabled("dsys_error_boundaries_focusable_context");
    const registeredConsumerCount = React.useRef(0);
    const [missingConsumerBoundaryError, setMissingConsumerBoundaryError] = React.useState<Error | undefined>(undefined);
    const [multipleConsumersBoundaryError, setMultipleConsumersBoundaryError] = React.useState<Error | undefined>(undefined);
    React.useEffect(() => {
        if (registeredConsumerCount.current === 0) {
            const errorMessage = `No FocusableContext consumer exists for provider: ${providerComponentName}. See https://github.com/Asana/codez/blob/next-master/asana2/asana/web/ui/focusable_context/README.md for debugging steps and resolution strategies.`;
            if (errorBoundariesEnabled) {
                setMissingConsumerBoundaryError(new Error(errorMessage));
            }
            else {
                services.errorNotification.recordWarning(errorMessage, {
                    subscriberTaskIds: ["1205929058297401"],
                    metadata: {
                        provider_component_name: providerComponentName,
                    },
                });
            }
        }
    }, [services.errorNotification, providerComponentName, errorBoundariesEnabled]);
    const warnForMultipleConsumersCallback = useEventCallback(() => {
        if (!services.experiments.enabled("dsys_warn_about_multiple_focusable_context_consumers")) {
            return;
        }
        const errorMessage = `Multiple FocusableContext consumers exist for provider: ${providerComponentName}. See https://github.com/Asana/codez/blob/next-master/asana2/asana/web/ui/focusable_context/README.md for debugging steps and resolution strategies.`;
        if (errorBoundariesEnabled) {
            setMultipleConsumersBoundaryError(new Error(errorMessage));
        }
        else {
            services.errorNotification.recordWarning(errorMessage, {
                subscriberTaskIds: ["1213635434488178"],
                metadata: {
                    provider_component_name: providerComponentName,
                },
            });
        }
    }, { name: "FocusableContext.warnForMultipleConsumersCallback", services });
    const registerConsumer = React.useCallback(() => {
        if (registeredConsumerCount.current > 1) {
            warnForMultipleConsumersCallback();
        }
        registeredConsumerCount.current += 1;
    }, [warnForMultipleConsumersCallback]);
    const releaseConsumer = React.useCallback(() => {
        registeredConsumerCount.current -= 1;
    }, []);
    const parentContext = useFocusableContext();
    const value = React.useMemo(() => {
        return {
            domProps: mergeProps(parentContext?.domProps ?? {}, domProps ?? {}),
            focusableRef: mergeRefs([parentContext?.focusableRef, focusableRef]),
            registerConsumer,
            releaseConsumer,
        };
    }, [
        parentContext?.domProps,
        parentContext?.focusableRef,
        domProps,
        focusableRef,
        registerConsumer,
        releaseConsumer,
    ]);
    return (<FocusableContextReactContext.Provider value={value}>
            {children}
            {errorBoundariesEnabled ? (<>
                    <DsysErrorBoundaryWarningOnly error={missingConsumerBoundaryError} services={services} errorNotificationParams={{
                subscriberTaskIds: ["1205929058297401"],
                metadata: {
                    provider_component_name: providerComponentName,
                },
            }}/>
                    <DsysErrorBoundaryWarningOnly error={multipleConsumersBoundaryError} services={services} errorNotificationParams={{
                subscriberTaskIds: ["recordWarning"],
                metadata: {
                    provider_component_name: providerComponentName,
                },
            }}/>
                </>) : null}
        </FocusableContextReactContext.Provider>);
};
FocusableContext.displayName = "FocusableContext";
export const useFocusableContext = (): FocusableContextContext | null => {
    const context = React.useContext(FocusableContextReactContext);
    React.useEffect(() => {
        if (context) {
            context.registerConsumer();
            return () => {
                context.releaseConsumer();
            };
        }
        return undefined;
    }, [context]);
    return context;
};
