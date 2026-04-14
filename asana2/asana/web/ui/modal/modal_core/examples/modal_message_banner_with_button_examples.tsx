import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { UpsellLinkButton } from "asana/web/ui/link/link_button/upsell_link_button";
import { ModalMessageBannerWithButton, type ModalMessageBannerWithButtonProps, } from "asana/web/ui/modal/modal_core/modal_message_banner_with_button";
import { ExampleModalContainer } from "luna/web/example_views/example_modal_container";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "ModalMessageBannerWithButton",
    category: "Sol modals",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<ModalMessageBannerWithButtonProps> = {}) {
        const size = props.size || "small";
        const children = (<ModalMessageBannerWithButton key={size + "ModalMessageBannerWithButton-example"} size={size} message="lorem ipsum" buttonText="Upgrade" onClick={Functions.noop} services={t.services} {...props}/>);
        return <ExampleModalContainer size={size}>{children}</ExampleModalContainer>;
    }
    (["small", "medium", "large", "xlarge"] as const).map(size => {
        example(`size: ${size}`, () => {
            return render({ size });
        });
    });
    function getMessageWithLink(message: string, linkMessage: string) {
        return (<>
                    {message}
                    <UpsellLinkButton services={t.services}>{linkMessage}</UpsellLinkButton>
                </>);
    }
    example("with clickable upgrade prompt", () => {
        return render({
            message: getMessageWithLink("Children prop text. ", "Prompt as a link."),
        });
    });
    example("with non clickable upgrade prompt", () => {
        return render({
            message: "Children prop text. Prompt when it's not a link",
        });
    });
    example("without child", () => {
        return render({
            message: "Prompt only (no child)",
        });
    });
    example("with long info text (clickable prompt)", () => {
        return render({
            message: getMessageWithLink("This is an example of a very long string to pass in as a child. ", "Followed by a prompt link"),
        });
    });
    example("with long info text (non clickable prompt)", () => {
        return render({
            message: "This is an example of a very long string to pass in as a child. Followed by non-clickable prompt",
        });
    });
    example("with super long info text (clickable prompt)", () => {
        return render({
            message: getMessageWithLink("This is an example of super long info text. It is very long so will wrap and make the banner increase in height. It will wrap twice. ", "Followed by a prompt link"),
        });
    });
    example("with super long info text (non clickable prompt)", () => {
        return render({
            message: "This is an example of super long info text. It is very long so will wrap and make the banner increase in height. It will wrap twice. Followed by non-clickable prompt",
        });
    });
});
