import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<InverseColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "inverse-text": {
        defaultValue: "#f2f3f4",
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
    "inverse-text-disabled": {
        defaultValue: "#626364",
        darkValue: "#626364",
    },
    "inverse-text-weak": {
        defaultValue: "#9ea0a2",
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
    "inverse-text-weak-hover": {
        defaultValue: "#f2f3f4",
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
    "inverse-text-strong": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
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
    "inverse-icon": {
        defaultValue: "#9ea0a2",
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
    "inverse-icon-hover": {
        defaultValue: "#f2f3f4",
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
    "inverse-icon-strong": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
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
    "inverse-border": {
        defaultValue: "#404244",
        darkValue: "#404244",
        flags: {
            maroon: {
                lightValue: "#3d2e35",
                darkValue: "#3d2e35",
            },
            forest: {
                lightValue: "#253732",
                darkValue: "#253732",
            },
            midnight: {
                lightValue: "#2d3340",
                darkValue: "#2d3340",
            },
        },
    },
    "inverse-border-hover": {
        defaultValue: "#626364",
        darkValue: "#626364",
        flags: {
            maroon: {
                lightValue: "#715c66",
                darkValue: "#715c66",
            },
            forest: {
                lightValue: "#526962",
                darkValue: "#526962",
            },
            midnight: {
                lightValue: "#5b6375",
                darkValue: "#5b6375",
            },
        },
    },
    "inverse-border-active": {
        defaultValue: "#9ea0a2",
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
    "inverse-border-strong": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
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
    "inverse-background-hover": {
        defaultValue: "rgba(255, 255, 255, 0.06)",
        darkValue: "rgba(255, 255, 255, 0.06)",
    },
    "inverse-background-active": {
        defaultValue: "rgba(255, 255, 255, 0.11)",
        darkValue: "rgba(255, 255, 255, 0.11)",
    },
    "inverse-background-weak": {
        defaultValue: "#1d1f21",
        darkValue: "#2a2c2e",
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
    "inverse-background-medium": {
        defaultValue: "#1d1f21",
        darkValue: "#313436",
        flags: {
            maroon: {
                lightValue: "#2e2328",
                darkValue: "#3d2e35",
            },
            forest: {
                lightValue: "#1c2a26",
                darkValue: "#253732",
            },
            midnight: {
                lightValue: "#222630",
                darkValue: "#2d3340",
            },
        },
    },
    "inverse-background-strong": {
        defaultValue: "#313436",
        darkValue: "#404244",
        flags: {
            maroon: {
                lightValue: "#3d2e35",
                darkValue: "#5d4952",
            },
            forest: {
                lightValue: "#253732",
                darkValue: "#3f554f",
            },
            midnight: {
                lightValue: "#2d3340",
                darkValue: "#485061",
            },
        },
    },
    "inverse-dark-text": {
        defaultValue: "#1d1f21",
        darkValue: "#1d1f21",
        flags: {
            maroon: {
                lightValue: "#271b21",
                darkValue: "#271b21",
            },
            forest: {
                lightValue: "#15221f",
                darkValue: "#15221f",
            },
            midnight: {
                lightValue: "#1b1f29",
                darkValue: "#1b1f29",
            },
        },
    },
    "inverse-dark-text-disabled": {
        defaultValue: "#a9abad",
        darkValue: "#a9abad",
    },
    "inverse-dark-background-hover": {
        defaultValue: "rgba(37, 39, 40, 0.03)",
        darkValue: "rgba(37, 39, 40, 0.03)",
    },
    "inverse-dark-background-active": {
        defaultValue: "rgba(37, 39, 40, 0.06)",
        darkValue: "rgba(37, 39, 40, 0.06)",
    },
};
export type InverseColorTokenInjectorTokenName = "inverse-text" | "inverse-text-disabled" | "inverse-text-weak" | "inverse-text-weak-hover" | "inverse-text-strong" | "inverse-icon" | "inverse-icon-hover" | "inverse-icon-strong" | "inverse-border" | "inverse-border-hover" | "inverse-border-active" | "inverse-border-strong" | "inverse-background-hover" | "inverse-background-active" | "inverse-background-weak" | "inverse-background-medium" | "inverse-background-strong" | "inverse-dark-text" | "inverse-dark-text-disabled" | "inverse-dark-background-hover" | "inverse-dark-background-active";
export interface InverseColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<InverseColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const InverseColorTokenInjector: React.FC<InverseColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
InverseColorTokenInjector.displayName = "InverseColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<InverseColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<InverseColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<InverseColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<InverseColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<InverseColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: InverseColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: InverseColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
