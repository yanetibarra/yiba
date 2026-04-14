import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type AvatarCustomizationColor, allAvatarColors, } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { allIconAvatarSizes, createNonPrimaryIconDefs, type NonPrimaryIconDefs, } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { SquircleIconAvatarSecondaryPresentation, type SquircleIconAvatarSecondaryPresentationOptions, } from "asana/web/ui/avatar/presentation/squircle_icon_avatar_secondary_presentation";
import { DashboardIcon } from "asana/web/ui/icons/dashboard_icon";
import { DashboardMiniIcon } from "asana/web/ui/icons/dashboard_mini_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
export const sampleIconDefs: NonPrimaryIconDefs = createNonPrimaryIconDefs(<DashboardMiniIcon />, <DashboardIcon />);
examplesSuite({
    name: "SquircleIconAvatarSecondaryPresentation",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), t => {
    const ExampleComponent: React.FC<Partial<SquircleIconAvatarSecondaryPresentationOptions>> = ({ color = "indigo", size = "sizing-28", ...props }) => {
        return (<SquircleIconAvatarSecondaryPresentation color={color} size={size} iconDefs={sampleIconDefs} {...props}/>);
    };
    suite("sizes", () => {
        allIconAvatarSizes.forEach(size => {
            example(size, () => <ExampleComponent size={size}/>);
        });
    });
    suite("navigation style", () => {
        allIconAvatarSizes.forEach(size => {
            example(`navigation style ${size}`, () => (<ExampleComponent size={size} isNavigation/>));
        });
    });
    suite("colors", () => {
        allAvatarColors.forEach((color: AvatarCustomizationColor) => {
            example(color, () => <ExampleComponent color={color}/>);
        });
    });
    suite("states", () => {
        example("interactive", () => <ExampleComponent isInteractive/>);
        example("disabled", () => <ExampleComponent isDisabled/>);
    });
});
