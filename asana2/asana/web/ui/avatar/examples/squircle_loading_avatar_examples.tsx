import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { allIconAvatarSizes } from "asana/web/ui/avatar/helpers/avatar_icon_helpers";
import { SquircleLoadingAvatar } from "asana/web/ui/avatar/squircle_loading_avatar";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "SquircleLoadingAvatar",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), () => {
    suite("Sizes", () => {
        allIconAvatarSizes.forEach(size => {
            example(size, () => <SquircleLoadingAvatar size={size}/>);
        });
    });
});
