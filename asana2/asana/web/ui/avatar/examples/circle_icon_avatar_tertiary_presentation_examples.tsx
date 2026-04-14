import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { allIconAvatarSizes, createNonPrimaryIconDefs, } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { CircleIconAvatarTertiaryPresentation, type CircleIconAvatarTertiaryPresentationProps, } from "asana/web/ui/avatar/presentation/circle_icon_avatar_tertiary_presentation";
import { AutomationIcon } from "asana/web/ui/icons/automation_icon";
import { AutomationMiniIcon } from "asana/web/ui/icons/automation_mini_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
const iconDefs = createNonPrimaryIconDefs(<AutomationMiniIcon />, <AutomationIcon />);
examplesSuite({
    name: "CircleIconAvatarTertiaryPresentation",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), t => {
    const ExampleComponent: React.FC<Partial<CircleIconAvatarTertiaryPresentationProps>> = ({ size = "sizing-28", ...props }) => {
        return (<CircleIconAvatarTertiaryPresentation size={size} iconDefs={iconDefs} {...props}/>);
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
    suite("options", () => {
        example("interactive", () => (<ExampleComponent isInteractive tabIndex={0}/>));
        example("interactive navigation", () => (<ExampleComponent isInteractive isNavigation tabIndex={0}/>));
    });
});
