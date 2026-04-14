import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import * as ToastService from "asana/web/services/toast_service";
import { LayerDestination } from "asana/web/ui/layer_core/context/layer_destination";
import { AutomationToastGroup } from "asana/web/ui/toast/groups/automation_toast_group";
import { DefaultToastGroup } from "asana/web/ui/toast/groups/default_toast_group";
import { ToastAutoDismiss } from "asana/web/ui/toast/manager/toast_auto_dismiss";
import { useToastManagerState } from "asana/web/ui/toast/manager/use_toast_manager_state";
import React, { useState } from "react";
export const createCustomToastId = (toastId: string): string => {
    return toastId + "-customId";
};
export interface ToastStateManagerRef {
    addToast: (toastArgs: ToastService.ToastArgs) => void;
    dismissToastWithCustomId: (toastId: string, group?: ToastService.ToastArgs["group"]) => boolean;
    setLeftOffsetPx: (leftOffsetPx: number) => void;
}
export interface ToastStateManagerProps {
    children?: React.ReactNode;
    services: UiServiceSet;
}
export const ToastStateManager: React.ForwardRefComponent<ToastStateManagerRef, ToastStateManagerProps> = React.forwardRef<ToastStateManagerRef, ToastStateManagerProps>(({ children, services }, ref) => {
    const ungroupedToasts = useToastManagerState();
    const automationToasts = useToastManagerState();
    const delayedAutomationToasts = useToastManagerState();
    const trialCalloutToast = useToastManagerState();
    const [leftOffsetPx, setLeftOffsetPx] = useState(0);
    const defaultLifespan = ToastService.defaultLifespan;
    const createToast = (toastArgs: ToastService.ToastArgs) => {
        const { renderToast, lifespan, toastId, group } = toastArgs;
        if (group === "automation") {
            const newToastId = toastId ? createCustomToastId(toastId) : automationToasts.nextId;
            const onHide = () => automationToasts.removeToast(newToastId);
            automationToasts.addToast(<ToastAutoDismiss key={newToastId} services={services} render={() => renderToast({ onHide })} onHide={onHide} lifespan={lifespan ?? defaultLifespan}/>);
        }
        else if (group === "delayedAutomation") {
            const newToastId = toastId
                ? createCustomToastId(toastId)
                : delayedAutomationToasts.nextId;
            const onHide = () => delayedAutomationToasts.removeToast(newToastId);
            delayedAutomationToasts.addToast(<ToastAutoDismiss key={newToastId} services={services} render={() => renderToast({ onHide })} onHide={onHide} lifespan={lifespan ?? defaultLifespan}/>);
        }
        else if (group === "trialCallout") {
            if (trialCalloutToast.toasts.size === 0) {
                const newToastId = toastId
                    ? createCustomToastId(toastId)
                    : trialCalloutToast.nextId;
                const onHide = () => trialCalloutToast.removeToast(newToastId);
                trialCalloutToast.addToast(<ToastAutoDismiss key={newToastId} services={services} render={() => renderToast({ onHide })} onHide={onHide} lifespan={lifespan ?? ToastService.persistent}/>);
            }
        }
        else {
            const newToastId = toastId ? createCustomToastId(toastId) : ungroupedToasts.nextId;
            const onHide = () => ungroupedToasts.removeToast(newToastId);
            ungroupedToasts.addToast(<ToastAutoDismiss key={newToastId} services={services} render={() => renderToast({ onHide })} onHide={onHide} lifespan={lifespan ?? defaultLifespan}/>);
        }
    };
    React.useImperativeHandle(ref, () => ({
        addToast: (toastArgs: ToastService.ToastArgs) => createToast(toastArgs),
        dismissToastWithCustomId: (toastId: string, group?: ToastService.ToastArgs["group"]) => {
            switch (group) {
                case "automation":
                    return automationToasts.removeToast(createCustomToastId(toastId));
                case "delayedAutomation":
                    return delayedAutomationToasts.removeToast(createCustomToastId(toastId));
                case "trialCallout":
                    return trialCalloutToast.removeToast(createCustomToastId(toastId));
                default:
                    return ungroupedToasts.removeToast(createCustomToastId(toastId));
            }
        },
        setLeftOffsetPx: (newLeftOffsetPx: number) => {
            setLeftOffsetPx(newLeftOffsetPx);
        },
    }));
    return (<>
                {children}
                <div className="ToastStateManager-groups">
                    <LayerDestination>
                        <DefaultToastGroup leftOffsetPx={leftOffsetPx} toasts={ungroupedToasts.toasts} services={services}/>
                        <AutomationToastGroup toasts={automationToasts.toasts} leftOffsetPx={leftOffsetPx} onRemoveAllAutomation={automationToasts.removeAllToasts} services={services}/>
                        <DefaultToastGroup toasts={delayedAutomationToasts.toasts} leftOffsetPx={leftOffsetPx} services={services}/>

                        <DefaultToastGroup key="trialCallout" toasts={trialCalloutToast.toasts} leftOffsetPx={leftOffsetPx} services={services}/>
                    </LayerDestination>
                </div>
            </>);
});
ToastStateManager.displayName = "ToastStateManager";
