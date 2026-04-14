import type { IconAvatarSize, NonPrimaryIconDefs, } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { SquircleAvatarThemeablePresentation, type SquircleAvatarThemeablePresentationOptions, } from "asana/web/ui/avatar/presentation/squircle_avatar_themeable_presentation";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
export interface SquircleIconAvatarTertiaryPresentationOptions<T extends TypesAs = "div"> extends Omit<SquircleAvatarThemeablePresentationOptions<T>, "imgUrl"> {
    size: IconAvatarSize;
    iconDefs: NonPrimaryIconDefs;
    isNavigation?: boolean;
    isInteractive?: boolean;
}
export type SquircleIconAvatarTertiaryPresentationProps<T extends TypesAs = "div"> = TypesProps<SquircleIconAvatarTertiaryPresentationOptions<T>>;
export const SquircleIconAvatarTertiaryPresentation: Types<SquircleIconAvatarTertiaryPresentationOptions<"div">> = pureComponent(createComponent<SquircleIconAvatarTertiaryPresentationOptions>(({ className, iconDefs, isInteractive, isNavigation, size, ...props }) => {
    const isIconOnly = size === "sizing-16";
    return (<SquircleAvatarThemeablePresentation {...props} size={size} className={withHighlightSol(cx("SquircleIconAvatarTertiaryPresentation", isInteractive && "SquircleIconAvatarTertiaryPresentation--interactive", isNavigation
            ? "SquircleIconAvatarTertiaryPresentation--navigation"
            : "SquircleIconAvatarTertiaryPresentation--default", isIconOnly
            ? "SquircleIconAvatarTertiaryPresentation--iconOnly"
            : "SquircleIconAvatarTertiaryPresentation--withBorder", className), { type: "buildingBlock" })}>
                    {iconDefs[size]}
                </SquircleAvatarThemeablePresentation>);
}));
SquircleIconAvatarTertiaryPresentation.displayName = "SquircleIconAvatarTertiaryPresentation";
