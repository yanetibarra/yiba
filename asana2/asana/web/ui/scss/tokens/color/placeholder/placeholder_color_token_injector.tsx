import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<PlaceholderColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "placeholder-background": {
        defaultValue: "rgba(37, 39, 40, 0.06)",
        darkValue: "rgba(255, 255, 255, 0.11)",
        flags: {
            maroon: {
                lightValue: "#ede1e6",
                darkValue: "#3d2e35",
            },
            forest: {
                lightValue: "#dbe8e4",
                darkValue: "#253732",
            },
            midnight: {
                lightValue: "#e0e5ef",
                darkValue: "#2d3340",
            },
        },
    },
};
export type PlaceholderColorTokenInjectorTokenName = "placeholder-background";
export interface PlaceholderColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<PlaceholderColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const PlaceholderColorTokenInjector: React.FC<PlaceholderColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
PlaceholderColorTokenInjector.displayName = "PlaceholderColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<PlaceholderColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<PlaceholderColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<PlaceholderColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<PlaceholderColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<PlaceholderColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: PlaceholderColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: PlaceholderColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
