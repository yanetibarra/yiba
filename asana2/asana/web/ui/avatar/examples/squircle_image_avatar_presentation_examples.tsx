import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { allAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { SquircleImageAvatarPresentation } from "asana/web/ui/avatar/presentation/squircle_image_avatar_presentation";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "SquircleImageAvatarPresentation",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), () => {
    const imgUrl = "https://upload.wikimedia.org/wikipedia/en/f/ff/SuccessKid.jpg";
    const pngWithTransparencyImageUrl = "https://placehold.co/50x50/transparent/000000/png?text=!?";
    example("default", () => {
        return (<SquircleImageAvatarPresentation imgUrl={imgUrl} size="sizing-36" color="cool-gray"/>);
    });
    example("interactive", () => {
        return (<SquircleImageAvatarPresentation imgUrl={imgUrl} size="sizing-36" isInteractive color="cool-gray" tabIndex={0}/>);
    });
    example("disabled", () => {
        return (<SquircleImageAvatarPresentation imgUrl={imgUrl} size="sizing-36" isDisabled color="cool-gray"/>);
    });
    example("with image with transparency", () => {
        return (<SquircleImageAvatarPresentation imgUrl={pngWithTransparencyImageUrl} size="sizing-36" color="hot-pink"/>);
    });
    suite("sizes", () => {
        allAvatarSizes.map(size => {
            example(size, () => {
                return (<SquircleImageAvatarPresentation imgUrl={imgUrl} size={size} color="cool-gray"/>);
            });
        });
    });
});
