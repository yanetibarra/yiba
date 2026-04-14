import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { allAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { CircleImageAvatarPresentation } from "asana/web/ui/avatar/presentation/circle_image_avatar_presentation";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "CircleImageAvatarPresentation",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), () => {
    const imgUrl = "https://upload.wikimedia.org/wikipedia/en/f/ff/SuccessKid.jpg";
    const pngWithTransparencyImageUrl = "https://placehold.co/50x50/transparent/000000/png?text=!?";
    example("default", () => {
        return (<CircleImageAvatarPresentation imgUrl={imgUrl} size="sizing-36" color="hot-pink"/>);
    });
    example("interactive", () => {
        return (<CircleImageAvatarPresentation imgUrl={imgUrl} size="sizing-36" isInteractive tabIndex={0} color="hot-pink"/>);
    });
    example("disabled", () => {
        return (<CircleImageAvatarPresentation color="hot-pink" imgUrl={imgUrl} size="sizing-36" isDisabled/>);
    });
    example("interactive & disabled", () => {
        return (<CircleImageAvatarPresentation imgUrl={imgUrl} size="sizing-36" isInteractive isDisabled color="hot-pink"/>);
    });
    example("with image with transparency", () => {
        return (<CircleImageAvatarPresentation color="hot-pink" imgUrl={pngWithTransparencyImageUrl} size="sizing-36"/>);
    });
    suite("with warning border", () => {
        example("warning border", () => {
            return (<CircleImageAvatarPresentation imgUrl={imgUrl} size="sizing-36" borderSentiment="warning" color="hot-pink"/>);
        });
        example("warning border - interactive", () => {
            return (<CircleImageAvatarPresentation imgUrl={imgUrl} size="sizing-36" isInteractive borderSentiment="warning" tabIndex={0} color="hot-pink"/>);
        });
        example("warning border - disabled", () => {
            return (<CircleImageAvatarPresentation imgUrl={imgUrl} size="sizing-36" isDisabled borderSentiment="warning" color="hot-pink"/>);
        });
    });
    suite("sizes", () => {
        allAvatarSizes.map(size => {
            example(size, () => {
                return (<CircleImageAvatarPresentation imgUrl={imgUrl} size={size} color="hot-pink"/>);
            });
        });
    });
});
