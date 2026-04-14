import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { AnimationFadeOutContainer } from "asana/web/ui/animation/animation_fade_out_container/animation_fade_out_container";
import { CheckCircleIcon } from "asana/web/ui/icons/check_circle_icon";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "AnimationFadeOutContainer",
    category: "Sol motion",
}, s => s.install(uiServiceSet), t => {
    example("default", () => {
        return (<AnimationFadeOutContainer>
                    <CheckCircleIcon />
                </AnimationFadeOutContainer>);
    });
    example("6s animation length", () => {
        return (<AnimationFadeOutContainer animationLength={6}>
                    <CheckCircleIcon />
                </AnimationFadeOutContainer>);
    });
    example("3s animation delay", () => {
        return (<AnimationFadeOutContainer animationDelay={3}>
                    <CheckCircleIcon />
                </AnimationFadeOutContainer>);
    });
    example("6s animation length and 3s animation delay", () => {
        return (<AnimationFadeOutContainer animationLength={6} animationDelay={3}>
                    <CheckCircleIcon />
                </AnimationFadeOutContainer>);
    });
});
