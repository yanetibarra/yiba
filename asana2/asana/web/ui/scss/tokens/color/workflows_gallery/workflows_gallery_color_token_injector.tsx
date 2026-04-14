import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<WorkflowsGalleryColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "workflows-gallery-chip-pink": {
        defaultValue: "#ffafc1",
        darkValue: "#ffafc1",
    },
    "workflows-gallery-chip-red": {
        defaultValue: "#ff878a",
        darkValue: "#ff878a",
    },
    "workflows-gallery-chip-orange": {
        defaultValue: "#fea06a",
        darkValue: "#fea06a",
    },
    "workflows-gallery-chip-yellow-orange": {
        defaultValue: "#f7bd51",
        darkValue: "#f7bd51",
    },
    "workflows-gallery-chip-yellow": {
        defaultValue: "#f6d861",
        darkValue: "#f6d861",
    },
    "workflows-gallery-chip-yellow-green": {
        defaultValue: "#c3e684",
        darkValue: "#c3e684",
    },
    "workflows-gallery-chip-green": {
        defaultValue: "#85d7a2",
        darkValue: "#85d7a2",
    },
    "workflows-gallery-chip-aqua": {
        defaultValue: "#a1e7dd",
        darkValue: "#a1e7dd",
    },
    "workflows-gallery-chip-blue-green": {
        defaultValue: "#77d3e9",
        darkValue: "#77d3e9",
    },
    "workflows-gallery-chip-blue": {
        defaultValue: "#79abff",
        darkValue: "#79abff",
    },
    "workflows-gallery-chip-indigo": {
        defaultValue: "#b8acff",
        darkValue: "#b8acff",
    },
    "workflows-gallery-chip-purple": {
        defaultValue: "#e39ef2",
        darkValue: "#e39ef2",
    },
    "workflows-gallery-chip-magenta": {
        defaultValue: "#faaee9",
        darkValue: "#faaee9",
    },
    "workflows-gallery-chip-hot-pink": {
        defaultValue: "#ff95c9",
        darkValue: "#ff95c9",
    },
    "workflows-gallery-chip-cool-gray": {
        defaultValue: "#d9d9d9",
        darkValue: "#d9d9d9",
    },
    "workflows-gallery-background-pink": {
        defaultValue: "#fff6f7",
        darkValue: "#3e0b1c",
    },
    "workflows-gallery-background-red": {
        defaultValue: "#fff6f6",
        darkValue: "#3f0b10",
    },
    "workflows-gallery-background-orange": {
        defaultValue: "#fff6f2",
        darkValue: "#371500",
    },
    "workflows-gallery-background-yellow-orange": {
        defaultValue: "#fef7ed",
        darkValue: "#2b1c00",
    },
    "workflows-gallery-background-yellow": {
        defaultValue: "#fcf8eb",
        darkValue: "#261e00",
    },
    "workflows-gallery-background-yellow-green": {
        defaultValue: "#f5faed",
        darkValue: "#192204",
    },
    "workflows-gallery-background-green": {
        defaultValue: "#f0fbf3",
        darkValue: "#042412",
    },
    "workflows-gallery-background-aqua": {
        defaultValue: "#edfbf9",
        darkValue: "#002320",
    },
    "workflows-gallery-background-blue-green": {
        defaultValue: "#f0fafc",
        darkValue: "#002229",
    },
    "workflows-gallery-background-blue": {
        defaultValue: "#f4f8ff",
        darkValue: "#0b1e3e",
    },
    "workflows-gallery-background-indigo": {
        defaultValue: "#f8f7ff",
        darkValue: "#211841",
    },
    "workflows-gallery-background-purple": {
        defaultValue: "#fcf6fd",
        darkValue: "#311138",
    },
    "workflows-gallery-background-magenta": {
        defaultValue: "#fdf6fb",
        darkValue: "#370e30",
    },
    "workflows-gallery-background-hot-pink": {
        defaultValue: "#fef6f9",
        darkValue: "#3b0c26",
    },
    "workflows-gallery-background-cool-gray": {
        defaultValue: "#f8f8f8",
        darkValue: "#1e1e1e",
    },
    "workflows-gallery-background": {
        defaultValue: "#cbefff",
        darkValue: "#222875",
    },
    "workflows-gallery-border-pink": {
        defaultValue: "#ffe3e8",
        darkValue: "#6c002f",
    },
    "workflows-gallery-border-red": {
        defaultValue: "#ffe4e3",
        darkValue: "#6e0018",
    },
    "workflows-gallery-border-orange": {
        defaultValue: "#ffe5d8",
        darkValue: "#572500",
    },
    "workflows-gallery-border-yellow-orange": {
        defaultValue: "#fee7c2",
        darkValue: "#462f00",
    },
    "workflows-gallery-border-yellow": {
        defaultValue: "#f7eab9",
        darkValue: "#3d3200",
    },
    "workflows-gallery-border-yellow-green": {
        defaultValue: "#dff0c5",
        darkValue: "#2a380a",
    },
    "workflows-gallery-border-green": {
        defaultValue: "#d2f2dc",
        darkValue: "#093b20",
    },
    "workflows-gallery-border-aqua": {
        defaultValue: "#ccf2ec",
        darkValue: "#003a35",
    },
    "workflows-gallery-border-blue-green": {
        defaultValue: "#d0eff8",
        darkValue: "#003944",
    },
    "workflows-gallery-border-blue": {
        defaultValue: "#dfebff",
        darkValue: "#1a335c",
    },
    "workflows-gallery-border-indigo": {
        defaultValue: "#eae8ff",
        darkValue: "#362b62",
    },
    "workflows-gallery-border-purple": {
        defaultValue: "#f8e3fd",
        darkValue: "#4f1f5a",
    },
    "workflows-gallery-border-magenta": {
        defaultValue: "#fee2f7",
        darkValue: "#5a174f",
    },
    "workflows-gallery-border-hot-pink": {
        defaultValue: "#ffe3ef",
        darkValue: "#630f40",
    },
    "workflows-gallery-border-cool-gray": {
        defaultValue: "#eaeaea",
        darkValue: "#333333",
    },
    "workflows-gallery-text-pink": {
        defaultValue: "#4e1929",
        darkValue: "#ffe3e8",
    },
    "workflows-gallery-text-red": {
        defaultValue: "#4f1a1d",
        darkValue: "#ffe4e3",
    },
    "workflows-gallery-text-orange": {
        defaultValue: "#4b1f00",
        darkValue: "#ffe5d8",
    },
    "workflows-gallery-text-yellow-orange": {
        defaultValue: "#3c2800",
        darkValue: "#fee7c2",
    },
    "workflows-gallery-text-yellow": {
        defaultValue: "#352b00",
        darkValue: "#f7eab9",
    },
    "workflows-gallery-text-yellow-green": {
        defaultValue: "#232f07",
        darkValue: "#dff0c5",
    },
    "workflows-gallery-text-green": {
        defaultValue: "#06321b",
        darkValue: "#d2f2dc",
    },
    "workflows-gallery-text-aqua": {
        defaultValue: "#00312d",
        darkValue: "#ccf2ec",
    },
    "workflows-gallery-text-blue-green": {
        defaultValue: "#00303a",
        darkValue: "#d0eff8",
    },
    "workflows-gallery-text-blue": {
        defaultValue: "#142b51",
        darkValue: "#dfebff",
    },
    "workflows-gallery-text-indigo": {
        defaultValue: "#2d2452",
        darkValue: "#eae8ff",
    },
    "workflows-gallery-text-purple": {
        defaultValue: "#3f1f47",
        darkValue: "#f8e3fd",
    },
    "workflows-gallery-text-magenta": {
        defaultValue: "#461c3e",
        darkValue: "#fee2f7",
    },
    "workflows-gallery-text-hot-pink": {
        defaultValue: "#4a1a34",
        darkValue: "#ffe3ef",
    },
    "workflows-gallery-text-cool-gray": {
        defaultValue: "#2b2b2b",
        darkValue: "#eaeaea",
    },
    "workflows-gallery-glow-pink": {
        defaultValue: "#ffcdd7",
        darkValue: "#9c154a",
    },
    "workflows-gallery-glow-red": {
        defaultValue: "#ffcccb",
        darkValue: "#9c182c",
    },
    "workflows-gallery-glow-orange": {
        defaultValue: "#ffcfb5",
        darkValue: "#833b00",
    },
    "workflows-gallery-glow-yellow-orange": {
        defaultValue: "#ffd38a",
        darkValue: "#6b4a00",
    },
    "workflows-gallery-glow-yellow": {
        defaultValue: "#f6d861",
        darkValue: "#5f4f00",
    },
    "workflows-gallery-glow-yellow-green": {
        defaultValue: "#c3e684",
        darkValue: "#435716",
    },
    "workflows-gallery-glow-green": {
        defaultValue: "#aae8be",
        darkValue: "#155b36",
    },
    "workflows-gallery-glow-aqua": {
        defaultValue: "#a1e7dd",
        darkValue: "#005a52",
    },
    "workflows-gallery-glow-blue-green": {
        defaultValue: "#a7e3f3",
        darkValue: "#005868",
    },
    "workflows-gallery-glow-blue": {
        defaultValue: "#c5dbff",
        darkValue: "#2f5088",
    },
    "workflows-gallery-glow-indigo": {
        defaultValue: "#dad5ff",
        darkValue: "#53448f",
    },
    "workflows-gallery-glow-purple": {
        defaultValue: "#f5ccfe",
        darkValue: "#723780",
    },
    "workflows-gallery-glow-magenta": {
        defaultValue: "#ffc9f2",
        darkValue: "#823073",
    },
    "workflows-gallery-glow-hot-pink": {
        defaultValue: "#ffcbe2",
        darkValue: "#8e2660",
    },
    "workflows-gallery-glow-cool-gray": {
        defaultValue: "#d9d9d9",
        darkValue: "#505050",
    },
};
export type WorkflowsGalleryColorTokenInjectorTokenName = "workflows-gallery-chip-pink" | "workflows-gallery-chip-red" | "workflows-gallery-chip-orange" | "workflows-gallery-chip-yellow-orange" | "workflows-gallery-chip-yellow" | "workflows-gallery-chip-yellow-green" | "workflows-gallery-chip-green" | "workflows-gallery-chip-aqua" | "workflows-gallery-chip-blue-green" | "workflows-gallery-chip-blue" | "workflows-gallery-chip-indigo" | "workflows-gallery-chip-purple" | "workflows-gallery-chip-magenta" | "workflows-gallery-chip-hot-pink" | "workflows-gallery-chip-cool-gray" | "workflows-gallery-background-pink" | "workflows-gallery-background-red" | "workflows-gallery-background-orange" | "workflows-gallery-background-yellow-orange" | "workflows-gallery-background-yellow" | "workflows-gallery-background-yellow-green" | "workflows-gallery-background-green" | "workflows-gallery-background-aqua" | "workflows-gallery-background-blue-green" | "workflows-gallery-background-blue" | "workflows-gallery-background-indigo" | "workflows-gallery-background-purple" | "workflows-gallery-background-magenta" | "workflows-gallery-background-hot-pink" | "workflows-gallery-background-cool-gray" | "workflows-gallery-background" | "workflows-gallery-border-pink" | "workflows-gallery-border-red" | "workflows-gallery-border-orange" | "workflows-gallery-border-yellow-orange" | "workflows-gallery-border-yellow" | "workflows-gallery-border-yellow-green" | "workflows-gallery-border-green" | "workflows-gallery-border-aqua" | "workflows-gallery-border-blue-green" | "workflows-gallery-border-blue" | "workflows-gallery-border-indigo" | "workflows-gallery-border-purple" | "workflows-gallery-border-magenta" | "workflows-gallery-border-hot-pink" | "workflows-gallery-border-cool-gray" | "workflows-gallery-text-pink" | "workflows-gallery-text-red" | "workflows-gallery-text-orange" | "workflows-gallery-text-yellow-orange" | "workflows-gallery-text-yellow" | "workflows-gallery-text-yellow-green" | "workflows-gallery-text-green" | "workflows-gallery-text-aqua" | "workflows-gallery-text-blue-green" | "workflows-gallery-text-blue" | "workflows-gallery-text-indigo" | "workflows-gallery-text-purple" | "workflows-gallery-text-magenta" | "workflows-gallery-text-hot-pink" | "workflows-gallery-text-cool-gray" | "workflows-gallery-glow-pink" | "workflows-gallery-glow-red" | "workflows-gallery-glow-orange" | "workflows-gallery-glow-yellow-orange" | "workflows-gallery-glow-yellow" | "workflows-gallery-glow-yellow-green" | "workflows-gallery-glow-green" | "workflows-gallery-glow-aqua" | "workflows-gallery-glow-blue-green" | "workflows-gallery-glow-blue" | "workflows-gallery-glow-indigo" | "workflows-gallery-glow-purple" | "workflows-gallery-glow-magenta" | "workflows-gallery-glow-hot-pink" | "workflows-gallery-glow-cool-gray";
export interface WorkflowsGalleryColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<WorkflowsGalleryColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const WorkflowsGalleryColorTokenInjector: React.FC<WorkflowsGalleryColorTokenInjectorProps> = ({ render, services }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
WorkflowsGalleryColorTokenInjector.displayName = "WorkflowsGalleryColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<WorkflowsGalleryColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<WorkflowsGalleryColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<WorkflowsGalleryColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<WorkflowsGalleryColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<WorkflowsGalleryColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: WorkflowsGalleryColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: WorkflowsGalleryColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
