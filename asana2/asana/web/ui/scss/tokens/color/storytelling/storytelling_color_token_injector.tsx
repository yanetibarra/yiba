import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<StorytellingColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "storytelling-blue-background": {
        defaultValue: "#cbefff",
        darkValue: "#222875",
    },
    "storytelling-blue-background-weak": {
        defaultValue: "#edfaff",
        darkValue: "#222875",
    },
    "storytelling-blue-text": {
        defaultValue: "#222875",
        darkValue: "#cbefff",
    },
    "storytelling-blue-icon": {
        defaultValue: "#222875",
        darkValue: "#cbefff",
    },
    "storytelling-blue-border": {
        defaultValue: "#222875",
        darkValue: "#cbefff",
    },
    "storytelling-blue-accent": {
        defaultValue: "#4786ff",
        darkValue: "#4786ff",
    },
    "storytelling-coral-background": {
        defaultValue: "#ffeaec",
        darkValue: "#690031",
    },
    "storytelling-coral-background-weak": {
        defaultValue: "#fff3f2",
        darkValue: "#690031",
    },
    "storytelling-coral-text": {
        defaultValue: "#690031",
        darkValue: "#ffeaec",
    },
    "storytelling-coral-icon": {
        defaultValue: "#690031",
        darkValue: "#ffeaec",
    },
    "storytelling-coral-border": {
        defaultValue: "#690031",
        darkValue: "#ffeaec",
    },
    "storytelling-coral-accent": {
        defaultValue: "#ff584a",
        darkValue: "#ff584a",
    },
    "storytelling-green-background": {
        defaultValue: "#c9fcdb",
        darkValue: "#004232",
    },
    "storytelling-green-background-weak": {
        defaultValue: "#e7fef0",
        darkValue: "#004232",
    },
    "storytelling-green-text": {
        defaultValue: "#004232",
        darkValue: "#c9fcdb",
    },
    "storytelling-green-icon": {
        defaultValue: "#004232",
        darkValue: "#c9fcdb",
    },
    "storytelling-green-border": {
        defaultValue: "#004232",
        darkValue: "#c9fcdb",
    },
    "storytelling-green-accent": {
        defaultValue: "#22b455",
        darkValue: "#22b455",
    },
    "storytelling-purple-background": {
        defaultValue: "#ffdcff",
        darkValue: "#6a0085",
    },
    "storytelling-purple-background-weak": {
        defaultValue: "#fff0ff",
        darkValue: "#6a0085",
    },
    "storytelling-purple-text": {
        defaultValue: "#6a0085",
        darkValue: "#ffdcff",
    },
    "storytelling-purple-icon": {
        defaultValue: "#6a0085",
        darkValue: "#ffdcff",
    },
    "storytelling-purple-border": {
        defaultValue: "#6a0085",
        darkValue: "#ffdcff",
    },
    "storytelling-purple-accent": {
        defaultValue: "#df5dff",
        darkValue: "#df5dff",
    },
};
export type StorytellingColorTokenInjectorTokenName = "storytelling-blue-background" | "storytelling-blue-background-weak" | "storytelling-blue-text" | "storytelling-blue-icon" | "storytelling-blue-border" | "storytelling-blue-accent" | "storytelling-coral-background" | "storytelling-coral-background-weak" | "storytelling-coral-text" | "storytelling-coral-icon" | "storytelling-coral-border" | "storytelling-coral-accent" | "storytelling-green-background" | "storytelling-green-background-weak" | "storytelling-green-text" | "storytelling-green-icon" | "storytelling-green-border" | "storytelling-green-accent" | "storytelling-purple-background" | "storytelling-purple-background-weak" | "storytelling-purple-text" | "storytelling-purple-icon" | "storytelling-purple-border" | "storytelling-purple-accent";
export interface StorytellingColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<StorytellingColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const StorytellingColorTokenInjector: React.FC<StorytellingColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
StorytellingColorTokenInjector.displayName = "StorytellingColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<StorytellingColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<StorytellingColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<StorytellingColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<StorytellingColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<StorytellingColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: StorytellingColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: StorytellingColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
