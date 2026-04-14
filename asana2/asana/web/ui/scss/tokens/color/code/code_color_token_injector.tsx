import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<CodeColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "code-text": {
        defaultValue: "#9f6b20",
        darkValue: "#ecbd85",
    },
};
export type CodeColorTokenInjectorTokenName = "code-text";
export interface CodeColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<CodeColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const CodeColorTokenInjector: React.FC<CodeColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
CodeColorTokenInjector.displayName = "CodeColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<CodeColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<CodeColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<CodeColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<CodeColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<CodeColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: CodeColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: CodeColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
