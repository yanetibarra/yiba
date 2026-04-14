import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { allAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { SquircleImageAvatar } from "asana/web/ui/avatar/squircle_image_avatar";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
const goldenDogUrl = "https://upload.wikimedia.org/wikipedia/commons/6/6e/Golde33443.jpg";
const pngWithTransparencyImageUrl = "https://placehold.co/50x50/transparent/000000/png?text=!?";
examplesSuite({
    name: "SquircleImageAvatar",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), () => {
    suite("Sizes", () => {
        allAvatarSizes.forEach(size => {
            example(size, () => (<SquircleImageAvatar imgUrl={goldenDogUrl} size={size} color="cool-gray"/>));
        });
    });
    suite("States", () => {
        example("muted", () => (<SquircleImageAvatar imgUrl={goldenDogUrl} size="sizing-36" isMuted color="cool-gray"/>));
    });
    suite("Additional cases", () => {
        example("with image with transparency", () => (<SquircleImageAvatar imgUrl={pngWithTransparencyImageUrl} size="sizing-36" color="hot-pink"/>));
    });
});
