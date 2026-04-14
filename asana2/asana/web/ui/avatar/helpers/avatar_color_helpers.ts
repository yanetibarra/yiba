import type LocalizationService from "asana/web/services/localization/localization_service";
import { type CustomizationColor, type ColorStyles, colorStyles, styleNameForColor, humanReadableNameForColor, } from "asana/web/ui/colors/color_helpers";
import type { Sentiment } from "asana/web/ui/colors/sentiment_helpers";
import type ErrorNotificationService from "luna/web/error_reporting/error_notification_service";
export type AvatarCustomizationColor = CustomizationColor;
export const allAvatarColors: AvatarCustomizationColor[] = [
    "none",
    "red",
    "orange",
    "yellow-orange",
    "yellow",
    "yellow-green",
    "green",
    "blue-green",
    "aqua",
    "blue",
    "indigo",
    "purple",
    "magenta",
    "pink",
    "hot-pink",
    "cool-gray",
];
export const AvatarCustomizationColorStyles: ColorStyles = colorStyles;
export const styleNameForAvatarCustomizationColor: (color: AvatarCustomizationColor) => string = styleNameForColor;
export const humanReadableNameForAvatarCustomizationColor: (color: AvatarCustomizationColor, localizationService: LocalizationService, errorNotificationService: ErrorNotificationService) => string = humanReadableNameForColor;
export type BorderSentiment = Extract<Sentiment, "warning">;
