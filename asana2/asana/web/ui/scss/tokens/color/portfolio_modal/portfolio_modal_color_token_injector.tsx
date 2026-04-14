import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<PortfolioModalColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "portfolio-modal-list-background": {
        defaultValue: "#e7fef0",
        darkValue: "#1C4031",
    },
    "portfolio-modal-monitor-work-list-background": {
        defaultValue: "#edfaff",
        darkValue: "#214B5C",
    },
    "portfolio-modal-workload-background": {
        defaultValue: "#fff0ff",
        darkValue: "#553555",
    },
};
export type PortfolioModalColorTokenInjectorTokenName = "portfolio-modal-list-background" | "portfolio-modal-monitor-work-list-background" | "portfolio-modal-workload-background";
export interface PortfolioModalColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<PortfolioModalColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const PortfolioModalColorTokenInjector: React.FC<PortfolioModalColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
PortfolioModalColorTokenInjector.displayName = "PortfolioModalColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<PortfolioModalColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<PortfolioModalColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<PortfolioModalColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<PortfolioModalColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<PortfolioModalColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: PortfolioModalColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: PortfolioModalColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
