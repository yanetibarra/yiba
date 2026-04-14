import { SquircleImageLoadingAvatarLink, type SquircleImageLoadingAvatarLinkProps, } from "asana/web/sol/avatar/squircle_image_loading_avatar_link";
import { asanaServiceSet } from "asana/web/test_mocks/asana_service_set/asana_service_set";
import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { rocketIconDefs } from "asana/web/ui/avatar/examples/squircle_icon_avatar_primary_presentation_examples";
import { allAvatarColors } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { allIconAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { createProjectRouteHelper } from "asana/web/ui/link/testing/links_testing";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
const goldieUrl = "https://upload.wikimedia.org/wikipedia/commons/6/6e/Golde33443.jpg";
examplesSuite({
    name: "SquircleImageLoadingAvatarLink",
    category: "Sol avatars",
}, s => s.install(serverAndDatastore).install(asanaServiceSet), t => {
    const ExampleComponent: React.FC<Partial<SquircleImageLoadingAvatarLinkProps>> = ({ color = "indigo", ...props }) => {
        return (<SquircleImageLoadingAvatarLink aria-label="View profile" routeChangeRequest={createProjectRouteHelper} size="sizing-36" imgUrl={goldieUrl} iconDefs={rocketIconDefs({ color, services: t.services })} color={color} services={t.services} {...props}/>);
    };
    suite("variants", () => {
        example("image", () => <ExampleComponent />);
        example("icon", () => <ExampleComponent imgUrl={null}/>);
    });
    suite("sizes", () => {
        allIconAvatarSizes.forEach(size => {
            example(size, () => <ExampleComponent size={size}/>);
        });
    });
    suite("colors", () => {
        allAvatarColors.forEach(color => {
            example(color, () => <ExampleComponent imgUrl={null} color={color}/>);
        });
    });
});
