import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { LoadingIndicator } from "asana/web/ui/loading_indicator/loading_indicator";
import { HStack } from "asana/web/ui/stack/h_stack";
import { cx } from "asana/web/ui/util/class_names";
import React from "react";
interface UseToastUndoProps {
    onUndo: React.MouseEventHandler<HTMLDivElement>;
    onHide: React.MouseEventHandler<HTMLDivElement>;
    services: UiServiceSet;
}
export const TOAST_UNDO_HIDE_DELAY = 600;
const useToastUndo = ({ onUndo, onHide, services }: UseToastUndoProps) => {
    const [isUndoing, setIsUndoing] = React.useState(false);
    return {
        isUndoing,
        onClick: (e: React.MouseEvent<HTMLDivElement>) => {
            setIsUndoing(true);
            onUndo(e);
            services.chronometer.timeout(() => onHide(e), TOAST_UNDO_HIDE_DELAY);
        },
    };
};
export interface ToastUndoButtonProps {
    className?: string;
    onUndo: React.MouseEventHandler<HTMLDivElement>;
    onHide: React.MouseEventHandler<HTMLDivElement>;
    services: UiServiceSet;
}
export const ToastUndoButton: React.FC<ToastUndoButtonProps> = ({ className, onUndo, onHide, services, }) => {
    const { isUndoing, onClick } = useToastUndo({ onUndo, onHide, services });
    return (<SecondaryButton className={cx("ToastUndoButton", className)} size="medium" onClick={onClick} services={services} isDisabled={isUndoing}>
            {isUndoing ? (<HStack gap="spacing-4" align="center">
                    <LoadingIndicator size="small"/>
                    {services.localization.tx("Undoing [verb]")}
                </HStack>) : (services.localization.tx("Undo [verb]"))}
        </SecondaryButton>);
};
ToastUndoButton.displayName = "ToastUndoButton";
