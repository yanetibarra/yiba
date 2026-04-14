import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<CustomFieldNudgeColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "custom-field-nudge-background": {
        defaultValue: "#fff3f2",
        darkValue: "#440120",
    },
    "custom-field-nudge-border": {
        defaultValue: "#ffe3e0",
        darkValue: "#690031",
    },
    "custom-field-nudge-text": {
        defaultValue: "#690031",
        darkValue: "#FFF5F6",
    },
    "custom-field-nudge-icon": {
        defaultValue: "#690031",
        darkValue: "#FFF5F6",
    },
};
export type CustomFieldNudgeColorTokenInjectorTokenName = "custom-field-nudge-background" | "custom-field-nudge-border" | "custom-field-nudge-text" | "custom-field-nudge-icon";
export interface CustomFieldNudgeColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<CustomFieldNudgeColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const CustomFieldNudgeColorTokenInjector: React.FC<CustomFieldNudgeColorTokenInjectorProps> = ({ render, services }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
CustomFieldNudgeColorTokenInjector.displayName = "CustomFieldNudgeColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<CustomFieldNudgeColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<CustomFieldNudgeColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<CustomFieldNudgeColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<CustomFieldNudgeColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<CustomFieldNudgeColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: CustomFieldNudgeColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: CustomFieldNudgeColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
