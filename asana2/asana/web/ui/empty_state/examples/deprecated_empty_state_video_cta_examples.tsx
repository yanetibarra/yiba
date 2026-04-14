import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { PrimaryButton } from "asana/web/ui/buttons/primary_button";
import { type DeprecatedEmptyStateVideoCtaProps, DeprecatedEmptyStateVideoCta, } from "asana/web/ui/empty_state/deprecated_empty_state_video_cta";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    category: "Sol empty states",
    name: "DeprecatedEmptyStateVideoCta",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(overrideProps: Partial<DeprecatedEmptyStateVideoCtaProps>) {
        return (<DeprecatedEmptyStateVideoCta heading="There isn't anything here" subHeading="But maybe there is something somewhere else" videoSrc="https://d3ki9tyy5l5ruj.cloudfront.net/obj/949edc4d27496bb98db9a9a584adf44437613b90/dashboard_empty_state.mp4" videoSize="medium" services={t.services} {...overrideProps}/>);
    }
    suite("without dark mode", () => {
        example("with a button", () => {
            return render({
                buttons: [
                    <PrimaryButton key="try-again" services={t.services}>
                            Try again
                        </PrimaryButton>,
                ],
            });
        });
        example("with two buttons", () => {
            return render({
                buttons: [
                    <PrimaryButton key="go-back" services={t.services}>
                            Go back
                        </PrimaryButton>,
                    <PrimaryButton key="try-again-second" services={t.services}>
                            Try again
                        </PrimaryButton>,
                ],
            });
        });
        example("small video size", () => {
            return render({
                buttons: [
                    <PrimaryButton key="try-again" services={t.services}>
                            Try again
                        </PrimaryButton>,
                ],
                videoSize: "small",
            });
        });
    });
    suite("with dark mode", () => {
        const videoSrcDarkMode = "https://d3ki9tyy5l5ruj.cloudfront.net/obj/fa76c54f6e8bcab128588ca3ea080ce3cdffb67e/dashboard_empty_state_dark_mode.mp4";
        example("with a button", () => {
            return render({
                buttons: [
                    <PrimaryButton key="try-again" services={t.services}>
                            Try again
                        </PrimaryButton>,
                ],
                videoSrcDarkMode,
            });
        });
        example("with two buttons", () => {
            return render({
                buttons: [
                    <PrimaryButton key="go-back" services={t.services}>
                            Go back
                        </PrimaryButton>,
                    <PrimaryButton key="try-again" services={t.services}>
                            Try again
                        </PrimaryButton>,
                ],
                videoSrcDarkMode,
            });
        });
        example("small video size", () => {
            return render({
                buttons: [
                    <PrimaryButton key="try-again" services={t.services}>
                            Try again
                        </PrimaryButton>,
                ],
                videoSize: "small",
                videoSrcDarkMode,
            });
        });
    });
});
