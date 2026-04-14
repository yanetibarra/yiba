import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<WgoPillColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "wgo-pill-background": {
        defaultValue: "#e0e1e3",
        darkValue: "#313436",
        flags: {
            maroon: {
                lightValue: "#f6edf1",
                darkValue: "#3d2e35",
            },
            forest: {
                lightValue: "#eaf2f0",
                darkValue: "#253732",
            },
            midnight: {
                lightValue: "#edf0f7",
                darkValue: "#2d3340",
            },
        },
    },
    "wgo-pill-background-ramp": {
        defaultValue: "#e8e9ea",
        darkValue: "#313436",
    },
    "wgo-pill-background-ramp-hover": {
        defaultValue: "#e0e1e3",
        darkValue: "#404244",
    },
};
export type WgoPillColorTokenInjectorTokenName = "wgo-pill-background" | "wgo-pill-background-ramp" | "wgo-pill-background-ramp-hover";
export interface WgoPillColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<WgoPillColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const WgoPillColorTokenInjector: React.FC<WgoPillColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
WgoPillColorTokenInjector.displayName = "WgoPillColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<WgoPillColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<WgoPillColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<WgoPillColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<WgoPillColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<WgoPillColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: WgoPillColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: WgoPillColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
