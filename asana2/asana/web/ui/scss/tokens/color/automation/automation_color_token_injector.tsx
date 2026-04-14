import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<AutomationColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "automation-background": {
        defaultValue: "#f2f3f4",
        darkValue: "#252728",
        flags: {
            maroon: {
                lightValue: "#fbf5f7",
                darkValue: "#33272d",
            },
            forest: {
                lightValue: "#f2f8f6",
                darkValue: "#212f2b",
            },
            midnight: {
                lightValue: "#f5f7fc",
                darkValue: "#272b36",
            },
        },
    },
    "automation-background-dots": {
        defaultValue: "#c4c6c8",
        darkValue: "#4f5052",
        flags: {
            maroon: {
                lightValue: "#c8b9bf",
                darkValue: "#5d4952",
            },
            forest: {
                lightValue: "#b1c2bd",
                darkValue: "#3f554f",
            },
            midnight: {
                lightValue: "#b8becb",
                darkValue: "#485061",
            },
        },
    },
    "automation-icon": {
        defaultValue: "#757677",
        darkValue: "#9ea0a2",
    },
    "automation-icon-hover": {
        defaultValue: "#1d1f21",
        darkValue: "#f2f3f4",
    },
    "automation-recommended-presets-icon-fill": {
        defaultValue: "#335fb5",
        darkValue: "#4273d1",
    },
    "automation-recommended-presets-icon-background": {
        defaultValue: "#e9f1fe",
        darkValue: "#131f33",
    },
    "automation-routing-presets-icon-fill": {
        defaultValue: "#5da182",
        darkValue: "#5da182",
    },
    "automation-routing-presets-icon-background": {
        defaultValue: "#e9faf1",
        darkValue: "#083222",
    },
    "automation-agile-presets-icon-fill": {
        defaultValue: "#ecbd85",
        darkValue: "#ecbd85",
    },
    "automation-agile-presets-icon-background": {
        defaultValue: "#fef6ee",
        darkValue: "#372918",
    },
    "automation-integrations-presets-icon-fill": {
        defaultValue: "#757677",
        darkValue: "#9ea0a2",
    },
    "automation-integrations-presets-icon-background": {
        defaultValue: "#f2f3f4",
        darkValue: "#1d1f21",
    },
};
export type AutomationColorTokenInjectorTokenName = "automation-background" | "automation-background-dots" | "automation-icon" | "automation-icon-hover" | "automation-recommended-presets-icon-fill" | "automation-recommended-presets-icon-background" | "automation-routing-presets-icon-fill" | "automation-routing-presets-icon-background" | "automation-agile-presets-icon-fill" | "automation-agile-presets-icon-background" | "automation-integrations-presets-icon-fill" | "automation-integrations-presets-icon-background";
export interface AutomationColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<AutomationColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const AutomationColorTokenInjector: React.FC<AutomationColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
AutomationColorTokenInjector.displayName = "AutomationColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<AutomationColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<AutomationColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<AutomationColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<AutomationColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<AutomationColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: AutomationColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: AutomationColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
