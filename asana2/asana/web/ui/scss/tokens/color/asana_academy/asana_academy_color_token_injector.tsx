import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<AsanaAcademyColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "asana-academy-icon": {
        defaultValue: "#690031",
        darkValue: "#ffeaec",
    },
};
export type AsanaAcademyColorTokenInjectorTokenName = "asana-academy-icon";
export interface AsanaAcademyColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<AsanaAcademyColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const AsanaAcademyColorTokenInjector: React.FC<AsanaAcademyColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
AsanaAcademyColorTokenInjector.displayName = "AsanaAcademyColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<AsanaAcademyColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<AsanaAcademyColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<AsanaAcademyColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<AsanaAcademyColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<AsanaAcademyColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: AsanaAcademyColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: AsanaAcademyColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
