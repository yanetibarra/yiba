import { CircleImageLoadingAvatarLink, type CircleImageLoadingAvatarLinkProps, } from "asana/web/sol/avatar/circle_image_loading_avatar_link";
import { asanaServiceSet } from "asana/web/test_mocks/asana_service_set/asana_service_set";
import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { allAvatarColors } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { allAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { createProjectRouteHelper } from "asana/web/ui/link/testing/links_testing";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
const successKidUrl = "https://upload.wikimedia.org/wikipedia/en/f/ff/SuccessKid.jpg";
examplesSuite({
    name: "CircleImageLoadingAvatarLink",
    category: "Sol avatars",
}, s => s.install(serverAndDatastore).install(asanaServiceSet), t => {
    const ExampleComponent: React.FC<Partial<CircleImageLoadingAvatarLinkProps>> = props => {
        return (<CircleImageLoadingAvatarLink aria-label="View profile" routeChangeRequest={createProjectRouteHelper} size="sizing-36" imgUrl={successKidUrl} text="MM" color="blue" services={t.services} {...props}/>);
    };
    suite("variants", () => {
        example("image", () => <ExampleComponent />);
        example("image, muted", () => <ExampleComponent isMuted/>);
        example("text", () => <ExampleComponent imgUrl={null}/>);
        example("border sentiment", () => <ExampleComponent borderSentiment="warning"/>);
        example("border sentiment, muted", () => (<ExampleComponent borderSentiment="warning" isMuted/>));
    });
    suite("sizes", () => {
        allAvatarSizes.forEach(size => {
            example(size, () => <ExampleComponent size={size}/>);
        });
    });
    suite("colors", () => {
        allAvatarColors.forEach(color => {
            example(color, () => <ExampleComponent imgUrl={null} color={color}/>);
        });
    });
});
