import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<DeprecatedColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "deprecated-white": {
        defaultValue: "#ffffff",
        darkValue: "#f2f3f4",
        flags: {
            maroon: {
                lightValue: "#fbf5f7",
                darkValue: "#fbf5f7",
            },
            forest: {
                lightValue: "#f2f8f6",
                darkValue: "#f2f8f6",
            },
            midnight: {
                lightValue: "#f5f7fc",
                darkValue: "#f5f7fc",
            },
        },
    },
    "deprecated-lightGray1": {
        defaultValue: "#e8e9ea",
        darkValue: "#f2f3f4",
        flags: {
            maroon: {
                lightValue: "#fbf5f7",
                darkValue: "#fbf5f7",
            },
            forest: {
                lightValue: "#f2f8f6",
                darkValue: "#f2f8f6",
            },
            midnight: {
                lightValue: "#f5f7fc",
                darkValue: "#f5f7fc",
            },
        },
    },
    "deprecated-lightGray2": {
        defaultValue: "#e0e1e3",
        darkValue: "#f2f3f4",
        flags: {
            maroon: {
                lightValue: "#fbf5f7",
                darkValue: "#fbf5f7",
            },
            forest: {
                lightValue: "#f2f8f6",
                darkValue: "#f2f8f6",
            },
            midnight: {
                lightValue: "#f5f7fc",
                darkValue: "#f5f7fc",
            },
        },
    },
    "deprecated-lightGray3": {
        defaultValue: "#c4c6c8",
        darkValue: "#9ea0a2",
        flags: {
            maroon: {
                lightValue: "#c8b9bf",
                darkValue: "#b29fa7",
            },
            forest: {
                lightValue: "#b1c2bd",
                darkValue: "#95aaa4",
            },
            midnight: {
                lightValue: "#b8becb",
                darkValue: "#9da5b5",
            },
        },
    },
    "deprecated-mediumGray": {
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
    "deprecated-darkGray1": {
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
    "deprecated-darkGray2": {
        defaultValue: "#1d1f21",
        darkValue: "#252728",
        flags: {
            maroon: {
                lightValue: "#271b21",
                darkValue: "#33272d",
            },
            forest: {
                lightValue: "#15221f",
                darkValue: "#212f2b",
            },
            midnight: {
                lightValue: "#1b1f29",
                darkValue: "#272b36",
            },
        },
    },
    "deprecated-green": {
        defaultValue: "#5da182",
        darkValue: "#5da182",
    },
    "deprecated-brightGreen": {
        defaultValue: "#8bc3a7",
        darkValue: "#5da182",
    },
    "deprecated-teal": {
        defaultValue: "#335fb5",
        darkValue: "#4273d1",
    },
    "deprecated-brightTeal": {
        defaultValue: "#335fb5",
        darkValue: "#5987dd",
    },
    "deprecated-purple": {
        defaultValue: "#756bc4",
        darkValue: "#756bc4",
    },
    "deprecated-darkGold": {
        defaultValue: "#e0aa68",
        darkValue: "#bf8942",
    },
    "deprecated-brightGold": {
        defaultValue: "#ecbd85",
        darkValue: "#f8d1a2",
    },
    "deprecated-coral": {
        defaultValue: "#dd4865",
        darkValue: "#d43d5d",
    },
};
export type DeprecatedColorTokenInjectorTokenName = "deprecated-white" | "deprecated-lightGray1" | "deprecated-lightGray2" | "deprecated-lightGray3" | "deprecated-mediumGray" | "deprecated-darkGray1" | "deprecated-darkGray2" | "deprecated-green" | "deprecated-brightGreen" | "deprecated-teal" | "deprecated-brightTeal" | "deprecated-purple" | "deprecated-darkGold" | "deprecated-brightGold" | "deprecated-coral";
export interface DeprecatedColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<DeprecatedColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const DeprecatedColorTokenInjector: React.FC<DeprecatedColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
DeprecatedColorTokenInjector.displayName = "DeprecatedColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<DeprecatedColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<DeprecatedColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<DeprecatedColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<DeprecatedColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<DeprecatedColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: DeprecatedColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: DeprecatedColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
