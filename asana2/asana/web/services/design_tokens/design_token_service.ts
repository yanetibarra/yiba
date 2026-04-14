import type * as ColorHelpers from "asana/web/ui/colors/color_helpers";
export interface DesignTokenService {
    getColorFriendlyModeOrDefault: () => ColorHelpers.ColorFriendlyMode;
}
export type { DesignTokenService as default };
