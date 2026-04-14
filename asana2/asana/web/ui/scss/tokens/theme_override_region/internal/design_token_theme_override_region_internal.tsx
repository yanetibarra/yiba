import * as ColorTokenInterfaces from "asana/web/ui/scss/tokens/interfaces/color_token_interfaces";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type DarkModeSetting = "light" | "dark";
export interface DesignTokenThemeOverrideRegionInternalProps {
    children?: React.ReactElement<{
        className?: string;
    }>;
    darkModeSetting: DarkModeSetting;
    flags?: ColorTokenInterfaces.Flags[];
    className?: string;
}
export const DesignTokenThemeOverrideRegionInternal: React.FC<DesignTokenThemeOverrideRegionInternalProps> = ({ className, darkModeSetting, flags = [], children }) => {
    return children
        ? React.cloneElement(children, {
            className: cx({
                [ColorTokenInterfaces.DARK_MODE_CLASS_NAME]: darkModeSetting === "dark",
            }, "DesignTokenThemeOverrideRegionInternal", `DesignTokenThemeOverrideRegionInternal--${darkModeSetting}`, children.props.className, className, ...flags.map(flag => ColorTokenInterfaces.makeClassNameForFlag(flag))),
        })
        : null;
};
DesignTokenThemeOverrideRegionInternal.displayName = "DesignTokenThemeOverrideRegionInternal";
