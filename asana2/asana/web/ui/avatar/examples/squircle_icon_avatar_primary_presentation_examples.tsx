import { RocketCustomizationIcon } from "asana/web/project/project_customization/customization_icons/rocket_customization_icon";
import type CoreServiceSet from "asana/web/service_sets/core_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type AvatarCustomizationColor, allAvatarColors, } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { allIconAvatarSizes, type PrimaryIconDefs, } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { SquircleIconAvatarPrimaryPresentation, type SquircleIconAvatarPrimaryPresentationOptions, } from "asana/web/ui/avatar/presentation/squircle_icon_avatar_primary_presentation";
import type { BaseCustomizationIconColor } from "asana/web/ui/icons/base_icon/base_customization_icon";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
export const rocketIconDefs = ({ color, services, }: {
    color: BaseCustomizationIconColor;
    services: CoreServiceSet;
}): PrimaryIconDefs => {
    return {
        "sizing-16": null,
        "sizing-20": <RocketCustomizationIcon dimension="12" color={color} services={services}/>,
        "sizing-24": <RocketCustomizationIcon dimension="12" color={color} services={services}/>,
        "sizing-28": <RocketCustomizationIcon dimension="16" color={color} services={services}/>,
        "sizing-36": <RocketCustomizationIcon dimension="16" color={color} services={services}/>,
        "sizing-48": <RocketCustomizationIcon dimension="24" color={color} services={services}/>,
    };
};
examplesSuite({
    name: "SquircleIconAvatarPrimaryPresentation",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), t => {
    const ExampleComponent: React.FC<Partial<SquircleIconAvatarPrimaryPresentationOptions>> = ({ color = "pink", size = "sizing-36", ...props }) => {
        return (<SquircleIconAvatarPrimaryPresentation color={color} size={size} iconDefs={rocketIconDefs({ color, services: t.services })} {...props}/>);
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
    suite("states", () => {
        example("interactive", () => <ExampleComponent isInteractive/>);
        example("disabled", () => <ExampleComponent isDisabled/>);
    });
});
