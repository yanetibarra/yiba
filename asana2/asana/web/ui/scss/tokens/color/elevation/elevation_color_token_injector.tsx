import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<ElevationColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "elevation-small": {
        defaultValue: "(0 0 0 1px #e0e1e3, 0px 1px 4px 0px rgba(117, 118, 119, 0.08))",
        darkValue: "(0 0 0 1px #404244, 0px 1px 4px 0px rgba(29, 31, 33, 0.3))",
        flags: {
            maroon: {
                lightValue: "0 0 0 1px #ede1e6",
                darkValue: "0 0 0 1px #3d2e35",
            },
            forest: {
                lightValue: "0 0 0 1px #dbe8e4",
                darkValue: "0 0 0 1px #253732",
            },
            midnight: {
                lightValue: "0 0 0 1px #e0e5ef",
                darkValue: "0 0 0 1px #2d3340",
            },
            shadowRefreshNoShadow: {
                lightValue: "0 0 0 1px #e0e1e3",
                darkValue: "0 0 0 1px #404244",
            },
        },
    },
    "elevation-medium": {
        defaultValue: "(0 0 0 1px #e0e1e3, 0px 3px 8px 0px rgba(117, 118, 119, 0.1))",
        darkValue: "(0 0 0 1px #404244, 0px 3px 8px 0px rgba(29, 31, 33, 0.3))",
        flags: {
            maroon: {
                lightValue: "0 0 0 1px #ede1e6",
                darkValue: "0 0 0 1px #3d2e35",
            },
            forest: {
                lightValue: "0 0 0 1px #dbe8e4",
                darkValue: "0 0 0 1px #253732",
            },
            midnight: {
                lightValue: "0 0 0 1px #e0e5ef",
                darkValue: "0 0 0 1px #2d3340",
            },
            shadowRefreshNoShadow: {
                lightValue: "0 0 0 1px #e0e1e3",
                darkValue: "0 0 0 1px #404244",
            },
        },
    },
    "elevation-medium-hover": {
        defaultValue: "(0 0 0 1px #a9abad, 0px 3px 8px 0px rgba(117, 118, 119, 0.1))",
        darkValue: "(0 0 0 1px #626364, 0px 3px 8px 0px rgba(29, 31, 33, 0.3))",
        flags: {
            maroon: {
                lightValue: "0 0 0 1px #b29fa7",
                darkValue: "0 0 0 1px #715c66",
            },
            forest: {
                lightValue: "0 0 0 1px #95aaa4",
                darkValue: "0 0 0 1px #526962",
            },
            midnight: {
                lightValue: "0 0 0 1px #9da5b5",
                darkValue: "0 0 0 1px #5b6375",
            },
        },
    },
    "elevation-medium-active": {
        defaultValue: "(0 0 0 1px #757677, 0px 3px 8px 0px rgba(117, 118, 119, 0.1))",
        darkValue: "(0 0 0 1px #9ea0a2, 0px 3px 8px 0px rgba(29, 31, 33, 0.3))",
        flags: {
            maroon: {
                lightValue: "0 0 0 1px #86707a",
                darkValue: "0 0 0 1px #b29fa7",
            },
            forest: {
                lightValue: "0 0 0 1px #657d76",
                darkValue: "0 0 0 1px #95aaa4",
            },
            midnight: {
                lightValue: "0 0 0 1px #6f778a",
                darkValue: "0 0 0 1px #9da5b5",
            },
        },
    },
    "elevation-large": {
        defaultValue: "(0 0 0 1px #e0e1e3, 0px 6px 12px 0px rgba(117, 118, 119, 0.12))",
        darkValue: "(0 0 0 1px #404244, 0px 6px 12px 0px rgba(29, 31, 33, 0.3))",
        flags: {
            maroon: {
                lightValue: "0 0 0 1px #ede1e6",
                darkValue: "0 0 0 1px #3d2e35",
            },
            forest: {
                lightValue: "0 0 0 1px #dbe8e4",
                darkValue: "0 0 0 1px #253732",
            },
            midnight: {
                lightValue: "0 0 0 1px #e0e5ef",
                darkValue: "0 0 0 1px #2d3340",
            },
            shadowRefreshNoShadow: {
                lightValue: "0 0 0 1px #e0e1e3",
                darkValue: "0 0 0 1px #404244",
            },
        },
    },
    "elevation-selected-small": {
        defaultValue: "(0 0 0 1px #335fb5, 0 1px 4px 0 rgba(117, 118, 119, 0.08))",
        darkValue: "0 0 0 1px #4273d1",
    },
    "elevation-selected-medium-hover": {
        defaultValue: "(0 0 0 1px #335fb5, 0 2px 10px 0 rgba(117, 118, 119, 0.08))",
        darkValue: "0 0 0 1px #4273d1",
    },
    "elevation-selected-medium-active": {
        defaultValue: "(0 0 0 1px #335fb5, 0 2px 10px 0 rgba(117, 118, 119, 0.08))",
        darkValue: "0 0 0 1px #4273d1",
    },
    "elevation-selected-large-active": {
        defaultValue: "(0 0 0 1px #335fb5, 0 5px 20px 0 rgba(117, 118, 119, 0.08))",
        darkValue: "0 0 0 1px #4273d1",
    },
    "elevation-danger-small": {
        defaultValue: "(0 0 0 1px #f1a2aa, 0 1px 4px 0 rgba(117, 118, 119, 0.08))",
        darkValue: "0 0 0 1px #b4304c",
    },
};
export type ElevationColorTokenInjectorTokenName = "elevation-small" | "elevation-medium" | "elevation-medium-hover" | "elevation-medium-active" | "elevation-large" | "elevation-selected-small" | "elevation-selected-medium-hover" | "elevation-selected-medium-active" | "elevation-selected-large-active" | "elevation-danger-small";
export interface ElevationColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<ElevationColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const ElevationColorTokenInjector: React.FC<ElevationColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
ElevationColorTokenInjector.displayName = "ElevationColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<ElevationColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<ElevationColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<ElevationColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<ElevationColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<ElevationColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: ElevationColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: ElevationColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
