import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<ModalColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "modal-shroud": {
        defaultValue: "rgba(29, 31, 33, 0.75)",
        darkValue: "rgba(64, 66, 68, 0.75)",
        flags: {
            maroon: {
                lightValue: "rgba(200, 185, 191, 0.75)",
                darkValue: "rgba(93, 73, 82, 0.75)",
            },
            forest: {
                lightValue: "rgba(177, 194, 189, 0.75)",
                darkValue: "rgba(63, 85, 79, 0.75)",
            },
            midnight: {
                lightValue: "rgba(184, 190, 203, 0.75)",
                darkValue: "rgba(72, 80, 97, 0.75)",
            },
        },
    },
};
export type ModalColorTokenInjectorTokenName = "modal-shroud";
export interface ModalColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<ModalColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const ModalColorTokenInjector: React.FC<ModalColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
ModalColorTokenInjector.displayName = "ModalColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<ModalColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<ModalColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<ModalColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<ModalColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<ModalColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: ModalColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: ModalColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
