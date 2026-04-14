import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { AvatarPhotoSize } from "asana/web/ui/avatar/avatar_photo";
import { useButtonBase, type ButtonBaseProps } from "asana/web/ui/buttons/base/button_base";
import type { ButtonElement } from "asana/web/ui/buttons/interfaces/button_prop_types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface AvatarButtonProps extends Omit<ButtonBaseProps, "element" | "role"> {
    className?: string;
    "aria-label": string;
    "aria-expanded"?: boolean;
    avatar: React.ReactElement<{
        className?: string;
        size?: AvatarPhotoSize;
    }>;
    isInverse?: boolean;
    services: UiServiceSet;
}
export const AvatarButton: React.ForwardRefComponent<ButtonElement, React.PropsWithChildren<AvatarButtonProps>> = pureComponent(React.forwardRef<ButtonElement, React.PropsWithChildren<AvatarButtonProps>>((props, ref) => {
    const { avatar, className, isInverse, ...buttonBaseProps } = props;
    const size = avatar.props.size ?? AvatarPhotoSize.Medium;
    const buttonProps = useButtonBase({
        ...buttonBaseProps,
        className: withHighlightSol(cx({
            "AvatarButton--standardTheme": !isInverse,
            "AvatarButton--inverseTheme": !!isInverse,
            "AvatarButton--isExpanded": !!props["aria-expanded"],
            "AvatarButton--isDisabled": !!props.isDisabled,
        }, "AvatarButton", `AvatarButton--size${AvatarPhotoSize[size]}`, className)),
        ref,
    });
    return <div {...buttonProps}>{avatar}</div>;
}));
AvatarButton.displayName = "AvatarButton";
