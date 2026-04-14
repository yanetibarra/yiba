import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { CircleLoadingAvatar } from "asana/web/ui/avatar/circle_loading_avatar";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
const sizes = [
    "sizing-16",
    "sizing-20",
    "sizing-24",
    "sizing-28",
    "sizing-36",
    "sizing-48",
    "sizing-120",
] as const;
examplesSuite({
    name: "CircleLoadingAvatar",
    category: "Sol avatars",
}, s => s.install(uiServiceSet), () => {
    suite("Sizes", () => {
        sizes.forEach(size => {
            example(size, () => <CircleLoadingAvatar size={size}/>);
        });
    });
});
