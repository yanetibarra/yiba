import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<A11yColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "a11y-selected-border-active": {
        defaultValue: "#4273d1",
        darkValue: "#ffffff",
        flags: {
            mono: {
                lightValue: "#1d1f21",
                darkValue: "#ffffff",
            },
        },
    },
    "a11y-selected-border-active-inverse": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
};
export type A11yColorTokenInjectorTokenName = "a11y-selected-border-active" | "a11y-selected-border-active-inverse";
export interface A11yColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<A11yColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const A11yColorTokenInjector: React.FC<A11yColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
A11yColorTokenInjector.displayName = "A11yColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<A11yColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<A11yColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<A11yColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<A11yColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<A11yColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: A11yColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: A11yColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
