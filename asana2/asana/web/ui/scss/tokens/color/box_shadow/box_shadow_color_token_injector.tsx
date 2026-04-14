import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<BoxShadowColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "box-shadow-small": {
        defaultValue: "0px 1px 4px 0px rgba(117, 118, 119, 0.08)",
        darkValue: "(0px 1px 4px 0px rgba(29, 31, 33, 0.3), 0 0 0 1px #404244)",
        flags: {
            maroon: {
                lightValue: "none",
                darkValue: "0 0 0 1px #3d2e35",
            },
            forest: {
                lightValue: "none",
                darkValue: "0 0 0 1px #253732",
            },
            shadowRefreshNoShadow: {
                lightValue: "none",
                darkValue: "0 0 0 1px #404244",
            },
        },
    },
    "box-shadow-medium": {
        defaultValue: "0px 3px 8px 0px rgba(117, 118, 119, 0.1)",
        darkValue: "(0px 3px 8px 0px rgba(29, 31, 33, 0.3), 0 0 0 1px #404244)",
        flags: {
            maroon: {
                lightValue: "none",
                darkValue: "0 0 0 1px #3d2e35",
            },
            forest: {
                lightValue: "none",
                darkValue: "0 0 0 1px #253732",
            },
            shadowRefreshNoShadow: {
                lightValue: "none",
                darkValue: "0 0 0 1px #404244",
            },
        },
    },
    "box-shadow-large": {
        defaultValue: "0px 6px 12px 0px rgba(117, 118, 119, 0.12)",
        darkValue: "(0px 6px 12px 0px rgba(29, 31, 33, 0.3), 0 0 0 1px #404244)",
        flags: {
            maroon: {
                lightValue: "none",
                darkValue: "0 0 0 1px #3d2e35",
            },
            forest: {
                lightValue: "none",
                darkValue: "0 0 0 1px #253732",
            },
            midnight: {
                lightValue: "none",
                darkValue: "0 0 0 1px #2d3340",
            },
            shadowRefreshNoShadow: {
                lightValue: "none",
                darkValue: "0 0 0 1px #404244",
            },
        },
    },
    "box-shadow-large-dark": {
        defaultValue: "0 5px 20px 0 rgba(117, 118, 119, 0.25)",
        darkValue: "0 0 0 1px #404244",
    },
    "box-shadow-none-inset": {
        defaultValue: "inset 0 0 0 -0.01 #ffffff",
        darkValue: "0 0 0 -0.01 #1d1f21",
        flags: {
            maroon: {
                lightValue: "inset 0 0 0 -0.01 #ffffff",
                darkValue: "0 0 0 -0.01 #271b21",
            },
            forest: {
                lightValue: "inset 0 0 0 -0.01 #ffffff",
                darkValue: "0 0 0 -0.01 #15221f",
            },
            midnight: {
                lightValue: "inset 0 0 0 -0.01 #ffffff",
                darkValue: "0 0 0 -0.01 #1b1f29",
            },
        },
    },
    "box-shadow-top-small": {
        defaultValue: "0px -1px 4px 0px rgba(117, 118, 119, 0.08)",
        darkValue: "(0px -1px 4px 0px rgba(29, 31, 33, 0.3), 0 0 0 1px #404244)",
        flags: {
            maroon: {
                lightValue: "none",
                darkValue: "0 0 0 1px #3d2e35",
            },
            forest: {
                lightValue: "none",
                darkValue: "0 0 0 1px #253732",
            },
            midnight: {
                lightValue: "none",
                darkValue: "0 0 0 1px #2d3340",
            },
            shadowRefreshNoShadow: {
                lightValue: "none",
                darkValue: "0 0 0 1px #404244",
            },
        },
    },
    "box-shadow-top-small-inset": {
        defaultValue: "inset 0px 4px 4px -2px rgba(117, 118, 119, 0.08)",
        darkValue: "(inset 0px 4px 4px -2px rgba(29, 31, 33, 0.3), 0 0 0 1px #404244)",
        flags: {
            maroon: {
                lightValue: "none",
                darkValue: "0 0 0 1px #3d2e35",
            },
            forest: {
                lightValue: "none",
                darkValue: "0 0 0 1px #253732",
            },
            midnight: {
                lightValue: "none",
                darkValue: "0 0 0 1px #2d3340",
            },
            shadowRefreshNoShadow: {
                lightValue: "none",
                darkValue: "0 0 0 1px #404244",
            },
        },
    },
    "box-shadow-top-large": {
        defaultValue: "0 -5px 20px 0 rgba(117, 118, 119, 0.08)",
        darkValue: "0 0 0 1px #404244",
        flags: {
            maroon: {
                darkValue: "0 0 0 1px #3d2e35",
            },
            forest: {
                darkValue: "0 0 0 1px #253732",
            },
            midnight: {
                darkValue: "0 0 0 1px #2d3340",
            },
        },
    },
    "box-shadow-bottom-small": {
        defaultValue: "0px 1px 4px 0px rgba(117, 118, 119, 0.08)",
        darkValue: "(0px 1px 4px 0px rgba(29, 31, 33, 0.3), 0 1px #404244)",
        flags: {
            maroon: {
                lightValue: "none",
                darkValue: "0 1px #3d2e35",
            },
            forest: {
                lightValue: "none",
                darkValue: "0 1px #253732",
            },
            midnight: {
                lightValue: "none",
                darkValue: "0 1px #2d3340",
            },
            shadowRefreshNoShadow: {
                lightValue: "none",
                darkValue: "0 1px #404244",
            },
        },
    },
    "box-shadow-bottom-small-inset": {
        defaultValue: "inset 0px -4px 4px -2px rgba(117, 118, 119, 0.08)",
        darkValue: "(inset 0px -4px 4px -2px rgba(29, 31, 33, 0.3), 0 0 0 1px #404244)",
        flags: {
            maroon: {
                lightValue: "none",
                darkValue: "0 0 0 1px #3d2e35",
            },
            forest: {
                lightValue: "none",
                darkValue: "0 0 0 1px #253732",
            },
            midnight: {
                lightValue: "none",
                darkValue: "0 0 0 1px #2d3340",
            },
            shadowRefreshNoShadow: {
                lightValue: "none",
                darkValue: "0 0 0 1px #404244",
            },
        },
    },
    "box-shadow-right-small": {
        defaultValue: "1px 0px 4px 0px rgba(117, 118, 119, 0.08)",
        darkValue: "(1px 0px 4px 0px rgba(29, 31, 33, 0.3), 1px 0 0 0 #404244)",
        flags: {
            maroon: {
                lightValue: "none",
                darkValue: "1px 0 0 0 #3d2e35",
            },
            forest: {
                lightValue: "none",
                darkValue: "1px 0 0 0 #253732",
            },
            midnight: {
                lightValue: "none",
                darkValue: "1px 0 0 0 #2d3340",
            },
            shadowRefreshNoShadow: {
                lightValue: "none",
                darkValue: "1px 0 0 0 #404244",
            },
        },
    },
    "box-shadow-left-small": {
        defaultValue: "-1px 0px 4px 0px rgba(117, 118, 119, 0.08)",
        darkValue: "(-1px 0px 4px 0px rgba(29, 31, 33, 0.3), -1px 0 0 0 #404244)",
        flags: {
            maroon: {
                lightValue: "none",
                darkValue: "-1px 0 0 0 #3d2e35",
            },
            forest: {
                lightValue: "none",
                darkValue: "-1px 0 0 0 #253732",
            },
            midnight: {
                lightValue: "none",
                darkValue: "-1px 0 0 0 #2d3340",
            },
            shadowRefreshNoShadow: {
                lightValue: "none",
                darkValue: "-1px 0 0 0 #404244",
            },
        },
    },
    "box-shadow-marketing": {
        defaultValue: "0 14px 80px 0 rgba(117, 118, 119, 0.08)",
        darkValue: "0 0 0 1px #404244",
        flags: {
            maroon: {
                darkValue: "0 0 0 1px #3d2e35",
            },
            forest: {
                darkValue: "0 0 0 1px #253732",
            },
            midnight: {
                darkValue: "0 0 0 1px #2d3340",
            },
        },
    },
};
export type BoxShadowColorTokenInjectorTokenName = "box-shadow-small" | "box-shadow-medium" | "box-shadow-large" | "box-shadow-large-dark" | "box-shadow-none-inset" | "box-shadow-top-small" | "box-shadow-top-small-inset" | "box-shadow-top-large" | "box-shadow-bottom-small" | "box-shadow-bottom-small-inset" | "box-shadow-right-small" | "box-shadow-left-small" | "box-shadow-marketing";
export interface BoxShadowColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<BoxShadowColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const BoxShadowColorTokenInjector: React.FC<BoxShadowColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
BoxShadowColorTokenInjector.displayName = "BoxShadowColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<BoxShadowColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<BoxShadowColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<BoxShadowColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<BoxShadowColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<BoxShadowColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: BoxShadowColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: BoxShadowColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
