import { ControlledDialogAnchor, type ControlledDialogAnchorProps, } from "asana/web/ui/non_modal_dialog/controlled_dialog_anchor";
import React from "react";
export interface DialogAnchorProps extends Omit<ControlledDialogAnchorProps, "isDialogOpen" | "onDialogOpen" | "onDialogClose"> {
    onDialogClose?: (isClosedByDialogContents: boolean) => void;
    onDialogOpen?: () => void;
}
export const DialogAnchor: React.FC<React.PropsWithChildren<DialogAnchorProps>> = ({ renderAnchor, renderDialog, onDialogClose, onDialogOpen, ...otherProps }) => {
    const [isOpen, setIsOpen] = React.useState(false);
    return (<ControlledDialogAnchor isDialogOpen={isOpen} renderAnchor={anchorProps => renderAnchor({
            ...anchorProps,
            onClick: () => {
                anchorProps.onClick();
                setIsOpen(!isOpen);
            },
        })} renderDialog={dialogProps => renderDialog({
            ...dialogProps,
            onHide: () => {
                dialogProps.onHide();
                setIsOpen(false);
            },
        })} onDialogClose={isClosedByDialogContents => {
            onDialogClose?.(isClosedByDialogContents);
            setIsOpen(false);
        }} onDialogOpen={() => {
            onDialogOpen?.();
            setIsOpen(true);
        }} {...otherProps}/>);
};
DialogAnchor.displayName = "DialogAnchor";
