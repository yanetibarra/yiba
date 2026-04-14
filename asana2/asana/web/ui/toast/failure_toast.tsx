import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { TxFragment, TxNode } from "asana/web/services/localization/localization_service";
import { useLiveContent } from "asana/web/ui/a11y/live_region/use_live_content";
import { AlertIcon } from "asana/web/ui/icons/alert_icon";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { ToastDismissButton } from "asana/web/ui/toast/action_buttons/toast_dismiss_button";
import { ToastUndoButton } from "asana/web/ui/toast/action_buttons/toast_undo_button";
import { useToastBase } from "asana/web/ui/toast/base/toast_base";
import { ToastPresentation, type MaxLines, } from "asana/web/ui/toast/presentation/toast_presentation";
import React from "react";
export interface FailureToastProps extends React.HTMLAttributes<HTMLDivElement> {
    message: TxFragment | string;
    onHide: () => void;
    onUndo?: () => void;
    services: UiServiceSet;
    maxLines?: MaxLines;
}
export const FailureToast: React.FC<FailureToastProps> = ({ message, onHide, onUndo, maxLines, services, ...domProps }) => {
    const toastBase = useToastBase({
        ...domProps,
        className: withHighlightSol(domProps.className ?? ""),
    });
    const liveContent = useLiveContent<TxNode>(message);
    return (<ToastPresentation sentiment="danger-strong" services={services} icon={<AlertIcon className="FailureToast-icon"/>} dismissButton={<ToastDismissButton className="FailureToast-closeButton" onDismiss={onHide} services={services}/>} undoButton={onUndo && <ToastUndoButton onUndo={onUndo} onHide={onHide} services={services}/>} maxLines={maxLines} {...toastBase}>
            {liveContent}
        </ToastPresentation>);
};
FailureToast.displayName = "FailureToast";
