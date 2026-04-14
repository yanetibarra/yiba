import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { CircleTextAvatar } from "asana/web/ui/avatar/circle_text_avatar";
import { allAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "CircleTextAvatar",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), () => {
    suite("Sizes", () => {
        allAvatarSizes.forEach(size => {
            example(size, () => (<CircleTextAvatar color="purple" size={size}>
                        AB
                    </CircleTextAvatar>));
        });
    });
    suite("States", () => {
        example("warning border", () => (<CircleTextAvatar color="blue" size="sizing-36" borderSentiment="warning">
                    AB
                </CircleTextAvatar>));
        example("muted", () => (<CircleTextAvatar color="blue" size="sizing-36" isMuted>
                    AB
                </CircleTextAvatar>));
        example("warning border, muted", () => (<CircleTextAvatar color="blue" size="sizing-36" borderSentiment="warning" isMuted>
                    AB
                </CircleTextAvatar>));
    });
    suite("Text truncation", () => {
        example("single character enforced at small sizes", () => (<CircleTextAvatar color="orange" size="sizing-16">
                    Long Name
                </CircleTextAvatar>));
        example("two characters for larger sizes", () => (<CircleTextAvatar color="orange" size="sizing-36">
                    Long Name
                </CircleTextAvatar>));
    });
});
