import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import type { AvatarCustomizationColor } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { allAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { SquircleTextAvatarPresentation } from "asana/web/ui/avatar/presentation/squircle_text_avatar_presentation";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "SquircleTextAvatarPresentation",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), () => {
    const text = "Jane Doe";
    const colors: AvatarCustomizationColor[] = [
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
    suite("sizes", () => {
        allAvatarSizes.map(size => {
            example(size, () => {
                return <SquircleTextAvatarPresentation color="pink" text={text} size={size}/>;
            });
        });
    });
    colors.map(color => {
        suite(`colors: ${color} with variants`, () => {
            example(`${color} - primary`, () => {
                return (<SquircleTextAvatarPresentation color={color} variant="primary" text={text} size="sizing-36"/>);
            });
            example(`${color} - primary, interactive`, () => {
                return (<SquircleTextAvatarPresentation color={color} variant="primary" text={text} size="sizing-36" tabIndex={0} isInteractive/>);
            });
            example(`${color} - primary, disabled`, () => {
                return (<SquircleTextAvatarPresentation color={color} variant="primary" text={text} size="sizing-36" isDisabled/>);
            });
            example(`${color} - secondary`, () => {
                return (<SquircleTextAvatarPresentation color={color} variant="secondary" text={text} size="sizing-36"/>);
            });
            example(`${color} - secondary, interactive`, () => {
                return (<SquircleTextAvatarPresentation color={color} variant="secondary" text={text} size="sizing-36" tabIndex={0} isInteractive/>);
            });
            example(`${color} - secondary, disabled`, () => {
                return (<SquircleTextAvatarPresentation color={color} variant="secondary" text={text} size="sizing-36" isDisabled/>);
            });
        });
    });
});
