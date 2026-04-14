import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<AsanaGovColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "asana-gov-chip-background": {
        defaultValue: "#cbefff",
        darkValue: "#222875",
    },
};
export type AsanaGovColorTokenInjectorTokenName = "asana-gov-chip-background";
export interface AsanaGovColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<AsanaGovColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const AsanaGovColorTokenInjector: React.FC<AsanaGovColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
AsanaGovColorTokenInjector.displayName = "AsanaGovColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<AsanaGovColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<AsanaGovColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<AsanaGovColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<AsanaGovColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<AsanaGovColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: AsanaGovColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: AsanaGovColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
