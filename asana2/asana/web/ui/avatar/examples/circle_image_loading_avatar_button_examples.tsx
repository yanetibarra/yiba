import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { CircleImageLoadingAvatarButton } from "asana/web/ui/avatar/circle_image_loading_avatar_button";
import { allAvatarColors } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { allAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
const successKidUrl = "https://upload.wikimedia.org/wikipedia/en/f/ff/SuccessKid.jpg";
examplesSuite({
    name: "CircleImageLoadingAvatarButton",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), t => {
    suite("variants", () => {
        example("image", () => (<CircleImageLoadingAvatarButton size="sizing-36" imgUrl={successKidUrl} text="MM" color="hot-pink" services={t.services} aria-label="Edit profile"/>));
        example("image, muted", () => (<CircleImageLoadingAvatarButton size="sizing-36" imgUrl={successKidUrl} text="MM" color="hot-pink" isMuted services={t.services} aria-label="Edit profile"/>));
        example("image, disabled", () => (<CircleImageLoadingAvatarButton size="sizing-36" imgUrl={successKidUrl} text="MM" color="hot-pink" services={t.services} isDisabled aria-label="Edit profile"/>));
        example("text", () => (<CircleImageLoadingAvatarButton size="sizing-36" imgUrl={null} text="MM" color="hot-pink" services={t.services} aria-label="Edit profile"/>));
        example("text, muted", () => (<CircleImageLoadingAvatarButton size="sizing-36" imgUrl={null} text="MM" color="hot-pink" isMuted services={t.services} aria-label="Edit profile"/>));
        example("text, disabled", () => (<CircleImageLoadingAvatarButton size="sizing-36" imgUrl={null} text="MM" color="hot-pink" services={t.services} isDisabled aria-label="Edit profile"/>));
    });
    suite("sizes", () => {
        allAvatarSizes.forEach(size => {
            example(size, () => (<CircleImageLoadingAvatarButton size={size} imgUrl={successKidUrl} text="MM" color="hot-pink" services={t.services} aria-label="Edit profile"/>));
        });
    });
    suite("colors", () => {
        allAvatarColors.forEach(color => {
            example(color, () => (<CircleImageLoadingAvatarButton size="sizing-36" imgUrl={null} text="MM" color={color} services={t.services} aria-label="Edit profile"/>));
        });
    });
});
