import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<PromoColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "promo-shroud": {
        defaultValue: "rgba(29, 31, 33, 0.5)",
        darkValue: "rgba(64, 66, 68, 0.5)",
    },
};
export type PromoColorTokenInjectorTokenName = "promo-shroud";
export interface PromoColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<PromoColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const PromoColorTokenInjector: React.FC<PromoColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
PromoColorTokenInjector.displayName = "PromoColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<PromoColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<PromoColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<PromoColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<PromoColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<PromoColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: PromoColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: PromoColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
