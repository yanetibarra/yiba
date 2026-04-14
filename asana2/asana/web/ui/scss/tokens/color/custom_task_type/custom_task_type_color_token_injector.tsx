import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<CustomTaskTypeColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "custom-task-type-gray-icon": {
        defaultValue: "#757677",
        darkValue: "#9ea0a2",
    },
    "custom-task-type-gray-icon-hover": {
        defaultValue: "#1d1f21",
        darkValue: "#f2f3f4",
    },
    "custom-task-type-gray-icon-foreground": {
        defaultValue: "#ffffff",
        darkValue: "#1d1f21",
    },
    "custom-task-type-green-icon": {
        defaultValue: "#5da182",
        darkValue: "#5da182",
    },
    "custom-task-type-green-icon-hover": {
        defaultValue: "#439773",
        darkValue: "#8bc3a7",
    },
    "custom-task-type-green-icon-foreground": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "custom-task-type-blue-icon": {
        defaultValue: "#5588dd",
        darkValue: "#5588dd",
    },
    "custom-task-type-blue-icon-hover": {
        defaultValue: "#4876c3",
        darkValue: "#4876c3",
    },
    "custom-task-type-blue-icon-foreground": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "custom-task-type-purple-icon": {
        defaultValue: "#bb68ce",
        darkValue: "#bb68ce",
    },
    "custom-task-type-purple-icon-hover": {
        defaultValue: "#a555b7",
        darkValue: "#a555b7",
    },
    "custom-task-type-purple-icon-foreground": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "custom-task-type-red-icon": {
        defaultValue: "#e35a71",
        darkValue: "#d43d5d",
    },
    "custom-task-type-red-icon-hover": {
        defaultValue: "#d43d5d",
        darkValue: "#ef7c8b",
    },
    "custom-task-type-red-icon-foreground": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "custom-task-type-yellow-icon-fill": {
        defaultValue: "#b37d35",
        darkValue: "#ecbd85",
    },
    "custom-task-type-yellow-icon-fill-hover": {
        defaultValue: "#9f6b20",
        darkValue: "#f8d1a2",
    },
    "custom-task-type-yellow-icon-fill-foreground": {
        defaultValue: "#1d1f21",
        darkValue: "#1d1f21",
    },
    "custom-task-type-yellow-icon-outline": {
        defaultValue: "#bf8942",
        darkValue: "#ecbd85",
    },
    "custom-task-type-yellow-icon-outline-hover": {
        defaultValue: "#b37d35",
        darkValue: "#f8d1a2",
    },
    "custom-task-type-yellow-icon-outline-foreground": {
        defaultValue: "#bf8942",
        darkValue: "#ecbd85",
    },
    "custom-task-type-orange-icon": {
        defaultValue: "#dc6700",
        darkValue: "#dc6700",
    },
    "custom-task-type-orange-icon-hover": {
        defaultValue: "#bf5900",
        darkValue: "#bf5900",
    },
    "custom-task-type-orange-icon-foreground": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "custom-task-type-pink-icon": {
        defaultValue: "#e85080",
        darkValue: "#e85080",
    },
    "custom-task-type-pink-icon-hover": {
        defaultValue: "#d33b6e",
        darkValue: "#d33b6e",
    },
    "custom-task-type-pink-icon-foreground": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
};
export type CustomTaskTypeColorTokenInjectorTokenName = "custom-task-type-gray-icon" | "custom-task-type-gray-icon-hover" | "custom-task-type-gray-icon-foreground" | "custom-task-type-green-icon" | "custom-task-type-green-icon-hover" | "custom-task-type-green-icon-foreground" | "custom-task-type-blue-icon" | "custom-task-type-blue-icon-hover" | "custom-task-type-blue-icon-foreground" | "custom-task-type-purple-icon" | "custom-task-type-purple-icon-hover" | "custom-task-type-purple-icon-foreground" | "custom-task-type-red-icon" | "custom-task-type-red-icon-hover" | "custom-task-type-red-icon-foreground" | "custom-task-type-yellow-icon-fill" | "custom-task-type-yellow-icon-fill-hover" | "custom-task-type-yellow-icon-fill-foreground" | "custom-task-type-yellow-icon-outline" | "custom-task-type-yellow-icon-outline-hover" | "custom-task-type-yellow-icon-outline-foreground" | "custom-task-type-orange-icon" | "custom-task-type-orange-icon-hover" | "custom-task-type-orange-icon-foreground" | "custom-task-type-pink-icon" | "custom-task-type-pink-icon-hover" | "custom-task-type-pink-icon-foreground";
export interface CustomTaskTypeColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<CustomTaskTypeColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const CustomTaskTypeColorTokenInjector: React.FC<CustomTaskTypeColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
CustomTaskTypeColorTokenInjector.displayName = "CustomTaskTypeColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<CustomTaskTypeColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<CustomTaskTypeColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<CustomTaskTypeColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<CustomTaskTypeColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<CustomTaskTypeColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: CustomTaskTypeColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: CustomTaskTypeColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
