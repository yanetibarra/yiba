import { AriaHidden } from "asana/web/ui/a11y/aria_hidden";
import { FolderLoadingAvatarPresentation, type FolderLoadingAvatarPresentationProps, } from "asana/web/ui/avatar/presentation/folder_loading_avatar_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface FolderLoadingAvatarProps extends React.HTMLAttributes<HTMLDivElement> {
    size: FolderLoadingAvatarPresentationProps["size"];
}
export const FolderLoadingAvatar: React.ForwardRefComponent<HTMLDivElement, FolderLoadingAvatarProps> = pureComponent(React.forwardRef<HTMLDivElement, FolderLoadingAvatarProps>(({ size, className, ...domProps }, ref) => {
    return (<AriaHidden as={FolderLoadingAvatarPresentation} {...domProps} ref={ref} size={size} className={withHighlightSol(className)}/>);
}));
FolderLoadingAvatar.displayName = "FolderLoadingAvatar";
