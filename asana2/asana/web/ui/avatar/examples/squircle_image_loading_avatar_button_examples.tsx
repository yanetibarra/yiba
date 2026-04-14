import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { rocketIconDefs } from "asana/web/ui/avatar/examples/squircle_icon_avatar_primary_presentation_examples";
import { allAvatarColors } from "asana/web/ui/avatar/helpers/avatar_color_helpers";
import { allIconAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { SquircleImageLoadingAvatarButton } from "asana/web/ui/avatar/squircle_image_loading_avatar_button";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
const successKidUrl = "https://upload.wikimedia.org/wikipedia/en/f/ff/SuccessKid.jpg";
examplesSuite({
    name: "SquircleImageLoadingAvatarButton",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), t => {
    suite("variants", () => {
        example("image", () => (<SquircleImageLoadingAvatarButton size="sizing-36" imgUrl={successKidUrl} iconDefs={rocketIconDefs({ color: "hot-pink", services: t.services })} color="hot-pink" services={t.services} aria-label="Edit profile"/>));
        example("image, muted", () => (<SquircleImageLoadingAvatarButton size="sizing-36" imgUrl={successKidUrl} iconDefs={rocketIconDefs({ color: "hot-pink", services: t.services })} color="hot-pink" isMuted services={t.services} aria-label="Edit profile"/>));
        example("image, disabled", () => (<SquircleImageLoadingAvatarButton size="sizing-36" imgUrl={successKidUrl} iconDefs={rocketIconDefs({ color: "hot-pink", services: t.services })} color="hot-pink" services={t.services} isDisabled aria-label="Edit profile"/>));
        example("icon", () => (<SquircleImageLoadingAvatarButton size="sizing-36" imgUrl={null} iconDefs={rocketIconDefs({ color: "hot-pink", services: t.services })} color="hot-pink" services={t.services} aria-label="Edit profile"/>));
        example("icon, muted", () => (<SquircleImageLoadingAvatarButton size="sizing-36" imgUrl={null} iconDefs={rocketIconDefs({ color: "hot-pink", services: t.services })} color="hot-pink" isMuted services={t.services} aria-label="Edit profile"/>));
        example("icon, disabled", () => (<SquircleImageLoadingAvatarButton size="sizing-36" imgUrl={null} iconDefs={rocketIconDefs({ color: "hot-pink", services: t.services })} color="hot-pink" services={t.services} isDisabled aria-label="Edit profile"/>));
    });
    suite("sizes", () => {
        allIconAvatarSizes.forEach(size => {
            example(size, () => (<SquircleImageLoadingAvatarButton size={size} imgUrl={successKidUrl} iconDefs={rocketIconDefs({ color: "hot-pink", services: t.services })} color="hot-pink" services={t.services} aria-label="Edit profile"/>));
        });
    });
    suite("colors", () => {
        allAvatarColors.forEach(color => {
            example(color, () => (<SquircleImageLoadingAvatarButton size="sizing-36" imgUrl={null} iconDefs={rocketIconDefs({ color: "hot-pink", services: t.services })} color={color} services={t.services} aria-label="Edit profile"/>));
        });
    });
});
