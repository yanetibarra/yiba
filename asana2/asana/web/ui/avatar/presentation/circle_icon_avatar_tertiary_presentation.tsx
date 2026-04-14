import type { IconAvatarSize, NonPrimaryIconDefs, } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { CircleAvatarThemeablePresentation, type CircleAvatarThemeablePresentationOptions, } from "asana/web/ui/avatar/presentation/circle_avatar_themeable_presentation";
import { createComponent } from "asana/web/ui/base/system";
import type { Types, TypesAs, TypesProps } from "asana/web/ui/base/types";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { cx } from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
export interface CircleIconAvatarTertiaryPresentationOptions<T extends TypesAs = "div"> extends Omit<CircleAvatarThemeablePresentationOptions<T>, "imgUrl"> {
    size: IconAvatarSize;
    iconDefs: NonPrimaryIconDefs;
    isNavigation?: boolean;
    isInteractive?: boolean;
}
export type CircleIconAvatarTertiaryPresentationProps<T extends TypesAs = "div"> = TypesProps<CircleIconAvatarTertiaryPresentationOptions<T>>;
export const CircleIconAvatarTertiaryPresentation: Types<CircleIconAvatarTertiaryPresentationOptions<"div">> = pureComponent(createComponent<CircleIconAvatarTertiaryPresentationOptions>(({ className, iconDefs, isInteractive, isNavigation, size, ...props }) => {
    const isIconOnly = size === "sizing-16";
    return (<CircleAvatarThemeablePresentation {...props} size={size} className={withHighlightSol(cx("CircleIconAvatarTertiaryPresentation", isInteractive && "CircleIconAvatarTertiaryPresentation--interactive", isNavigation
            ? "CircleIconAvatarTertiaryPresentation--navigation"
            : "CircleIconAvatarTertiaryPresentation--default", isIconOnly
            ? "CircleIconAvatarTertiaryPresentation--iconOnly"
            : "CircleIconAvatarTertiaryPresentation--withBorder", className), { type: "buildingBlock" })}>
                    {iconDefs[size]}
                </CircleAvatarThemeablePresentation>);
}));
CircleIconAvatarTertiaryPresentation.displayName = "CircleIconAvatarTertiaryPresentation";
