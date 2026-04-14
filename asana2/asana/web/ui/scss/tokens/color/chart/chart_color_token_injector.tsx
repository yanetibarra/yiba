import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type DesignTokenService from "asana/web/services/design_tokens/design_token_service";
import { ColorTokenInjectorInternal, type ColorTokenInjectorInternalColorTokenDefinition, _computeTokenForServerUi, _computeTokensNonReactive, } from "asana/web/ui/scss/tokens/helpers/color_token_injector_internal";
import * as Immutable from "immutable";
import React from "react";
const _tokenDefinitions: Record<ChartColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>> = {
    "chart-background-export": {
        defaultValue: "#ffffff",
        darkValue: "#ffffff",
    },
    "chart-background-benchmark-tooltip": {
        defaultValue: "#f2f3f4",
        darkValue: "#252728",
    },
    "chart-border": {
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
    "chart-border-benchmark-tooltip": {
        defaultValue: "#e0e1e3",
        darkValue: "#404244",
    },
    "chart-text": {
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
    "chart-text-export": {
        defaultValue: "#1d1f21",
        darkValue: "#1d1f21",
    },
    "chart-text-weak": {
        defaultValue: "#757677",
        darkValue: "#9ea0a2",
    },
    "chart-text-y-axis": {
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
    "chart-text-y-axis-export": {
        defaultValue: "#626364",
        darkValue: "#626364",
    },
    "chart-text-y-axis-benchmark": {
        defaultValue: "#6755ad",
        darkValue: "#a5a0ed",
    },
    "chart-text-x-axis": {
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
    "chart-text-x-axis-export": {
        defaultValue: "#1d1f21",
        darkValue: "#1d1f21",
    },
    "chart-grid-line": {
        defaultValue: "#e0e1e3",
        darkValue: "#9ea0a2",
    },
    "chart-grid-line-export": {
        defaultValue: "#e0e1e3",
        darkValue: "#e0e1e3",
    },
    "chart-zero-baseline": {
        defaultValue: "#a9abad",
        darkValue: "#f2f3f4",
    },
    "chart-zero-baseline-export": {
        defaultValue: "#a9abad",
        darkValue: "#a9abad",
    },
    "chart-benchmark": {
        defaultValue: "#9187eb",
        darkValue: "#a5a0ed",
    },
    "chart-shadow-small-benchmark-tooltip": {
        defaultValue: "rgba(109, 110, 111, 0.08)",
        darkValue: "rgba(0, 0, 0, 0.24)",
    },
    "chart-shadow-small-benchmark-line": {
        defaultValue: "rgba(109, 110, 111, 0.08)",
        darkValue: "rgba(0, 0, 0, 0.24)",
    },
    "chart-red-bar-gradient-start": {
        defaultValue: "#ff878a",
        darkValue: "#ff878a",
    },
    "chart-red-bar-gradient-end": {
        defaultValue: "#ff878a",
        darkValue: "#ff878a",
    },
    "chart-red-fill-1": {
        defaultValue: "#b82d3c",
        darkValue: "#b82d3c",
    },
    "chart-red-fill-2": {
        defaultValue: "#e04553",
        darkValue: "#e04553",
    },
    "chart-red-fill-3": {
        defaultValue: "#fb5f69",
        darkValue: "#fb5f69",
    },
    "chart-red-fill-4": {
        defaultValue: "#ff878a",
        darkValue: "#ff878a",
    },
    "chart-red-fill-5": {
        defaultValue: "#ffb1b0",
        darkValue: "#ffb1b0",
    },
    "chart-red-fill-6": {
        defaultValue: "#ffcccb",
        darkValue: "#ffcccb",
    },
    "chart-red-fill-7": {
        defaultValue: "#ffe4e3",
        darkValue: "#ffe4e3",
    },
    "chart-red-fill-8": {
        defaultValue: "#fff0f0",
        darkValue: "#fff0f0",
    },
    "chart-red-fill-core": {
        defaultValue: "#ff878a",
        darkValue: "#ff878a",
    },
    "chart-red-lollipop-connector": {
        defaultValue: "#ffb1b0",
        darkValue: "#ffb1b0",
    },
    "chart-red-lollipop-head": {
        defaultValue: "#ff878a",
        darkValue: "#ff878a",
    },
    "chart-orange-bar-gradient-start": {
        defaultValue: "#fea06a",
        darkValue: "#fea06a",
    },
    "chart-orange-bar-gradient-end": {
        defaultValue: "#fea06a",
        darkValue: "#fea06a",
    },
    "chart-orange-fill-1": {
        defaultValue: "#a04900",
        darkValue: "#a04900",
    },
    "chart-orange-fill-2": {
        defaultValue: "#cd5f00",
        darkValue: "#cd5f00",
    },
    "chart-orange-fill-3": {
        defaultValue: "#e8721c",
        darkValue: "#e8721c",
    },
    "chart-orange-fill-4": {
        defaultValue: "#f88f4f",
        darkValue: "#f88f4f",
    },
    "chart-orange-fill-5": {
        defaultValue: "#ffb68d",
        darkValue: "#ffb68d",
    },
    "chart-orange-fill-6": {
        defaultValue: "#ffcfb5",
        darkValue: "#ffcfb5",
    },
    "chart-orange-fill-7": {
        defaultValue: "#ffe5d8",
        darkValue: "#ffe5d8",
    },
    "chart-orange-fill-8": {
        defaultValue: "#fff1ea",
        darkValue: "#fff1ea",
    },
    "chart-orange-fill-core": {
        defaultValue: "#fea06a",
        darkValue: "#fea06a",
    },
    "chart-orange-lollipop-connector": {
        defaultValue: "#ffcfb5",
        darkValue: "#ffcfb5",
    },
    "chart-orange-lollipop-head": {
        defaultValue: "#fea06a",
        darkValue: "#fea06a",
    },
    "chart-yellow-orange-bar-gradient-start": {
        defaultValue: "#f7bd51",
        darkValue: "#f7bd51",
    },
    "chart-yellow-orange-bar-gradient-end": {
        defaultValue: "#f7bd51",
        darkValue: "#f7bd51",
    },
    "chart-yellow-orange-fill-1": {
        defaultValue: "#825b00",
        darkValue: "#825b00",
    },
    "chart-yellow-orange-fill-2": {
        defaultValue: "#a67600",
        darkValue: "#a67600",
    },
    "chart-yellow-orange-fill-3": {
        defaultValue: "#c28b00",
        darkValue: "#c28b00",
    },
    "chart-yellow-orange-fill-4": {
        defaultValue: "#dc9e12",
        darkValue: "#dc9e12",
    },
    "chart-yellow-orange-fill-5": {
        defaultValue: "#f7bd51",
        darkValue: "#f7bd51",
    },
    "chart-yellow-orange-fill-6": {
        defaultValue: "#ffd38a",
        darkValue: "#ffd38a",
    },
    "chart-yellow-orange-fill-7": {
        defaultValue: "#fee7c2",
        darkValue: "#fee7c2",
    },
    "chart-yellow-orange-fill-8": {
        defaultValue: "#fff2de",
        darkValue: "#fff2de",
    },
    "chart-yellow-orange-fill-core": {
        defaultValue: "#f7bd51",
        darkValue: "#f7bd51",
    },
    "chart-yellow-orange-lollipop-connector": {
        defaultValue: "#fee7c2",
        darkValue: "#fee7c2",
    },
    "chart-yellow-orange-lollipop-head": {
        defaultValue: "#f7bd51",
        darkValue: "#f7bd51",
    },
    "chart-yellow-bar-gradient-start": {
        defaultValue: "#f6d861",
        darkValue: "#f6d861",
    },
    "chart-yellow-bar-gradient-end": {
        defaultValue: "#f6d861",
        darkValue: "#f6d861",
    },
    "chart-yellow-fill-1": {
        defaultValue: "#746000",
        darkValue: "#746000",
    },
    "chart-yellow-fill-2": {
        defaultValue: "#957d00",
        darkValue: "#957d00",
    },
    "chart-yellow-fill-3": {
        defaultValue: "#ae9200",
        darkValue: "#ae9200",
    },
    "chart-yellow-fill-4": {
        defaultValue: "#c9a800",
        darkValue: "#c9a800",
    },
    "chart-yellow-fill-5": {
        defaultValue: "#e7c42b",
        darkValue: "#e7c42b",
    },
    "chart-yellow-fill-6": {
        defaultValue: "#f6d861",
        darkValue: "#f6d861",
    },
    "chart-yellow-fill-7": {
        defaultValue: "#f7eab9",
        darkValue: "#f7eab9",
    },
    "chart-yellow-fill-8": {
        defaultValue: "#faf4de",
        darkValue: "#faf4de",
    },
    "chart-yellow-fill-core": {
        defaultValue: "#f6d861",
        darkValue: "#f6d861",
    },
    "chart-yellow-lollipop-connector": {
        defaultValue: "#faf4de",
        darkValue: "#faf4de",
    },
    "chart-yellow-lollipop-head": {
        defaultValue: "#f6d861",
        darkValue: "#f6d861",
    },
    "chart-yellow-green-bar-gradient-start": {
        defaultValue: "#c3e684",
        darkValue: "#c3e684",
    },
    "chart-yellow-green-bar-gradient-end": {
        defaultValue: "#c3e684",
        darkValue: "#c3e684",
    },
    "chart-yellow-green-fill-1": {
        defaultValue: "#526a1b",
        darkValue: "#526a1b",
    },
    "chart-yellow-green-fill-2": {
        defaultValue: "#6a8824",
        darkValue: "#6a8824",
    },
    "chart-yellow-green-fill-3": {
        defaultValue: "#7ea02e",
        darkValue: "#7ea02e",
    },
    "chart-yellow-green-fill-4": {
        defaultValue: "#92b742",
        darkValue: "#92b742",
    },
    "chart-yellow-green-fill-5": {
        defaultValue: "#aed268",
        darkValue: "#aed268",
    },
    "chart-yellow-green-fill-6": {
        defaultValue: "#c3e684",
        darkValue: "#c3e684",
    },
    "chart-yellow-green-fill-7": {
        defaultValue: "#dff0c5",
        darkValue: "#dff0c5",
    },
    "chart-yellow-green-fill-8": {
        defaultValue: "#eef7e1",
        darkValue: "#eef7e1",
    },
    "chart-yellow-green-fill-core": {
        defaultValue: "#c3e684",
        darkValue: "#c3e684",
    },
    "chart-yellow-green-lollipop-connector": {
        defaultValue: "#eef7e1",
        darkValue: "#eef7e1",
    },
    "chart-yellow-green-lollipop-head": {
        defaultValue: "#c3e684",
        darkValue: "#c3e684",
    },
    "chart-green-bar-gradient-start": {
        defaultValue: "#85d7a2",
        darkValue: "#85d7a2",
    },
    "chart-green-bar-gradient-end": {
        defaultValue: "#85d7a2",
        darkValue: "#85d7a2",
    },
    "chart-green-fill-1": {
        defaultValue: "#1b7043",
        darkValue: "#1b7043",
    },
    "chart-green-fill-2": {
        defaultValue: "#1b9155",
        darkValue: "#1b9155",
    },
    "chart-green-fill-3": {
        defaultValue: "#3ba86b",
        darkValue: "#3ba86b",
    },
    "chart-green-fill-4": {
        defaultValue: "#5ebd83",
        darkValue: "#5ebd83",
    },
    "chart-green-fill-5": {
        defaultValue: "#85d7a2",
        darkValue: "#85d7a2",
    },
    "chart-green-fill-6": {
        defaultValue: "#aae8be",
        darkValue: "#aae8be",
    },
    "chart-green-fill-7": {
        defaultValue: "#d2f2dc",
        darkValue: "#d2f2dc",
    },
    "chart-green-fill-8": {
        defaultValue: "#e7f8ec",
        darkValue: "#e7f8ec",
    },
    "chart-green-fill-core": {
        defaultValue: "#85d7a2",
        darkValue: "#85d7a2",
    },
    "chart-green-lollipop-connector": {
        defaultValue: "#d2f2dc",
        darkValue: "#d2f2dc",
    },
    "chart-green-lollipop-head": {
        defaultValue: "#85d7a2",
        darkValue: "#85d7a2",
    },
    "chart-blue-green-bar-gradient-start": {
        defaultValue: "#77d3e9",
        darkValue: "#77d3e9",
    },
    "chart-blue-green-bar-gradient-end": {
        defaultValue: "#77d3e9",
        darkValue: "#77d3e9",
    },
    "chart-blue-green-fill-1": {
        defaultValue: "#006c7f",
        darkValue: "#006c7f",
    },
    "chart-blue-green-fill-2": {
        defaultValue: "#008ba2",
        darkValue: "#008ba2",
    },
    "chart-blue-green-fill-3": {
        defaultValue: "#1fa1ba",
        darkValue: "#1fa1ba",
    },
    "chart-blue-green-fill-4": {
        defaultValue: "#4ab8d1",
        darkValue: "#4ab8d1",
    },
    "chart-blue-green-fill-5": {
        defaultValue: "#77d3e9",
        darkValue: "#77d3e9",
    },
    "chart-blue-green-fill-6": {
        defaultValue: "#a7e3f3",
        darkValue: "#a7e3f3",
    },
    "chart-blue-green-fill-7": {
        defaultValue: "#d0eff8",
        darkValue: "#d0eff8",
    },
    "chart-blue-green-fill-8": {
        defaultValue: "#e5f7fc",
        darkValue: "#e5f7fc",
    },
    "chart-blue-green-fill-core": {
        defaultValue: "#77d3e9",
        darkValue: "#77d3e9",
    },
    "chart-blue-green-lollipop-connector": {
        defaultValue: "#d0eff8",
        darkValue: "#d0eff8",
    },
    "chart-blue-green-lollipop-head": {
        defaultValue: "#77d3e9",
        darkValue: "#77d3e9",
    },
    "chart-aqua-bar-gradient-start": {
        defaultValue: "#a1e7dd",
        darkValue: "#a1e7dd",
    },
    "chart-aqua-bar-gradient-end": {
        defaultValue: "#a1e7dd",
        darkValue: "#a1e7dd",
    },
    "chart-aqua-fill-1": {
        defaultValue: "#006e65",
        darkValue: "#006e65",
    },
    "chart-aqua-fill-2": {
        defaultValue: "#008e82",
        darkValue: "#008e82",
    },
    "chart-aqua-fill-3": {
        defaultValue: "#24a699",
        darkValue: "#24a699",
    },
    "chart-aqua-fill-4": {
        defaultValue: "#3fbcaf",
        darkValue: "#3fbcaf",
    },
    "chart-aqua-fill-5": {
        defaultValue: "#74d7ca",
        darkValue: "#74d7ca",
    },
    "chart-aqua-fill-6": {
        defaultValue: "#a1e7dd",
        darkValue: "#a1e7dd",
    },
    "chart-aqua-fill-7": {
        defaultValue: "#ccf2ec",
        darkValue: "#ccf2ec",
    },
    "chart-aqua-fill-8": {
        defaultValue: "#e1f9f5",
        darkValue: "#e1f9f5",
    },
    "chart-aqua-fill-core": {
        defaultValue: "#a1e7dd",
        darkValue: "#a1e7dd",
    },
    "chart-aqua-lollipop-connector": {
        defaultValue: "#ccf2ec",
        darkValue: "#ccf2ec",
    },
    "chart-aqua-lollipop-head": {
        defaultValue: "#a1e7dd",
        darkValue: "#a1e7dd",
    },
    "chart-blue-bar-gradient-start": {
        defaultValue: "#79abff",
        darkValue: "#79abff",
    },
    "chart-blue-bar-gradient-end": {
        defaultValue: "#79abff",
        darkValue: "#79abff",
    },
    "chart-blue-fill-1": {
        defaultValue: "#3862a7",
        darkValue: "#3862a7",
    },
    "chart-blue-fill-2": {
        defaultValue: "#4a7dd1",
        darkValue: "#4a7dd1",
    },
    "chart-blue-fill-3": {
        defaultValue: "#6194ea",
        darkValue: "#6194ea",
    },
    "chart-blue-fill-4": {
        defaultValue: "#79abff",
        darkValue: "#79abff",
    },
    "chart-blue-fill-5": {
        defaultValue: "#a5c7ff",
        darkValue: "#a5c7ff",
    },
    "chart-blue-fill-6": {
        defaultValue: "#c5dbff",
        darkValue: "#c5dbff",
    },
    "chart-blue-fill-7": {
        defaultValue: "#dfebff",
        darkValue: "#dfebff",
    },
    "chart-blue-fill-8": {
        defaultValue: "#edf4ff",
        darkValue: "#edf4ff",
    },
    "chart-blue-fill-9": {
        defaultValue: "#2f5088",
        darkValue: "#2f5088",
    },
    "chart-blue-fill-10": {
        defaultValue: "#1a335c",
        darkValue: "#1a335c",
    },
    "chart-blue-fill-core": {
        defaultValue: "#79abff",
        darkValue: "#79abff",
    },
    "chart-blue-lollipop-connector": {
        defaultValue: "#c5dbff",
        darkValue: "#c5dbff",
    },
    "chart-blue-lollipop-head": {
        defaultValue: "#79abff",
        darkValue: "#79abff",
    },
    "chart-indigo-bar-gradient-start": {
        defaultValue: "#b8acff",
        darkValue: "#b8acff",
    },
    "chart-indigo-bar-gradient-end": {
        defaultValue: "#b8acff",
        darkValue: "#b8acff",
    },
    "chart-indigo-fill-1": {
        defaultValue: "#6755ad",
        darkValue: "#6755ad",
    },
    "chart-indigo-fill-2": {
        defaultValue: "#836dd7",
        darkValue: "#836dd7",
    },
    "chart-indigo-fill-3": {
        defaultValue: "#9885f1",
        darkValue: "#9885f1",
    },
    "chart-indigo-fill-4": {
        defaultValue: "#ad9eff",
        darkValue: "#ad9eff",
    },
    "chart-indigo-fill-5": {
        defaultValue: "#c6beff",
        darkValue: "#c6beff",
    },
    "chart-indigo-fill-6": {
        defaultValue: "#dad5ff",
        darkValue: "#dad5ff",
    },
    "chart-indigo-fill-7": {
        defaultValue: "#eae8ff",
        darkValue: "#eae8ff",
    },
    "chart-indigo-fill-8": {
        defaultValue: "#f4f2ff",
        darkValue: "#f4f2ff",
    },
    "chart-indigo-fill-core": {
        defaultValue: "#b8acff",
        darkValue: "#b8acff",
    },
    "chart-indigo-lollipop-connector": {
        defaultValue: "#dad5ff",
        darkValue: "#dad5ff",
    },
    "chart-indigo-lollipop-head": {
        defaultValue: "#b8acff",
        darkValue: "#b8acff",
    },
    "chart-purple-bar-gradient-start": {
        defaultValue: "#e39ef2",
        darkValue: "#e39ef2",
    },
    "chart-purple-bar-gradient-end": {
        defaultValue: "#e39ef2",
        darkValue: "#e39ef2",
    },
    "chart-purple-fill-1": {
        defaultValue: "#8c459c",
        darkValue: "#8c459c",
    },
    "chart-purple-fill-2": {
        defaultValue: "#b05dc3",
        darkValue: "#b05dc3",
    },
    "chart-purple-fill-3": {
        defaultValue: "#c773da",
        darkValue: "#c773da",
    },
    "chart-purple-fill-4": {
        defaultValue: "#d98eea",
        darkValue: "#d98eea",
    },
    "chart-purple-fill-5": {
        defaultValue: "#ecb2fa",
        darkValue: "#ecb2fa",
    },
    "chart-purple-fill-6": {
        defaultValue: "#f5ccfe",
        darkValue: "#f5ccfe",
    },
    "chart-purple-fill-7": {
        defaultValue: "#f8e3fd",
        darkValue: "#f8e3fd",
    },
    "chart-purple-fill-8": {
        defaultValue: "#fcf0ff",
        darkValue: "#fcf0ff",
    },
    "chart-purple-fill-core": {
        defaultValue: "#e39ef2",
        darkValue: "#e39ef2",
    },
    "chart-purple-lollipop-connector": {
        defaultValue: "#f5ccfe",
        darkValue: "#f5ccfe",
    },
    "chart-purple-lollipop-head": {
        defaultValue: "#e39ef2",
        darkValue: "#e39ef2",
    },
    "chart-magenta-bar-gradient-start": {
        defaultValue: "#faaee9",
        darkValue: "#faaee9",
    },
    "chart-magenta-bar-gradient-end": {
        defaultValue: "#faaee9",
        darkValue: "#faaee9",
    },
    "chart-magenta-fill-1": {
        defaultValue: "#9d3c8c",
        darkValue: "#9d3c8c",
    },
    "chart-magenta-fill-2": {
        defaultValue: "#c352af",
        darkValue: "#c352af",
    },
    "chart-magenta-fill-3": {
        defaultValue: "#dd6ac7",
        darkValue: "#dd6ac7",
    },
    "chart-magenta-fill-4": {
        defaultValue: "#ee87d9",
        darkValue: "#ee87d9",
    },
    "chart-magenta-fill-5": {
        defaultValue: "#faaee9",
        darkValue: "#faaee9",
    },
    "chart-magenta-fill-6": {
        defaultValue: "#ffc9f2",
        darkValue: "#ffc9f2",
    },
    "chart-magenta-fill-7": {
        defaultValue: "#fee2f7",
        darkValue: "#fee2f7",
    },
    "chart-magenta-fill-8": {
        defaultValue: "#ffeffb",
        darkValue: "#ffeffb",
    },
    "chart-magenta-fill-core": {
        defaultValue: "#faaee9",
        darkValue: "#faaee9",
    },
    "chart-magenta-lollipop-connector": {
        defaultValue: "#ffc9f2",
        darkValue: "#ffc9f2",
    },
    "chart-magenta-lollipop-head": {
        defaultValue: "#faaee9",
        darkValue: "#faaee9",
    },
    "chart-hot-pink-bar-gradient-start": {
        defaultValue: "#ff95c9",
        darkValue: "#ff95c9",
    },
    "chart-hot-pink-bar-gradient-end": {
        defaultValue: "#ff95c9",
        darkValue: "#ff95c9",
    },
    "chart-hot-pink-fill-1": {
        defaultValue: "#aa3576",
        darkValue: "#aa3576",
    },
    "chart-hot-pink-fill-2": {
        defaultValue: "#d14e95",
        darkValue: "#d14e95",
    },
    "chart-hot-pink-fill-3": {
        defaultValue: "#ea65aa",
        darkValue: "#ea65aa",
    },
    "chart-hot-pink-fill-4": {
        defaultValue: "#fb83bf",
        darkValue: "#fb83bf",
    },
    "chart-hot-pink-fill-5": {
        defaultValue: "#ffaed4",
        darkValue: "#ffaed4",
    },
    "chart-hot-pink-fill-6": {
        defaultValue: "#ffcbe2",
        darkValue: "#ffcbe2",
    },
    "chart-hot-pink-fill-7": {
        defaultValue: "#ffe3ef",
        darkValue: "#ffe3ef",
    },
    "chart-hot-pink-fill-8": {
        defaultValue: "#fff0f7",
        darkValue: "#fff0f7",
    },
    "chart-hot-pink-fill-core": {
        defaultValue: "#ff95c9",
        darkValue: "#ff95c9",
    },
    "chart-hot-pink-lollipop-connector": {
        defaultValue: "#ffcbe2",
        darkValue: "#ffcbe2",
    },
    "chart-hot-pink-lollipop-head": {
        defaultValue: "#ff95c9",
        darkValue: "#ff95c9",
    },
    "chart-pink-bar-gradient-start": {
        defaultValue: "#ffafc1",
        darkValue: "#ffafc1",
    },
    "chart-pink-bar-gradient-end": {
        defaultValue: "#ffafc1",
        darkValue: "#ffafc1",
    },
    "chart-pink-fill-1": {
        defaultValue: "#b6285b",
        darkValue: "#b6285b",
    },
    "chart-pink-fill-2": {
        defaultValue: "#dd4677",
        darkValue: "#dd4677",
    },
    "chart-pink-fill-3": {
        defaultValue: "#f65d8c",
        darkValue: "#f65d8c",
    },
    "chart-pink-fill-4": {
        defaultValue: "#ff82a2",
        darkValue: "#ff82a2",
    },
    "chart-pink-fill-5": {
        defaultValue: "#ffafc1",
        darkValue: "#ffafc1",
    },
    "chart-pink-fill-6": {
        defaultValue: "#ffcdd7",
        darkValue: "#ffcdd7",
    },
    "chart-pink-fill-7": {
        defaultValue: "#ffe3e8",
        darkValue: "#ffe3e8",
    },
    "chart-pink-fill-8": {
        defaultValue: "#fff0f3",
        darkValue: "#fff0f3",
    },
    "chart-pink-fill-core": {
        defaultValue: "#ffafc1",
        darkValue: "#ffafc1",
    },
    "chart-pink-lollipop-connector": {
        defaultValue: "#ffcdd7",
        darkValue: "#ffcdd7",
    },
    "chart-pink-lollipop-head": {
        defaultValue: "#ffafc1",
        darkValue: "#ffafc1",
    },
    "chart-cool-gray-bar-gradient-start": {
        defaultValue: "#d9d9d9",
        darkValue: "#d9d9d9",
    },
    "chart-cool-gray-bar-gradient-end": {
        defaultValue: "#d9d9d9",
        darkValue: "#d9d9d9",
    },
    "chart-cool-gray-fill-1": {
        defaultValue: "#636363",
        darkValue: "#636363",
    },
    "chart-cool-gray-fill-2": {
        defaultValue: "#7f7f7f",
        darkValue: "#7f7f7f",
    },
    "chart-cool-gray-fill-3": {
        defaultValue: "#949494",
        darkValue: "#949494",
    },
    "chart-cool-gray-fill-4": {
        defaultValue: "#aaaaaa",
        darkValue: "#aaaaaa",
    },
    "chart-cool-gray-fill-5": {
        defaultValue: "#c5c5c5",
        darkValue: "#c5c5c5",
    },
    "chart-cool-gray-fill-6": {
        defaultValue: "#d9d9d9",
        darkValue: "#d9d9d9",
    },
    "chart-cool-gray-fill-7": {
        defaultValue: "#eaeaea",
        darkValue: "#eaeaea",
    },
    "chart-cool-gray-fill-8": {
        defaultValue: "#f3f3f3",
        darkValue: "#f3f3f3",
    },
    "chart-cool-gray-fill-core": {
        defaultValue: "#d9d9d9",
        darkValue: "#d9d9d9",
    },
    "chart-cool-gray-lollipop-connector": {
        defaultValue: "#eaeaea",
        darkValue: "#eaeaea",
    },
    "chart-cool-gray-lollipop-head": {
        defaultValue: "#d9d9d9",
        darkValue: "#d9d9d9",
    },
    "chart-none-bar-gradient-start": {
        defaultValue: "#c7c4c4",
        darkValue: "#c7c4c4",
    },
    "chart-none-bar-gradient-end": {
        defaultValue: "#c7c4c4",
        darkValue: "#c7c4c4",
    },
    "chart-none-fill-1": {
        defaultValue: "#706f6f",
        darkValue: "#706f6f",
    },
    "chart-none-fill-2": {
        defaultValue: "#888686",
        darkValue: "#888686",
    },
    "chart-none-fill-3": {
        defaultValue: "#9c9a9a",
        darkValue: "#9c9a9a",
    },
    "chart-none-fill-4": {
        defaultValue: "#b1aeae",
        darkValue: "#b1aeae",
    },
    "chart-none-fill-5": {
        defaultValue: "#c3c0c0",
        darkValue: "#c3c0c0",
    },
    "chart-none-fill-6": {
        defaultValue: "#d7d5d5",
        darkValue: "#d7d5d5",
    },
    "chart-none-fill-7": {
        defaultValue: "#e7e6e6",
        darkValue: "#e7e6e6",
    },
    "chart-none-fill-8": {
        defaultValue: "#f0efef",
        darkValue: "#f0efef",
    },
    "chart-none-fill-core": {
        defaultValue: "#c7c4c4",
        darkValue: "#c7c4c4",
    },
    "chart-none-lollipop-connector": {
        defaultValue: "#d7d5d5",
        darkValue: "#d7d5d5",
    },
    "chart-none-lollipop-head": {
        defaultValue: "#c7c4c4",
        darkValue: "#c7c4c4",
    },
    "chart-festival-vibes-fill-1": {
        defaultValue: "#b8acff",
        darkValue: "#b8acff",
    },
    "chart-festival-vibes-fill-2": {
        defaultValue: "#c3e684",
        darkValue: "#c3e684",
    },
    "chart-festival-vibes-fill-3": {
        defaultValue: "#ff95c9",
        darkValue: "#ff95c9",
    },
    "chart-festival-vibes-fill-4": {
        defaultValue: "#77d3e9",
        darkValue: "#77d3e9",
    },
    "chart-festival-vibes-fill-5": {
        defaultValue: "#79abff",
        darkValue: "#79abff",
    },
    "chart-festival-vibes-fill-6": {
        defaultValue: "#ffb68d",
        darkValue: "#ffb68d",
    },
    "chart-festival-vibes-fill-7": {
        defaultValue: "#d9d9d9",
        darkValue: "#d9d9d9",
    },
    "chart-festival-vibes-fill-8": {
        defaultValue: "#ff878a",
        darkValue: "#ff878a",
    },
    "chart-festival-vibes-fill-9": {
        defaultValue: "#e39ef2",
        darkValue: "#e39ef2",
    },
    "chart-festival-vibes-fill-10": {
        defaultValue: "#f6d861",
        darkValue: "#f6d861",
    },
    "chart-festival-vibes-fill-11": {
        defaultValue: "#ff95c9",
        darkValue: "#ff95c9",
    },
    "chart-festival-vibes-fill-12": {
        defaultValue: "#ccf2ec",
        darkValue: "#ccf2ec",
    },
    "chart-festival-vibes-fill-13": {
        defaultValue: "#fea06a",
        darkValue: "#fea06a",
    },
    "chart-festival-vibes-fill-14": {
        defaultValue: "#faaee9",
        darkValue: "#faaee9",
    },
    "chart-festival-vibes-fill-15": {
        defaultValue: "#949494",
        darkValue: "#949494",
    },
    "chart-festival-vibes-fill-16": {
        defaultValue: "#6fc991",
        darkValue: "#6fc991",
    },
    "chart-festival-vibes-fill-core": {
        defaultValue: "#b8acff",
        darkValue: "#b8acff",
    },
    "chart-status-on-track": {
        defaultValue: "#5da182",
        darkValue: "#5da182",
        deuteranopiaValue: "#62d26f",
        darkDeuteranopiaValue: "#50ab5b",
    },
    "chart-status-off-track": {
        defaultValue: "#e35a71",
        darkValue: "#d43d5d",
        deuteranopiaValue: "#aa411e",
        darkDeuteranopiaValue: "#fd6b39",
    },
    "chart-status-at-risk": {
        defaultValue: "#ecbd85",
        darkValue: "#ecbd85",
        deuteranopiaValue: "#d6ce38",
        darkDeuteranopiaValue: "#a29b4e",
    },
    "chart-status-on-hold": {
        defaultValue: "#335fb5",
        darkValue: "#4273d1",
    },
    "chart-status-completed": {
        defaultValue: "#c0e7d3",
        darkValue: "#124b35",
        deuteranopiaValue: "#bfedc5",
        darkDeuteranopiaValue: "#19361d",
    },
    "chart-status-achieved": {
        defaultValue: "#c0e7d3",
        darkValue: "#124b35",
        deuteranopiaValue: "#bfedc5",
        darkDeuteranopiaValue: "#19361d",
    },
    "chart-status-partial": {
        defaultValue: "#fee7c2",
        darkValue: "#825b00",
    },
    "chart-status-missed": {
        defaultValue: "#ffcccb",
        darkValue: "#b82d3c",
    },
    "chart-status-dropped": {
        defaultValue: "#757677",
        darkValue: "#9ea0a2",
    },
    "chart-status-none": {
        defaultValue: "#c7c4c4",
        darkValue: "#c7c4c4",
    },
    "chart-customization-other": {
        defaultValue: "#c4c6c8",
        darkValue: "#c4c6c8",
    },
    "chart-customization-none": {
        defaultValue: "#a9abad",
        darkValue: "#a9abad",
    },
};
export type ChartColorTokenInjectorTokenName = "chart-background-export" | "chart-background-benchmark-tooltip" | "chart-border" | "chart-border-benchmark-tooltip" | "chart-text" | "chart-text-export" | "chart-text-weak" | "chart-text-y-axis" | "chart-text-y-axis-export" | "chart-text-y-axis-benchmark" | "chart-text-x-axis" | "chart-text-x-axis-export" | "chart-grid-line" | "chart-grid-line-export" | "chart-zero-baseline" | "chart-zero-baseline-export" | "chart-benchmark" | "chart-shadow-small-benchmark-tooltip" | "chart-shadow-small-benchmark-line" | "chart-red-bar-gradient-start" | "chart-red-bar-gradient-end" | "chart-red-fill-1" | "chart-red-fill-2" | "chart-red-fill-3" | "chart-red-fill-4" | "chart-red-fill-5" | "chart-red-fill-6" | "chart-red-fill-7" | "chart-red-fill-8" | "chart-red-fill-core" | "chart-red-lollipop-connector" | "chart-red-lollipop-head" | "chart-orange-bar-gradient-start" | "chart-orange-bar-gradient-end" | "chart-orange-fill-1" | "chart-orange-fill-2" | "chart-orange-fill-3" | "chart-orange-fill-4" | "chart-orange-fill-5" | "chart-orange-fill-6" | "chart-orange-fill-7" | "chart-orange-fill-8" | "chart-orange-fill-core" | "chart-orange-lollipop-connector" | "chart-orange-lollipop-head" | "chart-yellow-orange-bar-gradient-start" | "chart-yellow-orange-bar-gradient-end" | "chart-yellow-orange-fill-1" | "chart-yellow-orange-fill-2" | "chart-yellow-orange-fill-3" | "chart-yellow-orange-fill-4" | "chart-yellow-orange-fill-5" | "chart-yellow-orange-fill-6" | "chart-yellow-orange-fill-7" | "chart-yellow-orange-fill-8" | "chart-yellow-orange-fill-core" | "chart-yellow-orange-lollipop-connector" | "chart-yellow-orange-lollipop-head" | "chart-yellow-bar-gradient-start" | "chart-yellow-bar-gradient-end" | "chart-yellow-fill-1" | "chart-yellow-fill-2" | "chart-yellow-fill-3" | "chart-yellow-fill-4" | "chart-yellow-fill-5" | "chart-yellow-fill-6" | "chart-yellow-fill-7" | "chart-yellow-fill-8" | "chart-yellow-fill-core" | "chart-yellow-lollipop-connector" | "chart-yellow-lollipop-head" | "chart-yellow-green-bar-gradient-start" | "chart-yellow-green-bar-gradient-end" | "chart-yellow-green-fill-1" | "chart-yellow-green-fill-2" | "chart-yellow-green-fill-3" | "chart-yellow-green-fill-4" | "chart-yellow-green-fill-5" | "chart-yellow-green-fill-6" | "chart-yellow-green-fill-7" | "chart-yellow-green-fill-8" | "chart-yellow-green-fill-core" | "chart-yellow-green-lollipop-connector" | "chart-yellow-green-lollipop-head" | "chart-green-bar-gradient-start" | "chart-green-bar-gradient-end" | "chart-green-fill-1" | "chart-green-fill-2" | "chart-green-fill-3" | "chart-green-fill-4" | "chart-green-fill-5" | "chart-green-fill-6" | "chart-green-fill-7" | "chart-green-fill-8" | "chart-green-fill-core" | "chart-green-lollipop-connector" | "chart-green-lollipop-head" | "chart-blue-green-bar-gradient-start" | "chart-blue-green-bar-gradient-end" | "chart-blue-green-fill-1" | "chart-blue-green-fill-2" | "chart-blue-green-fill-3" | "chart-blue-green-fill-4" | "chart-blue-green-fill-5" | "chart-blue-green-fill-6" | "chart-blue-green-fill-7" | "chart-blue-green-fill-8" | "chart-blue-green-fill-core" | "chart-blue-green-lollipop-connector" | "chart-blue-green-lollipop-head" | "chart-aqua-bar-gradient-start" | "chart-aqua-bar-gradient-end" | "chart-aqua-fill-1" | "chart-aqua-fill-2" | "chart-aqua-fill-3" | "chart-aqua-fill-4" | "chart-aqua-fill-5" | "chart-aqua-fill-6" | "chart-aqua-fill-7" | "chart-aqua-fill-8" | "chart-aqua-fill-core" | "chart-aqua-lollipop-connector" | "chart-aqua-lollipop-head" | "chart-blue-bar-gradient-start" | "chart-blue-bar-gradient-end" | "chart-blue-fill-1" | "chart-blue-fill-2" | "chart-blue-fill-3" | "chart-blue-fill-4" | "chart-blue-fill-5" | "chart-blue-fill-6" | "chart-blue-fill-7" | "chart-blue-fill-8" | "chart-blue-fill-9" | "chart-blue-fill-10" | "chart-blue-fill-core" | "chart-blue-lollipop-connector" | "chart-blue-lollipop-head" | "chart-indigo-bar-gradient-start" | "chart-indigo-bar-gradient-end" | "chart-indigo-fill-1" | "chart-indigo-fill-2" | "chart-indigo-fill-3" | "chart-indigo-fill-4" | "chart-indigo-fill-5" | "chart-indigo-fill-6" | "chart-indigo-fill-7" | "chart-indigo-fill-8" | "chart-indigo-fill-core" | "chart-indigo-lollipop-connector" | "chart-indigo-lollipop-head" | "chart-purple-bar-gradient-start" | "chart-purple-bar-gradient-end" | "chart-purple-fill-1" | "chart-purple-fill-2" | "chart-purple-fill-3" | "chart-purple-fill-4" | "chart-purple-fill-5" | "chart-purple-fill-6" | "chart-purple-fill-7" | "chart-purple-fill-8" | "chart-purple-fill-core" | "chart-purple-lollipop-connector" | "chart-purple-lollipop-head" | "chart-magenta-bar-gradient-start" | "chart-magenta-bar-gradient-end" | "chart-magenta-fill-1" | "chart-magenta-fill-2" | "chart-magenta-fill-3" | "chart-magenta-fill-4" | "chart-magenta-fill-5" | "chart-magenta-fill-6" | "chart-magenta-fill-7" | "chart-magenta-fill-8" | "chart-magenta-fill-core" | "chart-magenta-lollipop-connector" | "chart-magenta-lollipop-head" | "chart-hot-pink-bar-gradient-start" | "chart-hot-pink-bar-gradient-end" | "chart-hot-pink-fill-1" | "chart-hot-pink-fill-2" | "chart-hot-pink-fill-3" | "chart-hot-pink-fill-4" | "chart-hot-pink-fill-5" | "chart-hot-pink-fill-6" | "chart-hot-pink-fill-7" | "chart-hot-pink-fill-8" | "chart-hot-pink-fill-core" | "chart-hot-pink-lollipop-connector" | "chart-hot-pink-lollipop-head" | "chart-pink-bar-gradient-start" | "chart-pink-bar-gradient-end" | "chart-pink-fill-1" | "chart-pink-fill-2" | "chart-pink-fill-3" | "chart-pink-fill-4" | "chart-pink-fill-5" | "chart-pink-fill-6" | "chart-pink-fill-7" | "chart-pink-fill-8" | "chart-pink-fill-core" | "chart-pink-lollipop-connector" | "chart-pink-lollipop-head" | "chart-cool-gray-bar-gradient-start" | "chart-cool-gray-bar-gradient-end" | "chart-cool-gray-fill-1" | "chart-cool-gray-fill-2" | "chart-cool-gray-fill-3" | "chart-cool-gray-fill-4" | "chart-cool-gray-fill-5" | "chart-cool-gray-fill-6" | "chart-cool-gray-fill-7" | "chart-cool-gray-fill-8" | "chart-cool-gray-fill-core" | "chart-cool-gray-lollipop-connector" | "chart-cool-gray-lollipop-head" | "chart-none-bar-gradient-start" | "chart-none-bar-gradient-end" | "chart-none-fill-1" | "chart-none-fill-2" | "chart-none-fill-3" | "chart-none-fill-4" | "chart-none-fill-5" | "chart-none-fill-6" | "chart-none-fill-7" | "chart-none-fill-8" | "chart-none-fill-core" | "chart-none-lollipop-connector" | "chart-none-lollipop-head" | "chart-festival-vibes-fill-1" | "chart-festival-vibes-fill-2" | "chart-festival-vibes-fill-3" | "chart-festival-vibes-fill-4" | "chart-festival-vibes-fill-5" | "chart-festival-vibes-fill-6" | "chart-festival-vibes-fill-7" | "chart-festival-vibes-fill-8" | "chart-festival-vibes-fill-9" | "chart-festival-vibes-fill-10" | "chart-festival-vibes-fill-11" | "chart-festival-vibes-fill-12" | "chart-festival-vibes-fill-13" | "chart-festival-vibes-fill-14" | "chart-festival-vibes-fill-15" | "chart-festival-vibes-fill-16" | "chart-festival-vibes-fill-core" | "chart-status-on-track" | "chart-status-off-track" | "chart-status-at-risk" | "chart-status-on-hold" | "chart-status-completed" | "chart-status-achieved" | "chart-status-partial" | "chart-status-missed" | "chart-status-dropped" | "chart-status-none" | "chart-customization-other" | "chart-customization-none";
export interface ChartColorTokenInjectorProps {
    render: (computedTokens: Immutable.Collection<ChartColorTokenInjectorTokenName, string>) => React.ReactElement;
    services: UiServiceSet;
}
export const ChartColorTokenInjector: React.FC<ChartColorTokenInjectorProps> = ({ render, services, }) => {
    return (<ColorTokenInjectorInternal render={render} tokenDefinitions={Immutable.Map(_tokenDefinitions)} services={services}/>);
};
ChartColorTokenInjector.displayName = "ChartColorTokenInjector";
export const getComputedTokensNonReactive = function (services: UiServiceSet, darkModeSettingOverride?: "light" | "dark"): Immutable.Collection<ChartColorTokenInjectorTokenName, string> {
    return _computeTokensNonReactive<ChartColorTokenInjectorTokenName, string>({
        tokenDefinitions: Immutable.Map<ChartColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions),
        services,
        darkModeSettingOverride,
    });
};
export const getComputedTokensForServerUi = function (services: {
    designTokenService: DesignTokenService;
}): Immutable.Collection<ChartColorTokenInjectorTokenName, string> {
    const tokenDefinitions = Immutable.Map<ChartColorTokenInjectorTokenName, ColorTokenInjectorInternalColorTokenDefinition<string>>(_tokenDefinitions);
    return tokenDefinitions.map((_, tokenName: ChartColorTokenInjectorTokenName) => getComputedTokenForServerUi(tokenName, services));
};
export const getComputedTokenForServerUi = function (tokenName: ChartColorTokenInjectorTokenName, services: {
    designTokenService: DesignTokenService;
}): string {
    return _computeTokenForServerUi(tokenName, _tokenDefinitions, services);
};
