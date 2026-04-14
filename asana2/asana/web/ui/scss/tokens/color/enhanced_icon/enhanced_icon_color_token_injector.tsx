import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<EnhancedIconColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "enhanced-icon-strong": {
        defaultValue: "#636261",
        darkValue: "#B2B0AF",
    },
    "enhanced-icon-weak": {
        defaultValue: "#b2b0af",
        darkValue: "#636261",
    },
    "enhanced-icon-purple-strong": {
        defaultValue: "#4a3dcf",
        darkValue: "#A49BFA",
    },
    "enhanced-icon-purple-weak": {
        defaultValue: "#a49bfa",
        darkValue: "#4A3DCF",
    },
    "enhanced-icon-blue-strong": {
        defaultValue: "#1e61e6",
        darkValue: "#92B7FF",
    },
    "enhanced-icon-blue-weak": {
        defaultValue: "#92b7ff",
        darkValue: "#1E61E6",
    },
    "enhanced-icon-green-strong": {
        defaultValue: "#238b5c",
        darkValue: "#8ED4B4",
    },
    "enhanced-icon-green-weak": {
        defaultValue: "#8ed4b4",
        darkValue: "#238B5C",
    },
    "enhanced-icon-orange-strong": {
        defaultValue: "#e05827",
        darkValue: "#FFAE90",
    },
    "enhanced-icon-orange-weak": {
        defaultValue: "#ffae90",
        darkValue: "#E05827",
    },
    "enhanced-icon-yellow-strong": {
        defaultValue: "#ea9e06",
        darkValue: "#FFC966",
    },
    "enhanced-icon-yellow-weak": {
        defaultValue: "#ffc966",
        darkValue: "#EA9E06",
    },
};
export type EnhancedIconColorTokenInjectorTokenName = "enhanced-icon-strong" | "enhanced-icon-weak" | "enhanced-icon-purple-strong" | "enhanced-icon-purple-weak" | "enhanced-icon-blue-strong" | "enhanced-icon-blue-weak" | "enhanced-icon-green-strong" | "enhanced-icon-green-weak" | "enhanced-icon-orange-strong" | "enhanced-icon-orange-weak" | "enhanced-icon-yellow-strong" | "enhanced-icon-yellow-weak";
export interface EnhancedIconColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<EnhancedIconColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const EnhancedIconColorTokenInjector: React.FC<EnhancedIconColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
EnhancedIconColorTokenInjector.displayName = "EnhancedIconColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<EnhancedIconColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<EnhancedIconColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<EnhancedIconColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<EnhancedIconColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<EnhancedIconColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: EnhancedIconColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: EnhancedIconColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
