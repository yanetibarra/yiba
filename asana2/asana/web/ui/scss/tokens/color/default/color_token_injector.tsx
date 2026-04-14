import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<ColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "text": {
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
    "text-foreground": {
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
    "text-disabled": {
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
    "text-weak": {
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
    "text-weak-hover": {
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
    "icon": {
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
    "icon-foreground": {
        defaultValue: "#ffffff",
        darkValue: "#1d1f21",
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
    "icon-hover": {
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
    "icon-active": {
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
    "icon-disabled": {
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
    "icon-strong": {
        defaultValue: "#757677",
        darkValue: "#f2f3f4",
        flags: {
            maroon: {
                lightValue: "#715c66",
                darkValue: "#fbf5f7",
            },
            forest: {
                lightValue: "#526962",
                darkValue: "#f2f8f6",
            },
            midnight: {
                lightValue: "#5b6375",
                darkValue: "#f5f7fc",
            },
        },
    },
    "border": {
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
    "border-hover": {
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
    "border-active": {
        defaultValue: "#757677",
        darkValue: "#9ea0a2",
        flags: {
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
    "border-strong": {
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
    "background-weak": {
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
    "background-weak-hover-deprecated": {
        defaultValue: "#f2f3f4",
        darkValue: "#252728",
        flags: {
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
    "background-medium": {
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
    "background-hover": {
        defaultValue: "rgba(37, 39, 40, 0.03)",
        darkValue: "rgba(255, 255, 255, 0.06)",
        flags: {
            maroon: {
                lightValue: "rgba(178, 26, 76, 0.04)",
                darkValue: "rgba(255, 255, 255, 0.06)",
            },
            forest: {
                lightValue: "rgba(0, 131, 78, 0.04)",
                darkValue: "rgba(255, 255, 255, 0.06)",
            },
            midnight: {
                lightValue: "rgba(0, 47, 177, 0.04)",
                darkValue: "rgba(255, 255, 255, 0.06)",
            },
        },
    },
    "background-active": {
        defaultValue: "rgba(37, 39, 40, 0.06)",
        darkValue: "rgba(255, 255, 255, 0.11)",
        flags: {
            maroon: {
                lightValue: "rgba(143, 30, 80, 0.08)",
                darkValue: "rgba(255, 255, 255, 0.11)",
            },
            forest: {
                lightValue: "rgba(0, 89, 61, 0.08)",
                darkValue: "rgba(255, 255, 255, 0.11)",
            },
            midnight: {
                lightValue: "rgba(0, 69, 177, 0.08)",
                darkValue: "rgba(255, 255, 255, 0.11)",
            },
        },
    },
    "background-strong": {
        defaultValue: "#e8e9ea",
        darkValue: "#2a2c2e",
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
    "shadow-small": {
        defaultValue: "rgba(117, 118, 119, 0.08)",
        darkValue: "rgba(29, 31, 33, 0.3)",
    },
    "shadow-medium": {
        defaultValue: "rgba(117, 118, 119, 0.1)",
        darkValue: "rgba(29, 31, 33, 0.3)",
    },
    "shadow-large": {
        defaultValue: "rgba(117, 118, 119, 0.12)",
        darkValue: "rgba(29, 31, 33, 0.3)",
    },
    "selected-text": {
        defaultValue: "#335fb5",
        darkValue: "#789fe8",
        flags: {
            mono: {
                lightValue: "#757677",
                darkValue: "#9ea0a2",
            },
        },
    },
    "selected-text-hover": {
        defaultValue: "#294e96",
        darkValue: "#5987dd",
        flags: {
            mono: {
                lightValue: "#1d1f21",
                darkValue: "#f2f3f4",
            },
        },
    },
    "selected-text-disabled": {
        defaultValue: "#88abea",
        darkValue: "#1b3f85",
        flags: {
            mono: {
                lightValue: "#a9abad",
                darkValue: "#404244",
            },
        },
    },
    "selected-text-strong": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
        flags: {
            mono: {
                lightValue: "#ffffff",
                darkValue: "#1d1f21",
            },
        },
    },
    "selected-icon": {
        defaultValue: "#335fb5",
        darkValue: "#4273d1",
        flags: {
            mono: {
                lightValue: "#757677",
                darkValue: "#9ea0a2",
            },
        },
    },
    "selected-icon-disabled": {
        defaultValue: "#88abea",
        darkValue: "#1c325c",
        flags: {
            mono: {
                lightValue: "#a9abad",
                darkValue: "#313436",
            },
        },
    },
    "selected-icon-strong": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
        flags: {
            mono: {
                lightValue: "#ffffff",
                darkValue: "#1d1f21",
            },
        },
    },
    "selected-icon-foreground": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
        flags: {
            mono: {
                lightValue: "#ffffff",
                darkValue: "#ffffff",
            },
        },
    },
    "selected-border": {
        defaultValue: "#335fb5",
        darkValue: "#4273d1",
        flags: {
            mono: {
                lightValue: "#e0e1e3",
                darkValue: "#404244",
            },
        },
    },
    "selected-border-hover": {
        defaultValue: "#335fb5",
        darkValue: "#4273d1",
        flags: {
            mono: {
                lightValue: "#a9abad",
                darkValue: "#626364",
            },
        },
    },
    "selected-border-disabled": {
        defaultValue: "#88abea",
        darkValue: "#1b3f85",
        flags: {
            mono: {
                lightValue: "#a9abad",
                darkValue: "#404244",
            },
        },
    },
    "selected-border-active": {
        defaultValue: "#335fb5",
        darkValue: "#4273d1",
        flags: {
            mono: {
                lightValue: "#757677",
                darkValue: "#9ea0a2",
            },
        },
    },
    "selected-background": {
        defaultValue: "#e9f1fe",
        darkValue: "#131f33",
        flags: {
            mono: {
                lightValue: "#e8e9ea",
                darkValue: "#252728",
            },
        },
    },
    "selected-background-hover": {
        defaultValue: "#e1ebfc",
        darkValue: "#1b263c",
        flags: {
            mono: {
                lightValue: "#e0e1e3",
                darkValue: "#404244",
            },
        },
    },
    "selected-background-disabled": {
        defaultValue: "#f0f5fe",
        darkValue: "#131f33",
        flags: {
            mono: {
                lightValue: "#f8f8f8",
                darkValue: "#1d1f21",
            },
        },
    },
    "selected-background-active": {
        defaultValue: "#d3e2fc",
        darkValue: "#1c325c",
        flags: {
            mono: {
                lightValue: "#c4c6c8",
                darkValue: "#626364",
            },
        },
    },
    "selected-background-strong": {
        defaultValue: "#4273d1",
        darkValue: "#4273d1",
        flags: {
            mono: {
                lightValue: "#1d1f21",
                darkValue: "#ffffff",
            },
        },
    },
    "selected-background-strong-hover": {
        defaultValue: "#335fb5",
        darkValue: "#335fb5",
        flags: {
            mono: {
                lightValue: "#1d1f21",
                darkValue: "#ffffff",
            },
        },
    },
    "selected-background-strong-active": {
        defaultValue: "#335fb5",
        darkValue: "#335fb5",
        flags: {
            mono: {
                lightValue: "#1d1f21",
                darkValue: "#ffffff",
            },
        },
    },
    "success-text": {
        defaultValue: "#14865e",
        darkValue: "#6dad8f",
        deuteranopiaValue: "#62d26f",
        darkDeuteranopiaValue: "#50ab5b",
    },
    "success-text-hover": {
        defaultValue: "#0d714f",
        darkValue: "#99cdb3",
        deuteranopiaValue: "#489951",
        darkDeuteranopiaValue: "#5dc669",
    },
    "success-text-strong": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "success-icon": {
        defaultValue: "#5da182",
        darkValue: "#5da182",
        deuteranopiaValue: "#62d26f",
        darkDeuteranopiaValue: "#50ab5b",
    },
    "success-icon-hover": {
        defaultValue: "#2b8f68",
        darkValue: "#7ab599",
        deuteranopiaValue: "#489951",
        darkDeuteranopiaValue: "#5dc669",
    },
    "success-icon-strong": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "success-icon-foreground": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "success-border": {
        defaultValue: "#8bc3a7",
        darkValue: "#175b41",
        deuteranopiaValue: "#56b761",
        darkDeuteranopiaValue: "#2f6536",
    },
    "success-border-hover": {
        defaultValue: "#5da182",
        darkValue: "#439773",
        deuteranopiaValue: "#56b761",
        darkDeuteranopiaValue: "#2f6536",
    },
    "success-border-active": {
        defaultValue: "#5da182",
        darkValue: "#439773",
        deuteranopiaValue: "#56b761",
        darkDeuteranopiaValue: "#2f6536",
    },
    "success-background": {
        defaultValue: "#e9faf1",
        darkValue: "#083222",
        deuteranopiaValue: "#ebf5eb",
        darkDeuteranopiaValue: "#122815",
    },
    "success-background-hover": {
        defaultValue: "#d7f1e3",
        darkValue: "#0b3b29",
        deuteranopiaValue: "#d2f3d7",
        darkDeuteranopiaValue: "#163019",
    },
    "success-background-active": {
        defaultValue: "#c0e7d3",
        darkValue: "#124b35",
        deuteranopiaValue: "#bfedc5",
        darkDeuteranopiaValue: "#19361d",
    },
    "success-background-strong": {
        defaultValue: "#5da182",
        darkValue: "#5da182",
        deuteranopiaValue: "#62d26f",
        darkDeuteranopiaValue: "#50ab5b",
    },
    "success-background-strong-hover": {
        defaultValue: "#439773",
        darkValue: "#8bc3a7",
    },
    "success-background-strong-active": {
        defaultValue: "#2b8f68",
        darkValue: "#99cdb3",
    },
    "warning-text": {
        defaultValue: "#865a1c",
        darkValue: "#ecbd85",
        deuteranopiaValue: "#ada654",
        darkDeuteranopiaValue: "#a29b4e",
    },
    "warning-text-hover": {
        defaultValue: "#6b4a1d",
        darkValue: "#f8d1a2",
        deuteranopiaValue: "#918b46",
        darkDeuteranopiaValue: "#bbb45b",
    },
    "warning-text-strong": {
        defaultValue: "#1d1f21",
        darkValue: "#1d1f21",
    },
    "warning-icon": {
        defaultValue: "#b37d35",
        darkValue: "#ecbd85",
        deuteranopiaValue: "#ada654",
        darkDeuteranopiaValue: "#a29b4e",
    },
    "warning-icon-hover": {
        defaultValue: "#9f6b20",
        darkValue: "#f8d1a2",
        deuteranopiaValue: "#918b46",
        darkDeuteranopiaValue: "#bbb45b",
    },
    "warning-icon-strong": {
        defaultValue: "#1d1f21",
        darkValue: "#1d1f21",
    },
    "warning-icon-foreground": {
        defaultValue: "#1d1f21",
        darkValue: "#1d1f21",
    },
    "warning-border": {
        defaultValue: "#ecbd85",
        darkValue: "#6b4a1d",
        deuteranopiaValue: "#ada654",
        darkDeuteranopiaValue: "#5f5c2e",
    },
    "warning-border-hover": {
        defaultValue: "#bf8942",
        darkValue: "#bf8942",
        deuteranopiaValue: "#ada654",
        darkDeuteranopiaValue: "#5f5c2e",
    },
    "warning-background": {
        defaultValue: "#fef6ee",
        darkValue: "#372918",
        deuteranopiaValue: "#f6f5df",
        darkDeuteranopiaValue: "#262412",
    },
    "warning-background-hover": {
        defaultValue: "#feedd9",
        darkValue: "#443015",
        deuteranopiaValue: "#eeebc2",
        darkDeuteranopiaValue: "#2c2b16",
    },
    "warning-background-active": {
        defaultValue: "#f6d7b2",
        darkValue: "#563d1c",
        deuteranopiaValue: "#e8e4ac",
        darkDeuteranopiaValue: "#333119",
    },
    "warning-background-strong": {
        defaultValue: "#ecbd85",
        darkValue: "#ecbd85",
    },
    "warning-background-strong-hover": {
        defaultValue: "#e0aa68",
        darkValue: "#e0aa68",
    },
    "warning-background-strong-active": {
        defaultValue: "#d79c52",
        darkValue: "#d79c52",
    },
    "danger-text": {
        defaultValue: "#b4304c",
        darkValue: "#ef7c8b",
        deuteranopiaValue: "#aa411e",
        darkDeuteranopiaValue: "#fd6b39",
    },
    "danger-text-hover": {
        defaultValue: "#981f3c",
        darkValue: "#ed8f99",
        deuteranopiaValue: "#8b3518",
        darkDeuteranopiaValue: "#fe9572",
    },
    "danger-text-strong": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "danger-icon": {
        defaultValue: "#e35a71",
        darkValue: "#d43d5d",
        deuteranopiaValue: "#aa411e",
        darkDeuteranopiaValue: "#fd6b39",
    },
    "danger-icon-hover": {
        defaultValue: "#d43d5d",
        darkValue: "#ef7c8b",
        deuteranopiaValue: "#8b3518",
        darkDeuteranopiaValue: "#fe9572",
    },
    "danger-icon-strong": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "danger-icon-foreground": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "danger-border": {
        defaultValue: "#f1a2aa",
        darkValue: "#b4304c",
        deuteranopiaValue: "#cb4e23",
        darkDeuteranopiaValue: "#df5627",
    },
    "danger-border-hover": {
        defaultValue: "#e96c7e",
        darkValue: "#d43d5d",
        deuteranopiaValue: "#cb4e23",
        darkDeuteranopiaValue: "#df5627",
    },
    "danger-border-active": {
        defaultValue: "#e96c7e",
        darkValue: "#d43d5d",
        deuteranopiaValue: "#cb4e23",
        darkDeuteranopiaValue: "#df5627",
    },
    "danger-background": {
        defaultValue: "#ffeff0",
        darkValue: "#432226",
        deuteranopiaValue: "#ffe5dc",
        darkDeuteranopiaValue: "#4a1c0d",
    },
    "danger-background-hover": {
        defaultValue: "#ffe4e6",
        darkValue: "#611827",
        deuteranopiaValue: "#FFDACD",
        darkDeuteranopiaValue: "#55200F",
    },
    "danger-background-active": {
        defaultValue: "#fac7cb",
        darkValue: "#7d1d32",
        deuteranopiaValue: "#FE9F7F",
        darkDeuteranopiaValue: "#843217",
    },
    "danger-background-strong": {
        defaultValue: "#d43d5d",
        darkValue: "#d43d5d",
    },
    "danger-background-strong-hover": {
        defaultValue: "#b4304c",
        darkValue: "#b4304c",
    },
    "danger-background-strong-active": {
        defaultValue: "#981f3c",
        darkValue: "#981f3c",
    },
    "drop-target-background": {
        defaultValue: "rgba(255, 255, 255, 0.95)",
        darkValue: "rgba(29, 31, 33, 0.95)",
        flags: {
            maroon: {
                darkValue: "rgba(39, 27, 33, 0.95)",
            },
        },
    },
    "beta-text": {
        defaultValue: "#6159a2",
        darkValue: "#a5a0ed",
    },
    "beta-text-hover": {
        defaultValue: "#4e4886",
        darkValue: "#b2aef2",
    },
    "beta-text-weak-deprecated": {
        defaultValue: "#a5a0ed",
        darkValue: "#a5a0ed",
    },
    "beta-text-strong": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "beta-icon": {
        defaultValue: "#857bdd",
        darkValue: "#a5a0ed",
    },
    "beta-icon-hover": {
        defaultValue: "#7d71d3",
        darkValue: "#b2aef2",
    },
    "beta-icon-strong": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "beta-icon-foreground": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "beta-background": {
        defaultValue: "#f4f4fe",
        darkValue: "#323051",
    },
    "beta-background-hover": {
        defaultValue: "#e8e8fb",
        darkValue: "#413c6c",
    },
    "beta-background-active": {
        defaultValue: "#dfdef9",
        darkValue: "#4e4886",
    },
    "beta-background-strong": {
        defaultValue: "#756bc4",
        darkValue: "#756bc4",
    },
    "beta-background-strong-hover": {
        defaultValue: "#6159a2",
        darkValue: "#6159a2",
    },
    "beta-background-strong-active": {
        defaultValue: "#6159a2",
        darkValue: "#6159a2",
    },
    "beta-border": {
        defaultValue: "#9187eb",
        darkValue: "#756bc4",
    },
    "beta-border-hover": {
        defaultValue: "#756bc4",
        darkValue: "#a5a0ed",
    },
    "beta-border-active": {
        defaultValue: "#756bc4",
        darkValue: "#a5a0ed",
    },
    "primary-text": {
        defaultValue: "#335fb5",
        darkValue: "#789fe8",
    },
    "primary-text-hover": {
        defaultValue: "#294e96",
        darkValue: "#5987dd",
    },
    "primary-text-strong": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "primary-icon": {
        defaultValue: "#335fb5",
        darkValue: "#4273d1",
    },
    "primary-icon-strong": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "primary-icon-foreground": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "primary-border": {
        defaultValue: "#335fb5",
        darkValue: "#4273d1",
    },
    "primary-background-strong": {
        defaultValue: "#4273d1",
        darkValue: "#4273d1",
    },
    "primary-background-strong-hover": {
        defaultValue: "#335fb5",
        darkValue: "#335fb5",
    },
    "primary-background-strong-active": {
        defaultValue: "#335fb5",
        darkValue: "#335fb5",
    },
    "on-hold-text": {
        defaultValue: "#335fb5",
        darkValue: "#789fe8",
    },
    "on-hold-text-hover": {
        defaultValue: "#294e96",
        darkValue: "#5987dd",
    },
    "on-hold-text-strong": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "on-hold-icon": {
        defaultValue: "#335fb5",
        darkValue: "#4273d1",
    },
    "on-hold-icon-strong": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "on-hold-icon-foreground": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "on-hold-border": {
        defaultValue: "#335fb5",
        darkValue: "#4273d1",
    },
    "on-hold-background-strong": {
        defaultValue: "#4273d1",
        darkValue: "#4273d1",
    },
    "on-hold-background-strong-hover": {
        defaultValue: "#335fb5",
        darkValue: "#335fb5",
    },
    "on-hold-background-strong-active": {
        defaultValue: "#335fb5",
        darkValue: "#335fb5",
    },
    "logo-icon": {
        defaultValue: "#ff584a",
        darkValue: "#ff584a",
    },
    "logo-icon-strong": {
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
    "logo-background-weak": {
        defaultValue: "#ffeaec",
        darkValue: "#ffeaec",
    },
    "logo-background-strong": {
        defaultValue: "#ff584a",
        darkValue: "#ff584a",
    },
    "logo-background-strong-hover": {
        defaultValue: "#f13b27",
        darkValue: "#f13b27",
    },
    "logo-background-strong-active": {
        defaultValue: "#e52e19",
        darkValue: "#e52e19",
    },
};
export type ColorTokenInjectorTokenName = "text" | "text-foreground" | "text-disabled" | "text-weak" | "text-weak-hover" | "icon" | "icon-foreground" | "icon-hover" | "icon-active" | "icon-disabled" | "icon-strong" | "border" | "border-hover" | "border-active" | "border-strong" | "background-weak" | "background-weak-hover-deprecated" | "background-medium" | "background-hover" | "background-active" | "background-strong" | "shadow-small" | "shadow-medium" | "shadow-large" | "selected-text" | "selected-text-hover" | "selected-text-disabled" | "selected-text-strong" | "selected-icon" | "selected-icon-disabled" | "selected-icon-strong" | "selected-icon-foreground" | "selected-border" | "selected-border-hover" | "selected-border-disabled" | "selected-border-active" | "selected-background" | "selected-background-hover" | "selected-background-disabled" | "selected-background-active" | "selected-background-strong" | "selected-background-strong-hover" | "selected-background-strong-active" | "success-text" | "success-text-hover" | "success-text-strong" | "success-icon" | "success-icon-hover" | "success-icon-strong" | "success-icon-foreground" | "success-border" | "success-border-hover" | "success-border-active" | "success-background" | "success-background-hover" | "success-background-active" | "success-background-strong" | "success-background-strong-hover" | "success-background-strong-active" | "warning-text" | "warning-text-hover" | "warning-text-strong" | "warning-icon" | "warning-icon-hover" | "warning-icon-strong" | "warning-icon-foreground" | "warning-border" | "warning-border-hover" | "warning-background" | "warning-background-hover" | "warning-background-active" | "warning-background-strong" | "warning-background-strong-hover" | "warning-background-strong-active" | "danger-text" | "danger-text-hover" | "danger-text-strong" | "danger-icon" | "danger-icon-hover" | "danger-icon-strong" | "danger-icon-foreground" | "danger-border" | "danger-border-hover" | "danger-border-active" | "danger-background" | "danger-background-hover" | "danger-background-active" | "danger-background-strong" | "danger-background-strong-hover" | "danger-background-strong-active" | "drop-target-background" | "beta-text" | "beta-text-hover" | "beta-text-weak-deprecated" | "beta-text-strong" | "beta-icon" | "beta-icon-hover" | "beta-icon-strong" | "beta-icon-foreground" | "beta-background" | "beta-background-hover" | "beta-background-active" | "beta-background-strong" | "beta-background-strong-hover" | "beta-background-strong-active" | "beta-border" | "beta-border-hover" | "beta-border-active" | "primary-text" | "primary-text-hover" | "primary-text-strong" | "primary-icon" | "primary-icon-strong" | "primary-icon-foreground" | "primary-border" | "primary-background-strong" | "primary-background-strong-hover" | "primary-background-strong-active" | "on-hold-text" | "on-hold-text-hover" | "on-hold-text-strong" | "on-hold-icon" | "on-hold-icon-strong" | "on-hold-icon-foreground" | "on-hold-border" | "on-hold-background-strong" | "on-hold-background-strong-hover" | "on-hold-background-strong-active" | "logo-icon" | "logo-icon-strong" | "logo-background-weak" | "logo-background-strong" | "logo-background-strong-hover" | "logo-background-strong-active";
export interface ColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<ColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const ColorTokenInjector: React.FC<ColorTokenInjectorProps> = ({ render, services }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
ColorTokenInjector.displayName = "ColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<ColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<ColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<ColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<ColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<ColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: ColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: ColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
