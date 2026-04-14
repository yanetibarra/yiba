import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<BoardSwimlanesColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "board-swimlanes-background": {
        defaultValue: "#f2f3f4",
        darkValue: "#252728",
    },
    "board-swimlanes-background-active": {
        defaultValue: "#e0e1e3",
        darkValue: "#313436",
    },
    "board-swimlanes-red-background": {
        defaultValue: "#fff6f6",
        darkValue: "#3f0b10",
    },
    "board-swimlanes-red-background-active": {
        defaultValue: "#ffe4e3",
        darkValue: "#4f1a1d",
    },
    "board-swimlanes-orange-background": {
        defaultValue: "#fff6f2",
        darkValue: "#371500",
    },
    "board-swimlanes-orange-background-active": {
        defaultValue: "#ffe5d8",
        darkValue: "#4b1f00",
    },
    "board-swimlanes-yellow-orange-background": {
        defaultValue: "#fef7ed",
        darkValue: "#2b1c00",
    },
    "board-swimlanes-yellow-orange-background-active": {
        defaultValue: "#fee7c2",
        darkValue: "#3c2800",
    },
    "board-swimlanes-yellow-background": {
        defaultValue: "#fcf8eb",
        darkValue: "#261e00",
    },
    "board-swimlanes-yellow-background-active": {
        defaultValue: "#f7eab9",
        darkValue: "#352b00",
    },
    "board-swimlanes-yellow-green-background": {
        defaultValue: "#f5faed",
        darkValue: "#192204",
    },
    "board-swimlanes-yellow-green-background-active": {
        defaultValue: "#dff0c5",
        darkValue: "#232f07",
    },
    "board-swimlanes-green-background": {
        defaultValue: "#f0fbf3",
        darkValue: "#042412",
    },
    "board-swimlanes-green-background-active": {
        defaultValue: "#d2f2dc",
        darkValue: "#06321b",
    },
    "board-swimlanes-blue-green-background": {
        defaultValue: "#f0fafc",
        darkValue: "#002229",
    },
    "board-swimlanes-blue-green-background-active": {
        defaultValue: "#d0eff8",
        darkValue: "#00303a",
    },
    "board-swimlanes-aqua-background": {
        defaultValue: "#edfbf9",
        darkValue: "#002320",
    },
    "board-swimlanes-aqua-background-active": {
        defaultValue: "#ccf2ec",
        darkValue: "#00312d",
    },
    "board-swimlanes-blue-background": {
        defaultValue: "#f4f8ff",
        darkValue: "#0b1e3e",
    },
    "board-swimlanes-blue-background-active": {
        defaultValue: "#dfebff",
        darkValue: "#142b51",
    },
    "board-swimlanes-indigo-background": {
        defaultValue: "#f8f7ff",
        darkValue: "#211841",
    },
    "board-swimlanes-indigo-background-active": {
        defaultValue: "#eae8ff",
        darkValue: "#2d2452",
    },
    "board-swimlanes-purple-background": {
        defaultValue: "#fcf6fd",
        darkValue: "#311138",
    },
    "board-swimlanes-purple-background-active": {
        defaultValue: "#f8e3fd",
        darkValue: "#3f1f47",
    },
    "board-swimlanes-magenta-background": {
        defaultValue: "#fdf6fb",
        darkValue: "#370e30",
    },
    "board-swimlanes-magenta-background-active": {
        defaultValue: "#fee2f7",
        darkValue: "#461c3e",
    },
    "board-swimlanes-hot-pink-background": {
        defaultValue: "#fef6f9",
        darkValue: "#3b0c26",
    },
    "board-swimlanes-hot-pink-background-active": {
        defaultValue: "#ffe3ef",
        darkValue: "#4a1a34",
    },
    "board-swimlanes-pink-background": {
        defaultValue: "#fff6f7",
        darkValue: "#3e0b1c",
    },
    "board-swimlanes-pink-background-active": {
        defaultValue: "#ffe3e8",
        darkValue: "#4e1929",
    },
    "board-swimlanes-cool-gray-background": {
        defaultValue: "#f8f8f8",
        darkValue: "#1e1e1e",
    },
    "board-swimlanes-cool-gray-background-active": {
        defaultValue: "#eaeaea",
        darkValue: "#2b2b2b",
    },
};
export type BoardSwimlanesColorTokenInjectorTokenName = "board-swimlanes-background" | "board-swimlanes-background-active" | "board-swimlanes-red-background" | "board-swimlanes-red-background-active" | "board-swimlanes-orange-background" | "board-swimlanes-orange-background-active" | "board-swimlanes-yellow-orange-background" | "board-swimlanes-yellow-orange-background-active" | "board-swimlanes-yellow-background" | "board-swimlanes-yellow-background-active" | "board-swimlanes-yellow-green-background" | "board-swimlanes-yellow-green-background-active" | "board-swimlanes-green-background" | "board-swimlanes-green-background-active" | "board-swimlanes-blue-green-background" | "board-swimlanes-blue-green-background-active" | "board-swimlanes-aqua-background" | "board-swimlanes-aqua-background-active" | "board-swimlanes-blue-background" | "board-swimlanes-blue-background-active" | "board-swimlanes-indigo-background" | "board-swimlanes-indigo-background-active" | "board-swimlanes-purple-background" | "board-swimlanes-purple-background-active" | "board-swimlanes-magenta-background" | "board-swimlanes-magenta-background-active" | "board-swimlanes-hot-pink-background" | "board-swimlanes-hot-pink-background-active" | "board-swimlanes-pink-background" | "board-swimlanes-pink-background-active" | "board-swimlanes-cool-gray-background" | "board-swimlanes-cool-gray-background-active";
export interface BoardSwimlanesColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<BoardSwimlanesColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const BoardSwimlanesColorTokenInjector: React.FC<BoardSwimlanesColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
BoardSwimlanesColorTokenInjector.displayName = "BoardSwimlanesColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<BoardSwimlanesColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<BoardSwimlanesColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<BoardSwimlanesColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<BoardSwimlanesColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<BoardSwimlanesColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: BoardSwimlanesColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: BoardSwimlanesColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
