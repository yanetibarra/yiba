import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<CustomizationColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "customization-border-prototype": {
        defaultValue: "#eaeaea",
        darkValue: "#d9d9d9",
    },
    "customization-border-inverse-prototype": {
        defaultValue: "#d9d9d9",
        darkValue: "#d9d9d9",
        flags: {
            grayNav: {
                lightValue: "#eaeaea",
                darkValue: "#eaeaea",
            },
        },
    },
    "customization-icon-prototype": {
        defaultValue: "#878787",
        darkValue: "#636363",
    },
    "customization-icon-inverse-prototype": {
        defaultValue: "#636363",
        darkValue: "#636363",
        flags: {
            grayNav: {
                lightValue: "#878787",
                darkValue: "#878787",
            },
        },
    },
    "customization-background": {
        defaultValue: "#c5c5c5",
        darkValue: "#c5c5c5",
        flags: {
            pastelCustomization: {
                lightValue: "#e1e1e1",
                darkValue: "#e1e1e1",
            },
        },
    },
    "customization-background-prototype": {
        defaultValue: "#f8f8f8",
        darkValue: "#eaeaea",
    },
    "customization-background-hover": {
        defaultValue: "#b7b7b7",
        darkValue: "#b7b7b7",
    },
    "customization-background-active": {
        defaultValue: "#b7b7b7",
        darkValue: "#b7b7b7",
    },
    "customization-background-inverse-prototype": {
        defaultValue: "#eaeaea",
        darkValue: "#eaeaea",
        flags: {
            grayNav: {
                lightValue: "#f8f8f8",
                darkValue: "#f8f8f8",
            },
        },
    },
    "customization-background-weak": {
        defaultValue: "#e8e5e4",
        darkValue: "#424244",
        flags: {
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
    "customization-background-weak-hover": {
        defaultValue: "#e1dedd",
        darkValue: "#464648",
        flags: {
            maroon: {
                lightValue: "#ede1e6",
                darkValue: "#715c66",
            },
            forest: {
                lightValue: "#dbe8e4",
                darkValue: "#526962",
            },
            midnight: {
                lightValue: "#e0e5ef",
                darkValue: "#5b6375",
            },
        },
    },
    "customization-foreground": {
        defaultValue: "#2b2b2b",
        darkValue: "#2b2b2b",
    },
    "customization-foreground-weak": {
        defaultValue: "#1e1f21",
        darkValue: "#ffffff",
    },
    "customization-foreground-weak-deprecated": {
        defaultValue: "#1e1f21",
        darkValue: "#ffffff",
    },
    "customization-red-border-prototype": {
        defaultValue: "#ffe4e3",
        darkValue: "#6e0018",
    },
    "customization-red-border-inverse-prototype": {
        defaultValue: "#6e0018",
        darkValue: "#6e0018",
        flags: {
            grayNav: {
                lightValue: "#ffe4e3",
                darkValue: "#ffe4e3",
            },
        },
    },
    "customization-red-icon-prototype": {
        defaultValue: "#ec515d",
        darkValue: "#ec515d",
    },
    "customization-red-icon-inverse-prototype": {
        defaultValue: "#ec515d",
        darkValue: "#ec515d",
        flags: {
            grayNav: {
                lightValue: "#ec515d",
                darkValue: "#ec515d",
            },
        },
    },
    "customization-red-background": {
        defaultValue: "#ff878a",
        darkValue: "#ff878a",
        deuteranopiaValue: "#e8384f",
        darkDeuteranopiaValue: "#e8384f",
        flags: {
            pastelCustomization: {
                lightValue: "#ffd8d7",
                darkValue: "#ffd8d7",
            },
        },
    },
    "customization-red-background-prototype": {
        defaultValue: "#fff6f6",
        darkValue: "#3f0b10",
    },
    "customization-red-background-hover": {
        defaultValue: "#fd767b",
        darkValue: "#fd767b",
        deuteranopiaValue: "#de1a33",
        darkDeuteranopiaValue: "#de1a33",
    },
    "customization-red-background-inverse-prototype": {
        defaultValue: "#3f0b10",
        darkValue: "#3f0b10",
        flags: {
            grayNav: {
                lightValue: "#fff6f6",
                darkValue: "#fff6f6",
            },
        },
    },
    "customization-red-foreground": {
        defaultValue: "#4f1a1d",
        darkValue: "#4f1a1d",
        deuteranopiaValue: "#fff",
        darkDeuteranopiaValue: "#fff",
    },
    "customization-red-foreground-hover": {
        defaultValue: "#491418",
        darkValue: "#491418",
        deuteranopiaValue: "#fff",
        darkDeuteranopiaValue: "#fff",
    },
    "customization-red-text-deprecated": {
        defaultValue: "#1d1f21",
        darkValue: "#f2f3f4",
        deuteranopiaValue: "#d74854",
        darkDeuteranopiaValue: "#d74854",
    },
    "customization-orange-border-prototype": {
        defaultValue: "#ffe5d8",
        darkValue: "#572500",
    },
    "customization-orange-border-inverse-prototype": {
        defaultValue: "#572500",
        darkValue: "#572500",
        flags: {
            grayNav: {
                lightValue: "#ffe5d8",
                darkValue: "#ffe5d8",
            },
        },
    },
    "customization-orange-icon-prototype": {
        defaultValue: "#dc6700",
        darkValue: "#dc6700",
    },
    "customization-orange-icon-inverse-prototype": {
        defaultValue: "#dc6700",
        darkValue: "#dc6700",
        flags: {
            grayNav: {
                lightValue: "#dc6700",
                darkValue: "#dc6700",
            },
        },
    },
    "customization-orange-background": {
        defaultValue: "#fea06a",
        darkValue: "#fea06a",
        deuteranopiaValue: "#fd817d",
        darkDeuteranopiaValue: "#fd817d",
        flags: {
            pastelCustomization: {
                lightValue: "#ffdac7",
                darkValue: "#ffdac7",
            },
        },
    },
    "customization-orange-background-prototype": {
        defaultValue: "#fff6f2",
        darkValue: "#371500",
    },
    "customization-orange-background-hover": {
        defaultValue: "#f88f4f",
        darkValue: "#f88f4f",
        deuteranopiaValue: "#fc5a55",
        darkDeuteranopiaValue: "#fc5a55",
    },
    "customization-orange-background-inverse-prototype": {
        defaultValue: "#371500",
        darkValue: "#371500",
        flags: {
            grayNav: {
                lightValue: "#fff6f2",
                darkValue: "#fff6f2",
            },
        },
    },
    "customization-orange-foreground": {
        defaultValue: "#4b1f00",
        darkValue: "#4b1f00",
        deuteranopiaValue: "#560401",
        darkDeuteranopiaValue: "#560401",
    },
    "customization-orange-foreground-hover": {
        defaultValue: "#431a00",
        darkValue: "#431a00",
        deuteranopiaValue: "#2e0201",
        darkDeuteranopiaValue: "#2e0201",
    },
    "customization-orange-text-deprecated": {
        defaultValue: "#1d1f21",
        darkValue: "#f2f3f4",
        deuteranopiaValue: "#d67a74",
        darkDeuteranopiaValue: "#d67a74",
    },
    "customization-yellow-orange-border-prototype": {
        defaultValue: "#fee7c2",
        darkValue: "#462f00",
    },
    "customization-yellow-orange-border-inverse-prototype": {
        defaultValue: "#462f00",
        darkValue: "#462f00",
        flags: {
            grayNav: {
                lightValue: "#fee7c2",
                darkValue: "#fee7c2",
            },
        },
    },
    "customization-yellow-orange-icon-prototype": {
        defaultValue: "#b27f00",
        darkValue: "#b27f00",
    },
    "customization-yellow-orange-icon-inverse-prototype": {
        defaultValue: "#b27f00",
        darkValue: "#b27f00",
        flags: {
            grayNav: {
                lightValue: "#b27f00",
                darkValue: "#b27f00",
            },
        },
    },
    "customization-yellow-orange-background": {
        defaultValue: "#f7bd51",
        darkValue: "#f7bd51",
        deuteranopiaValue: "#fdae33",
        darkDeuteranopiaValue: "#fdae33",
        flags: {
            pastelCustomization: {
                lightValue: "#ffdda6",
                darkValue: "#ffdda6",
            },
        },
    },
    "customization-yellow-orange-background-prototype": {
        defaultValue: "#fef7ed",
        darkValue: "#2b1c00",
    },
    "customization-yellow-orange-background-hover": {
        defaultValue: "#ecac22",
        darkValue: "#ecac22",
        deuteranopiaValue: "#fd9e0b",
        darkDeuteranopiaValue: "#fd9e0b",
    },
    "customization-yellow-orange-background-inverse-prototype": {
        defaultValue: "#2b1c00",
        darkValue: "#2b1c00",
        flags: {
            grayNav: {
                lightValue: "#fef7ed",
                darkValue: "#fef7ed",
            },
        },
    },
    "customization-yellow-orange-foreground": {
        defaultValue: "#3c2800",
        darkValue: "#3c2800",
        deuteranopiaValue: "#513201",
        darkDeuteranopiaValue: "#513201",
    },
    "customization-yellow-orange-foreground-hover": {
        defaultValue: "#352300",
        darkValue: "#352300",
        deuteranopiaValue: "#291901",
        darkDeuteranopiaValue: "#291901",
    },
    "customization-yellow-orange-text-deprecated": {
        defaultValue: "#1d1f21",
        darkValue: "#f2f3f4",
        deuteranopiaValue: "#bf8b3e",
        darkDeuteranopiaValue: "#bf8b3e",
    },
    "customization-yellow-border-prototype": {
        defaultValue: "#f7eab9",
        darkValue: "#3d3200",
    },
    "customization-yellow-border-inverse-prototype": {
        defaultValue: "#3d3200",
        darkValue: "#3d3200",
        flags: {
            grayNav: {
                lightValue: "#f7eab9",
                darkValue: "#f7eab9",
            },
        },
    },
    "customization-yellow-icon-prototype": {
        defaultValue: "#a08600",
        darkValue: "#a08600",
    },
    "customization-yellow-icon-inverse-prototype": {
        defaultValue: "#a08600",
        darkValue: "#a08600",
        flags: {
            grayNav: {
                lightValue: "#a08600",
                darkValue: "#a08600",
            },
        },
    },
    "customization-yellow-background": {
        defaultValue: "#f6d861",
        darkValue: "#f6d861",
        deuteranopiaValue: "#eecc16",
        darkDeuteranopiaValue: "#eecc16",
        flags: {
            pastelCustomization: {
                lightValue: "#f6e193",
                darkValue: "#f6e193",
            },
        },
    },
    "customization-yellow-background-prototype": {
        defaultValue: "#fcf8eb",
        darkValue: "#261e00",
    },
    "customization-yellow-background-hover": {
        defaultValue: "#e7c42b",
        darkValue: "#e7c42b",
        deuteranopiaValue: "#ccae0f",
        darkDeuteranopiaValue: "#ccae0f",
    },
    "customization-yellow-background-inverse-prototype": {
        defaultValue: "#261e00",
        darkValue: "#261e00",
        flags: {
            grayNav: {
                lightValue: "#fcf8eb",
                darkValue: "#fcf8eb",
            },
        },
    },
    "customization-yellow-foreground": {
        defaultValue: "#352b00",
        darkValue: "#352b00",
        deuteranopiaValue: "#504107",
        darkDeuteranopiaValue: "#504107",
    },
    "customization-yellow-foreground-hover": {
        defaultValue: "#2f2600",
        darkValue: "#2f2600",
        deuteranopiaValue: "#2a2304",
        darkDeuteranopiaValue: "#2a2304",
    },
    "customization-yellow-text-deprecated": {
        defaultValue: "#1d1f21",
        darkValue: "#f2f3f4",
        deuteranopiaValue: "#d67a74",
        darkDeuteranopiaValue: "#d67a74",
    },
    "customization-yellow-green-border-prototype": {
        defaultValue: "#dff0c5",
        darkValue: "#2a380a",
    },
    "customization-yellow-green-border-inverse-prototype": {
        defaultValue: "#2a380a",
        darkValue: "#2a380a",
        flags: {
            grayNav: {
                lightValue: "#dff0c5",
                darkValue: "#dff0c5",
            },
        },
    },
    "customization-yellow-green-icon-prototype": {
        defaultValue: "#729229",
        darkValue: "#729229",
    },
    "customization-yellow-green-icon-inverse-prototype": {
        defaultValue: "#729229",
        darkValue: "#729229",
        flags: {
            grayNav: {
                lightValue: "#729229",
                darkValue: "#729229",
            },
        },
    },
    "customization-yellow-green-background": {
        defaultValue: "#c3e684",
        darkValue: "#c3e684",
        deuteranopiaValue: "#a4c61a",
        darkDeuteranopiaValue: "#a4c61a",
        flags: {
            pastelCustomization: {
                lightValue: "#d2eaa9",
                darkValue: "#d2eaa9",
            },
        },
    },
    "customization-yellow-green-background-prototype": {
        defaultValue: "#f5faed",
        darkValue: "#192204",
    },
    "customization-yellow-green-background-hover": {
        defaultValue: "#aed268",
        darkValue: "#aed268",
        deuteranopiaValue: "#86a215",
        darkDeuteranopiaValue: "#86a215",
    },
    "customization-yellow-green-background-inverse-prototype": {
        defaultValue: "#192204",
        darkValue: "#192204",
        flags: {
            grayNav: {
                lightValue: "#f5faed",
                darkValue: "#f5faed",
            },
        },
    },
    "customization-yellow-green-foreground": {
        defaultValue: "#232f07",
        darkValue: "#232f07",
        deuteranopiaValue: "#333b07",
        darkDeuteranopiaValue: "#333b07",
    },
    "customization-yellow-green-foreground-hover": {
        defaultValue: "#1f2a06",
        darkValue: "#1f2a06",
        deuteranopiaValue: "#131703",
        darkDeuteranopiaValue: "#131703",
    },
    "customization-yellow-green-text-deprecated": {
        defaultValue: "#1d1f21",
        darkValue: "#f2f3f4",
        deuteranopiaValue: "#899d36",
        darkDeuteranopiaValue: "#899d36",
    },
    "customization-green-border-prototype": {
        defaultValue: "#d2f2dc",
        darkValue: "#093b20",
    },
    "customization-green-border-inverse-prototype": {
        defaultValue: "#093b20",
        darkValue: "#093b20",
        flags: {
            grayNav: {
                lightValue: "#d2f2dc",
                darkValue: "#d2f2dc",
            },
        },
    },
    "customization-green-icon-prototype": {
        defaultValue: "#299a5e",
        darkValue: "#299a5e",
    },
    "customization-green-icon-inverse-prototype": {
        defaultValue: "#299a5e",
        darkValue: "#299a5e",
        flags: {
            grayNav: {
                lightValue: "#299a5e",
                darkValue: "#299a5e",
            },
        },
    },
    "customization-green-background": {
        defaultValue: "#85d7a2",
        darkValue: "#85d7a2",
        deuteranopiaValue: "#62bb35",
        darkDeuteranopiaValue: "#62bb35",
        flags: {
            pastelCustomization: {
                lightValue: "#beeccc",
                darkValue: "#beeccc",
            },
        },
    },
    "customization-green-background-prototype": {
        defaultValue: "#f0fbf3",
        darkValue: "#042412",
    },
    "customization-green-background-hover": {
        defaultValue: "#6fc991",
        darkValue: "#6fc991",
        deuteranopiaValue: "#519b2c",
        darkDeuteranopiaValue: "#519b2c",
    },
    "customization-green-background-inverse-prototype": {
        defaultValue: "#042412",
        darkValue: "#042412",
        flags: {
            grayNav: {
                lightValue: "#f0fbf3",
                darkValue: "#f0fbf3",
            },
        },
    },
    "customization-green-foreground": {
        defaultValue: "#06321b",
        darkValue: "#06321b",
        deuteranopiaValue: "#182c0c",
        darkDeuteranopiaValue: "#182c0c",
    },
    "customization-green-foreground-hover": {
        defaultValue: "#062d18",
        darkValue: "#062d18",
        deuteranopiaValue: "#070c03",
        darkDeuteranopiaValue: "#070c03",
    },
    "customization-green-text-deprecated": {
        defaultValue: "#1d1f21",
        darkValue: "#f2f3f4",
        deuteranopiaValue: "#679c40",
        darkDeuteranopiaValue: "#679c40",
    },
    "customization-blue-green-border-prototype": {
        defaultValue: "#d0eff8",
        darkValue: "#003944",
    },
    "customization-blue-green-border-inverse-prototype": {
        defaultValue: "#003944",
        darkValue: "#003944",
        flags: {
            grayNav: {
                lightValue: "#d0eff8",
                darkValue: "#d0eff8",
            },
        },
    },
    "customization-blue-green-icon-prototype": {
        defaultValue: "#0096af",
        darkValue: "#0096af",
    },
    "customization-blue-green-icon-inverse-prototype": {
        defaultValue: "#0096af",
        darkValue: "#0096af",
        flags: {
            grayNav: {
                lightValue: "#0096af",
                darkValue: "#0096af",
            },
        },
    },
    "customization-blue-green-background": {
        defaultValue: "#77d3e9",
        darkValue: "#77d3e9",
        deuteranopiaValue: "#37a862",
        darkDeuteranopiaValue: "#37a862",
        flags: {
            pastelCustomization: {
                lightValue: "#bfe8f3",
                darkValue: "#bfe8f3",
            },
        },
    },
    "customization-blue-green-background-prototype": {
        defaultValue: "#f0fafc",
        darkValue: "#002229",
    },
    "customization-blue-green-background-hover": {
        defaultValue: "#5ec5dc",
        darkValue: "#5ec5dc",
        deuteranopiaValue: "#2d8950",
        darkDeuteranopiaValue: "#2d8950",
    },
    "customization-blue-green-background-inverse-prototype": {
        defaultValue: "#002229",
        darkValue: "#002229",
        flags: {
            grayNav: {
                lightValue: "#f0fafc",
                darkValue: "#f0fafc",
            },
        },
    },
    "customization-blue-green-foreground": {
        defaultValue: "#00303a",
        darkValue: "#00303a",
        deuteranopiaValue: "#fff",
        darkDeuteranopiaValue: "#fff",
    },
    "customization-blue-green-foreground-hover": {
        defaultValue: "#002b34",
        darkValue: "#002b34",
        deuteranopiaValue: "#fff",
        darkDeuteranopiaValue: "#fff",
    },
    "customization-blue-green-text-deprecated": {
        defaultValue: "#1d1f21",
        darkValue: "#f2f3f4",
        deuteranopiaValue: "#59a368",
        darkDeuteranopiaValue: "#59a368",
    },
    "customization-aqua-border-prototype": {
        defaultValue: "#ccf2ec",
        darkValue: "#003a35",
    },
    "customization-aqua-border-inverse-prototype": {
        defaultValue: "#003a35",
        darkValue: "#003a35",
        flags: {
            grayNav: {
                lightValue: "#ccf2ec",
                darkValue: "#ccf2ec",
            },
        },
    },
    "customization-aqua-icon-prototype": {
        defaultValue: "#00988c",
        darkValue: "#00988c",
    },
    "customization-aqua-icon-inverse-prototype": {
        defaultValue: "#00988c",
        darkValue: "#00988c",
        flags: {
            grayNav: {
                lightValue: "#00988c",
                darkValue: "#00988c",
            },
        },
    },
    "customization-aqua-background": {
        defaultValue: "#a1e7dd",
        darkValue: "#a1e7dd",
        deuteranopiaValue: "#208ea3",
        darkDeuteranopiaValue: "#208ea3",
        flags: {
            pastelCustomization: {
                lightValue: "#bbebe4",
                darkValue: "#bbebe4",
            },
        },
    },
    "customization-aqua-background-prototype": {
        defaultValue: "#edfbf9",
        darkValue: "#002320",
    },
    "customization-aqua-background-hover": {
        defaultValue: "#74d7ca",
        darkValue: "#74d7ca",
        deuteranopiaValue: "#197081",
        darkDeuteranopiaValue: "#197081",
    },
    "customization-aqua-background-inverse-prototype": {
        defaultValue: "#002320",
        darkValue: "#002320",
        flags: {
            grayNav: {
                lightValue: "#edfbf9",
                darkValue: "#edfbf9",
            },
        },
    },
    "customization-aqua-foreground": {
        defaultValue: "#00312d",
        darkValue: "#00312d",
        deuteranopiaValue: "#fff",
        darkDeuteranopiaValue: "#fff",
    },
    "customization-aqua-foreground-hover": {
        defaultValue: "#002c28",
        darkValue: "#002c28",
        deuteranopiaValue: "#fff",
        darkDeuteranopiaValue: "#fff",
    },
    "customization-aqua-text-deprecated": {
        defaultValue: "#1d1f21",
        darkValue: "#f2f3f4",
        deuteranopiaValue: "#448da0",
        darkDeuteranopiaValue: "#448da0",
    },
    "customization-blue-border-prototype": {
        defaultValue: "#dfebff",
        darkValue: "#1a335c",
    },
    "customization-blue-border-inverse-prototype": {
        defaultValue: "#1a335c",
        darkValue: "#1a335c",
        flags: {
            grayNav: {
                lightValue: "#dfebff",
                darkValue: "#dfebff",
            },
        },
    },
    "customization-blue-icon-prototype": {
        defaultValue: "#5588dd",
        darkValue: "#5588dd",
    },
    "customization-blue-icon-inverse-prototype": {
        defaultValue: "#5588dd",
        darkValue: "#5588dd",
        flags: {
            grayNav: {
                lightValue: "#5588dd",
                darkValue: "#5588dd",
            },
        },
    },
    "customization-blue-background": {
        defaultValue: "#79abff",
        darkValue: "#79abff",
        deuteranopiaValue: "#4178bc",
        darkDeuteranopiaValue: "#4178bc",
        flags: {
            pastelCustomization: {
                lightValue: "#d1e3ff",
                darkValue: "#d1e3ff",
            },
        },
    },
    "customization-blue-background-prototype": {
        defaultValue: "#f4f8ff",
        darkValue: "#0b1e3e",
    },
    "customization-blue-background-hover": {
        defaultValue: "#6b9ff6",
        darkValue: "#6b9ff6",
        deuteranopiaValue: "#37659e",
        darkDeuteranopiaValue: "#37659e",
    },
    "customization-blue-background-inverse-prototype": {
        defaultValue: "#0b1e3e",
        darkValue: "#0b1e3e",
        flags: {
            grayNav: {
                lightValue: "#f4f8ff",
                darkValue: "#f4f8ff",
            },
        },
    },
    "customization-blue-foreground": {
        defaultValue: "#142b51",
        darkValue: "#142b51",
        deuteranopiaValue: "#fff",
        darkDeuteranopiaValue: "#fff",
    },
    "customization-blue-foreground-hover": {
        defaultValue: "#112649",
        darkValue: "#112649",
        deuteranopiaValue: "#fff",
        darkDeuteranopiaValue: "#fff",
    },
    "customization-blue-text-deprecated": {
        defaultValue: "#1d1f21",
        darkValue: "#f2f3f4",
        deuteranopiaValue: "#4d79b7",
        darkDeuteranopiaValue: "#4d79b7",
    },
    "customization-indigo-border-prototype": {
        defaultValue: "#eae8ff",
        darkValue: "#362b62",
    },
    "customization-indigo-border-inverse-prototype": {
        defaultValue: "#362b62",
        darkValue: "#362b62",
        flags: {
            grayNav: {
                lightValue: "#eae8ff",
                darkValue: "#eae8ff",
            },
        },
    },
    "customization-indigo-icon-prototype": {
        defaultValue: "#8c78e3",
        darkValue: "#8c78e3",
    },
    "customization-indigo-icon-inverse-prototype": {
        defaultValue: "#8c78e3",
        darkValue: "#8c78e3",
        flags: {
            grayNav: {
                lightValue: "#8c78e3",
                darkValue: "#8c78e3",
            },
        },
    },
    "customization-indigo-background": {
        defaultValue: "#b8acff",
        darkValue: "#b8acff",
        deuteranopiaValue: "#7a71f6",
        darkDeuteranopiaValue: "#7a71f6",
        flags: {
            pastelCustomization: {
                lightValue: "#e1deff",
                darkValue: "#e1deff",
            },
        },
    },
    "customization-indigo-background-prototype": {
        defaultValue: "#f8f7ff",
        darkValue: "#211841",
    },
    "customization-indigo-background-hover": {
        defaultValue: "#ad9eff",
        darkValue: "#ad9eff",
        deuteranopiaValue: "#564bf4",
        darkDeuteranopiaValue: "#564bf4",
    },
    "customization-indigo-background-inverse-prototype": {
        defaultValue: "#211841",
        darkValue: "#211841",
        flags: {
            grayNav: {
                lightValue: "#f8f7ff",
                darkValue: "#f8f7ff",
            },
        },
    },
    "customization-indigo-foreground": {
        defaultValue: "#2d2452",
        darkValue: "#2d2452",
        deuteranopiaValue: "#fff",
        darkDeuteranopiaValue: "#fff",
    },
    "customization-indigo-foreground-hover": {
        defaultValue: "#291f4c",
        darkValue: "#291f4c",
        deuteranopiaValue: "#fff",
        darkDeuteranopiaValue: "#fff",
    },
    "customization-indigo-text-deprecated": {
        defaultValue: "#1d1f21",
        darkValue: "#f2f3f4",
        deuteranopiaValue: "#7776ee",
        darkDeuteranopiaValue: "#7776ee",
    },
    "customization-purple-border-prototype": {
        defaultValue: "#f8e3fd",
        darkValue: "#4f1f5a",
    },
    "customization-purple-border-inverse-prototype": {
        defaultValue: "#4f1f5a",
        darkValue: "#4f1f5a",
        flags: {
            grayNav: {
                lightValue: "#f8e3fd",
                darkValue: "#f8e3fd",
            },
        },
    },
    "customization-purple-icon-prototype": {
        defaultValue: "#bb68ce",
        darkValue: "#bb68ce",
    },
    "customization-purple-icon-inverse-prototype": {
        defaultValue: "#bb68ce",
        darkValue: "#bb68ce",
        flags: {
            grayNav: {
                lightValue: "#bb68ce",
                darkValue: "#bb68ce",
            },
        },
    },
    "customization-purple-background": {
        defaultValue: "#e39ef2",
        darkValue: "#e39ef2",
        deuteranopiaValue: "#aa71ff",
        darkDeuteranopiaValue: "#aa71ff",
        flags: {
            pastelCustomization: {
                lightValue: "#f7d6ff",
                darkValue: "#f7d6ff",
            },
        },
    },
    "customization-purple-background-prototype": {
        defaultValue: "#fcf6fd",
        darkValue: "#311138",
    },
    "customization-purple-background-hover": {
        defaultValue: "#d98eea",
        darkValue: "#d98eea",
        deuteranopiaValue: "#9248ff",
        darkDeuteranopiaValue: "#9248ff",
    },
    "customization-purple-background-inverse-prototype": {
        defaultValue: "#311138",
        darkValue: "#311138",
        flags: {
            grayNav: {
                lightValue: "#fcf6fd",
                darkValue: "#fcf6fd",
            },
        },
    },
    "customization-purple-foreground": {
        defaultValue: "#3f1f47",
        darkValue: "#3f1f47",
        deuteranopiaValue: "#fff",
        darkDeuteranopiaValue: "#fff",
    },
    "customization-purple-foreground-hover": {
        defaultValue: "#3a1941",
        darkValue: "#3a1941",
        deuteranopiaValue: "#fff",
        darkDeuteranopiaValue: "#fff",
    },
    "customization-purple-text-deprecated": {
        defaultValue: "#1d1f21",
        darkValue: "#f2f3f4",
        deuteranopiaValue: "#a178f7",
        darkDeuteranopiaValue: "#a178f7",
    },
    "customization-magenta-border-prototype": {
        defaultValue: "#fee2f7",
        darkValue: "#5a174f",
    },
    "customization-magenta-border-inverse-prototype": {
        defaultValue: "#5a174f",
        darkValue: "#5a174f",
        flags: {
            grayNav: {
                lightValue: "#fee2f7",
                darkValue: "#fee2f7",
            },
        },
    },
    "customization-magenta-icon-prototype": {
        defaultValue: "#cf5dba",
        darkValue: "#cf5dba",
    },
    "customization-magenta-icon-inverse-prototype": {
        defaultValue: "#cf5dba",
        darkValue: "#cf5dba",
        flags: {
            grayNav: {
                lightValue: "#cf5dba",
                darkValue: "#cf5dba",
            },
        },
    },
    "customization-magenta-background": {
        defaultValue: "#faaee9",
        darkValue: "#faaee9",
        deuteranopiaValue: "#e37cff",
        darkDeuteranopiaValue: "#e37cff",
        flags: {
            pastelCustomization: {
                lightValue: "#ffd5f4",
                darkValue: "#ffd5f4",
            },
        },
    },
    "customization-magenta-background-prototype": {
        defaultValue: "#fdf6fb",
        darkValue: "#370e30",
    },
    "customization-magenta-background-hover": {
        defaultValue: "#f597e1",
        darkValue: "#f597e1",
        deuteranopiaValue: "#da53ff",
        darkDeuteranopiaValue: "#da53ff",
    },
    "customization-magenta-background-inverse-prototype": {
        defaultValue: "#370e30",
        darkValue: "#370e30",
        flags: {
            grayNav: {
                lightValue: "#fdf6fb",
                darkValue: "#fdf6fb",
            },
        },
    },
    "customization-magenta-foreground": {
        defaultValue: "#461c3e",
        darkValue: "#461c3e",
        deuteranopiaValue: "#48005c",
        darkDeuteranopiaValue: "#48005c",
    },
    "customization-magenta-foreground-hover": {
        defaultValue: "#401738",
        darkValue: "#401738",
        deuteranopiaValue: "#280033",
        darkDeuteranopiaValue: "#280033",
    },
    "customization-magenta-text-deprecated": {
        defaultValue: "#1d1f21",
        darkValue: "#f2f3f4",
        deuteranopiaValue: "#c078df",
        darkDeuteranopiaValue: "#c078df",
    },
    "customization-hot-pink-border-prototype": {
        defaultValue: "#ffe3ef",
        darkValue: "#630f40",
    },
    "customization-hot-pink-border-inverse-prototype": {
        defaultValue: "#630f40",
        darkValue: "#630f40",
        flags: {
            grayNav: {
                lightValue: "#ffe3ef",
                darkValue: "#ffe3ef",
            },
        },
    },
    "customization-hot-pink-icon-prototype": {
        defaultValue: "#dc589e",
        darkValue: "#dc589e",
    },
    "customization-hot-pink-icon-inverse-prototype": {
        defaultValue: "#dc589e",
        darkValue: "#dc589e",
        flags: {
            grayNav: {
                lightValue: "#dc589e",
                darkValue: "#dc589e",
            },
        },
    },
    "customization-hot-pink-background": {
        defaultValue: "#ff95c9",
        darkValue: "#ff95c9",
        deuteranopiaValue: "#ea4e9d",
        darkDeuteranopiaValue: "#ea4e9d",
        flags: {
            pastelCustomization: {
                lightValue: "#ffd6e8",
                darkValue: "#ffd6e8",
            },
        },
    },
    "customization-hot-pink-background-prototype": {
        defaultValue: "#fef6f9",
        darkValue: "#3b0c26",
    },
    "customization-hot-pink-background-hover": {
        defaultValue: "#fb83bf",
        darkValue: "#fb83bf",
        deuteranopiaValue: "#e62a89",
        darkDeuteranopiaValue: "#e62a89",
    },
    "customization-hot-pink-background-inverse-prototype": {
        defaultValue: "#3b0c26",
        darkValue: "#3b0c26",
        flags: {
            grayNav: {
                lightValue: "#fef6f9",
                darkValue: "#fef6f9",
            },
        },
    },
    "customization-hot-pink-foreground": {
        defaultValue: "#4a1a34",
        darkValue: "#4a1a34",
        deuteranopiaValue: "#fff",
        darkDeuteranopiaValue: "#fff",
    },
    "customization-hot-pink-foreground-hover": {
        defaultValue: "#44152e",
        darkValue: "#44152e",
        deuteranopiaValue: "#fff",
        darkDeuteranopiaValue: "#fff",
    },
    "customization-hot-pink-text-deprecated": {
        defaultValue: "#1d1f21",
        darkValue: "#f2f3f4",
        deuteranopiaValue: "#d95b9b",
        darkDeuteranopiaValue: "#d95b9b",
    },
    "customization-pink-border-prototype": {
        defaultValue: "#ffe3e8",
        darkValue: "#6c002f",
    },
    "customization-pink-border-inverse-prototype": {
        defaultValue: "#6c002f",
        darkValue: "#6c002f",
        flags: {
            grayNav: {
                lightValue: "#ffe3e8",
                darkValue: "#ffe3e8",
            },
        },
    },
    "customization-pink-icon-prototype": {
        defaultValue: "#e85080",
        darkValue: "#e85080",
    },
    "customization-pink-icon-inverse-prototype": {
        defaultValue: "#e85080",
        darkValue: "#e85080",
        flags: {
            grayNav: {
                lightValue: "#e85080",
                darkValue: "#e85080",
            },
        },
    },
    "customization-pink-background": {
        defaultValue: "#ffafc1",
        darkValue: "#ffafc1",
        deuteranopiaValue: "#fca7e4",
        darkDeuteranopiaValue: "#fca7e4",
        flags: {
            pastelCustomization: {
                lightValue: "#ffd7df",
                darkValue: "#ffd7df",
            },
        },
    },
    "customization-pink-background-prototype": {
        defaultValue: "#fff6f7",
        darkValue: "#3e0b1c",
    },
    "customization-pink-background-hover": {
        defaultValue: "#ff99b1",
        darkValue: "#ff99b1",
        deuteranopiaValue: "#fb80d8",
        darkDeuteranopiaValue: "#fb80d8",
    },
    "customization-pink-background-inverse-prototype": {
        defaultValue: "#3e0b1c",
        darkValue: "#3e0b1c",
        flags: {
            grayNav: {
                lightValue: "#fff6f7",
                darkValue: "#fff6f7",
            },
        },
    },
    "customization-pink-foreground": {
        defaultValue: "#4e1929",
        darkValue: "#4e1929",
        deuteranopiaValue: "#760456",
        darkDeuteranopiaValue: "#760456",
    },
    "customization-pink-foreground-hover": {
        defaultValue: "#471423",
        darkValue: "#471423",
        deuteranopiaValue: "#4f0339",
        darkDeuteranopiaValue: "#4f0339",
    },
    "customization-pink-text-deprecated": {
        defaultValue: "#1d1f21",
        darkValue: "#f2f3f4",
        deuteranopiaValue: "#b984ad",
        darkDeuteranopiaValue: "#b984ad",
    },
    "customization-cool-gray-border-prototype": {
        defaultValue: "#eaeaea",
        darkValue: "#333333",
    },
    "customization-cool-gray-border-inverse-prototype": {
        defaultValue: "#333333",
        darkValue: "#333333",
        flags: {
            grayNav: {
                lightValue: "#eaeaea",
                darkValue: "#eaeaea",
            },
        },
    },
    "customization-cool-gray-icon-prototype": {
        defaultValue: "#878787",
        darkValue: "#878787",
    },
    "customization-cool-gray-icon-inverse-prototype": {
        defaultValue: "#878787",
        darkValue: "#878787",
        flags: {
            grayNav: {
                lightValue: "#878787",
                darkValue: "#878787",
            },
        },
    },
    "customization-cool-gray-background": {
        defaultValue: "#aaaaaa",
        darkValue: "#aaaaaa",
        deuteranopiaValue: "#8d9f9b",
        darkDeuteranopiaValue: "#8d9f9b",
        flags: {
            pastelCustomization: {
                lightValue: "#e1e1e1",
                darkValue: "#e1e1e1",
            },
        },
    },
    "customization-cool-gray-background-prototype": {
        defaultValue: "#f8f8f8",
        darkValue: "#1e1e1e",
    },
    "customization-cool-gray-background-hover": {
        defaultValue: "#a0a0a0",
        darkValue: "#a0a0a0",
        deuteranopiaValue: "#778c88",
        darkDeuteranopiaValue: "#778c88",
    },
    "customization-cool-gray-background-inverse-prototype": {
        defaultValue: "#1e1e1e",
        darkValue: "#1e1e1e",
        flags: {
            grayNav: {
                lightValue: "#f8f8f8",
                darkValue: "#f8f8f8",
            },
        },
    },
    "customization-cool-gray-foreground": {
        defaultValue: "#2b2b2b",
        darkValue: "#2b2b2b",
        deuteranopiaValue: "#fff",
        darkDeuteranopiaValue: "#fff",
    },
    "customization-cool-gray-foreground-hover": {
        defaultValue: "#262626",
        darkValue: "#262626",
        deuteranopiaValue: "#fff",
        darkDeuteranopiaValue: "#fff",
    },
    "customization-cool-gray-text-deprecated": {
        defaultValue: "#1d1f21",
        darkValue: "#f2f3f4",
    },
};
export type CustomizationColorTokenInjectorTokenName = "customization-border-prototype" | "customization-border-inverse-prototype" | "customization-icon-prototype" | "customization-icon-inverse-prototype" | "customization-background" | "customization-background-prototype" | "customization-background-hover" | "customization-background-active" | "customization-background-inverse-prototype" | "customization-background-weak" | "customization-background-weak-hover" | "customization-foreground" | "customization-foreground-weak" | "customization-foreground-weak-deprecated" | "customization-red-border-prototype" | "customization-red-border-inverse-prototype" | "customization-red-icon-prototype" | "customization-red-icon-inverse-prototype" | "customization-red-background" | "customization-red-background-prototype" | "customization-red-background-hover" | "customization-red-background-inverse-prototype" | "customization-red-foreground" | "customization-red-foreground-hover" | "customization-red-text-deprecated" | "customization-orange-border-prototype" | "customization-orange-border-inverse-prototype" | "customization-orange-icon-prototype" | "customization-orange-icon-inverse-prototype" | "customization-orange-background" | "customization-orange-background-prototype" | "customization-orange-background-hover" | "customization-orange-background-inverse-prototype" | "customization-orange-foreground" | "customization-orange-foreground-hover" | "customization-orange-text-deprecated" | "customization-yellow-orange-border-prototype" | "customization-yellow-orange-border-inverse-prototype" | "customization-yellow-orange-icon-prototype" | "customization-yellow-orange-icon-inverse-prototype" | "customization-yellow-orange-background" | "customization-yellow-orange-background-prototype" | "customization-yellow-orange-background-hover" | "customization-yellow-orange-background-inverse-prototype" | "customization-yellow-orange-foreground" | "customization-yellow-orange-foreground-hover" | "customization-yellow-orange-text-deprecated" | "customization-yellow-border-prototype" | "customization-yellow-border-inverse-prototype" | "customization-yellow-icon-prototype" | "customization-yellow-icon-inverse-prototype" | "customization-yellow-background" | "customization-yellow-background-prototype" | "customization-yellow-background-hover" | "customization-yellow-background-inverse-prototype" | "customization-yellow-foreground" | "customization-yellow-foreground-hover" | "customization-yellow-text-deprecated" | "customization-yellow-green-border-prototype" | "customization-yellow-green-border-inverse-prototype" | "customization-yellow-green-icon-prototype" | "customization-yellow-green-icon-inverse-prototype" | "customization-yellow-green-background" | "customization-yellow-green-background-prototype" | "customization-yellow-green-background-hover" | "customization-yellow-green-background-inverse-prototype" | "customization-yellow-green-foreground" | "customization-yellow-green-foreground-hover" | "customization-yellow-green-text-deprecated" | "customization-green-border-prototype" | "customization-green-border-inverse-prototype" | "customization-green-icon-prototype" | "customization-green-icon-inverse-prototype" | "customization-green-background" | "customization-green-background-prototype" | "customization-green-background-hover" | "customization-green-background-inverse-prototype" | "customization-green-foreground" | "customization-green-foreground-hover" | "customization-green-text-deprecated" | "customization-blue-green-border-prototype" | "customization-blue-green-border-inverse-prototype" | "customization-blue-green-icon-prototype" | "customization-blue-green-icon-inverse-prototype" | "customization-blue-green-background" | "customization-blue-green-background-prototype" | "customization-blue-green-background-hover" | "customization-blue-green-background-inverse-prototype" | "customization-blue-green-foreground" | "customization-blue-green-foreground-hover" | "customization-blue-green-text-deprecated" | "customization-aqua-border-prototype" | "customization-aqua-border-inverse-prototype" | "customization-aqua-icon-prototype" | "customization-aqua-icon-inverse-prototype" | "customization-aqua-background" | "customization-aqua-background-prototype" | "customization-aqua-background-hover" | "customization-aqua-background-inverse-prototype" | "customization-aqua-foreground" | "customization-aqua-foreground-hover" | "customization-aqua-text-deprecated" | "customization-blue-border-prototype" | "customization-blue-border-inverse-prototype" | "customization-blue-icon-prototype" | "customization-blue-icon-inverse-prototype" | "customization-blue-background" | "customization-blue-background-prototype" | "customization-blue-background-hover" | "customization-blue-background-inverse-prototype" | "customization-blue-foreground" | "customization-blue-foreground-hover" | "customization-blue-text-deprecated" | "customization-indigo-border-prototype" | "customization-indigo-border-inverse-prototype" | "customization-indigo-icon-prototype" | "customization-indigo-icon-inverse-prototype" | "customization-indigo-background" | "customization-indigo-background-prototype" | "customization-indigo-background-hover" | "customization-indigo-background-inverse-prototype" | "customization-indigo-foreground" | "customization-indigo-foreground-hover" | "customization-indigo-text-deprecated" | "customization-purple-border-prototype" | "customization-purple-border-inverse-prototype" | "customization-purple-icon-prototype" | "customization-purple-icon-inverse-prototype" | "customization-purple-background" | "customization-purple-background-prototype" | "customization-purple-background-hover" | "customization-purple-background-inverse-prototype" | "customization-purple-foreground" | "customization-purple-foreground-hover" | "customization-purple-text-deprecated" | "customization-magenta-border-prototype" | "customization-magenta-border-inverse-prototype" | "customization-magenta-icon-prototype" | "customization-magenta-icon-inverse-prototype" | "customization-magenta-background" | "customization-magenta-background-prototype" | "customization-magenta-background-hover" | "customization-magenta-background-inverse-prototype" | "customization-magenta-foreground" | "customization-magenta-foreground-hover" | "customization-magenta-text-deprecated" | "customization-hot-pink-border-prototype" | "customization-hot-pink-border-inverse-prototype" | "customization-hot-pink-icon-prototype" | "customization-hot-pink-icon-inverse-prototype" | "customization-hot-pink-background" | "customization-hot-pink-background-prototype" | "customization-hot-pink-background-hover" | "customization-hot-pink-background-inverse-prototype" | "customization-hot-pink-foreground" | "customization-hot-pink-foreground-hover" | "customization-hot-pink-text-deprecated" | "customization-pink-border-prototype" | "customization-pink-border-inverse-prototype" | "customization-pink-icon-prototype" | "customization-pink-icon-inverse-prototype" | "customization-pink-background" | "customization-pink-background-prototype" | "customization-pink-background-hover" | "customization-pink-background-inverse-prototype" | "customization-pink-foreground" | "customization-pink-foreground-hover" | "customization-pink-text-deprecated" | "customization-cool-gray-border-prototype" | "customization-cool-gray-border-inverse-prototype" | "customization-cool-gray-icon-prototype" | "customization-cool-gray-icon-inverse-prototype" | "customization-cool-gray-background" | "customization-cool-gray-background-prototype" | "customization-cool-gray-background-hover" | "customization-cool-gray-background-inverse-prototype" | "customization-cool-gray-foreground" | "customization-cool-gray-foreground-hover" | "customization-cool-gray-text-deprecated";
export interface CustomizationColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<CustomizationColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const CustomizationColorTokenInjector: React.FC<CustomizationColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
CustomizationColorTokenInjector.displayName = "CustomizationColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<CustomizationColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<CustomizationColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<CustomizationColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<CustomizationColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<CustomizationColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: CustomizationColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: CustomizationColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
