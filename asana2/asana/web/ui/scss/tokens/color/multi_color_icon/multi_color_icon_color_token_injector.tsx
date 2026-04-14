import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<MultiColorIconColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "multi-color-icon-weak": {
        defaultValue: "#ffffff",
        darkValue: "#f2f3f4",
        flags: {
            maroon: {
                lightValue: "#ffffff",
                darkValue: "#ffffff",
            },
            forest: {
                lightValue: "#ffffff",
                darkValue: "#ffffff",
            },
            midnight: {
                lightValue: "#ffffff",
                darkValue: "#ffffff",
            },
        },
    },
    "multi-color-icon-medium": {
        defaultValue: "rgba(255, 255, 255, 0.6)",
        darkValue: "rgba(255, 255, 255, 0.6)",
    },
    "multi-color-icon-strong": {
        defaultValue: "rgba(29, 31, 33, 0.75)",
        darkValue: "rgba(29, 31, 33, 0.75)",
        flags: {
            maroon: {
                lightValue: "rgba(39, 27, 33, 0.75)",
                darkValue: "rgba(39, 27, 33, 0.75)",
            },
            forest: {
                lightValue: "rgba(21, 34, 31, 0.75)",
                darkValue: "rgba(21, 34, 31, 0.75)",
            },
            midnight: {
                lightValue: "rgba(21, 34, 31, 0.75)",
                darkValue: "rgba(21, 34, 31, 0.75)",
            },
        },
    },
    "multi-color-icon-unselected-weak": {
        defaultValue: "#a9abad",
        darkValue: "#9ea0a2",
        flags: {
            maroon: {
                lightValue: "#b29fa7",
                darkValue: "#b29fa7",
            },
            forest: {
                lightValue: "#95aaa4",
                darkValue: "#95aaa4",
            },
            midnight: {
                lightValue: "#9da5b5",
                darkValue: "#9da5b5",
            },
        },
    },
    "multi-color-icon-unselected-medium": {
        defaultValue: "#757677",
        darkValue: "#626364",
        flags: {
            maroon: {
                lightValue: "#86707a",
                darkValue: "#715c66",
            },
            forest: {
                lightValue: "#657d76",
                darkValue: "#526962",
            },
            midnight: {
                lightValue: "#6f778a",
                darkValue: "#5b6375",
            },
        },
    },
    "multi-color-icon-unselected-strong": {
        defaultValue: "#1d1f21",
        darkValue: "#404244",
        flags: {
            maroon: {
                lightValue: "#271b21",
                darkValue: "#3d2e35",
            },
            forest: {
                lightValue: "#15221f",
                darkValue: "#253732",
            },
            midnight: {
                lightValue: "#1b1f29",
                darkValue: "#2d3340",
            },
        },
    },
};
export type MultiColorIconColorTokenInjectorTokenName = "multi-color-icon-weak" | "multi-color-icon-medium" | "multi-color-icon-strong" | "multi-color-icon-unselected-weak" | "multi-color-icon-unselected-medium" | "multi-color-icon-unselected-strong";
export interface MultiColorIconColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<MultiColorIconColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const MultiColorIconColorTokenInjector: React.FC<MultiColorIconColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
MultiColorIconColorTokenInjector.displayName = "MultiColorIconColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<MultiColorIconColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<MultiColorIconColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<MultiColorIconColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<MultiColorIconColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<MultiColorIconColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: MultiColorIconColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: MultiColorIconColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
