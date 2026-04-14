import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { allAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_shape_helpers";
import { SquircleTextAvatar } from "asana/web/ui/avatar/squircle_text_avatar";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "SquircleTextAvatar",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), () => {
    suite("Sizes", () => {
        allAvatarSizes.forEach(size => {
            example(size, () => (<SquircleTextAvatar color="purple" size={size}>
                        AB
                    </SquircleTextAvatar>));
        });
    });
    suite("States", () => {
        example("muted", () => (<SquircleTextAvatar color="purple" size="sizing-36" isMuted>
                    AB
                </SquircleTextAvatar>));
    });
    suite("Text truncation", () => {
        example("single character enforced at small sizes", () => (<SquircleTextAvatar color="orange" size="sizing-16">
                    Long Name
                </SquircleTextAvatar>));
        example("two characters for larger sizes", () => (<SquircleTextAvatar color="orange" size="sizing-36">
                    Long Name
                </SquircleTextAvatar>));
    });
});
