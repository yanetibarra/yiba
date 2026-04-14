import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import type DocumentService from "asana/web/services/document_service/document_service";
import * as ColorTokenInterfaces from "asana/web/ui/scss/tokens/interfaces/color_token_interfaces";
import { FLAGS } from "asana/web/ui/scss/tokens/interfaces/color_token_interfaces";
import { useDesignTokenThemeOverrideRegionContext } from "asana/web/ui/scss/tokens/theme_override_region/design_token_theme_override_region";
import { useAsanaMutationObserver } from "asana/web/ui/util/asana_mutation_observer";
import { useMediaMatch, getMediaQueryList } from "asana/web/ui/util/media_match";
import type * as Immutable from "immutable";
import * as Maybe from "luna/web/tsutil/maybe";
import React from "react";
export const SYSTEM_PREFERS_DARK_COLOR_SCHEME_QUERY = "(prefers-color-scheme: dark)";
export type ColorTokenInjectorInternalDarkModeValue = "light" | "dark";
export type ColorTokenInjectorInternalColorTokenDefinition<S> = {
    defaultValue: S;
    darkValue: S;
    deuteranopiaValue?: S;
    darkDeuteranopiaValue?: S;
    flags?: Partial<Record<ColorTokenInterfaces.Flags, {
        lightValue?: S;
        darkValue?: S;
        deuteranopiaValue?: S;
        darkDeuteranopiaValue?: S;
    }>>;
};
export interface ColorTokenInjectorInternalProps<T, S> {
    tokenDefinitions: Immutable.Collection<T, ColorTokenInjectorInternalColorTokenDefinition<S>>;
    render: (computedTokens: Immutable.Collection<T, S>) => React.ReactElement | null;
    services: UiServiceSet;
    flags?: Partial<Record<ColorTokenInterfaces.Flags, boolean>>;
}
export const ColorTokenInjectorInternal = <T, S>({ render, ...restProps }: ColorTokenInjectorInternalProps<T, S>): React.ReactElement<any, string | React.JSXElementConstructor<any>> | null => {
    const computedTokens = useComputedColorTokens(restProps);
    return Maybe.isSome(computedTokens) ? render(computedTokens) : null;
};
(ColorTokenInjectorInternal as any).displayName = "ColorTokenInjectorInternal";
export const useComputedColorTokens = <T, S>({ tokenDefinitions, services, flags, }: Omit<ColorTokenInjectorInternalProps<T, S>, "render">): null | Immutable.Collection<T, S> => {
    const [inferredUserDarkModeSetting, setInferredUserDarkModeSetting] = React.useState<ColorTokenInterfaces.DarkModeSetting>();
    const [inferredColorFriendlyMode, setInferredColorFriendlyMode] = React.useState<ColorTokenInterfaces.ColorFriendlyMode>();
    const [inferredFlags, setInferredFlags] = React.useState<Partial<Record<ColorTokenInterfaces.Flags, boolean>>>();
    const computeDarkModeValueFromState = React.useCallback(({ systemDarkModeValue, darkModeSettingOverride, }: {
        systemDarkModeValue: ColorTokenInjectorInternalDarkModeValue;
        darkModeSettingOverride?: "light" | "dark";
    }): ColorTokenInjectorInternalDarkModeValue => {
        return _getComputedDarkModeValue({
            inferredUserDarkModeSetting,
            systemDarkModeValue,
            darkModeSettingOverride,
        });
    }, [inferredUserDarkModeSetting]);
    const { darkModeSettingOverride } = useDesignTokenThemeOverrideRegionContext();
    const doesMatchDarkColorScheme = useMediaMatch({
        mediaQueryToCheck: SYSTEM_PREFERS_DARK_COLOR_SCHEME_QUERY,
        services,
    });
    const computeTokensReactive = React.useCallback((attr: {
        doesMatchDarkColorScheme: boolean;
        darkModeSettingOverride?: "light" | "dark";
    }): Immutable.Collection<T, S> => {
        const systemDarkModeValue = attr.doesMatchDarkColorScheme ? "dark" : "light";
        return _computeTokens(tokenDefinitions, computeDarkModeValueFromState({
            systemDarkModeValue,
            darkModeSettingOverride: attr.darkModeSettingOverride,
        }), inferredColorFriendlyMode, flags || inferredFlags);
    }, [
        computeDarkModeValueFromState,
        inferredColorFriendlyMode,
        tokenDefinitions,
        flags,
        inferredFlags,
    ]);
    const updateInferredSettings = React.useCallback(() => {
        setInferredUserDarkModeSetting(_getInferredDarkModeSettingNonReactive(services.document));
        setInferredColorFriendlyMode(_getColorFriendlyModeSettingNonReactive(services.document));
        setInferredFlags(_getInferredFlagsNonReactive(services.document));
    }, [services.document]);
    React.useEffect(updateInferredSettings, [updateInferredSettings]);
    useAsanaMutationObserver(services.document.body(), updateInferredSettings, {
        attributes: true,
        attributeFilter: ["class"],
        subtree: false,
    });
    const shouldRenderTokens = Maybe.isSome(doesMatchDarkColorScheme) &&
        Maybe.isSome(inferredUserDarkModeSetting) &&
        Maybe.isSome(inferredColorFriendlyMode) &&
        Maybe.isSome(inferredFlags);
    if (!shouldRenderTokens) {
        return null;
    }
    const computedTokens = computeTokensReactive({
        doesMatchDarkColorScheme,
        darkModeSettingOverride,
    });
    return computedTokens;
};
export const _computeTokensNonReactive = function <T, S>({ tokenDefinitions, services, darkModeSettingOverride, flags, }: {
    tokenDefinitions: Immutable.Collection<T, ColorTokenInjectorInternalColorTokenDefinition<S>>;
    services: UiServiceSet;
    darkModeSettingOverride?: "light" | "dark";
    flags?: Partial<Record<ColorTokenInterfaces.Flags, boolean>>;
}): Immutable.Collection<T, S> {
    return _computeTokens(tokenDefinitions, _getComputedDarkModeValue({
        inferredUserDarkModeSetting: _getInferredDarkModeSettingNonReactive(services.document),
        systemDarkModeValue: getMediaQueryList(SYSTEM_PREFERS_DARK_COLOR_SCHEME_QUERY, services)
            ?.matches
            ? "dark"
            : "light",
        darkModeSettingOverride,
    }), _getColorFriendlyModeSettingNonReactive(services.document), flags);
};
export const _computeTokenForServerUi = function <T extends string, S>(tokenName: T, tokenDefinitions: Record<T, ColorTokenInjectorInternalColorTokenDefinition<S>>, services: {
    designTokenService: DesignTokenService;
}): S {
    const { defaultValue, deuteranopiaValue } = tokenDefinitions[tokenName];
    if (deuteranopiaValue &&
        services.designTokenService.getColorFriendlyModeOrDefault() ===
            ColorTokenInterfaces.colorModes.Deuteranopia) {
        return deuteranopiaValue;
    }
    else {
        return defaultValue;
    }
};
function _getComputedDarkModeValue({ inferredUserDarkModeSetting, systemDarkModeValue, darkModeSettingOverride, }: {
    inferredUserDarkModeSetting?: ColorTokenInterfaces.DarkModeSetting;
    systemDarkModeValue?: ColorTokenInjectorInternalDarkModeValue;
    darkModeSettingOverride?: "light" | "dark";
}) {
    if (darkModeSettingOverride) {
        return darkModeSettingOverride;
    }
    else if (!inferredUserDarkModeSetting || !systemDarkModeValue) {
        return "light";
    }
    else {
        switch (inferredUserDarkModeSetting) {
            case "light":
                return "light";
            case "systemSetting":
                return systemDarkModeValue;
            case "dark":
                return "dark";
        }
    }
}
function _getColorFriendlyModeSettingNonReactive(documentService: DocumentService): ColorTokenInterfaces.ColorFriendlyMode {
    if (documentService.body().classList.contains(ColorTokenInterfaces.DEUTERANOPIA_MODE_CLASS_NAME)) {
        return ColorTokenInterfaces.colorModes.Deuteranopia;
    }
    else {
        return ColorTokenInterfaces.colorModes.None;
    }
}
function _getInferredDarkModeSettingNonReactive(documentService: DocumentService): ColorTokenInterfaces.DarkModeSetting {
    const classList = documentService.body().classList;
    if (classList.contains(ColorTokenInterfaces.SYSTEM_DARK_MODE_CLASS_NAME)) {
        return "systemSetting";
    }
    else if (classList.contains(ColorTokenInterfaces.DARK_MODE_CLASS_NAME)) {
        return "dark";
    }
    else {
        return "light";
    }
}
function _getInferredFlagsNonReactive(documentService: DocumentService): Partial<Record<ColorTokenInterfaces.Flags, boolean>> {
    const classList = documentService.body().classList;
    const flags: Partial<Record<ColorTokenInterfaces.Flags, boolean>> = {};
    const allFlags: ColorTokenInterfaces.Flags[] = Object.keys(FLAGS) as ColorTokenInterfaces.Flags[];
    for (const flag of allFlags) {
        const className = ColorTokenInterfaces.makeClassNameForFlag(flag);
        flags[flag] = classList.contains(className);
    }
    return flags;
}
const _computeTokens = function <T, S>(tokenDefinitions: Immutable.Collection<T, ColorTokenInjectorInternalColorTokenDefinition<S>>, darkModeValue: ColorTokenInjectorInternalDarkModeValue, inferredColorFriendlyMode?: ColorTokenInterfaces.ColorFriendlyMode, flags?: Partial<Record<ColorTokenInterfaces.Flags, boolean>>): Immutable.Collection<T, S> {
    return tokenDefinitions.map(({ darkValue, defaultValue, deuteranopiaValue, darkDeuteranopiaValue, flags: tokenFlags, }: ColorTokenInjectorInternalColorTokenDefinition<S>) => {
        if (flags && tokenFlags) {
            for (const [flagName, flagEnabled] of Object.entries(flags)) {
                const flagConfig = tokenFlags[flagName as ColorTokenInterfaces.Flags];
                if (flagEnabled && flagConfig) {
                    if (inferredColorFriendlyMode ===
                        ColorTokenInterfaces.colorModes.Deuteranopia) {
                        switch (darkModeValue) {
                            case "light":
                                if (flagConfig.deuteranopiaValue !== undefined) {
                                    return flagConfig.deuteranopiaValue;
                                }
                                break;
                            case "dark":
                                if (flagConfig.darkDeuteranopiaValue !== undefined) {
                                    return flagConfig.darkDeuteranopiaValue;
                                }
                                if (flagConfig.deuteranopiaValue !== undefined) {
                                    return flagConfig.deuteranopiaValue;
                                }
                                break;
                        }
                    }
                    switch (darkModeValue) {
                        case "light":
                            if (flagConfig.lightValue !== undefined) {
                                return flagConfig.lightValue;
                            }
                            break;
                        case "dark":
                            if (flagConfig.darkValue !== undefined) {
                                return flagConfig.darkValue;
                            }
                            break;
                    }
                }
            }
        }
        if (inferredColorFriendlyMode === ColorTokenInterfaces.colorModes.Deuteranopia &&
            deuteranopiaValue) {
            switch (darkModeValue) {
                case "light":
                    return deuteranopiaValue;
                case "dark":
                    return darkDeuteranopiaValue ?? deuteranopiaValue;
            }
        }
        else {
            switch (darkModeValue) {
                case "light":
                    return defaultValue;
                case "dark":
                    return darkValue;
            }
        }
    });
};
