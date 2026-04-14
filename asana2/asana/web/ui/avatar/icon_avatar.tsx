import { AvatarPhotoSize } from "asana/web/ui/avatar/avatar_photo";
import type { IconProps } from "asana/web/ui/icons/icon";
import { HStack } from "asana/web/ui/stack/h_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export import IconAvatarSize = AvatarPhotoSize;
export enum IconAvatarColorScheme {
    AiTeammate,
    Grayscale,
    Gold,
    InvertedCoral,
    Coral,
    Weak,
    WeakRegularBorder,
    Disabled,
    Warning,
    AiGradient,
    AsanaBrand
}
export interface IconAvatarProps {
    className?: string;
    icon: React.ReactElement<IconProps>;
    colorScheme: IconAvatarColorScheme;
    size?: IconAvatarSize;
}
export const IconAvatar: React.FC<IconAvatarProps> = pureComponent(({ className, size = IconAvatarSize.Medium, colorScheme, icon }) => (<HStack align="center" justify="center" display="inline" className={withHighlightSol(cx(className, "IconAvatar", "IconAvatar--" + IconAvatarSize[size].toLowerCase(), "IconAvatar--" + IconAvatarColorScheme[colorScheme].toLowerCase()))}>
            {icon}
        </HStack>));
IconAvatar.displayName = "IconAvatar";
