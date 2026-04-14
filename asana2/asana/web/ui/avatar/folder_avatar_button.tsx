import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { AvatarCustomizationColor } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { FolderAvatarPresentation, type FolderAvatarPresentationProps, } from "asana/web/ui/avatar/presentation/folder_avatar_presentation";
import { useButtonBase } from "asana/web/ui/buttons/base/button_base";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface FolderAvatarButtonProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
    size: FolderAvatarPresentationProps["size"];
    color: AvatarCustomizationColor;
    isDisabled?: boolean;
    "aria-label": string;
    services: UiServiceSet;
}
export const FolderAvatarButton: React.ForwardRefComponent<HTMLDivElement, FolderAvatarButtonProps> = pureComponent(React.forwardRef<HTMLDivElement, FolderAvatarButtonProps>(({ size, color, isDisabled, "aria-label": ariaLabel, services, ...domProps }, ref) => {
    const { children: _, ...buttonBase } = useButtonBase({
        ...domProps,
        isDisabled,
        className: withHighlightSol(domProps.className),
        services,
        ref,
    });
    return (<FolderAvatarPresentation {...buttonBase} size={size} color={color} isDisabled={isDisabled} isInteractive aria-label={ariaLabel}/>);
}));
FolderAvatarButton.displayName = "FolderAvatarButton";
