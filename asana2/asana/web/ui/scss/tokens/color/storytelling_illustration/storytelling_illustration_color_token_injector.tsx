import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<StorytellingIllustrationColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "storytelling-illustration-stroke": {
        defaultValue: "#690031",
        darkValue: "#690031",
    },
    "storytelling-illustration-stroke-accent": {
        defaultValue: "#690031",
        darkValue: "#ffeaec",
    },
    "storytelling-illustration-fill": {
        defaultValue: "#ffeaec",
        darkValue: "#ffeaec",
    },
    "storytelling-illustration-fill-weak": {
        defaultValue: "#ffffff",
        darkValue: "#FFFFFF",
    },
    "storytelling-illustration-fill-primary": {
        defaultValue: "#ff584a",
        darkValue: "#ff584a",
    },
    "storytelling-illustration-empty-fill": {
        defaultValue: "none",
        darkValue: "none",
    },
};
export type StorytellingIllustrationColorTokenInjectorTokenName = "storytelling-illustration-stroke" | "storytelling-illustration-stroke-accent" | "storytelling-illustration-fill" | "storytelling-illustration-fill-weak" | "storytelling-illustration-fill-primary" | "storytelling-illustration-empty-fill";
export interface StorytellingIllustrationColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<StorytellingIllustrationColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const StorytellingIllustrationColorTokenInjector: React.FC<StorytellingIllustrationColorTokenInjectorProps> = ({ render, services }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
StorytellingIllustrationColorTokenInjector.displayName =
    "StorytellingIllustrationColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<StorytellingIllustrationColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<StorytellingIllustrationColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<StorytellingIllustrationColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<StorytellingIllustrationColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<StorytellingIllustrationColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: StorytellingIllustrationColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: StorytellingIllustrationColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
