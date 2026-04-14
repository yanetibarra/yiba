import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { sampleIconDefs } from "asana/web/ui/avatar/examples/squircle_icon_avatar_secondary_presentation_examples";
import { type AvatarCustomizationColor, allAvatarColors, } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { allIconAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { SecondarySquircleIconAvatar, type SecondarySquircleIconAvatarProps, } from "asana/web/ui/avatar/secondary_squircle_icon_avatar";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "SecondarySquircleIconAvatar",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), t => {
    const ExampleComponent: React.FC<Partial<SecondarySquircleIconAvatarProps>> = ({ color = "indigo", size = "sizing-28", ...props }) => {
        return (<SecondarySquircleIconAvatar color={color} size={size} iconDefs={sampleIconDefs} {...props}/>);
    };
    suite("sizes", () => {
        allIconAvatarSizes.forEach(size => {
            example(size, () => <ExampleComponent size={size}/>);
        });
    });
    suite("colors", () => {
        allAvatarColors.forEach((color: AvatarCustomizationColor) => {
            example(color, () => <ExampleComponent color={color}/>);
        });
    });
    suite("navigation style", () => {
        allIconAvatarSizes.forEach(size => {
            example(`navigation style ${size}`, () => (<ExampleComponent size={size} isNavigation/>));
        });
    });
});
