import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useSolPlaygroundTuningContext } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { BodyClassNameSideEffect } from "asana/web/ui/scss/tokens/body_class_name_side_effect";
import type * as AnimationTokenInterfaces from "asana/web/ui/scss/tokens/interfaces/animation_token_interfaces";
import * as ColorTokenInterfaces from "asana/web/ui/scss/tokens/interfaces/color_token_interfaces";
import type * as SizingTokenInterfaces from "asana/web/ui/scss/tokens/interfaces/sizing_token_interfaces";
import type * as SpacingTokenInterfaces from "asana/web/ui/scss/tokens/interfaces/spacing_token_interfaces";
import type * as ZIndexTokenInterfaces from "asana/web/ui/scss/tokens/interfaces/z_index_token_interfaces";
import React, { useEffect } from "react";
export interface DesignTokenThemeSelectorsProps {
    darkModeSetting: ColorTokenInterfaces.DarkModeSetting;
    colorFriendlyModeSetting: ColorTokenInterfaces.ColorFriendlyMode;
    flags?: Partial<Record<AnimationTokenInterfaces.Flags | ColorTokenInterfaces.Flags | SpacingTokenInterfaces.Flags | SizingTokenInterfaces.Flags | ZIndexTokenInterfaces.Flags, boolean>>;
    services: UiServiceSet;
}
export const DesignTokenThemeSelectors: React.FC<DesignTokenThemeSelectorsProps> = ({ colorFriendlyModeSetting, darkModeSetting, flags, services, }) => {
    const solPlaygroundTuningContext = useSolPlaygroundTuningContext();
    const useBrandFont = solPlaygroundTuningContext?.brandFonts;
    useEffect(() => {
        if (useBrandFont) {
            const ghost = new FontFace("Ghost", "url(https://d3ki9tyy5l5ruj.cloudfront.net/obj/3e1d58af7f4956246984bdb84667ef2f296e70a2/AsanaGhost-Medium.otf)");
            const lausanne = new FontFace("Lausanne", "url(https://d3ki9tyy5l5ruj.cloudfront.net/obj/d7a135fbdfb007314d815cb6252f0ea36015d076/TWKLausanne-300.otf)");
            ghost
                .load()
                .then(loadedFace => {
                document.fonts.add(loadedFace);
            })
                .catch(() => { });
            lausanne
                .load()
                .then(loadedFace => {
                document.fonts.add(loadedFace);
            })
                .catch(() => { });
        }
    }, [useBrandFont]);
    const flagSelectors: Record<string, boolean> = React.useMemo(() => flags
        ? Object.fromEntries(Object.entries(flags)
            .filter(([key, value]) => value)
            .map(([key, value]) => [
            ColorTokenInterfaces.makeClassNameForFlag(key),
            value,
        ]))
        : {}, [flags]);
    return (<BodyClassNameSideEffect services={services} bodyClassNames={{
            [ColorTokenInterfaces.DESIGN_TOKENS_DEFAULT_NAME]: true,
            [ColorTokenInterfaces.SYSTEM_DARK_MODE_CLASS_NAME]: darkModeSetting === "systemSetting",
            [ColorTokenInterfaces.DARK_MODE_CLASS_NAME]: darkModeSetting === "dark",
            [ColorTokenInterfaces.DEUTERANOPIA_MODE_CLASS_NAME]: colorFriendlyModeSetting === ColorTokenInterfaces.colorModes.Deuteranopia,
            "TypographyPresentation--playgroundBrandFonts": !!useBrandFont,
            ...flagSelectors,
        }}/>);
};
DesignTokenThemeSelectors.displayName = "DesignTokenThemeSelectors";
