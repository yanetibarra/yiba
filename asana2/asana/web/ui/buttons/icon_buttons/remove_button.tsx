import { SubtleIconButton, type SubtleIconButtonProps, } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { XCircleFillIcon } from "asana/web/ui/icons/x_circle_fill_icon";
import { XCircleFillMiniIcon } from "asana/web/ui/icons/x_circle_fill_mini_icon";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type RemoveButtonSize = "small" | "medium";
export interface RemoveButtonProps extends Omit<SubtleIconButtonProps, "size" | "icon" | "aria-label"> {
    size?: RemoveButtonSize;
    "aria-label"?: string;
}
export const RemoveButton: React.ForwardRefComponent<ButtonElement, RemoveButtonProps> = React.forwardRef<ButtonElement, RemoveButtonProps>(({ className, size = "small", services, ...subtleIconButtonProps }, ref) => {
    const { tx } = services.localization;
    const ariaLabel = subtleIconButtonProps["aria-label"] ?? tx("Remove [verb]");
    const getIcon = () => {
        switch (size) {
            case "small":
                return <XCircleFillMiniIcon />;
            case "medium":
                return <XCircleFillIcon />;
        }
    };
    return (<SubtleIconButton {...subtleIconButtonProps} ref={ref} aria-label={ariaLabel} icon={getIcon()} size={size} className={withHighlightSol(cx("RemoveButton", className))} services={services}/>);
});
RemoveButton.displayName = "RemoveButton";
