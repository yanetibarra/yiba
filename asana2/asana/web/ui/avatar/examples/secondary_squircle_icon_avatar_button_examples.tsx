import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { sampleIconDefs } from "asana/web/ui/avatar/examples/squircle_icon_avatar_secondary_presentation_examples";
import { type AvatarCustomizationColor, allAvatarColors, } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { allIconAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { SecondarySquircleIconAvatarButton, type SecondarySquircleIconAvatarButtonProps, } from "asana/web/ui/avatar/secondary_squircle_icon_avatar_button";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "SecondarySquircleIconAvatarButton",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), t => {
    const ExampleComponent: React.FC<Partial<SecondarySquircleIconAvatarButtonProps>> = ({ color = "indigo", size = "sizing-28", ...props }) => {
        return (<SecondarySquircleIconAvatarButton size={size} iconDefs={sampleIconDefs} color={color} services={t.services} aria-label="Edit profile" {...props}/>);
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
    suite("options", () => {
        example("disabled", () => <ExampleComponent isDisabled/>);
    });
});
