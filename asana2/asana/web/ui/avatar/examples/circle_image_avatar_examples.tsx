import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { CircleImageAvatar } from "asana/web/ui/avatar/circle_image_avatar";
import { allAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
const successKidUrl = "https://upload.wikimedia.org/wikipedia/en/f/ff/SuccessKid.jpg";
const goldenDogUrl = "https://upload.wikimedia.org/wikipedia/commons/6/6e/Golde33443.jpg";
const pngWithTransparencyImageUrl = "https://placehold.co/50x50/transparent/000000/png?text=!?";
examplesSuite({
    name: "CircleImageAvatar",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), () => {
    suite("Sizes", () => {
        allAvatarSizes.forEach(size => {
            example(size, () => (<CircleImageAvatar imgUrl={goldenDogUrl} size={size} color="hot-pink"/>));
        });
    });
    suite("States", () => {
        example("warning border", () => (<CircleImageAvatar imgUrl={successKidUrl} size="sizing-36" borderSentiment="warning" color="hot-pink"/>));
        example("muted", () => (<CircleImageAvatar imgUrl={successKidUrl} size="sizing-36" isMuted color="hot-pink"/>));
        example("warning border, muted", () => (<CircleImageAvatar imgUrl={successKidUrl} size="sizing-36" borderSentiment="warning" isMuted color="hot-pink"/>));
    });
    suite("Additional cases", () => {
        example("with image with transparency", () => (<CircleImageAvatar imgUrl={pngWithTransparencyImageUrl} size="sizing-36" color="hot-pink"/>));
    });
});
