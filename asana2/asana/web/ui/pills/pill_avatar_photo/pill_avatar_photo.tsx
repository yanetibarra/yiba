import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { AriaHidden } from "asana/web/ui/a11y/aria_hidden";
import { useBackgroundImageStyle, type AvatarPhotoColorIndex, } from "asana/web/ui/avatar/avatar_photo";
import { type CustomizationColor, styleNameForColor } from "asana/web/ui/colors/color_helpers";
import type { PillThemeablePresentationSize } from "asana/web/ui/pills/presentation/pill_themeable_presentation";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type PillAvatarPhotoSize = PillThemeablePresentationSize;
export type PillAvatarPhotoSpecialFeature = "ai";
export interface PillAvatarPhotoProps {
    size: PillAvatarPhotoSize;
    photoUrl?: string;
    className?: string;
    color?: CustomizationColor | null;
    colorIndex?: AvatarPhotoColorIndex | null;
    initials?: string;
    specialFeature?: PillAvatarPhotoSpecialFeature;
    children?: React.ReactNode;
    services: UiServiceSet;
}
export const formatBackgroundImageProperty = (photoUrl: string) => `url(${photoUrl})`;
export const combinePhotoUrls = (newPhotoUrl: string, oldPhotoUrl: string) => `${formatBackgroundImageProperty(newPhotoUrl)}, ${formatBackgroundImageProperty(oldPhotoUrl)}`;
export const PillAvatarPhoto: React.FC<PillAvatarPhotoProps> = ({ className, size, colorIndex, color, initials, specialFeature, children, photoUrl, services, }) => {
    const backgroundImage = useBackgroundImageStyle(photoUrl);
    return (<AriaHidden as="span" className={withHighlightSol(cx(className, "PillAvatarPhoto", "PillAvatarPhoto--" + (specialFeature ?? "default"), "PillAvatarPhoto--" + size.toLowerCase(), color
            ? `PillAvatarPhoto--color${styleNameForColor(color)}`
            : "PillAvatarPhoto--color" + colorIndex))}>
            
            <span className="PillAvatarPhoto-image" style={backgroundImage ? ({ backgroundImage } as React.CSSProperties) : undefined} role={backgroundImage ? "img" : undefined}/>
            {initials ? (<span className="PillAvatarPhoto-initials" aria-label={initials} aria-hidden/>) : null}
            {children}
        </AriaHidden>);
};
PillAvatarPhoto.displayName = "PillAvatarPhoto";
