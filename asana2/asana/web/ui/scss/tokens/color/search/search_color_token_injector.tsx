import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<SearchColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "search-highlight-background": {
        defaultValue: "#feedd9",
        darkValue: "#443015",
        deuteranopiaValue: "#eeebc2",
        darkDeuteranopiaValue: "#2c2b16",
    },
    "search-highlight-background-strong": {
        defaultValue: "#feedd9",
        darkValue: "#feedd9",
    },
};
export type SearchColorTokenInjectorTokenName = "search-highlight-background" | "search-highlight-background-strong";
export interface SearchColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<SearchColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const SearchColorTokenInjector: React.FC<SearchColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
SearchColorTokenInjector.displayName = "SearchColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<SearchColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<SearchColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<SearchColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<SearchColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<SearchColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: SearchColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: SearchColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
