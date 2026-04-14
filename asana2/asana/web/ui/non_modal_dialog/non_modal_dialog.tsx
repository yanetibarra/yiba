import { type DialogStructureProps, DialogStructure, } from "asana/web/ui/non_modal_dialog/dialog_structure";
import useDialogAutofocus from "asana/web/ui/non_modal_dialog/use_dialog_autofocus";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import React, { forwardRef } from "react";
export type NonModalDialogProps = DialogStructureProps;
export const NonModalDialog: React.ForwardRefComponent<HTMLDivElement, React.PropsWithChildren<NonModalDialogProps>> = forwardRef<HTMLDivElement, NonModalDialogProps>((props, ref) => {
    const dialogRef = React.useRef<HTMLDivElement>(null);
    useDialogAutofocus({ dialogRef, services: props.services });
    return (<DialogStructure {...props} className={withHighlightSol(cx("NonModalDialog", props.className))} ref={mergeRefs([dialogRef, ref])}/>);
});
NonModalDialog.displayName = "NonModalDialog";
