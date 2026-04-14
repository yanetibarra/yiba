import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<AiColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "ai-background": {
        defaultValue: "#ffffff",
        darkValue: "#1d1f21",
        flags: {
            ai2026BrandingAdjustment: {
                lightValue: "#ffebe8",
                darkValue: "#ffebe8",
            },
        },
    },
    "ai-background-strong": {
        defaultValue: "#335fb5",
        darkValue: "#4273d1",
        flags: {
            ai2026BrandingAdjustment: {
                lightValue: "#be241e",
                darkValue: "#be241e",
            },
        },
    },
    "ai-icon": {
        defaultValue: "#ff584a",
        darkValue: "#ff584a",
    },
    "ai-border": {
        defaultValue: "#ff584a",
        darkValue: "#ff584a",
    },
    "ai-avatar-border-1": {
        defaultValue: "#ff6558",
        darkValue: "#FF6558",
    },
    "ai-avatar-border-2": {
        defaultValue: "#4786ff",
        darkValue: "#4786ff",
    },
    "ai-avatar-shadow-active": {
        defaultValue: "0 0 4px #FF584A",
        darkValue: "0 0 4px #FF584A",
    },
    "ai-badge-background": {
        defaultValue: "#d3e2fc",
        darkValue: "#1c325c",
    },
    "ai-badge-icon": {
        defaultValue: "#335fb5",
        darkValue: "#4273d1",
    },
    "ai-badge-text": {
        defaultValue: "#1d1f21",
        darkValue: "#f2f3f4",
    },
    "ai-copilot-avatar-background-1": {
        defaultValue: "rgba(255, 90, 76, 0.15)",
        darkValue: "rgba(255, 90, 76, 0.15)",
        flags: {
            ai2026BrandingAdjustment: {
                lightValue: "#ffcfc8",
                darkValue: "#ffcfc8",
            },
        },
    },
    "ai-copilot-avatar-background-1-hover": {
        defaultValue: "rgba(255, 101, 88, 0.15)",
        darkValue: "rgba(255, 101, 88, 0.15)",
    },
    "ai-copilot-avatar-background-2": {
        defaultValue: "rgba(0, 134, 255, 0.15)",
        darkValue: "rgba(0, 134, 255, 0.15)",
        flags: {
            ai2026BrandingAdjustment: {
                lightValue: "#ff8576",
                darkValue: "#ff8576",
            },
        },
    },
    "ai-copilot-avatar-background-2-hover": {
        defaultValue: "rgba(0, 134, 255, 0.15)",
        darkValue: "rgba(0, 134, 255, 0.15)",
    },
    "ai-copilot-avatar-background-3": {
        defaultValue: "rgba(0, 134, 255, 0.15)",
        darkValue: "rgba(0, 134, 255, 0.15)",
        flags: {
            ai2026BrandingAdjustment: {
                lightValue: "#ffe0db",
                darkValue: "#ffe0db",
            },
        },
    },
    "ai-copilot-avatar-background-legacy-1": {
        defaultValue: "rgba(255, 90, 76, 0.15)",
        darkValue: "rgba(255, 90, 76, 0.15)",
    },
    "ai-copilot-avatar-background-legacy-2": {
        defaultValue: "rgba(0, 134, 255, 0.15)",
        darkValue: "rgba(0, 134, 255, 0.15)",
    },
    "ai-copilot-icon": {
        defaultValue: "#ff584a",
        darkValue: "#ff584a",
    },
    "ai-copilot-landing-screen-background": {
        defaultValue: "#ffeaec",
        darkValue: "#440120",
    },
    "ai-copilot-landing-screen-text": {
        defaultValue: "#690031",
        darkValue: "#FFF5F6",
    },
    "ai-copilot-outcome-card-background": {
        defaultValue: "#fff8f9",
        darkValue: "#3C001C",
        flags: {
            ai2026BrandingAdjustment: {
                lightValue: "#f2f3f4",
                darkValue: "#252728",
            },
        },
    },
    "ai-copilot-outcome-card-border": {
        defaultValue: "#ffeaec",
        darkValue: "#690031",
        flags: {
            ai2026BrandingAdjustment: {
                lightValue: "#e0e1e3",
                darkValue: "#404244",
            },
        },
    },
    "ai-copilot-outcome-card-text": {
        defaultValue: "#690031",
        darkValue: "#ffeaec",
        flags: {
            ai2026BrandingAdjustment: {
                lightValue: "#1d1f21",
                darkValue: "#f2f3f4",
            },
        },
    },
    "ai-copilot-outcome-card-icon": {
        defaultValue: "#690031",
        darkValue: "#ffeaec",
        flags: {
            ai2026BrandingAdjustment: {
                lightValue: "#757677",
                darkValue: "#9ea0a2",
            },
        },
    },
    "ai-copilot-input-card-background": {
        defaultValue: "#e6f7ff",
        darkValue: "#00293C",
        flags: {
            ai2026BrandingAdjustment: {
                lightValue: "#f2f3f4",
                darkValue: "#252728",
            },
        },
    },
    "ai-copilot-input-card-border": {
        defaultValue: "#cbefff",
        darkValue: "#014462",
        flags: {
            ai2026BrandingAdjustment: {
                lightValue: "#e0e1e3",
                darkValue: "#404244",
            },
        },
    },
    "ai-copilot-background": {
        defaultValue: "#ffcfc8",
        darkValue: "#6d0505",
    },
    "ai-copilot-background-inverse": {
        defaultValue: "#6d0505",
        darkValue: "#6d0505",
    },
    "ai-copilot-border": {
        defaultValue: "#ffb0a5",
        darkValue: "#9d1b16",
    },
    "ai-copilot-border-inverse": {
        defaultValue: "#9d1b16",
        darkValue: "#9d1b16",
    },
    "ai-copilot-shadow": {
        defaultValue: "(1px 1px 10px 0px #A69FF326, 2px 2px 10px 0px #4573D21A, -1px -1px 5px 0px #F06A6A26)",
        darkValue: "(1px 1px 10px 0px #2D22A326, 2px 2px 10px 0px #1F448E1A, -1px -1px 5px 0px #FF4C4C33)",
    },
    "ai-copilot-icon-1": {
        defaultValue: "#ff6558",
        darkValue: "#FF6558",
        flags: {
            ai2026BrandingAdjustment: {
                lightValue: "#ff584a",
                darkValue: "#ff584a",
            },
        },
    },
    "ai-copilot-icon-2": {
        defaultValue: "#4786ff",
        darkValue: "#4786ff",
        flags: {
            ai2026BrandingAdjustment: {
                lightValue: "#ff584a",
                darkValue: "#ff584a",
            },
        },
    },
    "ai-copilot-icon-legacy-1": {
        defaultValue: "#ff6558",
        darkValue: "#FF6558",
    },
    "ai-copilot-icon-legacy-2": {
        defaultValue: "#4786ff",
        darkValue: "#4786ff",
    },
    "ai-card-background": {
        defaultValue: "#ffffff",
        darkValue: "#1d1f21",
        flags: {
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
    "ai-card-border": {
        defaultValue: "transparent",
        darkValue: "transparent",
    },
    "ai-card-shadow": {
        defaultValue: "(1px 1px 10px 0px #A69FF326, 2px 2px 10px 0px #4573D21A, -1px -1px 5px 0px #F06A6A26)",
        darkValue: "(1px 1px 10px 0px #2D22A326, 2px 2px 10px 0px #1F448E1A, -1px -1px 5px 0px #FF4C4C33)",
    },
    "ai-slider-tick": {
        defaultValue: "#a9abad",
        darkValue: "#626364",
        flags: {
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
    "ai-studio-canvas-background-1": {
        defaultValue: "rgba(255, 90, 76, 0.1)",
        darkValue: "rgba(255, 90, 76, 0.1)",
    },
    "ai-studio-canvas-background-2": {
        defaultValue: "rgba(71, 134, 255, 0.1)",
        darkValue: "rgba(71, 134, 255, 0.1)",
    },
    "ai-studio-canvas-pill-background": {
        defaultValue: "#c4c6c8",
        darkValue: "#4f5052",
    },
    "ai-studio-card-border-1": {
        defaultValue: "#ffada6",
        darkValue: "rgba(142, 61, 55, 1)",
    },
    "ai-studio-card-border-2": {
        defaultValue: "#a3c3ff",
        darkValue: "rgba(51, 83, 144, 1)",
    },
    "ai-studio-logo-background-1": {
        defaultValue: "#993d35",
        darkValue: "rgba(255, 101, 88, 1)",
    },
    "ai-studio-logo-background-2": {
        defaultValue: "#2b5099",
        darkValue: "rgba(71, 134, 255, 1)",
    },
    "ai-studio-shadow-40": {
        defaultValue: "rgba(141, 132, 232, 0.25)",
        darkValue: "(0 0 0 1px #726ab9)",
    },
    "ai-studio-shadow-60": {
        defaultValue: "rgba(222, 95, 115, 0.25)",
        darkValue: "(0 0 0 1px #a499ed)",
    },
    "ai-studio-shadow-75": {
        defaultValue: "rgba(141, 132, 232, 0.25)",
        darkValue: "(0 0 0 1px #a499ed)",
    },
    "ai-switch-background-1": {
        defaultValue: "#ff5a4c",
        darkValue: "#FF5A4C",
    },
    "ai-switch-background-1-hover": {
        defaultValue: "#f14638",
        darkValue: "#F14638",
    },
    "ai-switch-background-2": {
        defaultValue: "#4786ff",
        darkValue: "#4786FF",
    },
    "ai-switch-background-2-hover": {
        defaultValue: "#2d6eec",
        darkValue: "#2D6EEC",
    },
    "ai-workflows-icon-background-1": {
        defaultValue: "rgba(255, 101, 88, 0.1)",
        darkValue: "rgba(255, 101, 88, 0.1)",
    },
    "ai-workflows-icon-background-2": {
        defaultValue: "rgba(71, 134, 255, 0.1)",
        darkValue: "rgba(71, 134, 255, 0.1)",
    },
};
export type AiColorTokenInjectorTokenName = "ai-background" | "ai-background-strong" | "ai-icon" | "ai-border" | "ai-avatar-border-1" | "ai-avatar-border-2" | "ai-avatar-shadow-active" | "ai-badge-background" | "ai-badge-icon" | "ai-badge-text" | "ai-copilot-avatar-background-1" | "ai-copilot-avatar-background-1-hover" | "ai-copilot-avatar-background-2" | "ai-copilot-avatar-background-2-hover" | "ai-copilot-avatar-background-3" | "ai-copilot-avatar-background-legacy-1" | "ai-copilot-avatar-background-legacy-2" | "ai-copilot-icon" | "ai-copilot-landing-screen-background" | "ai-copilot-landing-screen-text" | "ai-copilot-outcome-card-background" | "ai-copilot-outcome-card-border" | "ai-copilot-outcome-card-text" | "ai-copilot-outcome-card-icon" | "ai-copilot-input-card-background" | "ai-copilot-input-card-border" | "ai-copilot-background" | "ai-copilot-background-inverse" | "ai-copilot-border" | "ai-copilot-border-inverse" | "ai-copilot-shadow" | "ai-copilot-icon-1" | "ai-copilot-icon-2" | "ai-copilot-icon-legacy-1" | "ai-copilot-icon-legacy-2" | "ai-card-background" | "ai-card-border" | "ai-card-shadow" | "ai-slider-tick" | "ai-studio-canvas-background-1" | "ai-studio-canvas-background-2" | "ai-studio-canvas-pill-background" | "ai-studio-card-border-1" | "ai-studio-card-border-2" | "ai-studio-logo-background-1" | "ai-studio-logo-background-2" | "ai-studio-shadow-40" | "ai-studio-shadow-60" | "ai-studio-shadow-75" | "ai-switch-background-1" | "ai-switch-background-1-hover" | "ai-switch-background-2" | "ai-switch-background-2-hover" | "ai-workflows-icon-background-1" | "ai-workflows-icon-background-2";
export interface AiColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<AiColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const AiColorTokenInjector: React.FC<AiColorTokenInjectorProps> = ({ render, services }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
AiColorTokenInjector.displayName = "AiColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<AiColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<AiColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<AiColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<AiColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<AiColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: AiColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: AiColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
