import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<NavigationColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "navigation-search-background": {
        defaultValue: "#404244",
        darkValue: "#404244",
        flags: {
            grayNav: {
                lightValue: "#ffffff",
                darkValue: "#404244",
            },
            maroon: {
                lightValue: "#ffffff",
                darkValue: "#3d2e35",
            },
            forest: {
                lightValue: "#ffffff",
                darkValue: "#253732",
            },
            midnight: {
                lightValue: "#ffffff",
                darkValue: "#2d3340",
            },
        },
    },
    "navigation-search-background-strong": {
        defaultValue: "#4f5052",
        darkValue: "#4f5052",
        flags: {
            grayNav: {
                lightValue: "#ffffff",
                darkValue: "#4f5052",
            },
            maroon: {
                lightValue: "#ffffff",
                darkValue: "#5d4952",
            },
            forest: {
                lightValue: "#ffffff",
                darkValue: "#3f554f",
            },
            midnight: {
                lightValue: "#ffffff",
                darkValue: "#485061",
            },
        },
    },
    "navigation-topbar-background": {
        defaultValue: "#2a2c2e",
        darkValue: "#2a2c2e",
        flags: {
            grayNav: {
                lightValue: "#f2f3f4",
                darkValue: "#2a2c2e",
            },
            maroon: {
                lightValue: "#fbf5f7",
                darkValue: "#33272d",
            },
            forest: {
                lightValue: "#f2f8f6",
                darkValue: "#212f2b",
            },
            midnight: {
                lightValue: "#f5f7fc",
                darkValue: "#272b36",
            },
        },
    },
    "navigation-desktop-tabs-background": {
        defaultValue: "#1d1f21",
        darkValue: "#1d1f21",
        flags: {
            grayNav: {
                lightValue: "#e0e1e3",
                darkValue: "#1d1f21",
            },
            maroon: {
                lightValue: "#ede1e6",
                darkValue: "#271b21",
            },
            forest: {
                lightValue: "#dbe8e4",
                darkValue: "#15221f",
            },
            midnight: {
                lightValue: "#e0e5ef",
                darkValue: "#1b1f29",
            },
        },
    },
    "navigation-sidebar-icon-background": {
        defaultValue: "#404244",
        darkValue: "#404244",
        flags: {
            grayNav: {
                lightValue: "#e8e9ea",
                darkValue: "#404244",
            },
            maroon: {
                lightValue: "#ede1e6",
                darkValue: "#3d2e35",
            },
            forest: {
                lightValue: "#dbe8e4",
                darkValue: "#253732",
            },
            midnight: {
                lightValue: "#e0e5ef",
                darkValue: "#2d3340",
            },
        },
    },
    "navigation-sidebar-chevron-background": {
        defaultValue: "#4f5052",
        darkValue: "#4f5052",
        flags: {
            grayNav: {
                lightValue: "#c4c6c8",
                darkValue: "#4f5052",
            },
            maroon: {
                lightValue: "#c8b9bf",
                darkValue: "#5d4952",
            },
            forest: {
                lightValue: "#b1c2bd",
                darkValue: "#3f554f",
            },
            midnight: {
                lightValue: "#b8becb",
                darkValue: "#485061",
            },
        },
    },
    "navigation-success-text": {
        defaultValue: "#6dad8f",
        darkValue: "#6dad8f",
        flags: {
            grayNav: {
                lightValue: "#14865e",
                darkValue: "#6dad8f",
            },
        },
    },
    "navigation-upsell-background-extra": {
        defaultValue: "#756bc4",
        darkValue: "#756bc4",
        flags: {
            grayNav: {
                lightValue: "#756bc4",
                darkValue: "#756bc4",
            },
        },
    },
    "navigation-upsell-background-hover-extra": {
        defaultValue: "#a5a0ed",
        darkValue: "#a5a0ed",
        flags: {
            grayNav: {
                lightValue: "#4e4886",
                darkValue: "#a5a0ed",
            },
        },
    },
    "navigation-upsell-background-active-extra": {
        defaultValue: "#a5a0ed",
        darkValue: "#a5a0ed",
        flags: {
            grayNav: {
                lightValue: "#4e4886",
                darkValue: "#a5a0ed",
            },
        },
    },
    "navigation-upsell-text-extra": {
        defaultValue: "#f2f3f4",
        darkValue: "#f2f3f4",
        flags: {
            grayNav: {
                lightValue: "#ffffff",
                darkValue: "#f2f3f4",
            },
        },
    },
    "navigation-warning-text": {
        defaultValue: "#ecbd85",
        darkValue: "#ecbd85",
        flags: {
            grayNav: {
                lightValue: "#865a1c",
                darkValue: "#ecbd85",
            },
        },
    },
    "navigation-danger-text": {
        defaultValue: "#ef7c8b",
        darkValue: "#ef7c8b",
        flags: {
            grayNav: {
                lightValue: "#b4304c",
                darkValue: "#ef7c8b",
            },
        },
    },
    "navigation-text": {
        defaultValue: "#f2f3f4",
        darkValue: "#f2f3f4",
        flags: {
            grayNav: {
                lightValue: "#1d1f21",
                darkValue: "#f2f3f4",
            },
            maroon: {
                lightValue: "#271b21",
                darkValue: "#fbf5f7",
            },
            forest: {
                lightValue: "#15221f",
                darkValue: "#f2f8f6",
            },
            midnight: {
                lightValue: "#1b1f29",
                darkValue: "#f5f7fc",
            },
        },
    },
    "navigation-text-weak": {
        defaultValue: "#9ea0a2",
        darkValue: "#9ea0a2",
        flags: {
            grayNav: {
                lightValue: "#757677",
                darkValue: "#9ea0a2",
            },
            maroon: {
                lightValue: "#86707a",
                darkValue: "#b29fa7",
            },
            forest: {
                lightValue: "#657d76",
                darkValue: "#95aaa4",
            },
            midnight: {
                lightValue: "#6f778a",
                darkValue: "#9da5b5",
            },
        },
    },
    "navigation-text-weak-hover": {
        defaultValue: "#f2f3f4",
        darkValue: "#f2f3f4",
        flags: {
            grayNav: {
                lightValue: "#1d1f21",
                darkValue: "#f2f3f4",
            },
            maroon: {
                lightValue: "#271b21",
                darkValue: "#fbf5f7",
            },
            forest: {
                lightValue: "#15221f",
                darkValue: "#f2f8f6",
            },
            midnight: {
                lightValue: "#1b1f29",
                darkValue: "#f5f7fc",
            },
        },
    },
    "navigation-icon": {
        defaultValue: "#9ea0a2",
        darkValue: "#9ea0a2",
        flags: {
            grayNav: {
                lightValue: "#757677",
                darkValue: "#9ea0a2",
            },
            maroon: {
                lightValue: "#86707a",
                darkValue: "#b29fa7",
            },
            forest: {
                lightValue: "#657d76",
                darkValue: "#95aaa4",
            },
            midnight: {
                lightValue: "#6f778a",
                darkValue: "#9da5b5",
            },
        },
    },
    "navigation-icon-hover": {
        defaultValue: "#f2f3f4",
        darkValue: "#f2f3f4",
        flags: {
            grayNav: {
                lightValue: "#1d1f21",
                darkValue: "#f2f3f4",
            },
            maroon: {
                lightValue: "#271b21",
                darkValue: "#fbf5f7",
            },
            forest: {
                lightValue: "#15221f",
                darkValue: "#f2f8f6",
            },
            midnight: {
                lightValue: "#1b1f29",
                darkValue: "#f5f7fc",
            },
        },
    },
    "navigation-border": {
        defaultValue: "#404244",
        darkValue: "#404244",
        flags: {
            grayNav: {
                lightValue: "#e0e1e3",
                darkValue: "#404244",
            },
            maroon: {
                lightValue: "#ede1e6",
                darkValue: "#3d2e35",
            },
            forest: {
                lightValue: "#dbe8e4",
                darkValue: "#253732",
            },
            midnight: {
                lightValue: "#e0e5ef",
                darkValue: "#2d3340",
            },
        },
    },
    "navigation-border-hover": {
        defaultValue: "#626364",
        darkValue: "#626364",
        flags: {
            grayNav: {
                lightValue: "#a9abad",
                darkValue: "#626364",
            },
            maroon: {
                lightValue: "#b29fa7",
                darkValue: "#715c66",
            },
            forest: {
                lightValue: "#95aaa4",
                darkValue: "#526962",
            },
            midnight: {
                lightValue: "#9da5b5",
                darkValue: "#5b6375",
            },
        },
    },
    "navigation-border-active": {
        defaultValue: "#9ea0a2",
        darkValue: "#9ea0a2",
        flags: {
            grayNav: {
                lightValue: "#757677",
                darkValue: "#9ea0a2",
            },
            maroon: {
                lightValue: "#86707a",
                darkValue: "#b29fa7",
            },
            forest: {
                lightValue: "#657d76",
                darkValue: "#95aaa4",
            },
            midnight: {
                lightValue: "#6f778a",
                darkValue: "#9da5b5",
            },
        },
    },
    "navigation-border-focused": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
        flags: {
            grayNav: {
                lightValue: "#4273d1",
                darkValue: "#ffffff",
            },
            maroon: {
                lightValue: "#4273d1",
                darkValue: "#ffffff",
            },
            forest: {
                lightValue: "#4273d1",
                darkValue: "#ffffff",
            },
            midnight: {
                lightValue: "#4273d1",
                darkValue: "#ffffff",
            },
        },
    },
    "navigation-border-strong": {
        defaultValue: "#626364",
        darkValue: "#626364",
        flags: {
            grayNav: {
                lightValue: "#c4c6c8",
                darkValue: "#626364",
            },
            maroon: {
                lightValue: "#c8b9bf",
                darkValue: "#715c66",
            },
            forest: {
                lightValue: "#b1c2bd",
                darkValue: "#526962",
            },
            midnight: {
                lightValue: "#b8becb",
                darkValue: "#5b6375",
            },
        },
    },
    "navigation-background-hover": {
        defaultValue: "rgba(255, 255, 255, 0.06)",
        darkValue: "rgba(255, 255, 255, 0.06)",
        flags: {
            grayNav: {
                lightValue: "rgba(37, 39, 40, 0.06)",
                darkValue: "rgba(255, 255, 255, 0.06)",
            },
            maroon: {
                lightValue: "#f6edf1",
                darkValue: "#3d2e35",
            },
            forest: {
                lightValue: "#eaf2f0",
                darkValue: "#253732",
            },
            midnight: {
                lightValue: "#edf0f7",
                darkValue: "#2d3340",
            },
        },
    },
    "navigation-background-active": {
        defaultValue: "rgba(255, 255, 255, 0.11)",
        darkValue: "rgba(255, 255, 255, 0.11)",
        flags: {
            grayNav: {
                lightValue: "rgba(37, 39, 40, 0.08)",
                darkValue: "rgba(255, 255, 255, 0.11)",
            },
            maroon: {
                lightValue: "#ede1e6",
                darkValue: "#5d4952",
            },
            forest: {
                lightValue: "#dbe8e4",
                darkValue: "#3f554f",
            },
            midnight: {
                lightValue: "#e0e5ef",
                darkValue: "#485061",
            },
        },
    },
    "navigation-background-weak": {
        defaultValue: "#2a2c2e",
        darkValue: "#2a2c2e",
        flags: {
            grayNav: {
                lightValue: "#f2f3f4",
                darkValue: "#2a2c2e",
            },
            maroon: {
                lightValue: "#fbf5f7",
                darkValue: "#33272d",
            },
            forest: {
                lightValue: "#f2f8f6",
                darkValue: "#212f2b",
            },
            midnight: {
                lightValue: "#f5f7fc",
                darkValue: "#272b36",
            },
        },
    },
    "navigation-background-medium": {
        defaultValue: "#2a2c2e",
        darkValue: "#2a2c2e",
        flags: {
            grayNav: {
                lightValue: "#f2f3f4",
                darkValue: "#2a2c2e",
            },
            maroon: {
                lightValue: "#fbf5f7",
                darkValue: "#33272d",
            },
            forest: {
                lightValue: "#f2f8f6",
                darkValue: "#212f2b",
            },
            midnight: {
                lightValue: "#f5f7fc",
                darkValue: "#272b36",
            },
        },
    },
    "navigation-background-strong": {
        defaultValue: "#404244",
        darkValue: "#404244",
        flags: {
            grayNav: {
                lightValue: "#e8e9ea",
                darkValue: "#404244",
            },
            maroon: {
                lightValue: "#f6edf1",
                darkValue: "#3d2e35",
            },
            forest: {
                lightValue: "#eaf2f0",
                darkValue: "#253732",
            },
            midnight: {
                lightValue: "#edf0f7",
                darkValue: "#2d3340",
            },
        },
    },
    "navigation-body-background": {
        defaultValue: "#f2f3f4",
        darkValue: "#1d1f21",
        flags: {
            grayNav: {
                lightValue: "#ffffff",
                darkValue: "#1d1f21",
            },
            maroon: {
                lightValue: "#fbf5f7",
                darkValue: "#2e2328",
            },
            forest: {
                lightValue: "#f2f8f6",
                darkValue: "#1c2a26",
            },
            midnight: {
                lightValue: "#f5f7fc",
                darkValue: "#222630",
            },
        },
    },
    "navigation-body-background-strong": {
        defaultValue: "#e8e9ea",
        darkValue: "#252728",
        flags: {
            grayNav: {
                lightValue: "#f2f3f4",
                darkValue: "#252728",
            },
            maroon: {
                lightValue: "#fbf5f7",
                darkValue: "#33272d",
            },
            forest: {
                lightValue: "#f2f8f6",
                darkValue: "#212f2b",
            },
            midnight: {
                lightValue: "#f5f7fc",
                darkValue: "#272b36",
            },
        },
    },
    "navigation-omnibutton-background": {
        defaultValue: "#404244",
        darkValue: "#404244",
        flags: {
            grayNav: {
                lightValue: "#ffffff",
                darkValue: "#404244",
            },
            maroon: {
                lightValue: "#ffffff",
                darkValue: "#271b21",
            },
            forest: {
                lightValue: "#ffffff",
                darkValue: "#15221f",
            },
            midnight: {
                lightValue: "#ffffff",
                darkValue: "#1b1f29",
            },
        },
    },
    "navigation-omnibutton-background-hover": {
        defaultValue: "#611827",
        darkValue: "#611827",
        flags: {
            grayNav: {
                lightValue: "#ffe4e6",
                darkValue: "#611827",
            },
        },
    },
    "navigation-omnibutton-background-active": {
        defaultValue: "#7d1d32",
        darkValue: "#7d1d32",
        flags: {
            grayNav: {
                lightValue: "#fac7cb",
                darkValue: "#7d1d32",
            },
        },
    },
    "navigation-workflow-builder-background-dots": {
        defaultValue: "#c4c6c8",
        darkValue: "#4f5052",
        flags: {
            grayNav: {
                lightValue: "#e0e1e3",
                darkValue: "#4f5052",
            },
            maroon: {
                lightValue: "#ede1e6",
                darkValue: "#5d4952",
            },
            forest: {
                lightValue: "#dbe8e4",
                darkValue: "#3f554f",
            },
            midnight: {
                lightValue: "#e0e5ef",
                darkValue: "#485061",
            },
        },
    },
    "navigation-portfolio-icon-overlay": {
        defaultValue: "rgba(255, 255, 255, 0.4)",
        darkValue: "rgba(30, 31, 33, 0.4)",
    },
    "navigation-filters-task-icon": {
        defaultValue: "#5da182",
        darkValue: "#5da182",
        deuteranopiaValue: "#62d26f",
        darkDeuteranopiaValue: "#50ab5b",
    },
    "navigation-filters-project-icon": {
        defaultValue: "#335fb5",
        darkValue: "#4273d1",
    },
    "navigation-filters-contacts-icon": {
        defaultValue: "#857bdd",
        darkValue: "#a5a0ed",
    },
    "navigation-filters-extras-icon": {
        defaultValue: "#ff584a",
        darkValue: "#ff584a",
    },
    "navigation-invite-button-background": {
        defaultValue: "#252728",
        darkValue: "#252728",
        flags: {
            grayNav: {
                lightValue: "#ffffff",
                darkValue: "#252728",
            },
            maroon: {
                lightValue: "#ffffff",
                darkValue: "#271b21",
            },
            forest: {
                lightValue: "#ffffff",
                darkValue: "#15221f",
            },
            midnight: {
                lightValue: "#ffffff",
                darkValue: "#1b1f29",
            },
        },
    },
    "navigation-invite-button-background-hover": {
        defaultValue: "rgba(255, 255, 255, 0.06)",
        darkValue: "rgba(255, 255, 255, 0.06)",
        flags: {
            grayNav: {
                lightValue: "#f2f3f4",
                darkValue: "rgba(255, 255, 255, 0.06)",
            },
        },
    },
    "navigation-invite-button-background-active": {
        defaultValue: "rgba(255, 255, 255, 0.11)",
        darkValue: "rgba(255, 255, 255, 0.11)",
        flags: {
            grayNav: {
                lightValue: "#e8e9ea",
                darkValue: "rgba(255, 255, 255, 0.11)",
            },
            maroon: {
                lightValue: "#f6edf1",
                darkValue: "#271b21",
            },
            forest: {
                lightValue: "#eaf2f0",
                darkValue: "#15221f",
            },
            midnight: {
                lightValue: "#edf0f7",
                darkValue: "#1b1f29",
            },
        },
    },
    "navigation-invite-button-border": {
        defaultValue: "#4f5052",
        darkValue: "#4f5052",
        flags: {
            grayNav: {
                lightValue: "#c4c6c8",
                darkValue: "#4f5052",
            },
            maroon: {
                lightValue: "#c8b9bf",
                darkValue: "#5d4952",
            },
            forest: {
                lightValue: "#b1c2bd",
                darkValue: "#3f554f",
            },
            midnight: {
                lightValue: "#b8becb",
                darkValue: "#485061",
            },
        },
    },
    "navigation-invite-button-border-hover": {
        defaultValue: "#626364",
        darkValue: "#626364",
        flags: {
            grayNav: {
                lightValue: "#a9abad",
                darkValue: "#626364",
            },
            maroon: {
                lightValue: "#b29fa7",
                darkValue: "#715c66",
            },
            forest: {
                lightValue: "#95aaa4",
                darkValue: "#526962",
            },
            midnight: {
                lightValue: "#9da5b5",
                darkValue: "#5b6375",
            },
        },
    },
    "navigation-invite-button-border-active": {
        defaultValue: "#9ea0a2",
        darkValue: "#9ea0a2",
        flags: {
            grayNav: {
                lightValue: "#757677",
                darkValue: "#9ea0a2",
            },
            maroon: {
                lightValue: "#86707a",
                darkValue: "#b29fa7",
            },
            forest: {
                lightValue: "#657d76",
                darkValue: "#95aaa4",
            },
            midnight: {
                lightValue: "#6f778a",
                darkValue: "#9da5b5",
            },
        },
    },
    "navigation-help-button-background": {
        defaultValue: "transparent",
        darkValue: "transparent",
        flags: {
            grayNav: {
                lightValue: "transparent",
                darkValue: "transparent",
            },
        },
    },
    "navigation-help-button-background-hover": {
        defaultValue: "rgba(255, 255, 255, 0.06)",
        darkValue: "rgba(255, 255, 255, 0.06)",
        flags: {
            grayNav: {
                lightValue: "rgba(55, 23, 23, 0.03)",
                darkValue: "rgba(55, 23, 23, 0.06)",
            },
        },
    },
    "navigation-help-button-background-active": {
        defaultValue: "rgba(255, 255, 255, 0.11)",
        darkValue: "rgba(255, 255, 255, 0.11)",
        flags: {
            grayNav: {
                lightValue: "rgba(55, 23, 23, 0.05)",
                darkValue: "rgba(255, 255, 255, 0.11)",
            },
        },
    },
};
export type NavigationColorTokenInjectorTokenName = "navigation-search-background" | "navigation-search-background-strong" | "navigation-topbar-background" | "navigation-desktop-tabs-background" | "navigation-sidebar-icon-background" | "navigation-sidebar-chevron-background" | "navigation-success-text" | "navigation-upsell-background-extra" | "navigation-upsell-background-hover-extra" | "navigation-upsell-background-active-extra" | "navigation-upsell-text-extra" | "navigation-warning-text" | "navigation-danger-text" | "navigation-text" | "navigation-text-weak" | "navigation-text-weak-hover" | "navigation-icon" | "navigation-icon-hover" | "navigation-border" | "navigation-border-hover" | "navigation-border-active" | "navigation-border-focused" | "navigation-border-strong" | "navigation-background-hover" | "navigation-background-active" | "navigation-background-weak" | "navigation-background-medium" | "navigation-background-strong" | "navigation-body-background" | "navigation-body-background-strong" | "navigation-omnibutton-background" | "navigation-omnibutton-background-hover" | "navigation-omnibutton-background-active" | "navigation-workflow-builder-background-dots" | "navigation-portfolio-icon-overlay" | "navigation-filters-task-icon" | "navigation-filters-project-icon" | "navigation-filters-contacts-icon" | "navigation-filters-extras-icon" | "navigation-invite-button-background" | "navigation-invite-button-background-hover" | "navigation-invite-button-background-active" | "navigation-invite-button-border" | "navigation-invite-button-border-hover" | "navigation-invite-button-border-active" | "navigation-help-button-background" | "navigation-help-button-background-hover" | "navigation-help-button-background-active";
export interface NavigationColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<NavigationColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const NavigationColorTokenInjector: React.FC<NavigationColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
NavigationColorTokenInjector.displayName = "NavigationColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<NavigationColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<NavigationColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<NavigationColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<NavigationColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<NavigationColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: NavigationColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: NavigationColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
