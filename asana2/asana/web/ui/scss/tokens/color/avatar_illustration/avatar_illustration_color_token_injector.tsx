import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<AvatarIllustrationColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "avatar-illustration-blue-foreground": {
        defaultValue: "#8aadf2",
        darkValue: "#5281E3",
    },
    "avatar-illustration-blue-background": {
        defaultValue: "#dee8fc",
        darkValue: "#9DBAF5",
    },
    "avatar-illustration-purple-foreground": {
        defaultValue: "#a29aed",
        darkValue: "#7C72DB",
    },
    "avatar-illustration-purple-background": {
        defaultValue: "#e1defc",
        darkValue: "#ACA5F0",
    },
    "avatar-illustration-orange-foreground": {
        defaultValue: "#f2a28a",
        darkValue: "#E37756",
    },
    "avatar-illustration-orange-background": {
        defaultValue: "#fce5de",
        darkValue: "#F5AF9A",
    },
    "avatar-illustration-green-foreground": {
        defaultValue: "#7bba9e",
        darkValue: "#418768",
    },
    "avatar-illustration-green-background": {
        defaultValue: "#d1ede0",
        darkValue: "#89C4AA",
    },
    "avatar-illustration-gray-foreground": {
        defaultValue: "#a6a3a2",
        darkValue: "#807E7D",
    },
    "avatar-illustration-gray-background": {
        defaultValue: "#ebe7e6",
        darkValue: "#B3B0AF",
    },
};
export type AvatarIllustrationColorTokenInjectorTokenName = "avatar-illustration-blue-foreground" | "avatar-illustration-blue-background" | "avatar-illustration-purple-foreground" | "avatar-illustration-purple-background" | "avatar-illustration-orange-foreground" | "avatar-illustration-orange-background" | "avatar-illustration-green-foreground" | "avatar-illustration-green-background" | "avatar-illustration-gray-foreground" | "avatar-illustration-gray-background";
export interface AvatarIllustrationColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<AvatarIllustrationColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const AvatarIllustrationColorTokenInjector: React.FC<AvatarIllustrationColorTokenInjectorProps> = ({ render, services }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
AvatarIllustrationColorTokenInjector.displayName = "AvatarIllustrationColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<AvatarIllustrationColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<AvatarIllustrationColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<AvatarIllustrationColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<AvatarIllustrationColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<AvatarIllustrationColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: AvatarIllustrationColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: AvatarIllustrationColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
