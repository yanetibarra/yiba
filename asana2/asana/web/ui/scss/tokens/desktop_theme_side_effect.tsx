import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { ColorThemeProps } from "asana/web/services/desktop/desktop_service";
import type * as ColorTokenInterfaces from "asana/web/ui/scss/tokens/interfaces/color_token_interfaces";
import React from "react";
export interface DesktopThemeSideEffectProps {
    darkModeSetting: ColorTokenInterfaces.DarkModeSetting;
    isGrayNavEnabled: boolean;
    isMaroonEnabled: boolean;
    isForestEnabled: boolean;
    isMidnightEnabled: boolean;
    operatingSystemSetting: "dark" | "light";
    services: UiServiceSet;
}
export const DesktopThemeSideEffect: React.FC<DesktopThemeSideEffectProps> = ({ darkModeSetting: darkModeSettingProp, operatingSystemSetting, isGrayNavEnabled, isMaroonEnabled, isForestEnabled, isMidnightEnabled, services, }) => {
    React.useEffect(() => {
        const colorThemeProps = (): ColorThemeProps => {
            const appliedAsanaTheme: "light" | "dark" = darkModeSettingProp === "systemSetting"
                ? operatingSystemSetting
                : darkModeSettingProp;
            let darkModeValueToSet: "light" | "dark";
            switch (appliedAsanaTheme) {
                case "dark":
                    darkModeValueToSet = "dark";
                    break;
                case "light":
                    if (isGrayNavEnabled) {
                        darkModeValueToSet = "light";
                    }
                    else {
                        darkModeValueToSet = "dark";
                    }
                    break;
            }
            return {
                darkModeSetting: darkModeValueToSet,
                isGrayNavEnabled,
                isMaroonEnabled,
                isForestEnabled,
                isMidnightEnabled,
            };
        };
        try {
            services.desktop.sendColorThemeProps(colorThemeProps());
        }
        catch (e) {
            const error = e as Error | undefined;
            services.errorNotification.recordWarning("Failed to send color theme properties", {
                error,
                metadata: { errorName: error?.name, errorMessage: error?.message },
            });
        }
    }, [
        isGrayNavEnabled,
        isMaroonEnabled,
        isForestEnabled,
        isMidnightEnabled,
        darkModeSettingProp,
        operatingSystemSetting,
        services,
    ]);
    return null;
};
DesktopThemeSideEffect.displayName = "DesktopThemeSideEffect";
