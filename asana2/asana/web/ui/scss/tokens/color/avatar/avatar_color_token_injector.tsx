import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<AvatarColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "avatar-none-background": {
        defaultValue: "#f8f8f8",
        darkValue: "#1e1e1e",
    },
    "avatar-none-background-hover": {
        defaultValue: "#f3f3f3",
        darkValue: "#262626",
    },
    "avatar-none-background-active": {
        defaultValue: "#eaeaea",
        darkValue: "#2b2b2b",
    },
    "avatar-none-background-primary": {
        defaultValue: "#c5c5c5",
        darkValue: "#c5c5c5",
    },
    "avatar-none-background-navigation": {
        defaultValue: "#1e1e1e",
        darkValue: "#1e1e1e",
        flags: {
            grayNav: {
                lightValue: "#f8f8f8",
                darkValue: "#1e1e1e",
            },
        },
    },
    "avatar-none-background-navigation-hover": {
        defaultValue: "#262626",
        darkValue: "#262626",
        flags: {
            grayNav: {
                lightValue: "#f3f3f3",
                darkValue: "#262626",
            },
        },
    },
    "avatar-none-background-navigation-active": {
        defaultValue: "#2b2b2b",
        darkValue: "#2b2b2b",
        flags: {
            grayNav: {
                lightValue: "#eaeaea",
                darkValue: "#2b2b2b",
            },
        },
    },
    "avatar-none-border": {
        defaultValue: "#f3f3f3",
        darkValue: "#262626",
    },
    "avatar-none-border-hover": {
        defaultValue: "#eaeaea",
        darkValue: "#2b2b2b",
    },
    "avatar-none-border-active": {
        defaultValue: "#e1e1e1",
        darkValue: "#333333",
    },
    "avatar-none-border-navigation": {
        defaultValue: "#262626",
        darkValue: "#262626",
        flags: {
            grayNav: {
                lightValue: "#f3f3f3",
                darkValue: "#262626",
            },
        },
    },
    "avatar-none-border-navigation-hover": {
        defaultValue: "#2b2b2b",
        darkValue: "#2b2b2b",
        flags: {
            grayNav: {
                lightValue: "#eaeaea",
                darkValue: "#2b2b2b",
            },
        },
    },
    "avatar-none-border-navigation-active": {
        defaultValue: "#333333",
        darkValue: "#333333",
        flags: {
            grayNav: {
                lightValue: "#e1e1e1",
                darkValue: "#333333",
            },
        },
    },
    "avatar-none-icon": {
        defaultValue: "#878787",
        darkValue: "#878787",
    },
    "avatar-none-icon-hover": {
        defaultValue: "#7f7f7f",
        darkValue: "#949494",
    },
    "avatar-none-icon-active": {
        defaultValue: "#767676",
        darkValue: "#a0a0a0",
    },
    "avatar-none-icon-primary": {
        defaultValue: "#2b2b2b",
        darkValue: "#2b2b2b",
    },
    "avatar-none-icon-navigation": {
        defaultValue: "#878787",
        darkValue: "#878787",
        flags: {
            grayNav: {
                lightValue: "#878787",
                darkValue: "#878787",
            },
        },
    },
    "avatar-none-icon-navigation-hover": {
        defaultValue: "#949494",
        darkValue: "#949494",
        flags: {
            grayNav: {
                lightValue: "#7f7f7f",
                darkValue: "#949494",
            },
        },
    },
    "avatar-none-icon-navigation-active": {
        defaultValue: "#a0a0a0",
        darkValue: "#a0a0a0",
        flags: {
            grayNav: {
                lightValue: "#767676",
                darkValue: "#a0a0a0",
            },
        },
    },
    "avatar-none-text": {
        defaultValue: "#878787",
        darkValue: "#878787",
    },
    "avatar-none-text-hover": {
        defaultValue: "#7f7f7f",
        darkValue: "#949494",
    },
    "avatar-none-text-active": {
        defaultValue: "#767676",
        darkValue: "#a0a0a0",
    },
    "avatar-red-background": {
        defaultValue: "#fff0f0",
        darkValue: "#491418",
    },
    "avatar-red-background-hover": {
        defaultValue: "#ffe4e3",
        darkValue: "#4f1a1d",
    },
    "avatar-red-background-active": {
        defaultValue: "#ffd8d7",
        darkValue: "#6e0018",
    },
    "avatar-red-background-primary": {
        defaultValue: "#ff878a",
        darkValue: "#ff878a",
    },
    "avatar-red-background-navigation": {
        defaultValue: "#491418",
        darkValue: "#491418",
        flags: {
            grayNav: {
                lightValue: "#fff0f0",
                darkValue: "#491418",
            },
        },
    },
    "avatar-red-background-navigation-hover": {
        defaultValue: "#4f1a1d",
        darkValue: "#4f1a1d",
        flags: {
            grayNav: {
                lightValue: "#ffe4e3",
                darkValue: "#4f1a1d",
            },
        },
    },
    "avatar-red-background-navigation-active": {
        defaultValue: "#6e0018",
        darkValue: "#6e0018",
        flags: {
            grayNav: {
                lightValue: "#ffd8d7",
                darkValue: "#6e0018",
            },
        },
    },
    "avatar-red-border": {
        defaultValue: "#ffe4e3",
        darkValue: "#4f1a1d",
    },
    "avatar-red-border-hover": {
        defaultValue: "#ffd8d7",
        darkValue: "#6e0018",
    },
    "avatar-red-border-active": {
        defaultValue: "#ffcccb",
        darkValue: "#9c182c",
    },
    "avatar-red-border-navigation": {
        defaultValue: "#4f1a1d",
        darkValue: "#4f1a1d",
        flags: {
            grayNav: {
                lightValue: "#ffe4e3",
                darkValue: "#4f1a1d",
            },
        },
    },
    "avatar-red-border-navigation-hover": {
        defaultValue: "#6e0018",
        darkValue: "#6e0018",
        flags: {
            grayNav: {
                lightValue: "#ffd8d7",
                darkValue: "#6e0018",
            },
        },
    },
    "avatar-red-border-navigation-active": {
        defaultValue: "#9c182c",
        darkValue: "#9c182c",
        flags: {
            grayNav: {
                lightValue: "#ffcccb",
                darkValue: "#9c182c",
            },
        },
    },
    "avatar-red-icon": {
        defaultValue: "#ec515d",
        darkValue: "#ec515d",
    },
    "avatar-red-icon-hover": {
        defaultValue: "#e04553",
        darkValue: "#fb5f69",
    },
    "avatar-red-icon-active": {
        defaultValue: "#d73c4c",
        darkValue: "#fd767b",
    },
    "avatar-red-icon-primary": {
        defaultValue: "#4f1a1d",
        darkValue: "#4f1a1d",
    },
    "avatar-red-icon-navigation": {
        defaultValue: "#ec515d",
        darkValue: "#ec515d",
        flags: {
            grayNav: {
                lightValue: "#ec515d",
                darkValue: "#ec515d",
            },
        },
    },
    "avatar-red-icon-navigation-hover": {
        defaultValue: "#fb5f69",
        darkValue: "#fb5f69",
        flags: {
            grayNav: {
                lightValue: "#e04553",
                darkValue: "#fb5f69",
            },
        },
    },
    "avatar-red-icon-navigation-active": {
        defaultValue: "#fd767b",
        darkValue: "#fd767b",
        flags: {
            grayNav: {
                lightValue: "#d73c4c",
                darkValue: "#fd767b",
            },
        },
    },
    "avatar-red-text": {
        defaultValue: "#b82d3c",
        darkValue: "#fb5f69",
    },
    "avatar-red-text-hover": {
        defaultValue: "#9c182c",
        darkValue: "#fd767b",
    },
    "avatar-red-text-active": {
        defaultValue: "#6e0018",
        darkValue: "#ff878a",
    },
    "avatar-orange-background": {
        defaultValue: "#fff1ea",
        darkValue: "#431a00",
    },
    "avatar-orange-background-hover": {
        defaultValue: "#ffe5d8",
        darkValue: "#4b1f00",
    },
    "avatar-orange-background-active": {
        defaultValue: "#ffdac7",
        darkValue: "#572500",
    },
    "avatar-orange-background-primary": {
        defaultValue: "#fea06a",
        darkValue: "#fea06a",
    },
    "avatar-orange-background-navigation": {
        defaultValue: "#431a00",
        darkValue: "#431a00",
        flags: {
            grayNav: {
                lightValue: "#fff1ea",
                darkValue: "#431a00",
            },
        },
    },
    "avatar-orange-background-navigation-hover": {
        defaultValue: "#4b1f00",
        darkValue: "#4b1f00",
        flags: {
            grayNav: {
                lightValue: "#ffe5d8",
                darkValue: "#4b1f00",
            },
        },
    },
    "avatar-orange-background-navigation-active": {
        defaultValue: "#572500",
        darkValue: "#572500",
        flags: {
            grayNav: {
                lightValue: "#ffdac7",
                darkValue: "#572500",
            },
        },
    },
    "avatar-orange-border": {
        defaultValue: "#ffe5d8",
        darkValue: "#4b1f00",
    },
    "avatar-orange-border-hover": {
        defaultValue: "#ffdac7",
        darkValue: "#572500",
    },
    "avatar-orange-border-active": {
        defaultValue: "#ffcfb5",
        darkValue: "#833b00",
    },
    "avatar-orange-border-navigation": {
        defaultValue: "#4b1f00",
        darkValue: "#4b1f00",
        flags: {
            grayNav: {
                lightValue: "#ffe5d8",
                darkValue: "#4b1f00",
            },
        },
    },
    "avatar-orange-border-navigation-hover": {
        defaultValue: "#572500",
        darkValue: "#572500",
        flags: {
            grayNav: {
                lightValue: "#ffdac7",
                darkValue: "#572500",
            },
        },
    },
    "avatar-orange-border-navigation-active": {
        defaultValue: "#833b00",
        darkValue: "#833b00",
        flags: {
            grayNav: {
                lightValue: "#ffcfb5",
                darkValue: "#833b00",
            },
        },
    },
    "avatar-orange-icon": {
        defaultValue: "#dc6700",
        darkValue: "#dc6700",
    },
    "avatar-orange-icon-hover": {
        defaultValue: "#cd5f00",
        darkValue: "#e8721c",
    },
    "avatar-orange-icon-active": {
        defaultValue: "#bf5900",
        darkValue: "#f58136",
    },
    "avatar-orange-icon-primary": {
        defaultValue: "#4b1f00",
        darkValue: "#4b1f00",
    },
    "avatar-orange-icon-navigation": {
        defaultValue: "#dc6700",
        darkValue: "#dc6700",
        flags: {
            grayNav: {
                lightValue: "#dc6700",
                darkValue: "#dc6700",
            },
        },
    },
    "avatar-orange-icon-navigation-hover": {
        defaultValue: "#e8721c",
        darkValue: "#e8721c",
        flags: {
            grayNav: {
                lightValue: "#cd5f00",
                darkValue: "#e8721c",
            },
        },
    },
    "avatar-orange-icon-navigation-active": {
        defaultValue: "#f58136",
        darkValue: "#f58136",
        flags: {
            grayNav: {
                lightValue: "#bf5900",
                darkValue: "#f58136",
            },
        },
    },
    "avatar-orange-text": {
        defaultValue: "#a04900",
        darkValue: "#e8721c",
    },
    "avatar-orange-text-hover": {
        defaultValue: "#833b00",
        darkValue: "#f58136",
    },
    "avatar-orange-text-active": {
        defaultValue: "#572500",
        darkValue: "#f88f4f",
    },
    "avatar-yellow-orange-background": {
        defaultValue: "#fff2de",
        darkValue: "#352300",
    },
    "avatar-yellow-orange-background-hover": {
        defaultValue: "#fee7c2",
        darkValue: "#3c2800",
    },
    "avatar-yellow-orange-background-active": {
        defaultValue: "#ffdda6",
        darkValue: "#462f00",
    },
    "avatar-yellow-orange-background-primary": {
        defaultValue: "#f7bd51",
        darkValue: "#f7bd51",
    },
    "avatar-yellow-orange-background-navigation": {
        defaultValue: "#352300",
        darkValue: "#352300",
        flags: {
            grayNav: {
                lightValue: "#fff2de",
                darkValue: "#352300",
            },
        },
    },
    "avatar-yellow-orange-background-navigation-hover": {
        defaultValue: "#3c2800",
        darkValue: "#3c2800",
        flags: {
            grayNav: {
                lightValue: "#fee7c2",
                darkValue: "#3c2800",
            },
        },
    },
    "avatar-yellow-orange-background-navigation-active": {
        defaultValue: "#462f00",
        darkValue: "#462f00",
        flags: {
            grayNav: {
                lightValue: "#ffdda6",
                darkValue: "#462f00",
            },
        },
    },
    "avatar-yellow-orange-border": {
        defaultValue: "#fee7c2",
        darkValue: "#3c2800",
    },
    "avatar-yellow-orange-border-hover": {
        defaultValue: "#ffdda6",
        darkValue: "#462f00",
    },
    "avatar-yellow-orange-border-active": {
        defaultValue: "#ffd38a",
        darkValue: "#6b4a00",
    },
    "avatar-yellow-orange-border-navigation": {
        defaultValue: "#3c2800",
        darkValue: "#3c2800",
        flags: {
            grayNav: {
                lightValue: "#fee7c2",
                darkValue: "#3c2800",
            },
        },
    },
    "avatar-yellow-orange-border-navigation-hover": {
        defaultValue: "#462f00",
        darkValue: "#462f00",
        flags: {
            grayNav: {
                lightValue: "#ffdda6",
                darkValue: "#462f00",
            },
        },
    },
    "avatar-yellow-orange-border-navigation-active": {
        defaultValue: "#6b4a00",
        darkValue: "#6b4a00",
        flags: {
            grayNav: {
                lightValue: "#ffd38a",
                darkValue: "#6b4a00",
            },
        },
    },
    "avatar-yellow-orange-icon": {
        defaultValue: "#b27f00",
        darkValue: "#b27f00",
    },
    "avatar-yellow-orange-icon-hover": {
        defaultValue: "#a67600",
        darkValue: "#c28b00",
    },
    "avatar-yellow-orange-icon-active": {
        defaultValue: "#9b6e00",
        darkValue: "#d0960c",
    },
    "avatar-yellow-orange-icon-primary": {
        defaultValue: "#3c2800",
        darkValue: "#3c2800",
    },
    "avatar-yellow-orange-icon-navigation": {
        defaultValue: "#b27f00",
        darkValue: "#b27f00",
        flags: {
            grayNav: {
                lightValue: "#b27f00",
                darkValue: "#b27f00",
            },
        },
    },
    "avatar-yellow-orange-icon-navigation-hover": {
        defaultValue: "#c28b00",
        darkValue: "#c28b00",
        flags: {
            grayNav: {
                lightValue: "#a67600",
                darkValue: "#c28b00",
            },
        },
    },
    "avatar-yellow-orange-icon-navigation-active": {
        defaultValue: "#d0960c",
        darkValue: "#d0960c",
        flags: {
            grayNav: {
                lightValue: "#9b6e00",
                darkValue: "#d0960c",
            },
        },
    },
    "avatar-yellow-orange-text": {
        defaultValue: "#825b00",
        darkValue: "#c28b00",
    },
    "avatar-yellow-orange-text-hover": {
        defaultValue: "#6b4a00",
        darkValue: "#d0960c",
    },
    "avatar-yellow-orange-text-active": {
        defaultValue: "#462f00",
        darkValue: "#dc9e12",
    },
    "avatar-yellow-background": {
        defaultValue: "#faf4de",
        darkValue: "#2f2600",
    },
    "avatar-yellow-background-hover": {
        defaultValue: "#f7eab9",
        darkValue: "#352b00",
    },
    "avatar-yellow-background-active": {
        defaultValue: "#f6e193",
        darkValue: "#3d3200",
    },
    "avatar-yellow-background-primary": {
        defaultValue: "#f6d861",
        darkValue: "#f6d861",
    },
    "avatar-yellow-background-navigation": {
        defaultValue: "#2f2600",
        darkValue: "#2f2600",
        flags: {
            grayNav: {
                lightValue: "#faf4de",
                darkValue: "#2f2600",
            },
        },
    },
    "avatar-yellow-background-navigation-hover": {
        defaultValue: "#352b00",
        darkValue: "#352b00",
        flags: {
            grayNav: {
                lightValue: "#f7eab9",
                darkValue: "#352b00",
            },
        },
    },
    "avatar-yellow-background-navigation-active": {
        defaultValue: "#3d3200",
        darkValue: "#3d3200",
        flags: {
            grayNav: {
                lightValue: "#f6e193",
                darkValue: "#3d3200",
            },
        },
    },
    "avatar-yellow-border": {
        defaultValue: "#f7eab9",
        darkValue: "#352b00",
    },
    "avatar-yellow-border-hover": {
        defaultValue: "#f6e193",
        darkValue: "#3d3200",
    },
    "avatar-yellow-border-active": {
        defaultValue: "#f6d861",
        darkValue: "#5f4f00",
    },
    "avatar-yellow-border-navigation": {
        defaultValue: "#352b00",
        darkValue: "#352b00",
        flags: {
            grayNav: {
                lightValue: "#f7eab9",
                darkValue: "#352b00",
            },
        },
    },
    "avatar-yellow-border-navigation-hover": {
        defaultValue: "#3d3200",
        darkValue: "#3d3200",
        flags: {
            grayNav: {
                lightValue: "#f6e193",
                darkValue: "#3d3200",
            },
        },
    },
    "avatar-yellow-border-navigation-active": {
        defaultValue: "#5f4f00",
        darkValue: "#5f4f00",
        flags: {
            grayNav: {
                lightValue: "#f6d861",
                darkValue: "#5f4f00",
            },
        },
    },
    "avatar-yellow-icon": {
        defaultValue: "#a08600",
        darkValue: "#a08600",
    },
    "avatar-yellow-icon-hover": {
        defaultValue: "#957d00",
        darkValue: "#ae9200",
    },
    "avatar-yellow-icon-active": {
        defaultValue: "#8b7400",
        darkValue: "#bd9e00",
    },
    "avatar-yellow-icon-primary": {
        defaultValue: "#352b00",
        darkValue: "#352b00",
    },
    "avatar-yellow-icon-navigation": {
        defaultValue: "#a08600",
        darkValue: "#a08600",
        flags: {
            grayNav: {
                lightValue: "#a08600",
                darkValue: "#a08600",
            },
        },
    },
    "avatar-yellow-icon-navigation-hover": {
        defaultValue: "#ae9200",
        darkValue: "#ae9200",
        flags: {
            grayNav: {
                lightValue: "#957d00",
                darkValue: "#ae9200",
            },
        },
    },
    "avatar-yellow-icon-navigation-active": {
        defaultValue: "#bd9e00",
        darkValue: "#bd9e00",
        flags: {
            grayNav: {
                lightValue: "#8b7400",
                darkValue: "#bd9e00",
            },
        },
    },
    "avatar-yellow-text": {
        defaultValue: "#746000",
        darkValue: "#ae9200",
    },
    "avatar-yellow-text-hover": {
        defaultValue: "#5f4f00",
        darkValue: "#bd9e00",
    },
    "avatar-yellow-text-active": {
        defaultValue: "#3d3200",
        darkValue: "#c9a800",
    },
    "avatar-yellow-green-background": {
        defaultValue: "#eef7e1",
        darkValue: "#1f2a06",
    },
    "avatar-yellow-green-background-hover": {
        defaultValue: "#dff0c5",
        darkValue: "#232f07",
    },
    "avatar-yellow-green-background-active": {
        defaultValue: "#d2eaa9",
        darkValue: "#2a380a",
    },
    "avatar-yellow-green-background-primary": {
        defaultValue: "#c3e684",
        darkValue: "#c3e684",
    },
    "avatar-yellow-green-background-navigation": {
        defaultValue: "#1f2a06",
        darkValue: "#1f2a06",
        flags: {
            grayNav: {
                lightValue: "#eef7e1",
                darkValue: "#1f2a06",
            },
        },
    },
    "avatar-yellow-green-background-navigation-hover": {
        defaultValue: "#232f07",
        darkValue: "#232f07",
        flags: {
            grayNav: {
                lightValue: "#dff0c5",
                darkValue: "#232f07",
            },
        },
    },
    "avatar-yellow-green-background-navigation-active": {
        defaultValue: "#2a380a",
        darkValue: "#2a380a",
        flags: {
            grayNav: {
                lightValue: "#d2eaa9",
                darkValue: "#2a380a",
            },
        },
    },
    "avatar-yellow-green-border": {
        defaultValue: "#dff0c5",
        darkValue: "#232f07",
    },
    "avatar-yellow-green-border-hover": {
        defaultValue: "#d2eaa9",
        darkValue: "#2a380a",
    },
    "avatar-yellow-green-border-active": {
        defaultValue: "#c3e684",
        darkValue: "#435716",
    },
    "avatar-yellow-green-border-navigation": {
        defaultValue: "#232f07",
        darkValue: "#232f07",
        flags: {
            grayNav: {
                lightValue: "#dff0c5",
                darkValue: "#232f07",
            },
        },
    },
    "avatar-yellow-green-border-navigation-hover": {
        defaultValue: "#2a380a",
        darkValue: "#2a380a",
        flags: {
            grayNav: {
                lightValue: "#d2eaa9",
                darkValue: "#2a380a",
            },
        },
    },
    "avatar-yellow-green-border-navigation-active": {
        defaultValue: "#435716",
        darkValue: "#435716",
        flags: {
            grayNav: {
                lightValue: "#c3e684",
                darkValue: "#435716",
            },
        },
    },
    "avatar-yellow-green-icon": {
        defaultValue: "#729229",
        darkValue: "#729229",
    },
    "avatar-yellow-green-icon-hover": {
        defaultValue: "#6a8824",
        darkValue: "#7ea02e",
    },
    "avatar-yellow-green-icon-active": {
        defaultValue: "#648024",
        darkValue: "#88ac35",
    },
    "avatar-yellow-green-icon-primary": {
        defaultValue: "#232f07",
        darkValue: "#232f07",
    },
    "avatar-yellow-green-icon-navigation": {
        defaultValue: "#729229",
        darkValue: "#729229",
        flags: {
            grayNav: {
                lightValue: "#729229",
                darkValue: "#729229",
            },
        },
    },
    "avatar-yellow-green-icon-navigation-hover": {
        defaultValue: "#7ea02e",
        darkValue: "#7ea02e",
        flags: {
            grayNav: {
                lightValue: "#6a8824",
                darkValue: "#7ea02e",
            },
        },
    },
    "avatar-yellow-green-icon-navigation-active": {
        defaultValue: "#88ac35",
        darkValue: "#88ac35",
        flags: {
            grayNav: {
                lightValue: "#648024",
                darkValue: "#88ac35",
            },
        },
    },
    "avatar-yellow-green-text": {
        defaultValue: "#526a1b",
        darkValue: "#7ea02e",
    },
    "avatar-yellow-green-text-hover": {
        defaultValue: "#435716",
        darkValue: "#88ac35",
    },
    "avatar-yellow-green-text-active": {
        defaultValue: "#2a380a",
        darkValue: "#92b742",
    },
    "avatar-green-background": {
        defaultValue: "#e7f8ec",
        darkValue: "#062d18",
    },
    "avatar-green-background-hover": {
        defaultValue: "#d2f2dc",
        darkValue: "#06321b",
    },
    "avatar-green-background-active": {
        defaultValue: "#beeccc",
        darkValue: "#093b20",
    },
    "avatar-green-background-primary": {
        defaultValue: "#85d7a2",
        darkValue: "#85d7a2",
    },
    "avatar-green-background-navigation": {
        defaultValue: "#062d18",
        darkValue: "#062d18",
        flags: {
            grayNav: {
                lightValue: "#e7f8ec",
                darkValue: "#062d18",
            },
        },
    },
    "avatar-green-background-navigation-hover": {
        defaultValue: "#06321b",
        darkValue: "#06321b",
        flags: {
            grayNav: {
                lightValue: "#d2f2dc",
                darkValue: "#06321b",
            },
        },
    },
    "avatar-green-background-navigation-active": {
        defaultValue: "#093b20",
        darkValue: "#093b20",
        flags: {
            grayNav: {
                lightValue: "#beeccc",
                darkValue: "#093b20",
            },
        },
    },
    "avatar-green-border": {
        defaultValue: "#d2f2dc",
        darkValue: "#06321b",
    },
    "avatar-green-border-hover": {
        defaultValue: "#beeccc",
        darkValue: "#093b20",
    },
    "avatar-green-border-active": {
        defaultValue: "#aae8be",
        darkValue: "#155b36",
    },
    "avatar-green-border-navigation": {
        defaultValue: "#06321b",
        darkValue: "#06321b",
        flags: {
            grayNav: {
                lightValue: "#d2f2dc",
                darkValue: "#06321b",
            },
        },
    },
    "avatar-green-border-navigation-hover": {
        defaultValue: "#093b20",
        darkValue: "#093b20",
        flags: {
            grayNav: {
                lightValue: "#beeccc",
                darkValue: "#093b20",
            },
        },
    },
    "avatar-green-border-navigation-active": {
        defaultValue: "#155b36",
        darkValue: "#155b36",
        flags: {
            grayNav: {
                lightValue: "#aae8be",
                darkValue: "#155b36",
            },
        },
    },
    "avatar-green-icon": {
        defaultValue: "#299a5e",
        darkValue: "#299a5e",
    },
    "avatar-green-icon-hover": {
        defaultValue: "#1b9155",
        darkValue: "#3ba86b",
    },
    "avatar-green-icon-active": {
        defaultValue: "#248752",
        darkValue: "#4eb378",
    },
    "avatar-green-icon-primary": {
        defaultValue: "#06321b",
        darkValue: "#06321b",
    },
    "avatar-green-icon-navigation": {
        defaultValue: "#299a5e",
        darkValue: "#299a5e",
        flags: {
            grayNav: {
                lightValue: "#299a5e",
                darkValue: "#299a5e",
            },
        },
    },
    "avatar-green-icon-navigation-hover": {
        defaultValue: "#3ba86b",
        darkValue: "#3ba86b",
        flags: {
            grayNav: {
                lightValue: "#1b9155",
                darkValue: "#3ba86b",
            },
        },
    },
    "avatar-green-icon-navigation-active": {
        defaultValue: "#4eb378",
        darkValue: "#4eb378",
        flags: {
            grayNav: {
                lightValue: "#248752",
                darkValue: "#4eb378",
            },
        },
    },
    "avatar-green-text": {
        defaultValue: "#1b7043",
        darkValue: "#3ba86b",
    },
    "avatar-green-text-hover": {
        defaultValue: "#155b36",
        darkValue: "#4eb378",
    },
    "avatar-green-text-active": {
        defaultValue: "#093b20",
        darkValue: "#5ebd83",
    },
    "avatar-blue-green-background": {
        defaultValue: "#e5f7fc",
        darkValue: "#002b34",
    },
    "avatar-blue-green-background-hover": {
        defaultValue: "#d0eff8",
        darkValue: "#00303a",
    },
    "avatar-blue-green-background-active": {
        defaultValue: "#bfe8f3",
        darkValue: "#003944",
    },
    "avatar-blue-green-background-primary": {
        defaultValue: "#4ab8d1",
        darkValue: "#4ab8d1",
    },
    "avatar-blue-green-background-navigation": {
        defaultValue: "#002b34",
        darkValue: "#002b34",
        flags: {
            grayNav: {
                lightValue: "#e5f7fc",
                darkValue: "#002b34",
            },
        },
    },
    "avatar-blue-green-background-navigation-hover": {
        defaultValue: "#00303a",
        darkValue: "#00303a",
        flags: {
            grayNav: {
                lightValue: "#d0eff8",
                darkValue: "#00303a",
            },
        },
    },
    "avatar-blue-green-background-navigation-active": {
        defaultValue: "#003944",
        darkValue: "#003944",
        flags: {
            grayNav: {
                lightValue: "#bfe8f3",
                darkValue: "#003944",
            },
        },
    },
    "avatar-blue-green-border": {
        defaultValue: "#d0eff8",
        darkValue: "#00303a",
    },
    "avatar-blue-green-border-hover": {
        defaultValue: "#bfe8f3",
        darkValue: "#003944",
    },
    "avatar-blue-green-border-active": {
        defaultValue: "#a7e3f3",
        darkValue: "#005868",
    },
    "avatar-blue-green-border-navigation": {
        defaultValue: "#00303a",
        darkValue: "#00303a",
        flags: {
            grayNav: {
                lightValue: "#d0eff8",
                darkValue: "#00303a",
            },
        },
    },
    "avatar-blue-green-border-navigation-hover": {
        defaultValue: "#003944",
        darkValue: "#003944",
        flags: {
            grayNav: {
                lightValue: "#bfe8f3",
                darkValue: "#003944",
            },
        },
    },
    "avatar-blue-green-border-navigation-active": {
        defaultValue: "#005868",
        darkValue: "#005868",
        flags: {
            grayNav: {
                lightValue: "#a7e3f3",
                darkValue: "#005868",
            },
        },
    },
    "avatar-blue-green-icon": {
        defaultValue: "#0096af",
        darkValue: "#0096af",
    },
    "avatar-blue-green-icon-hover": {
        defaultValue: "#008ba2",
        darkValue: "#1fa1ba",
    },
    "avatar-blue-green-icon-active": {
        defaultValue: "#018197",
        darkValue: "#3cadc5",
    },
    "avatar-blue-green-icon-primary": {
        defaultValue: "#00303a",
        darkValue: "#00303a",
    },
    "avatar-blue-green-icon-navigation": {
        defaultValue: "#0096af",
        darkValue: "#0096af",
        flags: {
            grayNav: {
                lightValue: "#0096af",
                darkValue: "#0096af",
            },
        },
    },
    "avatar-blue-green-icon-navigation-hover": {
        defaultValue: "#1fa1ba",
        darkValue: "#1fa1ba",
        flags: {
            grayNav: {
                lightValue: "#008ba2",
                darkValue: "#1fa1ba",
            },
        },
    },
    "avatar-blue-green-icon-navigation-active": {
        defaultValue: "#3cadc5",
        darkValue: "#3cadc5",
        flags: {
            grayNav: {
                lightValue: "#018197",
                darkValue: "#3cadc5",
            },
        },
    },
    "avatar-blue-green-text": {
        defaultValue: "#006c7f",
        darkValue: "#1fa1ba",
    },
    "avatar-blue-green-text-hover": {
        defaultValue: "#005868",
        darkValue: "#3cadc5",
    },
    "avatar-blue-green-text-active": {
        defaultValue: "#003944",
        darkValue: "#4ab8d1",
    },
    "avatar-aqua-background": {
        defaultValue: "#e1f9f5",
        darkValue: "#002c28",
    },
    "avatar-aqua-background-hover": {
        defaultValue: "#ccf2ec",
        darkValue: "#00312d",
    },
    "avatar-aqua-background-active": {
        defaultValue: "#bbebe4",
        darkValue: "#003a35",
    },
    "avatar-aqua-background-primary": {
        defaultValue: "#a1e7dd",
        darkValue: "#a1e7dd",
    },
    "avatar-aqua-background-navigation": {
        defaultValue: "#002c28",
        darkValue: "#002c28",
        flags: {
            grayNav: {
                lightValue: "#e1f9f5",
                darkValue: "#002c28",
            },
        },
    },
    "avatar-aqua-background-navigation-hover": {
        defaultValue: "#00312d",
        darkValue: "#00312d",
        flags: {
            grayNav: {
                lightValue: "#ccf2ec",
                darkValue: "#00312d",
            },
        },
    },
    "avatar-aqua-background-navigation-active": {
        defaultValue: "#003a35",
        darkValue: "#003a35",
        flags: {
            grayNav: {
                lightValue: "#bbebe4",
                darkValue: "#003a35",
            },
        },
    },
    "avatar-aqua-border": {
        defaultValue: "#ccf2ec",
        darkValue: "#00312d",
    },
    "avatar-aqua-border-hover": {
        defaultValue: "#bbebe4",
        darkValue: "#003a35",
    },
    "avatar-aqua-border-active": {
        defaultValue: "#a1e7dd",
        darkValue: "#005a52",
    },
    "avatar-aqua-border-navigation": {
        defaultValue: "#00312d",
        darkValue: "#00312d",
        flags: {
            grayNav: {
                lightValue: "#ccf2ec",
                darkValue: "#00312d",
            },
        },
    },
    "avatar-aqua-border-navigation-hover": {
        defaultValue: "#003a35",
        darkValue: "#003a35",
        flags: {
            grayNav: {
                lightValue: "#bbebe4",
                darkValue: "#003a35",
            },
        },
    },
    "avatar-aqua-border-navigation-active": {
        defaultValue: "#005a52",
        darkValue: "#005a52",
        flags: {
            grayNav: {
                lightValue: "#a1e7dd",
                darkValue: "#005a52",
            },
        },
    },
    "avatar-aqua-icon": {
        defaultValue: "#00988c",
        darkValue: "#00988c",
    },
    "avatar-aqua-icon-hover": {
        defaultValue: "#008e82",
        darkValue: "#24a699",
    },
    "avatar-aqua-icon-active": {
        defaultValue: "#00857a",
        darkValue: "#30b1a4",
    },
    "avatar-aqua-icon-primary": {
        defaultValue: "#00312d",
        darkValue: "#00312d",
    },
    "avatar-aqua-icon-navigation": {
        defaultValue: "#00988c",
        darkValue: "#00988c",
        flags: {
            grayNav: {
                lightValue: "#00988c",
                darkValue: "#00988c",
            },
        },
    },
    "avatar-aqua-icon-navigation-hover": {
        defaultValue: "#24a699",
        darkValue: "#24a699",
        flags: {
            grayNav: {
                lightValue: "#008e82",
                darkValue: "#24a699",
            },
        },
    },
    "avatar-aqua-icon-navigation-active": {
        defaultValue: "#30b1a4",
        darkValue: "#30b1a4",
        flags: {
            grayNav: {
                lightValue: "#00857a",
                darkValue: "#30b1a4",
            },
        },
    },
    "avatar-aqua-text": {
        defaultValue: "#006e65",
        darkValue: "#24a699",
    },
    "avatar-aqua-text-hover": {
        defaultValue: "#005a52",
        darkValue: "#30b1a4",
    },
    "avatar-aqua-text-active": {
        defaultValue: "#003a35",
        darkValue: "#3fbcaf",
    },
    "avatar-blue-background": {
        defaultValue: "#edf4ff",
        darkValue: "#112649",
    },
    "avatar-blue-background-hover": {
        defaultValue: "#dfebff",
        darkValue: "#142b51",
    },
    "avatar-blue-background-active": {
        defaultValue: "#d1e3ff",
        darkValue: "#1a335c",
    },
    "avatar-blue-background-primary": {
        defaultValue: "#79abff",
        darkValue: "#79abff",
    },
    "avatar-blue-background-navigation": {
        defaultValue: "#112649",
        darkValue: "#112649",
        flags: {
            grayNav: {
                lightValue: "#edf4ff",
                darkValue: "#112649",
            },
        },
    },
    "avatar-blue-background-navigation-hover": {
        defaultValue: "#142b51",
        darkValue: "#142b51",
        flags: {
            grayNav: {
                lightValue: "#dfebff",
                darkValue: "#142b51",
            },
        },
    },
    "avatar-blue-background-navigation-active": {
        defaultValue: "#1a335c",
        darkValue: "#1a335c",
        flags: {
            grayNav: {
                lightValue: "#d1e3ff",
                darkValue: "#1a335c",
            },
        },
    },
    "avatar-blue-border": {
        defaultValue: "#dfebff",
        darkValue: "#142b51",
    },
    "avatar-blue-border-hover": {
        defaultValue: "#d1e3ff",
        darkValue: "#1a335c",
    },
    "avatar-blue-border-active": {
        defaultValue: "#c5dbff",
        darkValue: "#2f5088",
    },
    "avatar-blue-border-navigation": {
        defaultValue: "#142b51",
        darkValue: "#142b51",
        flags: {
            grayNav: {
                lightValue: "#dfebff",
                darkValue: "#142b51",
            },
        },
    },
    "avatar-blue-border-navigation-hover": {
        defaultValue: "#1a335c",
        darkValue: "#1a335c",
        flags: {
            grayNav: {
                lightValue: "#d1e3ff",
                darkValue: "#1a335c",
            },
        },
    },
    "avatar-blue-border-navigation-active": {
        defaultValue: "#2f5088",
        darkValue: "#2f5088",
        flags: {
            grayNav: {
                lightValue: "#c5dbff",
                darkValue: "#2f5088",
            },
        },
    },
    "avatar-blue-icon": {
        defaultValue: "#5588dd",
        darkValue: "#5588dd",
    },
    "avatar-blue-icon-hover": {
        defaultValue: "#4a7dd1",
        darkValue: "#6194ea",
    },
    "avatar-blue-icon-active": {
        defaultValue: "#4876c3",
        darkValue: "#6b9ff6",
    },
    "avatar-blue-icon-primary": {
        defaultValue: "#142b51",
        darkValue: "#142b51",
    },
    "avatar-blue-icon-navigation": {
        defaultValue: "#5588dd",
        darkValue: "#5588dd",
        flags: {
            grayNav: {
                lightValue: "#5588dd",
                darkValue: "#5588dd",
            },
        },
    },
    "avatar-blue-icon-navigation-hover": {
        defaultValue: "#6194ea",
        darkValue: "#6194ea",
        flags: {
            grayNav: {
                lightValue: "#4a7dd1",
                darkValue: "#6194ea",
            },
        },
    },
    "avatar-blue-icon-navigation-active": {
        defaultValue: "#6b9ff6",
        darkValue: "#6b9ff6",
        flags: {
            grayNav: {
                lightValue: "#4876c3",
                darkValue: "#6b9ff6",
            },
        },
    },
    "avatar-blue-text": {
        defaultValue: "#3862a7",
        darkValue: "#6194ea",
    },
    "avatar-blue-text-hover": {
        defaultValue: "#2f5088",
        darkValue: "#6b9ff6",
    },
    "avatar-blue-text-active": {
        defaultValue: "#1a335c",
        darkValue: "#79abff",
    },
    "avatar-indigo-background": {
        defaultValue: "#f4f2ff",
        darkValue: "#291f4c",
    },
    "avatar-indigo-background-hover": {
        defaultValue: "#eae8ff",
        darkValue: "#2d2452",
    },
    "avatar-indigo-background-active": {
        defaultValue: "#e1deff",
        darkValue: "#362b62",
    },
    "avatar-indigo-background-primary": {
        defaultValue: "#b8acff",
        darkValue: "#b8acff",
    },
    "avatar-indigo-background-navigation": {
        defaultValue: "#291f4c",
        darkValue: "#291f4c",
        flags: {
            grayNav: {
                lightValue: "#f4f2ff",
                darkValue: "#291f4c",
            },
        },
    },
    "avatar-indigo-background-navigation-hover": {
        defaultValue: "#2d2452",
        darkValue: "#2d2452",
        flags: {
            grayNav: {
                lightValue: "#eae8ff",
                darkValue: "#2d2452",
            },
        },
    },
    "avatar-indigo-background-navigation-active": {
        defaultValue: "#362b62",
        darkValue: "#362b62",
        flags: {
            grayNav: {
                lightValue: "#e1deff",
                darkValue: "#362b62",
            },
        },
    },
    "avatar-indigo-border": {
        defaultValue: "#eae8ff",
        darkValue: "#2d2452",
    },
    "avatar-indigo-border-hover": {
        defaultValue: "#e1deff",
        darkValue: "#362b62",
    },
    "avatar-indigo-border-active": {
        defaultValue: "#dad5ff",
        darkValue: "#53448f",
    },
    "avatar-indigo-border-navigation": {
        defaultValue: "#2d2452",
        darkValue: "#2d2452",
        flags: {
            grayNav: {
                lightValue: "#eae8ff",
                darkValue: "#2d2452",
            },
        },
    },
    "avatar-indigo-border-navigation-hover": {
        defaultValue: "#362b62",
        darkValue: "#362b62",
        flags: {
            grayNav: {
                lightValue: "#e1deff",
                darkValue: "#362b62",
            },
        },
    },
    "avatar-indigo-border-navigation-active": {
        defaultValue: "#53448f",
        darkValue: "#53448f",
        flags: {
            grayNav: {
                lightValue: "#dad5ff",
                darkValue: "#53448f",
            },
        },
    },
    "avatar-indigo-icon": {
        defaultValue: "#8c78e3",
        darkValue: "#8c78e3",
    },
    "avatar-indigo-icon-hover": {
        defaultValue: "#836dd7",
        darkValue: "#9885f1",
    },
    "avatar-indigo-icon-active": {
        defaultValue: "#7b68c9",
        darkValue: "#a492fa",
    },
    "avatar-indigo-icon-primary": {
        defaultValue: "#2d2452",
        darkValue: "#2d2452",
    },
    "avatar-indigo-icon-navigation": {
        defaultValue: "#8c78e3",
        darkValue: "#8c78e3",
        flags: {
            grayNav: {
                lightValue: "#8c78e3",
                darkValue: "#8c78e3",
            },
        },
    },
    "avatar-indigo-icon-navigation-hover": {
        defaultValue: "#9885f1",
        darkValue: "#9885f1",
        flags: {
            grayNav: {
                lightValue: "#836dd7",
                darkValue: "#9885f1",
            },
        },
    },
    "avatar-indigo-icon-navigation-active": {
        defaultValue: "#a492fa",
        darkValue: "#a492fa",
        flags: {
            grayNav: {
                lightValue: "#7b68c9",
                darkValue: "#a492fa",
            },
        },
    },
    "avatar-indigo-text": {
        defaultValue: "#6755ad",
        darkValue: "#9885f1",
    },
    "avatar-indigo-text-hover": {
        defaultValue: "#53448f",
        darkValue: "#a492fa",
    },
    "avatar-indigo-text-active": {
        defaultValue: "#362b62",
        darkValue: "#ad9eff",
    },
    "avatar-purple-background": {
        defaultValue: "#fcf0ff",
        darkValue: "#3a1941",
    },
    "avatar-purple-background-hover": {
        defaultValue: "#f8e3fd",
        darkValue: "#3f1f47",
    },
    "avatar-purple-background-active": {
        defaultValue: "#f7d6ff",
        darkValue: "#4f1f5a",
    },
    "avatar-purple-background-primary": {
        defaultValue: "#e39ef2",
        darkValue: "#e39ef2",
    },
    "avatar-purple-background-navigation": {
        defaultValue: "#3a1941",
        darkValue: "#3a1941",
        flags: {
            grayNav: {
                lightValue: "#fcf0ff",
                darkValue: "#3a1941",
            },
        },
    },
    "avatar-purple-background-navigation-hover": {
        defaultValue: "#3f1f47",
        darkValue: "#3f1f47",
        flags: {
            grayNav: {
                lightValue: "#f8e3fd",
                darkValue: "#3f1f47",
            },
        },
    },
    "avatar-purple-background-navigation-active": {
        defaultValue: "#4f1f5a",
        darkValue: "#4f1f5a",
        flags: {
            grayNav: {
                lightValue: "#f7d6ff",
                darkValue: "#4f1f5a",
            },
        },
    },
    "avatar-purple-border": {
        defaultValue: "#f8e3fd",
        darkValue: "#3f1f47",
    },
    "avatar-purple-border-hover": {
        defaultValue: "#f7d6ff",
        darkValue: "#4f1f5a",
    },
    "avatar-purple-border-active": {
        defaultValue: "#f5ccfe",
        darkValue: "#723780",
    },
    "avatar-purple-border-navigation": {
        defaultValue: "#3f1f47",
        darkValue: "#3f1f47",
        flags: {
            grayNav: {
                lightValue: "#f8e3fd",
                darkValue: "#3f1f47",
            },
        },
    },
    "avatar-purple-border-navigation-hover": {
        defaultValue: "#4f1f5a",
        darkValue: "#4f1f5a",
        flags: {
            grayNav: {
                lightValue: "#f7d6ff",
                darkValue: "#4f1f5a",
            },
        },
    },
    "avatar-purple-border-navigation-active": {
        defaultValue: "#723780",
        darkValue: "#723780",
        flags: {
            grayNav: {
                lightValue: "#f5ccfe",
                darkValue: "#723780",
            },
        },
    },
    "avatar-purple-icon": {
        defaultValue: "#bb68ce",
        darkValue: "#bb68ce",
    },
    "avatar-purple-icon-hover": {
        defaultValue: "#b05dc3",
        darkValue: "#c773da",
    },
    "avatar-purple-icon-active": {
        defaultValue: "#a555b7",
        darkValue: "#d282e4",
    },
    "avatar-purple-icon-primary": {
        defaultValue: "#3f1f47",
        darkValue: "#3f1f47",
    },
    "avatar-purple-icon-navigation": {
        defaultValue: "#bb68ce",
        darkValue: "#bb68ce",
        flags: {
            grayNav: {
                lightValue: "#bb68ce",
                darkValue: "#bb68ce",
            },
        },
    },
    "avatar-purple-icon-navigation-hover": {
        defaultValue: "#c773da",
        darkValue: "#c773da",
        flags: {
            grayNav: {
                lightValue: "#b05dc3",
                darkValue: "#c773da",
            },
        },
    },
    "avatar-purple-icon-navigation-active": {
        defaultValue: "#d282e4",
        darkValue: "#d282e4",
        flags: {
            grayNav: {
                lightValue: "#a555b7",
                darkValue: "#d282e4",
            },
        },
    },
    "avatar-purple-text": {
        defaultValue: "#8c459c",
        darkValue: "#c773da",
    },
    "avatar-purple-text-hover": {
        defaultValue: "#723780",
        darkValue: "#d282e4",
    },
    "avatar-purple-text-active": {
        defaultValue: "#4f1f5a",
        darkValue: "#d98eea",
    },
    "avatar-magenta-background": {
        defaultValue: "#ffeffb",
        darkValue: "#401738",
    },
    "avatar-magenta-background-hover": {
        defaultValue: "#fee2f7",
        darkValue: "#461c3e",
    },
    "avatar-magenta-background-active": {
        defaultValue: "#ffd5f4",
        darkValue: "#5a174f",
    },
    "avatar-magenta-background-primary": {
        defaultValue: "#faaee9",
        darkValue: "#faaee9",
    },
    "avatar-magenta-background-navigation": {
        defaultValue: "#401738",
        darkValue: "#401738",
        flags: {
            grayNav: {
                lightValue: "#ffeffb",
                darkValue: "#401738",
            },
        },
    },
    "avatar-magenta-background-navigation-hover": {
        defaultValue: "#461c3e",
        darkValue: "#461c3e",
        flags: {
            grayNav: {
                lightValue: "#fee2f7",
                darkValue: "#461c3e",
            },
        },
    },
    "avatar-magenta-background-navigation-active": {
        defaultValue: "#5a174f",
        darkValue: "#5a174f",
        flags: {
            grayNav: {
                lightValue: "#ffd5f4",
                darkValue: "#5a174f",
            },
        },
    },
    "avatar-magenta-border": {
        defaultValue: "#fee2f7",
        darkValue: "#461c3e",
    },
    "avatar-magenta-border-hover": {
        defaultValue: "#ffd5f4",
        darkValue: "#5a174f",
    },
    "avatar-magenta-border-active": {
        defaultValue: "#ffc9f2",
        darkValue: "#823073",
    },
    "avatar-magenta-border-navigation": {
        defaultValue: "#461c3e",
        darkValue: "#461c3e",
        flags: {
            grayNav: {
                lightValue: "#fee2f7",
                darkValue: "#461c3e",
            },
        },
    },
    "avatar-magenta-border-navigation-hover": {
        defaultValue: "#5a174f",
        darkValue: "#5a174f",
        flags: {
            grayNav: {
                lightValue: "#ffd5f4",
                darkValue: "#5a174f",
            },
        },
    },
    "avatar-magenta-border-navigation-active": {
        defaultValue: "#823073",
        darkValue: "#823073",
        flags: {
            grayNav: {
                lightValue: "#ffc9f2",
                darkValue: "#823073",
            },
        },
    },
    "avatar-magenta-icon": {
        defaultValue: "#cf5dba",
        darkValue: "#cf5dba",
    },
    "avatar-magenta-icon-hover": {
        defaultValue: "#c352af",
        darkValue: "#dd6ac7",
    },
    "avatar-magenta-icon-active": {
        defaultValue: "#b94ca6",
        darkValue: "#e47acf",
    },
    "avatar-magenta-icon-primary": {
        defaultValue: "#461c3e",
        darkValue: "#461c3e",
    },
    "avatar-magenta-icon-navigation": {
        defaultValue: "#cf5dba",
        darkValue: "#cf5dba",
        flags: {
            grayNav: {
                lightValue: "#cf5dba",
                darkValue: "#cf5dba",
            },
        },
    },
    "avatar-magenta-icon-navigation-hover": {
        defaultValue: "#dd6ac7",
        darkValue: "#dd6ac7",
        flags: {
            grayNav: {
                lightValue: "#c352af",
                darkValue: "#dd6ac7",
            },
        },
    },
    "avatar-magenta-icon-navigation-active": {
        defaultValue: "#e47acf",
        darkValue: "#e47acf",
        flags: {
            grayNav: {
                lightValue: "#b94ca6",
                darkValue: "#e47acf",
            },
        },
    },
    "avatar-magenta-text": {
        defaultValue: "#9d3c8c",
        darkValue: "#dd6ac7",
    },
    "avatar-magenta-text-hover": {
        defaultValue: "#823073",
        darkValue: "#e47acf",
    },
    "avatar-magenta-text-active": {
        defaultValue: "#5a174f",
        darkValue: "#ee87d9",
    },
    "avatar-hot-pink-background": {
        defaultValue: "#fff0f7",
        darkValue: "#44152e",
    },
    "avatar-hot-pink-background-hover": {
        defaultValue: "#ffe3ef",
        darkValue: "#4a1a34",
    },
    "avatar-hot-pink-background-active": {
        defaultValue: "#ffd6e8",
        darkValue: "#630f40",
    },
    "avatar-hot-pink-background-primary": {
        defaultValue: "#ff95c9",
        darkValue: "#ff95c9",
    },
    "avatar-hot-pink-background-navigation": {
        defaultValue: "#44152e",
        darkValue: "#44152e",
        flags: {
            grayNav: {
                lightValue: "#fff0f7",
                darkValue: "#44152e",
            },
        },
    },
    "avatar-hot-pink-background-navigation-hover": {
        defaultValue: "#4a1a34",
        darkValue: "#4a1a34",
        flags: {
            grayNav: {
                lightValue: "#ffe3ef",
                darkValue: "#4a1a34",
            },
        },
    },
    "avatar-hot-pink-background-navigation-active": {
        defaultValue: "#630f40",
        darkValue: "#630f40",
        flags: {
            grayNav: {
                lightValue: "#ffd6e8",
                darkValue: "#630f40",
            },
        },
    },
    "avatar-hot-pink-border": {
        defaultValue: "#ffe3ef",
        darkValue: "#4a1a34",
    },
    "avatar-hot-pink-border-hover": {
        defaultValue: "#ffd6e8",
        darkValue: "#630f40",
    },
    "avatar-hot-pink-border-active": {
        defaultValue: "#ffcbe2",
        darkValue: "#8e2660",
    },
    "avatar-hot-pink-border-navigation": {
        defaultValue: "#4a1a34",
        darkValue: "#4a1a34",
        flags: {
            grayNav: {
                lightValue: "#ffe3ef",
                darkValue: "#4a1a34",
            },
        },
    },
    "avatar-hot-pink-border-navigation-hover": {
        defaultValue: "#630f40",
        darkValue: "#630f40",
        flags: {
            grayNav: {
                lightValue: "#ffd6e8",
                darkValue: "#630f40",
            },
        },
    },
    "avatar-hot-pink-border-navigation-active": {
        defaultValue: "#8e2660",
        darkValue: "#8e2660",
        flags: {
            grayNav: {
                lightValue: "#ffcbe2",
                darkValue: "#8e2660",
            },
        },
    },
    "avatar-hot-pink-icon": {
        defaultValue: "#dc589e",
        darkValue: "#dc589e",
    },
    "avatar-hot-pink-icon-hover": {
        defaultValue: "#d14e95",
        darkValue: "#ea65aa",
    },
    "avatar-hot-pink-icon-active": {
        defaultValue: "#c7458b",
        darkValue: "#f076b5",
    },
    "avatar-hot-pink-icon-primary": {
        defaultValue: "#4a1a34",
        darkValue: "#4a1a34",
    },
    "avatar-hot-pink-icon-navigation": {
        defaultValue: "#dc589e",
        darkValue: "#dc589e",
        flags: {
            grayNav: {
                lightValue: "#dc589e",
                darkValue: "#dc589e",
            },
        },
    },
    "avatar-hot-pink-icon-navigation-hover": {
        defaultValue: "#ea65aa",
        darkValue: "#ea65aa",
        flags: {
            grayNav: {
                lightValue: "#d14e95",
                darkValue: "#ea65aa",
            },
        },
    },
    "avatar-hot-pink-icon-navigation-active": {
        defaultValue: "#f076b5",
        darkValue: "#f076b5",
        flags: {
            grayNav: {
                lightValue: "#c7458b",
                darkValue: "#f076b5",
            },
        },
    },
    "avatar-hot-pink-text": {
        defaultValue: "#aa3576",
        darkValue: "#ea65aa",
    },
    "avatar-hot-pink-text-hover": {
        defaultValue: "#8e2660",
        darkValue: "#f076b5",
    },
    "avatar-hot-pink-text-active": {
        defaultValue: "#630f40",
        darkValue: "#fb83bf",
    },
    "avatar-pink-background": {
        defaultValue: "#fff0f3",
        darkValue: "#471423",
    },
    "avatar-pink-background-hover": {
        defaultValue: "#ffe3e8",
        darkValue: "#4e1929",
    },
    "avatar-pink-background-active": {
        defaultValue: "#ffd7df",
        darkValue: "#6c002f",
    },
    "avatar-pink-background-primary": {
        defaultValue: "#ffafc1",
        darkValue: "#ffafc1",
    },
    "avatar-pink-background-navigation": {
        defaultValue: "#471423",
        darkValue: "#471423",
        flags: {
            grayNav: {
                lightValue: "#fff0f3",
                darkValue: "#471423",
            },
        },
    },
    "avatar-pink-background-navigation-hover": {
        defaultValue: "#4e1929",
        darkValue: "#4e1929",
        flags: {
            grayNav: {
                lightValue: "#ffe3e8",
                darkValue: "#4e1929",
            },
        },
    },
    "avatar-pink-background-navigation-active": {
        defaultValue: "#6c002f",
        darkValue: "#6c002f",
        flags: {
            grayNav: {
                lightValue: "#ffd7df",
                darkValue: "#6c002f",
            },
        },
    },
    "avatar-pink-border": {
        defaultValue: "#ffe3e8",
        darkValue: "#4e1929",
    },
    "avatar-pink-border-hover": {
        defaultValue: "#ffd7df",
        darkValue: "#6c002f",
    },
    "avatar-pink-border-active": {
        defaultValue: "#ffcdd7",
        darkValue: "#9c154a",
    },
    "avatar-pink-border-navigation": {
        defaultValue: "#4e1929",
        darkValue: "#4e1929",
        flags: {
            grayNav: {
                lightValue: "#ffe3e8",
                darkValue: "#4e1929",
            },
        },
    },
    "avatar-pink-border-navigation-hover": {
        defaultValue: "#6c002f",
        darkValue: "#6c002f",
        flags: {
            grayNav: {
                lightValue: "#ffd7df",
                darkValue: "#6c002f",
            },
        },
    },
    "avatar-pink-border-navigation-active": {
        defaultValue: "#9c154a",
        darkValue: "#9c154a",
        flags: {
            grayNav: {
                lightValue: "#ffcdd7",
                darkValue: "#9c154a",
            },
        },
    },
    "avatar-pink-icon": {
        defaultValue: "#e85080",
        darkValue: "#e85080",
    },
    "avatar-pink-icon-hover": {
        defaultValue: "#dd4677",
        darkValue: "#f65d8c",
    },
    "avatar-pink-icon-active": {
        defaultValue: "#d33b6e",
        darkValue: "#fe7199",
    },
    "avatar-pink-icon-primary": {
        defaultValue: "#4e1929",
        darkValue: "#4e1929",
    },
    "avatar-pink-icon-navigation": {
        defaultValue: "#e85080",
        darkValue: "#e85080",
        flags: {
            grayNav: {
                lightValue: "#e85080",
                darkValue: "#e85080",
            },
        },
    },
    "avatar-pink-icon-navigation-hover": {
        defaultValue: "#f65d8c",
        darkValue: "#f65d8c",
        flags: {
            grayNav: {
                lightValue: "#dd4677",
                darkValue: "#f65d8c",
            },
        },
    },
    "avatar-pink-icon-navigation-active": {
        defaultValue: "#fe7199",
        darkValue: "#fe7199",
        flags: {
            grayNav: {
                lightValue: "#d33b6e",
                darkValue: "#fe7199",
            },
        },
    },
    "avatar-pink-text": {
        defaultValue: "#b6285b",
        darkValue: "#f65d8c",
    },
    "avatar-pink-text-hover": {
        defaultValue: "#9c154a",
        darkValue: "#fe7199",
    },
    "avatar-pink-text-active": {
        defaultValue: "#6c002f",
        darkValue: "#ff82a2",
    },
    "avatar-cool-gray-background": {
        defaultValue: "#f3f3f3",
        darkValue: "#262626",
    },
    "avatar-cool-gray-background-hover": {
        defaultValue: "#eaeaea",
        darkValue: "#2b2b2b",
    },
    "avatar-cool-gray-background-active": {
        defaultValue: "#e1e1e1",
        darkValue: "#333333",
    },
    "avatar-cool-gray-background-primary": {
        defaultValue: "#aaaaaa",
        darkValue: "#aaaaaa",
    },
    "avatar-cool-gray-background-navigation": {
        defaultValue: "#262626",
        darkValue: "#262626",
        flags: {
            grayNav: {
                lightValue: "#f3f3f3",
                darkValue: "#262626",
            },
        },
    },
    "avatar-cool-gray-background-navigation-hover": {
        defaultValue: "#2b2b2b",
        darkValue: "#2b2b2b",
        flags: {
            grayNav: {
                lightValue: "#eaeaea",
                darkValue: "#2b2b2b",
            },
        },
    },
    "avatar-cool-gray-background-navigation-active": {
        defaultValue: "#333333",
        darkValue: "#333333",
        flags: {
            grayNav: {
                lightValue: "#e1e1e1",
                darkValue: "#333333",
            },
        },
    },
    "avatar-cool-gray-border": {
        defaultValue: "#eaeaea",
        darkValue: "#2b2b2b",
    },
    "avatar-cool-gray-border-hover": {
        defaultValue: "#e1e1e1",
        darkValue: "#333333",
    },
    "avatar-cool-gray-border-active": {
        defaultValue: "#d9d9d9",
        darkValue: "#505050",
    },
    "avatar-cool-gray-border-navigation": {
        defaultValue: "#2b2b2b",
        darkValue: "#2b2b2b",
        flags: {
            grayNav: {
                lightValue: "#eaeaea",
                darkValue: "#2b2b2b",
            },
        },
    },
    "avatar-cool-gray-border-navigation-hover": {
        defaultValue: "#333333",
        darkValue: "#333333",
        flags: {
            grayNav: {
                lightValue: "#e1e1e1",
                darkValue: "#333333",
            },
        },
    },
    "avatar-cool-gray-border-navigation-active": {
        defaultValue: "#505050",
        darkValue: "#505050",
        flags: {
            grayNav: {
                lightValue: "#d9d9d9",
                darkValue: "#505050",
            },
        },
    },
    "avatar-cool-gray-icon": {
        defaultValue: "#878787",
        darkValue: "#878787",
    },
    "avatar-cool-gray-icon-hover": {
        defaultValue: "#7f7f7f",
        darkValue: "#949494",
    },
    "avatar-cool-gray-icon-active": {
        defaultValue: "#767676",
        darkValue: "#a0a0a0",
    },
    "avatar-cool-gray-icon-primary": {
        defaultValue: "#2b2b2b",
        darkValue: "#2b2b2b",
    },
    "avatar-cool-gray-icon-navigation": {
        defaultValue: "#878787",
        darkValue: "#878787",
        flags: {
            grayNav: {
                lightValue: "#878787",
                darkValue: "#878787",
            },
        },
    },
    "avatar-cool-gray-icon-navigation-hover": {
        defaultValue: "#949494",
        darkValue: "#949494",
        flags: {
            grayNav: {
                lightValue: "#7f7f7f",
                darkValue: "#949494",
            },
        },
    },
    "avatar-cool-gray-icon-navigation-active": {
        defaultValue: "#a0a0a0",
        darkValue: "#a0a0a0",
        flags: {
            grayNav: {
                lightValue: "#767676",
                darkValue: "#a0a0a0",
            },
        },
    },
    "avatar-cool-gray-text": {
        defaultValue: "#636363",
        darkValue: "#949494",
    },
    "avatar-cool-gray-text-hover": {
        defaultValue: "#505050",
        darkValue: "#a0a0a0",
    },
    "avatar-cool-gray-text-active": {
        defaultValue: "#333333",
        darkValue: "#aaaaaa",
    },
    "avatar-tertiary-background": {
        defaultValue: "#e8e9ea",
        darkValue: "#2a2c2e",
    },
    "avatar-tertiary-background-hover": {
        defaultValue: "#e0e1e3",
        darkValue: "#313436",
    },
    "avatar-tertiary-background-active": {
        defaultValue: "#d2d4d6",
        darkValue: "#404244",
    },
    "avatar-tertiary-background-navigation": {
        defaultValue: "#2a2c2e",
        darkValue: "#2a2c2e",
        flags: {
            grayNav: {
                lightValue: "#e8e9ea",
                darkValue: "#2a2c2e",
            },
        },
    },
    "avatar-tertiary-background-navigation-hover": {
        defaultValue: "#313436",
        darkValue: "#313436",
        flags: {
            grayNav: {
                lightValue: "#e0e1e3",
                darkValue: "#313436",
            },
        },
    },
    "avatar-tertiary-background-navigation-active": {
        defaultValue: "#404244",
        darkValue: "#404244",
        flags: {
            grayNav: {
                lightValue: "#d2d4d6",
                darkValue: "#404244",
            },
        },
    },
    "avatar-tertiary-border": {
        defaultValue: "#e0e1e3",
        darkValue: "#404244",
    },
    "avatar-tertiary-border-hover": {
        defaultValue: "#d2d4d6",
        darkValue: "#4f5052",
    },
    "avatar-tertiary-border-active": {
        defaultValue: "#c4c6c8",
        darkValue: "#626364",
    },
    "avatar-tertiary-border-navigation": {
        defaultValue: "#404244",
        darkValue: "#404244",
        flags: {
            grayNav: {
                lightValue: "#e0e1e3",
                darkValue: "#404244",
            },
        },
    },
    "avatar-tertiary-border-navigation-hover": {
        defaultValue: "#4f5052",
        darkValue: "#4f5052",
        flags: {
            grayNav: {
                lightValue: "#d2d4d6",
                darkValue: "#4f5052",
            },
        },
    },
    "avatar-tertiary-border-navigation-active": {
        defaultValue: "#626364",
        darkValue: "#626364",
        flags: {
            grayNav: {
                lightValue: "#c4c6c8",
                darkValue: "#626364",
            },
        },
    },
    "avatar-tertiary-icon": {
        defaultValue: "#757677",
        darkValue: "#9ea0a2",
    },
    "avatar-tertiary-icon-hover": {
        defaultValue: "#626364",
        darkValue: "#a9abad",
    },
    "avatar-tertiary-icon-active": {
        defaultValue: "#4f5052",
        darkValue: "#b4b6b8",
    },
    "avatar-tertiary-icon-navigation": {
        defaultValue: "#9ea0a2",
        darkValue: "#9ea0a2",
        flags: {
            grayNav: {
                lightValue: "#757677",
                darkValue: "#9ea0a2",
            },
        },
    },
    "avatar-tertiary-icon-navigation-hover": {
        defaultValue: "#a9abad",
        darkValue: "#a9abad",
        flags: {
            grayNav: {
                lightValue: "#626364",
                darkValue: "#a9abad",
            },
        },
    },
    "avatar-tertiary-icon-navigation-active": {
        defaultValue: "#b4b6b8",
        darkValue: "#b4b6b8",
        flags: {
            grayNav: {
                lightValue: "#4f5052",
                darkValue: "#b4b6b8",
            },
        },
    },
};
export type AvatarColorTokenInjectorTokenName = "avatar-none-background" | "avatar-none-background-hover" | "avatar-none-background-active" | "avatar-none-background-primary" | "avatar-none-background-navigation" | "avatar-none-background-navigation-hover" | "avatar-none-background-navigation-active" | "avatar-none-border" | "avatar-none-border-hover" | "avatar-none-border-active" | "avatar-none-border-navigation" | "avatar-none-border-navigation-hover" | "avatar-none-border-navigation-active" | "avatar-none-icon" | "avatar-none-icon-hover" | "avatar-none-icon-active" | "avatar-none-icon-primary" | "avatar-none-icon-navigation" | "avatar-none-icon-navigation-hover" | "avatar-none-icon-navigation-active" | "avatar-none-text" | "avatar-none-text-hover" | "avatar-none-text-active" | "avatar-red-background" | "avatar-red-background-hover" | "avatar-red-background-active" | "avatar-red-background-primary" | "avatar-red-background-navigation" | "avatar-red-background-navigation-hover" | "avatar-red-background-navigation-active" | "avatar-red-border" | "avatar-red-border-hover" | "avatar-red-border-active" | "avatar-red-border-navigation" | "avatar-red-border-navigation-hover" | "avatar-red-border-navigation-active" | "avatar-red-icon" | "avatar-red-icon-hover" | "avatar-red-icon-active" | "avatar-red-icon-primary" | "avatar-red-icon-navigation" | "avatar-red-icon-navigation-hover" | "avatar-red-icon-navigation-active" | "avatar-red-text" | "avatar-red-text-hover" | "avatar-red-text-active" | "avatar-orange-background" | "avatar-orange-background-hover" | "avatar-orange-background-active" | "avatar-orange-background-primary" | "avatar-orange-background-navigation" | "avatar-orange-background-navigation-hover" | "avatar-orange-background-navigation-active" | "avatar-orange-border" | "avatar-orange-border-hover" | "avatar-orange-border-active" | "avatar-orange-border-navigation" | "avatar-orange-border-navigation-hover" | "avatar-orange-border-navigation-active" | "avatar-orange-icon" | "avatar-orange-icon-hover" | "avatar-orange-icon-active" | "avatar-orange-icon-primary" | "avatar-orange-icon-navigation" | "avatar-orange-icon-navigation-hover" | "avatar-orange-icon-navigation-active" | "avatar-orange-text" | "avatar-orange-text-hover" | "avatar-orange-text-active" | "avatar-yellow-orange-background" | "avatar-yellow-orange-background-hover" | "avatar-yellow-orange-background-active" | "avatar-yellow-orange-background-primary" | "avatar-yellow-orange-background-navigation" | "avatar-yellow-orange-background-navigation-hover" | "avatar-yellow-orange-background-navigation-active" | "avatar-yellow-orange-border" | "avatar-yellow-orange-border-hover" | "avatar-yellow-orange-border-active" | "avatar-yellow-orange-border-navigation" | "avatar-yellow-orange-border-navigation-hover" | "avatar-yellow-orange-border-navigation-active" | "avatar-yellow-orange-icon" | "avatar-yellow-orange-icon-hover" | "avatar-yellow-orange-icon-active" | "avatar-yellow-orange-icon-primary" | "avatar-yellow-orange-icon-navigation" | "avatar-yellow-orange-icon-navigation-hover" | "avatar-yellow-orange-icon-navigation-active" | "avatar-yellow-orange-text" | "avatar-yellow-orange-text-hover" | "avatar-yellow-orange-text-active" | "avatar-yellow-background" | "avatar-yellow-background-hover" | "avatar-yellow-background-active" | "avatar-yellow-background-primary" | "avatar-yellow-background-navigation" | "avatar-yellow-background-navigation-hover" | "avatar-yellow-background-navigation-active" | "avatar-yellow-border" | "avatar-yellow-border-hover" | "avatar-yellow-border-active" | "avatar-yellow-border-navigation" | "avatar-yellow-border-navigation-hover" | "avatar-yellow-border-navigation-active" | "avatar-yellow-icon" | "avatar-yellow-icon-hover" | "avatar-yellow-icon-active" | "avatar-yellow-icon-primary" | "avatar-yellow-icon-navigation" | "avatar-yellow-icon-navigation-hover" | "avatar-yellow-icon-navigation-active" | "avatar-yellow-text" | "avatar-yellow-text-hover" | "avatar-yellow-text-active" | "avatar-yellow-green-background" | "avatar-yellow-green-background-hover" | "avatar-yellow-green-background-active" | "avatar-yellow-green-background-primary" | "avatar-yellow-green-background-navigation" | "avatar-yellow-green-background-navigation-hover" | "avatar-yellow-green-background-navigation-active" | "avatar-yellow-green-border" | "avatar-yellow-green-border-hover" | "avatar-yellow-green-border-active" | "avatar-yellow-green-border-navigation" | "avatar-yellow-green-border-navigation-hover" | "avatar-yellow-green-border-navigation-active" | "avatar-yellow-green-icon" | "avatar-yellow-green-icon-hover" | "avatar-yellow-green-icon-active" | "avatar-yellow-green-icon-primary" | "avatar-yellow-green-icon-navigation" | "avatar-yellow-green-icon-navigation-hover" | "avatar-yellow-green-icon-navigation-active" | "avatar-yellow-green-text" | "avatar-yellow-green-text-hover" | "avatar-yellow-green-text-active" | "avatar-green-background" | "avatar-green-background-hover" | "avatar-green-background-active" | "avatar-green-background-primary" | "avatar-green-background-navigation" | "avatar-green-background-navigation-hover" | "avatar-green-background-navigation-active" | "avatar-green-border" | "avatar-green-border-hover" | "avatar-green-border-active" | "avatar-green-border-navigation" | "avatar-green-border-navigation-hover" | "avatar-green-border-navigation-active" | "avatar-green-icon" | "avatar-green-icon-hover" | "avatar-green-icon-active" | "avatar-green-icon-primary" | "avatar-green-icon-navigation" | "avatar-green-icon-navigation-hover" | "avatar-green-icon-navigation-active" | "avatar-green-text" | "avatar-green-text-hover" | "avatar-green-text-active" | "avatar-blue-green-background" | "avatar-blue-green-background-hover" | "avatar-blue-green-background-active" | "avatar-blue-green-background-primary" | "avatar-blue-green-background-navigation" | "avatar-blue-green-background-navigation-hover" | "avatar-blue-green-background-navigation-active" | "avatar-blue-green-border" | "avatar-blue-green-border-hover" | "avatar-blue-green-border-active" | "avatar-blue-green-border-navigation" | "avatar-blue-green-border-navigation-hover" | "avatar-blue-green-border-navigation-active" | "avatar-blue-green-icon" | "avatar-blue-green-icon-hover" | "avatar-blue-green-icon-active" | "avatar-blue-green-icon-primary" | "avatar-blue-green-icon-navigation" | "avatar-blue-green-icon-navigation-hover" | "avatar-blue-green-icon-navigation-active" | "avatar-blue-green-text" | "avatar-blue-green-text-hover" | "avatar-blue-green-text-active" | "avatar-aqua-background" | "avatar-aqua-background-hover" | "avatar-aqua-background-active" | "avatar-aqua-background-primary" | "avatar-aqua-background-navigation" | "avatar-aqua-background-navigation-hover" | "avatar-aqua-background-navigation-active" | "avatar-aqua-border" | "avatar-aqua-border-hover" | "avatar-aqua-border-active" | "avatar-aqua-border-navigation" | "avatar-aqua-border-navigation-hover" | "avatar-aqua-border-navigation-active" | "avatar-aqua-icon" | "avatar-aqua-icon-hover" | "avatar-aqua-icon-active" | "avatar-aqua-icon-primary" | "avatar-aqua-icon-navigation" | "avatar-aqua-icon-navigation-hover" | "avatar-aqua-icon-navigation-active" | "avatar-aqua-text" | "avatar-aqua-text-hover" | "avatar-aqua-text-active" | "avatar-blue-background" | "avatar-blue-background-hover" | "avatar-blue-background-active" | "avatar-blue-background-primary" | "avatar-blue-background-navigation" | "avatar-blue-background-navigation-hover" | "avatar-blue-background-navigation-active" | "avatar-blue-border" | "avatar-blue-border-hover" | "avatar-blue-border-active" | "avatar-blue-border-navigation" | "avatar-blue-border-navigation-hover" | "avatar-blue-border-navigation-active" | "avatar-blue-icon" | "avatar-blue-icon-hover" | "avatar-blue-icon-active" | "avatar-blue-icon-primary" | "avatar-blue-icon-navigation" | "avatar-blue-icon-navigation-hover" | "avatar-blue-icon-navigation-active" | "avatar-blue-text" | "avatar-blue-text-hover" | "avatar-blue-text-active" | "avatar-indigo-background" | "avatar-indigo-background-hover" | "avatar-indigo-background-active" | "avatar-indigo-background-primary" | "avatar-indigo-background-navigation" | "avatar-indigo-background-navigation-hover" | "avatar-indigo-background-navigation-active" | "avatar-indigo-border" | "avatar-indigo-border-hover" | "avatar-indigo-border-active" | "avatar-indigo-border-navigation" | "avatar-indigo-border-navigation-hover" | "avatar-indigo-border-navigation-active" | "avatar-indigo-icon" | "avatar-indigo-icon-hover" | "avatar-indigo-icon-active" | "avatar-indigo-icon-primary" | "avatar-indigo-icon-navigation" | "avatar-indigo-icon-navigation-hover" | "avatar-indigo-icon-navigation-active" | "avatar-indigo-text" | "avatar-indigo-text-hover" | "avatar-indigo-text-active" | "avatar-purple-background" | "avatar-purple-background-hover" | "avatar-purple-background-active" | "avatar-purple-background-primary" | "avatar-purple-background-navigation" | "avatar-purple-background-navigation-hover" | "avatar-purple-background-navigation-active" | "avatar-purple-border" | "avatar-purple-border-hover" | "avatar-purple-border-active" | "avatar-purple-border-navigation" | "avatar-purple-border-navigation-hover" | "avatar-purple-border-navigation-active" | "avatar-purple-icon" | "avatar-purple-icon-hover" | "avatar-purple-icon-active" | "avatar-purple-icon-primary" | "avatar-purple-icon-navigation" | "avatar-purple-icon-navigation-hover" | "avatar-purple-icon-navigation-active" | "avatar-purple-text" | "avatar-purple-text-hover" | "avatar-purple-text-active" | "avatar-magenta-background" | "avatar-magenta-background-hover" | "avatar-magenta-background-active" | "avatar-magenta-background-primary" | "avatar-magenta-background-navigation" | "avatar-magenta-background-navigation-hover" | "avatar-magenta-background-navigation-active" | "avatar-magenta-border" | "avatar-magenta-border-hover" | "avatar-magenta-border-active" | "avatar-magenta-border-navigation" | "avatar-magenta-border-navigation-hover" | "avatar-magenta-border-navigation-active" | "avatar-magenta-icon" | "avatar-magenta-icon-hover" | "avatar-magenta-icon-active" | "avatar-magenta-icon-primary" | "avatar-magenta-icon-navigation" | "avatar-magenta-icon-navigation-hover" | "avatar-magenta-icon-navigation-active" | "avatar-magenta-text" | "avatar-magenta-text-hover" | "avatar-magenta-text-active" | "avatar-hot-pink-background" | "avatar-hot-pink-background-hover" | "avatar-hot-pink-background-active" | "avatar-hot-pink-background-primary" | "avatar-hot-pink-background-navigation" | "avatar-hot-pink-background-navigation-hover" | "avatar-hot-pink-background-navigation-active" | "avatar-hot-pink-border" | "avatar-hot-pink-border-hover" | "avatar-hot-pink-border-active" | "avatar-hot-pink-border-navigation" | "avatar-hot-pink-border-navigation-hover" | "avatar-hot-pink-border-navigation-active" | "avatar-hot-pink-icon" | "avatar-hot-pink-icon-hover" | "avatar-hot-pink-icon-active" | "avatar-hot-pink-icon-primary" | "avatar-hot-pink-icon-navigation" | "avatar-hot-pink-icon-navigation-hover" | "avatar-hot-pink-icon-navigation-active" | "avatar-hot-pink-text" | "avatar-hot-pink-text-hover" | "avatar-hot-pink-text-active" | "avatar-pink-background" | "avatar-pink-background-hover" | "avatar-pink-background-active" | "avatar-pink-background-primary" | "avatar-pink-background-navigation" | "avatar-pink-background-navigation-hover" | "avatar-pink-background-navigation-active" | "avatar-pink-border" | "avatar-pink-border-hover" | "avatar-pink-border-active" | "avatar-pink-border-navigation" | "avatar-pink-border-navigation-hover" | "avatar-pink-border-navigation-active" | "avatar-pink-icon" | "avatar-pink-icon-hover" | "avatar-pink-icon-active" | "avatar-pink-icon-primary" | "avatar-pink-icon-navigation" | "avatar-pink-icon-navigation-hover" | "avatar-pink-icon-navigation-active" | "avatar-pink-text" | "avatar-pink-text-hover" | "avatar-pink-text-active" | "avatar-cool-gray-background" | "avatar-cool-gray-background-hover" | "avatar-cool-gray-background-active" | "avatar-cool-gray-background-primary" | "avatar-cool-gray-background-navigation" | "avatar-cool-gray-background-navigation-hover" | "avatar-cool-gray-background-navigation-active" | "avatar-cool-gray-border" | "avatar-cool-gray-border-hover" | "avatar-cool-gray-border-active" | "avatar-cool-gray-border-navigation" | "avatar-cool-gray-border-navigation-hover" | "avatar-cool-gray-border-navigation-active" | "avatar-cool-gray-icon" | "avatar-cool-gray-icon-hover" | "avatar-cool-gray-icon-active" | "avatar-cool-gray-icon-primary" | "avatar-cool-gray-icon-navigation" | "avatar-cool-gray-icon-navigation-hover" | "avatar-cool-gray-icon-navigation-active" | "avatar-cool-gray-text" | "avatar-cool-gray-text-hover" | "avatar-cool-gray-text-active" | "avatar-tertiary-background" | "avatar-tertiary-background-hover" | "avatar-tertiary-background-active" | "avatar-tertiary-background-navigation" | "avatar-tertiary-background-navigation-hover" | "avatar-tertiary-background-navigation-active" | "avatar-tertiary-border" | "avatar-tertiary-border-hover" | "avatar-tertiary-border-active" | "avatar-tertiary-border-navigation" | "avatar-tertiary-border-navigation-hover" | "avatar-tertiary-border-navigation-active" | "avatar-tertiary-icon" | "avatar-tertiary-icon-hover" | "avatar-tertiary-icon-active" | "avatar-tertiary-icon-navigation" | "avatar-tertiary-icon-navigation-hover" | "avatar-tertiary-icon-navigation-active";
export interface AvatarColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<AvatarColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const AvatarColorTokenInjector: React.FC<AvatarColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
AvatarColorTokenInjector.displayName = "AvatarColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<AvatarColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<AvatarColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<AvatarColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<AvatarColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<AvatarColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: AvatarColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: AvatarColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
