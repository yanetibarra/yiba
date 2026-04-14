import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { AnimationFadeInContainer } from "asana/web/ui/animation/animation_fade_in_container/animation_fade_in_container";
import { CheckCircleIcon } from "asana/web/ui/icons/check_circle_icon";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "AnimationFadeInContainer",
    category: "Sol motion",
}, s => s.install(uiServiceSet), t => {
    example("default (3s animation length)", () => {
        return (<AnimationFadeInContainer>
                    <CheckCircleIcon />
                </AnimationFadeInContainer>);
    });
    example("6s animation length", () => {
        return (<AnimationFadeInContainer animationLength={6}>
                    <CheckCircleIcon />
                </AnimationFadeInContainer>);
    });
    example("3s animation delay", () => {
        return (<AnimationFadeInContainer animationDelay={3}>
                    <CheckCircleIcon />
                </AnimationFadeInContainer>);
    });
    example("6s animation length and 3s animation delay", () => {
        return (<AnimationFadeInContainer animationLength={6} animationDelay={3}>
                    <CheckCircleIcon />
                </AnimationFadeInContainer>);
    });
});
