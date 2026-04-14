import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { AriaHidden } from "asana/web/ui/a11y/aria_hidden";
import { CircleImageLoadingAvatar } from "asana/web/ui/avatar/circle_image_loading_avatar";
import type { AvatarSize } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { styleNameForColor, type CustomizationColor } from "asana/web/ui/colors/color_helpers";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export enum AvatarPhotoSize {
    XSmall,
    Small,
    Medium,
    Large,
    XLarge,
    Huge,
    Mega,
    XMega
}
export type AvatarPhotoSpecialFeature = "ai";
export type AvatarPhotoColorIndex = number;
export interface AvatarPhotoProps {
    size: AvatarPhotoSize;
    photoUrl?: string;
    className?: string;
    color?: CustomizationColor | null;
    colorIndex?: AvatarPhotoColorIndex | null;
    initials?: string;
    specialFeature?: AvatarPhotoSpecialFeature;
    children?: React.ReactNode;
    services: UiServiceSet;
}
const indexedColors = [
    "purple",
    "blue-green",
    "magenta",
    "pink",
    "blue",
    "yellow",
    "yellow-orange",
    "indigo",
] as const;
const mapToAvatarSize = (size: AvatarPhotoSize): AvatarSize => {
    switch (size) {
        case AvatarPhotoSize.XSmall:
            return "sizing-20";
        case AvatarPhotoSize.Small:
            return "sizing-24";
        case AvatarPhotoSize.Medium:
            return "sizing-28";
        case AvatarPhotoSize.Large:
            return "sizing-36";
        case AvatarPhotoSize.XLarge:
        case AvatarPhotoSize.Huge:
            return "sizing-48";
        case AvatarPhotoSize.Mega:
        case AvatarPhotoSize.XMega:
            return "sizing-120";
        default: {
            const _exhaustiveCheck: never = size;
            return _exhaustiveCheck;
        }
    }
};
export const formatBackgroundImageProperty = (photoUrl: string) => `url(${photoUrl})`;
export const combinePhotoUrls = (newPhotoUrl: string, oldPhotoUrl: string) => `${formatBackgroundImageProperty(newPhotoUrl)}, ${formatBackgroundImageProperty(oldPhotoUrl)}`;
export const useBackgroundImageStyle = (photoUrl?: string): string | undefined => {
    const oldUrl = React.useRef(photoUrl);
    let backgroundImage: string | undefined = photoUrl;
    if (photoUrl && oldUrl.current && photoUrl !== oldUrl.current) {
        backgroundImage = combinePhotoUrls(photoUrl, oldUrl.current);
    }
    else if (photoUrl) {
        backgroundImage = formatBackgroundImageProperty(photoUrl);
    }
    else {
        backgroundImage = undefined;
    }
    oldUrl.current = photoUrl;
    return backgroundImage;
};
export const AvatarPhoto: React.FC<AvatarPhotoProps> = pureComponent(({ className, size, color, colorIndex, initials, specialFeature, children, photoUrl, services, }) => {
    const backgroundImage = useBackgroundImageStyle(photoUrl);
    if (services.experiments.enabled("dsys_new_avatars") &&
        specialFeature === undefined &&
        !children) {
        const avatarColor = color ??
            (colorIndex !== null && colorIndex !== undefined
                ? indexedColors[colorIndex]
                : "none");
        return (<CircleImageLoadingAvatar className={className} size={mapToAvatarSize(size)} imgUrl={photoUrl ?? null} text={initials ?? ""} color={avatarColor} services={services}/>);
    }
    return (<AriaHidden as="span" className={withHighlightSol(cx(className, "AvatarPhoto", `AvatarPhoto--${specialFeature ?? "default"}`, `AvatarPhoto--${AvatarPhotoSize[size].toLowerCase()}`, color
            ? `AvatarPhoto--color${styleNameForColor(color)}`
            : `AvatarPhoto--color${colorIndex}`))}>
                
                <span className="AvatarPhoto-image" style={backgroundImage ? { backgroundImage } : undefined} role={backgroundImage ? "img" : undefined}/>
                {initials ? (<span className="AvatarPhoto-initials" aria-label={initials} aria-hidden/>) : null}
                {children}
            </AriaHidden>);
});
AvatarPhoto.displayName = "AvatarPhoto";
