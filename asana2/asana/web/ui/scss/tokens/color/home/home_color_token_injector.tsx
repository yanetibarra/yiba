import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<HomeColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "home-text-light-accent": {
        defaultValue: "#ffffff",
        darkValue: "#f2f3f4",
        flags: {
            maroon: {
                lightValue: "#ffffff",
                darkValue: "#fbf5f7",
            },
            forest: {
                lightValue: "#ffffff",
                darkValue: "#f2f8f6",
            },
            midnight: {
                lightValue: "#ffffff",
                darkValue: "#f5f7fc",
            },
        },
    },
    "home-text-dark-accent": {
        defaultValue: "#626364",
        darkValue: "#9ea0a2",
        flags: {
            maroon: {
                lightValue: "#715c66",
                darkValue: "#b29fa7",
            },
            forest: {
                lightValue: "#526962",
                darkValue: "#95aaa4",
            },
            midnight: {
                lightValue: "#5b6375",
                darkValue: "#9da5b5",
            },
        },
    },
    "home-text-dark-accent-strong": {
        defaultValue: "#1d1f21",
        darkValue: "#1d1f21",
    },
    "home-text-dark-accent-classic": {
        defaultValue: "#1d1f21",
        darkValue: "#f2f3f4",
        flags: {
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
    "home-icon-light-accent": {
        defaultValue: "#ffffff",
        darkValue: "#f2f3f4",
        flags: {
            maroon: {
                lightValue: "#ffffff",
                darkValue: "#fbf5f7",
            },
            forest: {
                lightValue: "#ffffff",
                darkValue: "#f2f8f6",
            },
            midnight: {
                lightValue: "#ffffff",
                darkValue: "#f5f7fc",
            },
        },
    },
    "home-icon-dark-accent": {
        defaultValue: "#757677",
        darkValue: "#9ea0a2",
        flags: {
            maroon: {
                lightValue: "#715c66",
                darkValue: "#b29fa7",
            },
            forest: {
                lightValue: "#526962",
                darkValue: "#95aaa4",
            },
            midnight: {
                lightValue: "#5b6375",
                darkValue: "#9da5b5",
            },
        },
    },
    "home-icon-dark-accent-strong": {
        defaultValue: "#1d1f21",
        darkValue: "#1d1f21",
    },
    "home-icon-dark-accent-classic": {
        defaultValue: "#757677",
        darkValue: "#9ea0a2",
        flags: {
            maroon: {
                lightValue: "#715c66",
                darkValue: "#b29fa7",
            },
            forest: {
                lightValue: "#526962",
                darkValue: "#95aaa4",
            },
            midnight: {
                lightValue: "#5b6375",
                darkValue: "#9da5b5",
            },
        },
    },
    "home-background-light-accent": {
        defaultValue: "rgba(255, 255, 255, 0.12)",
        darkValue: "rgba(255, 255, 255, 0.12)",
    },
    "home-background-dark-accent": {
        defaultValue: "#f2f3f4",
        darkValue: "#252728",
        flags: {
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
    "home-background-weak-light-accent": {
        defaultValue: "rgba(255, 255, 255, 0.12)",
        darkValue: "rgba(255, 255, 255, 0.12)",
        flags: {
            maroon: {
                lightValue: "rgba(255, 255, 255, 0.11)",
                darkValue: "rgba(255, 255, 255, 0.06)",
            },
            forest: {
                lightValue: "rgba(255, 255, 255, 0.11)",
                darkValue: "rgba(255, 255, 255, 0.06)",
            },
            midnight: {
                lightValue: "rgba(255, 255, 255, 0.11)",
                darkValue: "rgba(255, 255, 255, 0.06)",
            },
        },
    },
    "home-background-weak-dark-accent": {
        defaultValue: "rgba(117, 118, 119, 0.15)",
        darkValue: "rgba(255, 255, 255, 0.11)",
    },
    "home-border-light-accent": {
        defaultValue: "rgba(255, 255, 255, 0.5)",
        darkValue: "rgba(255, 255, 255, 0.5)",
    },
    "home-border-dark-accent": {
        defaultValue: "#e0e1e3",
        darkValue: "#404244",
        flags: {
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
    "home-classic-header": {
        defaultValue: "#ffffff",
        darkValue: "#1E1F21",
    },
    "home-classic-background": {
        defaultValue: "#ffffff",
        darkValue: "#1E1F21",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#ffffff",
                darkValue: "#1d1f21",
            },
        },
    },
    "home-classic-foreground": {
        defaultValue: "#757677",
        darkValue: "#9ea0a2",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#1d1f21",
                darkValue: "#ffffff",
            },
        },
    },
    "home-classic-border": {
        defaultValue: "#e0e1e3",
        darkValue: "#404244",
    },
    "home-maroon-header": {
        defaultValue: "#5b073a",
        darkValue: "#2D1927",
    },
    "home-maroon-background": {
        defaultValue: "#5b073a",
        darkValue: "#5B073A",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#630f40",
                darkValue: "#3b0c26",
            },
        },
    },
    "home-maroon-foreground": {
        defaultValue: "#ffffff",
        darkValue: "#f2f3f4",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#ffffff",
                darkValue: "#ffffff",
            },
        },
    },
    "home-maroon-border": {
        defaultValue: "#5b073a",
        darkValue: "#5B073A",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#630f40",
                darkValue: "#4a1a34",
            },
        },
    },
    "home-setup-background": {
        defaultValue: "#fff3f0",
        darkValue: "#4C190A",
    },
    "home-setup-background-hover": {
        defaultValue: "#ffede8",
        darkValue: "#662511",
    },
    "home-setup-background-active": {
        defaultValue: "#fce5de",
        darkValue: "#803119",
    },
    "home-orange-yellow-header": {
        defaultValue: "#e2a039",
        darkValue: "#4F3F27",
    },
    "home-orange-yellow-background": {
        defaultValue: "#e2a039",
        darkValue: "#E2A039",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#f7bd51",
                darkValue: "#371500",
            },
        },
    },
    "home-orange-yellow-foreground": {
        defaultValue: "#1d1f21",
        darkValue: "#1d1f21",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#1d1f21",
                darkValue: "#ffffff",
            },
        },
    },
    "home-orange-yellow-border": {
        defaultValue: "#e2a039",
        darkValue: "#E2A039",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#f7bd51",
                darkValue: "#3c2800",
            },
        },
    },
    "home-tutorial-background": {
        defaultValue: "#fff9f0",
        darkValue: "#4C330A",
    },
    "home-tutorial-background-hover": {
        defaultValue: "#fff5e5",
        darkValue: "#664611",
    },
    "home-tutorial-background-active": {
        defaultValue: "#fcf0dc",
        darkValue: "#805819",
    },
    "home-yellow-green-header": {
        defaultValue: "#aecf55",
        darkValue: "#424B2E",
    },
    "home-yellow-green-background": {
        defaultValue: "#aecf55",
        darkValue: "#AECF55",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#c3e684",
                darkValue: "#192204",
            },
        },
    },
    "home-yellow-green-foreground": {
        defaultValue: "#1d1f21",
        darkValue: "#1d1f21",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#1d1f21",
                darkValue: "#ffffff",
            },
        },
    },
    "home-yellow-green-border": {
        defaultValue: "#aecf55",
        darkValue: "#AECF55",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#c3e684",
                darkValue: "#232f07",
            },
        },
    },
    "home-workflow-background": {
        defaultValue: "#ebfaf3",
        darkValue: "#062618",
    },
    "home-workflow-background-hover": {
        defaultValue: "#dff5eb",
        darkValue: "#0A3622",
    },
    "home-workflow-background-active": {
        defaultValue: "#d1ede0",
        darkValue: "#10422C",
    },
    "home-tips-and-tricks-background": {
        defaultValue: "#ebfaf9",
        darkValue: "#062625",
    },
    "home-tips-and-tricks-background-hover": {
        defaultValue: "#dff5f4",
        darkValue: "#0A3633",
    },
    "home-tips-and-tricks-background-active": {
        defaultValue: "#d1edec",
        darkValue: "#104240",
    },
    "home-forest-header": {
        defaultValue: "#285b52",
        darkValue: "#212E2D",
    },
    "home-forest-background": {
        defaultValue: "#285b52",
        darkValue: "#285B52",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#155b36",
                darkValue: "#042412",
            },
        },
    },
    "home-forest-foreground": {
        defaultValue: "#ffffff",
        darkValue: "#f2f3f4",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#ffffff",
                darkValue: "#ffffff",
            },
        },
    },
    "home-forest-border": {
        defaultValue: "#285b52",
        darkValue: "#285B52",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#155b36",
                darkValue: "#06321b",
            },
        },
    },
    "home-blue-green-header": {
        defaultValue: "#36b8b1",
        darkValue: "#244545",
    },
    "home-blue-green-background": {
        defaultValue: "#36b8b1",
        darkValue: "#36B8B1",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#77d3e9",
                darkValue: "#002229",
            },
        },
    },
    "home-blue-green-foreground": {
        defaultValue: "#1d1f21",
        darkValue: "#1d1f21",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#1d1f21",
                darkValue: "#ffffff",
            },
        },
    },
    "home-blue-green-border": {
        defaultValue: "#36b8b1",
        darkValue: "#36B8B1",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#77d3e9",
                darkValue: "#00303a",
            },
        },
    },
    "home-aqua-header": {
        defaultValue: "#a9dcd9",
        darkValue: "#414E4F",
    },
    "home-aqua-background": {
        defaultValue: "#a9dcd9",
        darkValue: "#A9DCD9",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#a1e7dd",
                darkValue: "#002320",
            },
        },
    },
    "home-aqua-foreground": {
        defaultValue: "#1d1f21",
        darkValue: "#1d1f21",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#1d1f21",
                darkValue: "#ffffff",
            },
        },
    },
    "home-aqua-border": {
        defaultValue: "#a9dcd9",
        darkValue: "#A9DCD9",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#a1e7dd",
                darkValue: "#00312d",
            },
        },
    },
    "home-integration-background": {
        defaultValue: "#f0f5ff",
        darkValue: "#0A204C",
    },
    "home-integration-background-hover": {
        defaultValue: "#e6edfc",
        darkValue: "#112E66",
    },
    "home-integration-background-active": {
        defaultValue: "#dee8fc",
        darkValue: "#193B80",
    },
    "home-blue-header": {
        defaultValue: "#4573d2",
        darkValue: "#28344D",
    },
    "home-blue-background": {
        defaultValue: "#4573d2",
        darkValue: "#4573D2",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#79abff",
                darkValue: "#0b1e3e",
            },
        },
    },
    "home-blue-foreground": {
        defaultValue: "#ffffff",
        darkValue: "#f2f3f4",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#1d1f21",
                darkValue: "#ffffff",
            },
        },
    },
    "home-blue-border": {
        defaultValue: "#4573d2",
        darkValue: "#4573D2",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#79abff",
                darkValue: "#142b51",
            },
        },
    },
    "home-collaboration-background": {
        defaultValue: "#fff0f3",
        darkValue: "#4C0A19",
    },
    "home-collaboration-background-hover": {
        defaultValue: "#fce6eb",
        darkValue: "#661024",
    },
    "home-collaboration-background-active": {
        defaultValue: "#fcdee5",
        darkValue: "#80172F",
    },
    "home-apps-background": {
        defaultValue: "#f3f2ff",
        darkValue: "#211C54",
    },
    "home-apps-background-hover": {
        defaultValue: "#eae8fc",
        darkValue: "#2C2669",
    },
    "home-apps-background-active": {
        defaultValue: "#e1defc",
        darkValue: "#362F7D",
    },
    "home-purple-header": {
        defaultValue: "#938ce1",
        darkValue: "#3B3A51",
    },
    "home-purple-background": {
        defaultValue: "#938ce1",
        darkValue: "#938CE1",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#b8acff",
                darkValue: "#211841",
            },
        },
    },
    "home-purple-foreground": {
        defaultValue: "#ffffff",
        darkValue: "#f2f3f4",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#1d1f21",
                darkValue: "#ffffff",
            },
        },
    },
    "home-purple-border": {
        defaultValue: "#938ce1",
        darkValue: "#938CE1",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#b8acff",
                darkValue: "#2d2452",
            },
        },
    },
    "home-pink-purple-header": {
        defaultValue: "#ad7cc4",
        darkValue: "#42364A",
    },
    "home-pink-purple-background": {
        defaultValue: "#ad7cc4",
        darkValue: "#AD7CC4",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#e39ef2",
                darkValue: "#311138",
            },
        },
    },
    "home-pink-purple-foreground": {
        defaultValue: "#ffffff",
        darkValue: "#f2f3f4",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#1d1f21",
                darkValue: "#ffffff",
            },
        },
    },
    "home-pink-purple-border": {
        defaultValue: "#ad7cc4",
        darkValue: "#AD7CC4",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#e39ef2",
                darkValue: "#3f1f47",
            },
        },
    },
    "home-pink-header": {
        defaultValue: "#f6a0a3",
        darkValue: "#543F42",
    },
    "home-pink-background": {
        defaultValue: "#f6a0a3",
        darkValue: "#F6A0A3",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#ffafc1",
                darkValue: "#3e0b1c",
            },
        },
    },
    "home-pink-foreground": {
        defaultValue: "#1d1f21",
        darkValue: "#1d1f21",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#1d1f21",
                darkValue: "#ffffff",
            },
        },
    },
    "home-pink-border": {
        defaultValue: "#f6a0a3",
        darkValue: "#F6A0A3",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#ffafc1",
                darkValue: "#4e1929",
            },
        },
    },
    "home-oat-header": {
        defaultValue: "#e0dedc",
        darkValue: "#525253",
    },
    "home-oat-background": {
        defaultValue: "#e0dedc",
        darkValue: "#E0DEDC",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#f2f3f4",
                darkValue: "#2a2c2e",
            },
        },
    },
    "home-oat-foreground": {
        defaultValue: "#1d1f21",
        darkValue: "#1d1f21",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#1d1f21",
                darkValue: "#ffffff",
            },
        },
    },
    "home-oat-border": {
        defaultValue: "#e0dedc",
        darkValue: "#E0DEDC",
        flags: {
            homeBackgroundUpdate: {
                lightValue: "#e8e9ea",
                darkValue: "#404244",
            },
        },
    },
};
export type HomeColorTokenInjectorTokenName = "home-text-light-accent" | "home-text-dark-accent" | "home-text-dark-accent-strong" | "home-text-dark-accent-classic" | "home-icon-light-accent" | "home-icon-dark-accent" | "home-icon-dark-accent-strong" | "home-icon-dark-accent-classic" | "home-background-light-accent" | "home-background-dark-accent" | "home-background-weak-light-accent" | "home-background-weak-dark-accent" | "home-border-light-accent" | "home-border-dark-accent" | "home-classic-header" | "home-classic-background" | "home-classic-foreground" | "home-classic-border" | "home-maroon-header" | "home-maroon-background" | "home-maroon-foreground" | "home-maroon-border" | "home-setup-background" | "home-setup-background-hover" | "home-setup-background-active" | "home-orange-yellow-header" | "home-orange-yellow-background" | "home-orange-yellow-foreground" | "home-orange-yellow-border" | "home-tutorial-background" | "home-tutorial-background-hover" | "home-tutorial-background-active" | "home-yellow-green-header" | "home-yellow-green-background" | "home-yellow-green-foreground" | "home-yellow-green-border" | "home-workflow-background" | "home-workflow-background-hover" | "home-workflow-background-active" | "home-tips-and-tricks-background" | "home-tips-and-tricks-background-hover" | "home-tips-and-tricks-background-active" | "home-forest-header" | "home-forest-background" | "home-forest-foreground" | "home-forest-border" | "home-blue-green-header" | "home-blue-green-background" | "home-blue-green-foreground" | "home-blue-green-border" | "home-aqua-header" | "home-aqua-background" | "home-aqua-foreground" | "home-aqua-border" | "home-integration-background" | "home-integration-background-hover" | "home-integration-background-active" | "home-blue-header" | "home-blue-background" | "home-blue-foreground" | "home-blue-border" | "home-collaboration-background" | "home-collaboration-background-hover" | "home-collaboration-background-active" | "home-apps-background" | "home-apps-background-hover" | "home-apps-background-active" | "home-purple-header" | "home-purple-background" | "home-purple-foreground" | "home-purple-border" | "home-pink-purple-header" | "home-pink-purple-background" | "home-pink-purple-foreground" | "home-pink-purple-border" | "home-pink-header" | "home-pink-background" | "home-pink-foreground" | "home-pink-border" | "home-oat-header" | "home-oat-background" | "home-oat-foreground" | "home-oat-border";
export interface HomeColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<HomeColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const HomeColorTokenInjector: React.FC<HomeColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
HomeColorTokenInjector.displayName = "HomeColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<HomeColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<HomeColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<HomeColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<HomeColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<HomeColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: HomeColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: HomeColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
