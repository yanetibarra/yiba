import type LocalizationService from "asana/web/services/localization/localization_service";
import * as ColorTokenInterfaces from "asana/web/ui/scss/tokens/interfaces/color_token_interfaces";
import type ErrorNotificationService from "luna/web/error_reporting/error_notification_service";
import { hash } from "luna/web/tsutil/hash";
import * as Maybe from "luna/web/tsutil/maybe";
import { insecureMulberry32 } from "luna/web/tsutil/random";
export type CustomizationColor = "none" | "red" | "orange" | "yellow-orange" | "yellow" | "yellow-green" | "green" | "blue-green" | "aqua" | "blue" | "indigo" | "purple" | "magenta" | "hot-pink" | "pink" | "cool-gray";
export const isValidCustomizationColor = (color: string): color is CustomizationColor => {
    return Object.values(colorStyles).includes(color as CustomizationColor);
};
export type ColorScheme = {
    standardName: string;
    color: CustomizationColor;
};
export type ColorStyles = {
    readonly None: "none";
    readonly Red: "red";
    readonly Orange: "orange";
    readonly YellowOrange: "yellow-orange";
    readonly Yellow: "yellow";
    readonly YellowGreen: "yellow-green";
    readonly Green: "green";
    readonly BlueGreen: "blue-green";
    readonly Aqua: "aqua";
    readonly Blue: "blue";
    readonly Indigo: "indigo";
    readonly Purple: "purple";
    readonly Magenta: "magenta";
    readonly HotPink: "hot-pink";
    readonly Pink: "pink";
    readonly CoolGray: "cool-gray";
};
export const colorStyles: ColorStyles = {
    None: "none",
    Red: "red",
    Orange: "orange",
    YellowOrange: "yellow-orange",
    Yellow: "yellow",
    YellowGreen: "yellow-green",
    Green: "green",
    BlueGreen: "blue-green",
    Aqua: "aqua",
    Blue: "blue",
    Indigo: "indigo",
    Purple: "purple",
    Magenta: "magenta",
    HotPink: "hot-pink",
    Pink: "pink",
    CoolGray: "cool-gray",
} as const satisfies Record<string, CustomizationColor>;
const POSSIBLE_INITIAL_COLORS: CustomizationColor[] = [
    "blue",
    "indigo",
    "purple",
    "hot-pink",
    "magenta",
];
export function getRandomInitialColor(): CustomizationColor {
    return POSSIBLE_INITIAL_COLORS[Math.floor(Math.random() * POSSIBLE_INITIAL_COLORS.length)]!;
}
export function getRandomCustomizationColorFromSeed(seed: string): CustomizationColor {
    const rand = insecureMulberry32(hash(seed));
    const colorValues = Object.values(colorStyles);
    const index = Math.floor(rand() * colorValues.length);
    return index < colorValues.length ? colorValues[index] : colorStyles.None;
}
export function styleNameForColor(color: CustomizationColor): string {
    switch (color) {
        case "none":
            return "None";
        case "red":
            return "Red";
        case "orange":
            return "Orange";
        case "yellow-orange":
            return "YellowOrange";
        case "yellow":
            return "Yellow";
        case "yellow-green":
            return "YellowGreen";
        case "green":
            return "Green";
        case "blue-green":
            return "BlueGreen";
        case "aqua":
            return "Aqua";
        case "blue":
            return "Blue";
        case "indigo":
            return "Indigo";
        case "purple":
            return "Purple";
        case "magenta":
            return "Magenta";
        case "hot-pink":
            return "HotPink";
        case "pink":
            return "Pink";
        case "cool-gray":
            return "CoolGray";
        default:
            return "None";
    }
}
export function humanReadableNameForColor(color: CustomizationColor, localizationService: LocalizationService, errorNotificationService: ErrorNotificationService): string {
    const { tx } = localizationService;
    switch (color) {
        case "none":
            return tx("none [color]");
        case "red":
            return tx("red [color]");
        case "orange":
            return tx("orange [color]");
        case "yellow-orange":
            return tx("yellow-orange [color]");
        case "yellow":
            return tx("yellow [color]");
        case "yellow-green":
            return tx("yellow-green [color]");
        case "green":
            return tx("green [color]");
        case "blue-green":
            return tx("blue-green [color]");
        case "aqua":
            return tx("aqua [color]");
        case "blue":
            return tx("blue [color]");
        case "indigo":
            return tx("indigo [color]");
        case "purple":
            return tx("purple [color]");
        case "magenta":
            return tx("magenta [color]");
        case "hot-pink":
            return tx("hot pink [color]");
        case "pink":
            return tx("pink [color]");
        case "cool-gray":
            return tx("cool gray [color]");
        default:
            errorNotificationService.recordWarning("Unknown color in ColorHelpers.humanReadableNameForColor", { extraMessages: [`Color: ${color}`] });
            return color;
    }
}
export type ColorFriendlyMode = ColorTokenInterfaces.ColorFriendlyMode;
export const colorModes: {
    None: ColorTokenInterfaces.ColorFriendlyMode;
    Deuteranopia: ColorTokenInterfaces.ColorFriendlyMode;
} = ColorTokenInterfaces.colorModes;
export type ColorAccentProps = {
    colorAccent: CustomizationColor;
    colorFriendlyMode?: ColorFriendlyMode;
};
function splitHexString(hexString: string): string[] {
    hexString = hexString.replace("#", "");
    if (hexString.length === 3 || hexString.length === 6) {
        const regExp = /^([a-f0-9]{1,2})([a-f0-9]{1,2})([a-f0-9]{1,2})$/i;
        const parse = hexString.match(regExp)?.map(hex => (hex.length === 1 ? hex + hex : hex));
        if (Maybe.isSome(parse)) {
            parse.shift();
            return parse;
        }
    }
    throw new Error("Could not parse hex string");
}
export function hexToRgb(colorString: string): {
    r: number;
    g: number;
    b: number;
    alpha: number;
} {
    const splitHex = splitHexString(colorString);
    const parsedHex = splitHex.map(hexByte => parseInt(hexByte, 16));
    return { r: parsedHex[0]!, g: parsedHex[1]!, b: parsedHex[2]!, alpha: 1 };
}
function componentToHex(c: number): string {
    const hex = c.toString(16);
    return hex.length === 1 ? "0" + hex : hex;
}
export function rgbToHex(rgbString: {
    r: number;
    g: number;
    b: number;
    alpha: number;
}): string {
    return `#${componentToHex(rgbString.r)}${componentToHex(rgbString.g)}${componentToHex(rgbString.b)}`;
}
export function isRgbString(colorString: string): boolean {
    colorString = colorString.replace(/ /g, "");
    return colorString.match(/^(rgb)?a?\(?([0-9]+\,){2,3}[0-9.]+\)?$/) !== null;
}
export function parseRgbString(colorString: string): {
    r: number;
    g: number;
    b: number;
    alpha: number;
} {
    colorString = colorString.replace(/ /g, "");
    if (isRgbString(colorString)) {
        const splitRgb = colorString.replace(/(rgb)?a?\(|\)/g, "").split(",");
        const r = parseInt(splitRgb[0]!, 10);
        const g = parseInt(splitRgb[1]!, 10);
        const b = parseInt(splitRgb[2]!, 10);
        const alpha = Maybe.isSome(splitRgb[3]) ? parseFloat(splitRgb[3]) : 1;
        return { r, g, b, alpha };
    }
    throw new Error(`Could not parse rgb string: ${colorString}`);
}
