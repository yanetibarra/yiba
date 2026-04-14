import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<CardColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "card-background": {
        defaultValue: "#ffffff",
        darkValue: "#2a2c2e",
        flags: {
            maroon: {
                lightValue: "#ffffff",
                darkValue: "#33272d",
            },
            forest: {
                lightValue: "#ffffff",
                darkValue: "#212f2b",
            },
            midnight: {
                lightValue: "#ffffff",
                darkValue: "#272b36",
            },
        },
    },
};
export type CardColorTokenInjectorTokenName = "card-background";
export interface CardColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<CardColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const CardColorTokenInjector: React.FC<CardColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
CardColorTokenInjector.displayName = "CardColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<CardColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<CardColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<CardColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<CardColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<CardColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: CardColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: CardColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
