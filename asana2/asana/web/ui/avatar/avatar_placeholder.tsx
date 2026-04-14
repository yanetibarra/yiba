import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { AvatarPhotoSize } from "asana/web/ui/avatar/avatar_photo";
import { CircleAvatarPlaceholder } from "asana/web/ui/avatar/circle_avatar_placeholder";
import { createPlaceholderIconDefs, type PlaceholderAvatarSize, type PlaceholderIconDefs, } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { UserIcon } from "asana/web/ui/icons/user_icon";
import { UserMiniIcon } from "asana/web/ui/icons/user_mini_icon";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import type React from "react";
export import AvatarPlaceholderSize = AvatarPhotoSize;
const defaultUserIconDefs = createPlaceholderIconDefs(<UserMiniIcon />, <UserIcon />);
const nonSizedIconDefs = (icon: React.ReactElement): PlaceholderIconDefs => ({
    "sizing-20": icon,
    "sizing-24": icon,
    "sizing-28": icon,
    "sizing-36": icon,
    "sizing-48": icon,
    "sizing-120": icon,
});
export const mapToPlaceholderAvatarSize = (size: AvatarPlaceholderSize): PlaceholderAvatarSize => {
    switch (size) {
        case AvatarPlaceholderSize.XSmall:
            return "sizing-20";
        case AvatarPlaceholderSize.Small:
            return "sizing-24";
        case AvatarPlaceholderSize.Medium:
            return "sizing-28";
        case AvatarPlaceholderSize.Large:
            return "sizing-36";
        case AvatarPlaceholderSize.XLarge:
        case AvatarPlaceholderSize.Huge:
            return "sizing-48";
        case AvatarPlaceholderSize.Mega:
        case AvatarPlaceholderSize.XMega:
            return "sizing-120";
        default: {
            const _exhaustiveCheck: never = size;
            return _exhaustiveCheck;
        }
    }
};
export interface AvatarPlaceholderProps {
    className?: string;
    icon?: React.ReactElement;
    size?: AvatarPlaceholderSize;
    services: UiServiceSet;
}
export const AvatarPlaceholder: React.FC<AvatarPlaceholderProps> = pureComponent(({ className, icon, size = AvatarPlaceholderSize.Medium, services }) => {
    if (services.experiments.enabled("dsys_new_avatars")) {
        const iconDefs = icon ? nonSizedIconDefs(icon) : defaultUserIconDefs;
        return (<CircleAvatarPlaceholder className={className} size={mapToPlaceholderAvatarSize(size)} iconDefs={iconDefs}/>);
    }
    const defaultIcon = () => {
        switch (size) {
            case AvatarPlaceholderSize.XSmall:
            case AvatarPlaceholderSize.Small:
                return <UserMiniIcon />;
            case AvatarPlaceholderSize.Medium:
            case AvatarPlaceholderSize.Large:
                return <UserIcon />;
            case AvatarPlaceholderSize.XLarge:
                return <UserMiniIcon size="large"/>;
            case AvatarPlaceholderSize.Huge:
            case AvatarPlaceholderSize.Mega:
            case AvatarPlaceholderSize.XMega:
                return <UserIcon size="large"/>;
        }
    };
    return (<div className={withHighlightSol(cx("AvatarPlaceholder", `AvatarPlaceholder--${AvatarPlaceholderSize[size].toLowerCase()}`, className))}>
                {icon ?? defaultIcon()}
            </div>);
});
AvatarPlaceholder.displayName = "AvatarPlaceholder";
