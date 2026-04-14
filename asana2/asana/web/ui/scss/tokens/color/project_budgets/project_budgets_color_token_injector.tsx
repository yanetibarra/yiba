import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<ProjectBudgetsColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "project-budgets-placeholder-background": {
        defaultValue: "#efefef",
        darkValue: "#d6d6d6",
    },
};
export type ProjectBudgetsColorTokenInjectorTokenName = "project-budgets-placeholder-background";
export interface ProjectBudgetsColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<ProjectBudgetsColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const ProjectBudgetsColorTokenInjector: React.FC<ProjectBudgetsColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
ProjectBudgetsColorTokenInjector.displayName = "ProjectBudgetsColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<ProjectBudgetsColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<ProjectBudgetsColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<ProjectBudgetsColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<ProjectBudgetsColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<ProjectBudgetsColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: ProjectBudgetsColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: ProjectBudgetsColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
