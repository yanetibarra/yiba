import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<LightAssetColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "light-asset-background": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "light-asset-text": {
        defaultValue: "#1d1f21",
        darkValue: "#1d1f21",
        flags: {
            maroon: {
                lightValue: "#271b21",
                darkValue: "#271b21",
            },
            forest: {
                lightValue: "#15221f",
                darkValue: "#15221f",
            },
            midnight: {
                lightValue: "#1b1f29",
                darkValue: "#1b1f29",
            },
        },
    },
};
export type LightAssetColorTokenInjectorTokenName = "light-asset-background" | "light-asset-text";
export interface LightAssetColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<LightAssetColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const LightAssetColorTokenInjector: React.FC<LightAssetColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
LightAssetColorTokenInjector.displayName = "LightAssetColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<LightAssetColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<LightAssetColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<LightAssetColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<LightAssetColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<LightAssetColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: LightAssetColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: LightAssetColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
