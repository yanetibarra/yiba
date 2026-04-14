import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type Logo, Logos, SampleLogo } from "asana/web/ui/illustrations/logos";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "Logos",
    category: "Sol illustrations - diy",
}, s => s.install(uiServiceSet), t => {
    suite("Standard", () => {
        Object.keys(Logos).forEach(key => {
            const Component: Logo = (Logos as any)[key];
            example(key, () => {
                return <Component size="xlargeAvatar"/>;
            });
        });
    });
    suite("Sample", () => {
        example("SampleLogo", () => {
            return <SampleLogo size="xlargeAvatar"/>;
        });
    });
});
