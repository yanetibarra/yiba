import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type AvatarCustomizationColor, allAvatarColors, } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { allAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { CircleTextAvatarPrimaryPresentation, type CircleTextAvatarPrimaryPresentationOptions, } from "asana/web/ui/avatar/presentation/circle_text_avatar_primary_presentation";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "CircleTextAvatarPrimaryPresentation",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), () => {
    const text = "Jane Doe";
    const ExampleComponent: React.FC<Partial<CircleTextAvatarPrimaryPresentationOptions>> = ({ color = "pink", size = "sizing-36", ...props }) => {
        return (<CircleTextAvatarPrimaryPresentation color={color} text={text} size={size} {...props}/>);
    };
    suite("sizes", () => {
        allAvatarSizes.forEach(size => {
            example(size, () => <ExampleComponent size={size}/>);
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
