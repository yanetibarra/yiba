import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { TxNode } from "asana/web/services/localization/localization_service";
import { useLiveContent } from "asana/web/ui/a11y/live_region/use_live_content";
import { LoadingIndicator } from "asana/web/ui/loading_indicator/loading_indicator";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { ToastDismissButton } from "asana/web/ui/toast/action_buttons/toast_dismiss_button";
import { ToastUndoButton } from "asana/web/ui/toast/action_buttons/toast_undo_button";
import { useToastBase } from "asana/web/ui/toast/base/toast_base";
import { type MaxLines, LoadingToastPresentation, } from "asana/web/ui/toast/presentation/loading_toast_presentation";
import React from "react";
export type SuccessLoadingToastMessage = TxNode;
export interface SuccessLoadingToastProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    message: SuccessLoadingToastMessage;
    onHide: () => void;
    onUndo?: () => void;
    maxLines?: MaxLines;
    services: UiServiceSet;
    isLoading: boolean;
}
export const SuccessLoadingToast: React.FC<SuccessLoadingToastProps> = ({ className, message, onHide, onUndo, maxLines, services, isLoading, ...domProps }) => {
    const toastBase = useToastBase(domProps);
    const liveContent = useLiveContent<TxNode>(message);
    return (<LoadingToastPresentation {...toastBase} className={withHighlightSol(className)} sentiment="success-strong" services={services} loadingIndicator={isLoading ? (<LoadingIndicator className="SuccessLoadingToast-loadingIndicator"/>) : null} dismissButton={onHide && <ToastDismissButton onDismiss={onHide} services={services}/>} undoButton={onUndo && <ToastUndoButton onUndo={onUndo} onHide={onHide} services={services}/>} maxLines={maxLines}>
            {liveContent}
        </LoadingToastPresentation>);
};
SuccessLoadingToast.displayName = "SuccessLoadingToast";
