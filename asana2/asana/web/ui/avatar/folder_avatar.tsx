import { useAriaHidden } from "asana/web/ui/a11y/aria_hidden";
import { FolderAvatarPresentation, type FolderAvatarPresentationProps, } from "asana/web/ui/avatar/presentation/folder_avatar_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface FolderAvatarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
    size: FolderAvatarPresentationProps["size"];
    color: FolderAvatarPresentationProps["color"];
}
export const FolderAvatar: React.ForwardRefComponent<HTMLDivElement, FolderAvatarProps> = pureComponent(React.forwardRef<HTMLDivElement, FolderAvatarProps>(({ className, size, color, ...domProps }, ref) => {
    const { children: _, ...ariaHiddenProps } = useAriaHidden({
        ...domProps,
        ref,
    });
    return (<FolderAvatarPresentation {...ariaHiddenProps} className={withHighlightSol(className)} size={size} color={color}/>);
}));
FolderAvatar.displayName = "FolderAvatar";
