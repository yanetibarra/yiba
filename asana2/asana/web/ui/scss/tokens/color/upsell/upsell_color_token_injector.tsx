import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<UpsellColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "upsell-text": {
        defaultValue: "#9f6b20",
        darkValue: "#ecbd85",
        deuteranopiaValue: "#ada654",
        darkDeuteranopiaValue: "#a29b4e",
        flags: {
            blueUpsells: {
                lightValue: "#335fb5",
                darkValue: "#789fe8",
            },
            coralUpsells: {
                lightValue: "#1d1f21",
                darkValue: "#f2f3f4",
            },
            purpleUpsells: {
                lightValue: "#1d1f21",
                darkValue: "#f2f3f4",
            },
        },
    },
    "upsell-text-hover": {
        defaultValue: "#865a1c",
        darkValue: "#f8d1a2",
        deuteranopiaValue: "#ada654",
        darkDeuteranopiaValue: "#a29b4e",
        flags: {
            blueUpsells: {
                lightValue: "#294e96",
                darkValue: "#5987dd",
            },
            coralUpsells: {
                lightValue: "#a9abad",
                darkValue: "#f2f3f4",
            },
            purpleUpsells: {
                lightValue: "#a9abad",
                darkValue: "#f2f3f4",
            },
        },
    },
    "upsell-text-strong": {
        defaultValue: "#1d1f21",
        darkValue: "#1d1f21",
        flags: {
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
    "upsell-icon": {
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
    "upsell-icon-hover": {
        defaultValue: "#bf8942",
        darkValue: "#f8d1a2",
        deuteranopiaValue: "#ada654",
        darkDeuteranopiaValue: "#a29b4e",
        flags: {
            blueUpsells: {
                lightValue: "#335fb5",
                darkValue: "#4273d1",
            },
            coralUpsells: {
                lightValue: "#1d1f21",
                darkValue: "#f2f3f4",
            },
            purpleUpsells: {
                lightValue: "#570C6A",
                darkValue: "#570C6A",
            },
        },
    },
    "upsell-icon-strong": {
        defaultValue: "#1d1f21",
        darkValue: "#1d1f21",
        flags: {
            blueUpsells: {
                lightValue: "#ffffff",
                darkValue: "#ffffff",
            },
            coralUpsells: {
                lightValue: "#1d1f21",
                darkValue: "#1d1f21",
            },
            purpleUpsells: {
                lightValue: "#1d1f21",
                darkValue: "#1d1f21",
            },
        },
    },
    "upsell-background": {
        defaultValue: "#fef6ee",
        darkValue: "#372918",
        flags: {
            blueUpsells: {
                lightValue: "#e9f1fe",
                darkValue: "#131f33",
            },
            coralUpsells: {
                lightValue: "#f2f3f4",
                darkValue: "#404244",
            },
            purpleUpsells: {
                lightValue: "#FFEAFF",
                darkValue: "#404244",
            },
        },
    },
    "upsell-background-hover": {
        defaultValue: "#feedd9",
        darkValue: "#443015",
        flags: {
            blueUpsells: {
                lightValue: "#e1ebfc",
                darkValue: "#1b263c",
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
    "upsell-background-active": {
        defaultValue: "#f6d7b2",
        darkValue: "#563d1c",
        flags: {
            blueUpsells: {
                lightValue: "#d3e2fc",
                darkValue: "#1c325c",
            },
            coralUpsells: {
                lightValue: "#e8e9ea",
                darkValue: "#373839",
            },
            purpleUpsells: {
                lightValue: "#e8e9ea",
                darkValue: "#373839",
            },
        },
    },
    "upsell-background-weak-hover": {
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
    "upsell-background-weak-active": {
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
    "upsell-background-strong": {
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
    "upsell-background-strong-hover": {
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
    "upsell-background-strong-active": {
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
    "upsell-border": {
        defaultValue: "#ecbd85",
        darkValue: "#6b4a1d",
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
};
export type UpsellColorTokenInjectorTokenName = "upsell-text" | "upsell-text-hover" | "upsell-text-strong" | "upsell-icon" | "upsell-icon-hover" | "upsell-icon-strong" | "upsell-background" | "upsell-background-hover" | "upsell-background-active" | "upsell-background-weak-hover" | "upsell-background-weak-active" | "upsell-background-strong" | "upsell-background-strong-hover" | "upsell-background-strong-active" | "upsell-border";
export interface UpsellColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<UpsellColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const UpsellColorTokenInjector: React.FC<UpsellColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
UpsellColorTokenInjector.displayName = "UpsellColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<UpsellColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<UpsellColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<UpsellColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<UpsellColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<UpsellColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: UpsellColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: UpsellColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
