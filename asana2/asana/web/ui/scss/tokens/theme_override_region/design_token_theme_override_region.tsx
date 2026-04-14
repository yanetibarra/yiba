import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { Flags } from "asana/web/ui/scss/tokens/interfaces/color_token_interfaces";
import { DesignTokenThemeOverrideRegionInternal, type DarkModeSetting, } from "asana/web/ui/scss/tokens/theme_override_region/internal/design_token_theme_override_region_internal";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type DesignTokenThemeOverrideRegionContext = {
    darkModeSettingOverride?: DarkModeSetting;
    flagOverrides?: Flags[];
};
export const DesignTokenThemeOverrideRegionReactContext: React.Context<DesignTokenThemeOverrideRegionContext> = React.createContext<DesignTokenThemeOverrideRegionContext>({});
export const useDesignTokenThemeOverrideRegionContext = (): DesignTokenThemeOverrideRegionContext => {
    return React.useContext(DesignTokenThemeOverrideRegionReactContext);
};
export interface DesignTokenThemeOverrideRegionProps {
    children?: React.ReactElement<{
        className?: string;
    }>;
    className?: string;
    darkModeSetting?: DarkModeSetting;
    flags?: Flags[];
    services: UiServiceSet;
}
export const DesignTokenThemeOverrideRegion: React.FC<DesignTokenThemeOverrideRegionProps> = ({ children, className, darkModeSetting = "light", flags = [], services, }) => {
    if (!children) {
        return null;
    }
    else {
        return React.createElement(DesignTokenThemeOverrideRegionReactContext.Provider, {
            value: {
                darkModeSettingOverride: darkModeSetting,
                flagOverrides: flags,
            },
        }, <DesignTokenThemeOverrideRegionInternal className={cx("DesignTokenThemeOverrideRegion", className)} darkModeSetting={darkModeSetting} flags={flags}>
                {children}
            </DesignTokenThemeOverrideRegionInternal>);
    }
};
DesignTokenThemeOverrideRegion.displayName = "DesignTokenThemeOverrideRegion";
