import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<ButtonColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "button-text-shrouded": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "button-icon-secondary-hover": {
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
    "button-icon-shrouded": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "button-border-secondary": {
        defaultValue: "#c4c6c8",
        darkValue: "#4f5052",
        flags: {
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
    "button-border-secondary-hover": {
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
    "button-border-secondary-active": {
        defaultValue: "#757677",
        darkValue: "#9ea0a2",
    },
    "button-border-subtle": {
        defaultValue: "transparent",
        darkValue: "transparent",
    },
    "button-border-tertiary-experimental": {
        defaultValue: "transparent",
        darkValue: "transparent",
    },
    "button-border-tertiary-hover-experimental": {
        defaultValue: "transparent",
        darkValue: "transparent",
    },
    "button-background-primary-disabled": {
        defaultValue: "#ffffff",
        darkValue: "transparent",
    },
    "button-background-secondary": {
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
    "button-background-secondary-hover": {
        defaultValue: "#f2f3f4",
        darkValue: "#1d1f21",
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
    "button-background-secondary-active": {
        defaultValue: "#e8e9ea",
        darkValue: "#252728",
        flags: {
            maroon: {
                lightValue: "#f6edf1",
                darkValue: "#33272d",
            },
            forest: {
                lightValue: "#eaf2f0",
                darkValue: "#212f2b",
            },
            midnight: {
                lightValue: "#edf0f7",
                darkValue: "#272b36",
            },
        },
    },
    "button-background-tertiary-experimental": {
        defaultValue: "rgba(37, 39, 40, 0.03)",
        darkValue: "rgba(255, 255, 255, 0.06)",
    },
    "button-background-tertiary-hover-experimental": {
        defaultValue: "rgba(37, 39, 40, 0.06)",
        darkValue: "rgba(255, 255, 255, 0.11)",
    },
    "button-background-subtle": {
        defaultValue: "transparent",
        darkValue: "transparent",
    },
    "button-background-subtle-pressed": {
        defaultValue: "#d3e2fc",
        darkValue: "#1c325c",
    },
    "button-background-subtle-pressedHover": {
        defaultValue: "#e1ebfc",
        darkValue: "#1b263c",
    },
    "button-background-subtle-pressedActive": {
        defaultValue: "#e9f1fe",
        darkValue: "#131f33",
    },
    "button-background-shrouded": {
        defaultValue: "rgba(29, 31, 33, 0.6)",
        darkValue: "rgba(29, 31, 33, 0.6)",
    },
    "button-background-shrouded-hover": {
        defaultValue: "rgba(29, 31, 33, 0.75)",
        darkValue: "rgba(29, 31, 33, 0.75)",
    },
    "button-background-shrouded-active": {
        defaultValue: "rgba(29, 31, 33, 0.84)",
        darkValue: "rgba(29, 31, 33, 0.84)",
    },
    "button-error-background": {
        defaultValue: "#ffffff",
        darkValue: "transparent",
    },
    "button-error-background-secondary-hover": {
        defaultValue: "#ffe4e6",
        darkValue: "#611827",
        deuteranopiaValue: "#FFDACD",
        darkDeuteranopiaValue: "#55200F",
    },
    "button-error-background-secondary-active": {
        defaultValue: "#fac7cb",
        darkValue: "#7d1d32",
        deuteranopiaValue: "#FE9F7F",
        darkDeuteranopiaValue: "#843217",
    },
    "button-error-border": {
        defaultValue: "#c4c6c8",
        darkValue: "#4f5052",
        flags: {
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
    "button-error-border-hover": {
        defaultValue: "#e96c7e",
        darkValue: "#d43d5d",
        deuteranopiaValue: "#cb4e23",
        darkDeuteranopiaValue: "#df5627",
    },
    "button-error-border-pressed": {
        defaultValue: "#f1a2aa",
        darkValue: "#b4304c",
        deuteranopiaValue: "#cb4e23",
        darkDeuteranopiaValue: "#df5627",
    },
    "button-error-border-pressedHover": {
        defaultValue: "#e96c7e",
        darkValue: "#d43d5d",
        deuteranopiaValue: "#cb4e23",
        darkDeuteranopiaValue: "#df5627",
    },
    "button-error-border-pressedActive": {
        defaultValue: "#e96c7e",
        darkValue: "#d43d5d",
        deuteranopiaValue: "#cb4e23",
        darkDeuteranopiaValue: "#df5627",
    },
    "button-success-border": {
        defaultValue: "#c4c6c8",
        darkValue: "#4f5052",
        flags: {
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
    "button-success-border-hover": {
        defaultValue: "#5da182",
        darkValue: "#439773",
        deuteranopiaValue: "#56b761",
        darkDeuteranopiaValue: "#2f6536",
    },
    "button-success-border-pressed": {
        defaultValue: "#8bc3a7",
        darkValue: "#175b41",
        deuteranopiaValue: "#56b761",
        darkDeuteranopiaValue: "#2f6536",
    },
    "button-success-border-pressedHover": {
        defaultValue: "#5da182",
        darkValue: "#439773",
        deuteranopiaValue: "#56b761",
        darkDeuteranopiaValue: "#2f6536",
    },
    "button-success-border-pressedActive": {
        defaultValue: "#5da182",
        darkValue: "#439773",
        deuteranopiaValue: "#56b761",
        darkDeuteranopiaValue: "#2f6536",
    },
    "button-success-background": {
        defaultValue: "#ffffff",
        darkValue: "transparent",
    },
    "button-warning-border": {
        defaultValue: "#c4c6c8",
        darkValue: "#4f5052",
        flags: {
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
    "button-warning-border-hover": {
        defaultValue: "#bf8942",
        darkValue: "#bf8942",
        deuteranopiaValue: "#ada654",
        darkDeuteranopiaValue: "#5f5c2e",
    },
    "button-warning-border-pressed": {
        defaultValue: "#ecbd85",
        darkValue: "#6b4a1d",
        deuteranopiaValue: "#ada654",
        darkDeuteranopiaValue: "#5f5c2e",
    },
    "button-warning-border-pressedHover": {
        defaultValue: "#bf8942",
        darkValue: "#bf8942",
        deuteranopiaValue: "#ada654",
        darkDeuteranopiaValue: "#5f5c2e",
    },
    "button-warning-border-pressedActive": {
        defaultValue: "#bf8942",
        darkValue: "#bf8942",
        deuteranopiaValue: "#ada654",
        darkDeuteranopiaValue: "#5f5c2e",
    },
    "button-warning-background": {
        defaultValue: "#ffffff",
        darkValue: "transparent",
    },
    "button-creation-icon": {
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
            mono: {
                lightValue: "#ffffff",
                darkValue: "#1d1f21",
            },
        },
    },
    "button-creation-background": {
        defaultValue: "#ff584a",
        darkValue: "#ff584a",
        flags: {
            mono: {
                lightValue: "#1d1f21",
                darkValue: "#ffffff",
            },
        },
    },
    "button-creation-background-hover": {
        defaultValue: "#f13b27",
        darkValue: "#f13b27",
        flags: {
            mono: {
                lightValue: "#1d1f21",
                darkValue: "#ffffff",
            },
        },
    },
    "button-creation-background-active": {
        defaultValue: "#e52e19",
        darkValue: "#e52e19",
        flags: {
            mono: {
                lightValue: "#1d1f21",
                darkValue: "#ffffff",
            },
        },
    },
    "button-danger-background-secondary-hover": {
        defaultValue: "#ffe4e6",
        darkValue: "#611827",
        deuteranopiaValue: "#FFDACD",
        darkDeuteranopiaValue: "#55200F",
    },
    "button-danger-background-secondary-active": {
        defaultValue: "#fac7cb",
        darkValue: "#7d1d32",
        deuteranopiaValue: "#FE9F7F",
        darkDeuteranopiaValue: "#843217",
    },
    "button-danger-border-secondary": {
        defaultValue: "#f1a2aa",
        darkValue: "#b4304c",
        deuteranopiaValue: "#cb4e23",
        darkDeuteranopiaValue: "#df5627",
    },
    "button-upsell-text": {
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
            blueUpsells: {
                lightValue: "#ffffff",
                darkValue: "#ffffff",
            },
            coralUpsells: {
                lightValue: "#1d1f21",
                darkValue: "#f2f3f4",
            },
            purpleUpsells: {
                lightValue: "#ffffff",
                darkValue: "#f2f3f4",
            },
        },
    },
    "button-upsell-text-extra": {
        defaultValue: "#ffffff",
        darkValue: "#f2f3f4",
        flags: {
            maroon: {
                lightValue: "#fbf5f7",
                darkValue: "#fbf5f7",
            },
            forest: {
                lightValue: "#f5f7fc",
                darkValue: "#f5f7fc",
            },
            midnight: {
                lightValue: "#f5f7fc",
                darkValue: "#f5f7fc",
            },
        },
    },
    "button-upsell-background": {
        defaultValue: "#ecbd85",
        darkValue: "#ecbd85",
        flags: {
            blueUpsells: {
                lightValue: "#4273d1",
                darkValue: "#4273d1",
            },
            coralUpsells: {
                lightValue: "#ff584a",
                darkValue: "#ff584a",
            },
            purpleUpsells: {
                lightValue: "#6a0085",
                darkValue: "#6a0085",
            },
        },
    },
    "button-upsell-background-extra": {
        defaultValue: "#756bc4",
        darkValue: "#756bc4",
    },
    "button-upsell-background-hover": {
        defaultValue: "#e0aa68",
        darkValue: "#e0aa68",
        flags: {
            blueUpsells: {
                lightValue: "#335fb5",
                darkValue: "#335fb5",
            },
            coralUpsells: {
                lightValue: "#E64C40",
                darkValue: "#E64C40",
            },
            purpleUpsells: {
                lightValue: "#570C6A",
                darkValue: "#570C6A",
            },
        },
    },
    "button-upsell-background-hover-extra": {
        defaultValue: "#4e4886",
        darkValue: "#a5a0ed",
    },
    "button-upsell-background-active": {
        defaultValue: "#d79c52",
        darkValue: "#d79c52",
        flags: {
            blueUpsells: {
                lightValue: "#335fb5",
                darkValue: "#335fb5",
            },
            coralUpsells: {
                lightValue: "#E3372A",
                darkValue: "#E3372A",
            },
            purpleUpsells: {
                lightValue: "#410E4E",
                darkValue: "#410E4E",
            },
        },
    },
    "button-upsell-background-active-extra": {
        defaultValue: "#4e4886",
        darkValue: "#a5a0ed",
    },
    "button-upsell-background-subtle": {
        defaultValue: "transparent",
        darkValue: "transparent",
    },
    "button-upsell-background-subtle-hover": {
        defaultValue: "#fef6ee",
        darkValue: "#372918",
        flags: {
            blueUpsells: {
                lightValue: "#e1ebfc",
                darkValue: "#1b263c",
            },
            coralUpsells: {
                lightValue: "#f2f3f4",
                darkValue: "#1d1f21",
            },
            purpleUpsells: {
                lightValue: "#f2f3f4",
                darkValue: "#1d1f21",
            },
        },
    },
    "button-upsell-background-subtle-active": {
        defaultValue: "#feedd9",
        darkValue: "#443015",
        flags: {
            blueUpsells: {
                lightValue: "#d3e2fc",
                darkValue: "#1c325c",
            },
            coralUpsells: {
                lightValue: "rgba(55, 23, 23, 0.03)",
                darkValue: "#2C2C2E",
            },
            purpleUpsells: {
                lightValue: "rgba(55, 23, 23, 0.03)",
                darkValue: "#2C2C2E",
            },
        },
    },
    "button-upsell-icon-subtle": {
        defaultValue: "#ecbd85",
        darkValue: "#ecbd85",
        deuteranopiaValue: "#ada654",
        darkDeuteranopiaValue: "#a29b4e",
        flags: {
            blueUpsells: {
                lightValue: "#335fb5",
                darkValue: "#4273d1",
            },
            coralUpsells: {
                lightValue: "#ff584a",
                darkValue: "#ff584a",
            },
            purpleUpsells: {
                lightValue: "#6a0085",
                darkValue: "#6a0085",
            },
        },
    },
    "button-upsell-icon-subtle-hover": {
        defaultValue: "#ecbd85",
        darkValue: "#ecbd85",
        deuteranopiaValue: "#ada654",
        darkDeuteranopiaValue: "#a29b4e",
        flags: {
            blueUpsells: {
                lightValue: "#335fb5",
                darkValue: "#4273d1",
            },
            coralUpsells: {
                lightValue: "#ff584a",
                darkValue: "#ff584a",
            },
            purpleUpsells: {
                lightValue: "#6a0085",
                darkValue: "#6a0085",
            },
        },
    },
    "button-nux-background-active": {
        defaultValue: "#4e4886",
        darkValue: "#a5a0ed",
    },
    "button-switch-icon": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
        flags: {
            mono: {
                lightValue: "#ffffff",
                darkValue: "#1d1f21",
            },
        },
    },
    "button-switch-icon-disabled": {
        defaultValue: "#a9abad",
        darkValue: "#626364",
        flags: {
            maroon: {
                lightValue: "#b29fa7",
                darkValue: "#715c66",
            },
            forest: {
                lightValue: "#b29fa7",
                darkValue: "#715c66",
            },
            midnight: {
                lightValue: "#9da5b5",
                darkValue: "#5b6375",
            },
        },
    },
    "button-switch-background": {
        defaultValue: "#87898b",
        darkValue: "#626364",
        flags: {
            maroon: {
                lightValue: "#9e8892",
                darkValue: "#715c66",
            },
            forest: {
                lightValue: "#7d958e",
                darkValue: "#526962",
            },
            midnight: {
                lightValue: "#878fa2",
                darkValue: "#5b6375",
            },
        },
    },
    "button-switch-background-hover": {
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
    "button-switch-background-disabled": {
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
};
export type ButtonColorTokenInjectorTokenName = "button-text-shrouded" | "button-icon-secondary-hover" | "button-icon-shrouded" | "button-border-secondary" | "button-border-secondary-hover" | "button-border-secondary-active" | "button-border-subtle" | "button-border-tertiary-experimental" | "button-border-tertiary-hover-experimental" | "button-background-primary-disabled" | "button-background-secondary" | "button-background-secondary-hover" | "button-background-secondary-active" | "button-background-tertiary-experimental" | "button-background-tertiary-hover-experimental" | "button-background-subtle" | "button-background-subtle-pressed" | "button-background-subtle-pressedHover" | "button-background-subtle-pressedActive" | "button-background-shrouded" | "button-background-shrouded-hover" | "button-background-shrouded-active" | "button-error-background" | "button-error-background-secondary-hover" | "button-error-background-secondary-active" | "button-error-border" | "button-error-border-hover" | "button-error-border-pressed" | "button-error-border-pressedHover" | "button-error-border-pressedActive" | "button-success-border" | "button-success-border-hover" | "button-success-border-pressed" | "button-success-border-pressedHover" | "button-success-border-pressedActive" | "button-success-background" | "button-warning-border" | "button-warning-border-hover" | "button-warning-border-pressed" | "button-warning-border-pressedHover" | "button-warning-border-pressedActive" | "button-warning-background" | "button-creation-icon" | "button-creation-background" | "button-creation-background-hover" | "button-creation-background-active" | "button-danger-background-secondary-hover" | "button-danger-background-secondary-active" | "button-danger-border-secondary" | "button-upsell-text" | "button-upsell-text-extra" | "button-upsell-background" | "button-upsell-background-extra" | "button-upsell-background-hover" | "button-upsell-background-hover-extra" | "button-upsell-background-active" | "button-upsell-background-active-extra" | "button-upsell-background-subtle" | "button-upsell-background-subtle-hover" | "button-upsell-background-subtle-active" | "button-upsell-icon-subtle" | "button-upsell-icon-subtle-hover" | "button-nux-background-active" | "button-switch-icon" | "button-switch-icon-disabled" | "button-switch-background" | "button-switch-background-hover" | "button-switch-background-disabled";
export interface ButtonColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<ButtonColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const ButtonColorTokenInjector: React.FC<ButtonColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
ButtonColorTokenInjector.displayName = "ButtonColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<ButtonColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<ButtonColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<ButtonColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<ButtonColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<ButtonColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: ButtonColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: ButtonColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
