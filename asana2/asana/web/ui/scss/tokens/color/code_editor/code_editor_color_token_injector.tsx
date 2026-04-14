import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<CodeEditorColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "code-editor-background-error": {
        defaultValue: "rgba(227, 114, 129, 0.12)",
        darkValue: "rgba(221, 94, 114, 0.12)",
    },
    "code-editor-background-highlighted": {
        defaultValue: "rgba(37, 39, 40, 0.06)",
        darkValue: "rgba(255, 255, 255, 0.06)",
    },
    "code-editor-background-selected": {
        defaultValue: "#e0e1e3",
        darkValue: "#404244",
    },
};
export type CodeEditorColorTokenInjectorTokenName = "code-editor-background-error" | "code-editor-background-highlighted" | "code-editor-background-selected";
export interface CodeEditorColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<CodeEditorColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const CodeEditorColorTokenInjector: React.FC<CodeEditorColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
CodeEditorColorTokenInjector.displayName = "CodeEditorColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<CodeEditorColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<CodeEditorColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<CodeEditorColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<CodeEditorColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<CodeEditorColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: CodeEditorColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: CodeEditorColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
