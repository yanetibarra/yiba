import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { rocketIconDefs } from "asana/web/ui/avatar/examples/squircle_icon_avatar_primary_presentation_examples";
import { type AvatarCustomizationColor, allAvatarColors, } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { allIconAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { PrimarySquircleIconAvatar, type PrimarySquircleIconAvatarProps, } from "asana/web/ui/avatar/primary_squircle_icon_avatar";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "PrimarySquircleIconAvatar",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), t => {
    const ExampleComponent: React.FC<Partial<PrimarySquircleIconAvatarProps>> = ({ color = "orange", size = "sizing-28", ...props }) => {
        return (<PrimarySquircleIconAvatar color={color} size={size} iconDefs={rocketIconDefs({ color, services: t.services })} {...props}/>);
    };
    suite("sizes", () => {
        allIconAvatarSizes.forEach(size => {
            example(size, () => <ExampleComponent size={size} color="cool-gray"/>);
        });
    });
    suite("colors", () => {
        allAvatarColors.forEach((color: AvatarCustomizationColor) => {
            example(color, () => <ExampleComponent color={color}/>);
        });
    });
    suite("options", () => {
        example("muted", () => <ExampleComponent isMuted/>);
    });
});
