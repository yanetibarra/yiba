import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { TxNode } from "asana/web/services/localization/localization_service";
import { useLiveContent } from "asana/web/ui/a11y/live_region/use_live_content";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { ToastDismissButton } from "asana/web/ui/toast/action_buttons/toast_dismiss_button";
import { ToastUndoButton } from "asana/web/ui/toast/action_buttons/toast_undo_button";
import { useToastBase } from "asana/web/ui/toast/base/toast_base";
import { type MaxLines, ToastPresentation, } from "asana/web/ui/toast/presentation/toast_presentation";
import React from "react";
export type SuccessToastMessage = TxNode;
export interface SuccessToastProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    message: SuccessToastMessage;
    onHide: () => void;
    onUndo?: () => void;
    icon?: React.ReactElement;
    maxLines?: MaxLines;
    services: UiServiceSet;
}
export const SuccessToast: React.FC<SuccessToastProps> = ({ className, message, onHide, onUndo, icon, maxLines, services, ...domProps }) => {
    const toastBase = useToastBase(domProps);
    const liveContent = useLiveContent<TxNode>(message);
    return (<ToastPresentation {...toastBase} className={withHighlightSol(className)} sentiment="success-strong" services={services} icon={icon} dismissButton={onHide && <ToastDismissButton onDismiss={onHide} services={services}/>} undoButton={onUndo && <ToastUndoButton onUndo={onUndo} onHide={onHide} services={services}/>} maxLines={maxLines}>
            {liveContent}
        </ToastPresentation>);
};
SuccessToast.displayName = "SuccessToast";
