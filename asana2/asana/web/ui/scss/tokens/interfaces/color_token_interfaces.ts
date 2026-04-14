export const darkModeSettingValues = ["light", "dark", "systemSetting"] as const;
export type DarkModeSetting = (typeof darkModeSettingValues)[number];
export type ColorFriendlyMode = "none" | "deuteranopia";
export const colorModes = {
    None: "none" as ColorFriendlyMode,
    Deuteranopia: "deuteranopia" as ColorFriendlyMode,
};
export const SYSTEM_DARK_MODE_CLASS_NAME = "DesignTokenThemeSelectors-theme--systemDarkMode";
export const DARK_MODE_CLASS_NAME = "DesignTokenThemeSelectors-theme--darkMode";
export const DEUTERANOPIA_MODE_CLASS_NAME = "DesignTokenThemeSelectors-theme--deuteranopiaMode";
export const MAROON_MODE_CLASS_NAME = "DesignTokenThemeSelectors-theme--maroon";
export const GRAY_NAV_CLASS_NAME = "DesignTokenThemeSelectors-theme--grayNav";
export const DESIGN_TOKENS_DEFAULT_NAME = "DesignTokensDefault";
export const HOME_BACKGROUND_UPDATE = "DesignTokenThemeSelectors-theme--homeBackgroundUpdate";
export const FLAGS = {
    maroon: "maroon",
    forest: "forest",
    midnight: "midnight",
    grayNav: "grayNav",
    blacklight: "blacklight",
    sunlight: "sunlight",
    purplelight: "purplelight",
    blueUpsells: "blueUpsells",
    coralUpsells: "coralUpsells",
    purpleUpsells: "purpleUpsells",
    shadowRefreshNoShadow: "shadowRefreshNoShadow",
    shadowRefreshIncreasedOpacityV2: "shadowRefreshIncreasedOpacityV2",
    chartTokensV2: "chartTokensV2",
    mono: "mono",
    pastelCustomization: "pastelCustomization",
    tokensAdjustT2Ramps: "tokensAdjustT2Ramps",
    homeBackgroundUpdate: "homeBackgroundUpdate",
    ai2026BrandingAdjustment: "ai2026BrandingAdjustment",
} as const;
export type Flags = keyof typeof FLAGS;
export const makeClassNameForFlag = (flag: string) => {
    return `DesignTokenThemeSelectors-theme--${flag}`;
};
