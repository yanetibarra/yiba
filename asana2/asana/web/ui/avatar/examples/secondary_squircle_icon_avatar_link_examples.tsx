import { SecondarySquircleIconAvatarLink, type SecondarySquircleIconAvatarLinkProps, } from "asana/web/sol/avatar/secondary_squircle_icon_avatar_link";
import { asanaServiceSet } from "asana/web/test_mocks/asana_service_set/asana_service_set";
import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { sampleIconDefs } from "asana/web/ui/avatar/examples/squircle_icon_avatar_secondary_presentation_examples";
import { type AvatarCustomizationColor, allAvatarColors, } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { allIconAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { createProjectRouteHelper } from "asana/web/ui/link/testing/links_testing";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "SecondarySquircleIconAvatarLink",
    category: "Sol avatars",
}, s => s.install(serverAndDatastore).install(asanaServiceSet), t => {
    const ExampleComponent: React.FC<Partial<SecondarySquircleIconAvatarLinkProps>> = ({ color = "indigo", size = "sizing-28", ...props }) => {
        return (<SecondarySquircleIconAvatarLink aria-label="View tag" routeChangeRequest={createProjectRouteHelper} size={size} iconDefs={sampleIconDefs} color={color} services={t.services} {...props}/>);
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
