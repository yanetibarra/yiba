import { allAvatarSizes, type AvatarSize } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import type { IconSize } from "asana/web/ui/icons/icon";
import type { MiniIconSize } from "asana/web/ui/icons/mini_icon";
import React from "react";
export type IconAvatarSize = Exclude<AvatarSize, "sizing-120">;
export type PrimaryIconDefs = Record<Exclude<IconAvatarSize, "sizing-16">, React.ReactElement> & {
    "sizing-16": null;
};
export type NonPrimaryIconDefs = Record<IconAvatarSize, React.ReactElement>;
export const allIconAvatarSizes: IconAvatarSize[] = allAvatarSizes.filter(size => size !== "sizing-120");
export type PlaceholderAvatarSize = Exclude<AvatarSize, "sizing-16">;
export const allPlaceholderAvatarSizes: PlaceholderAvatarSize[] = allAvatarSizes.filter((size): size is PlaceholderAvatarSize => size !== "sizing-16");
export type PlaceholderIconDefs = Record<PlaceholderAvatarSize, React.ReactElement>;
export const createPrimaryIconDefs = (miniIcon: React.ReactElement<{
    size: MiniIconSize;
}>, icon: React.ReactElement<{
    size: IconSize;
}>): PrimaryIconDefs => {
    const mini = React.cloneElement(miniIcon, { size: "small" });
    const regular = React.cloneElement(icon, { size: "small" });
    const largeMini = React.cloneElement(miniIcon, { size: "large" });
    return {
        "sizing-16": null,
        "sizing-20": mini,
        "sizing-24": mini,
        "sizing-28": regular,
        "sizing-36": regular,
        "sizing-48": largeMini,
    };
};
export const createNonPrimaryIconDefs = (miniIcon: React.ReactElement<{
    size: MiniIconSize;
}>, icon: React.ReactElement<{
    size: IconSize;
}>): NonPrimaryIconDefs => {
    const mini = React.cloneElement(miniIcon, { size: "small" });
    const regular = React.cloneElement(icon, { size: "small" });
    const largeMini = React.cloneElement(miniIcon, { size: "large" });
    return {
        "sizing-16": regular,
        "sizing-20": mini,
        "sizing-24": mini,
        "sizing-28": regular,
        "sizing-36": regular,
        "sizing-48": largeMini,
    };
};
export const createPlaceholderIconDefs = (miniIcon: React.ReactElement<{
    size: MiniIconSize;
}>, icon: React.ReactElement<{
    size: IconSize;
}>): PlaceholderIconDefs => {
    const mini = React.cloneElement(miniIcon, { size: "small" });
    const regular = React.cloneElement(icon, { size: "small" });
    const largeMini = React.cloneElement(miniIcon, { size: "large" });
    const largeIcon = React.cloneElement(icon, { size: "large" });
    return {
        "sizing-20": mini,
        "sizing-24": mini,
        "sizing-28": regular,
        "sizing-36": regular,
        "sizing-48": largeMini,
        "sizing-120": largeIcon,
    };
};
