import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Size } from "asana/web/ui/avatar/facepile/constants/facepile_constants";
import { PlusMiniIcon } from "asana/web/ui/icons/plus_mini_icon";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export type PlusAvatarSize = "xsmall" | "small" | "medium" | "large" | "xlarge" | "huge" | "mega" | "xmega";
export const enumSizeAsPlusAvatarSize = (size: Size): PlusAvatarSize => {
    switch (size) {
        case Size.XSmall:
            return "xsmall";
        case Size.Small:
            return "small";
        case Size.Medium:
            return "medium";
        case Size.Large:
            return "large";
        case Size.XLarge:
            return "xlarge";
        case Size.Huge:
            return "huge";
        case Size.Mega:
            return "mega";
        case Size.XMega:
            return "xmega";
    }
};
export interface PlusAvatarProps {
    className?: string;
    size?: PlusAvatarSize;
    isInverse?: boolean;
    services: UiServiceSet;
}
export const PlusAvatar: React.FC<PlusAvatarProps> = pureComponent(({ className, size = "medium", isInverse, services }) => {
    return (<div data-testid="plus-avatar" aria-hidden className={withHighlightSol(cx({
            "PlusAvatar--standardTheme": !isInverse,
            "PlusAvatar--inverseTheme": !!isInverse,
        }, "PlusAvatar", `PlusAvatar--${size}`, className))}>
                <PlusMiniIcon />
            </div>);
});
PlusAvatar.displayName = "PlusAvatar";
