import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { MessageBannerStyle } from "asana/web/ui/banner/deprecated_message_banner";
import { DeprecatedAnchor } from "asana/web/ui/link/deprecated_anchor";
import { ModalMessageBanner, type ModalMessageBannerProps, } from "asana/web/ui/modal/modal_core/modal_message_banner";
import { ExampleModalContainer } from "luna/web/example_views/example_modal_container";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ModalMessageBanner",
    category: "Sol modals",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<ModalMessageBannerProps> = {}) {
        const size = props.size || "small";
        const children = (<ModalMessageBanner key={size + props.align} size={size} {...props}>
                    {`message with `}
                    <DeprecatedAnchor style={{ marginLeft: 3 }}>link</DeprecatedAnchor>
                </ModalMessageBanner>);
        return <ExampleModalContainer size={size}>{children}</ExampleModalContainer>;
    }
    (["small", "medium", "large", "xlarge"] as const).forEach(size => {
        [MessageBannerStyle.Default].forEach(style => {
            example(`size: ${size}, style: ${MessageBannerStyle[style]}`, () => {
                return render({ size, style });
            });
        });
    });
    [
        MessageBannerStyle.Upsell,
        MessageBannerStyle.Warning,
        MessageBannerStyle.Error,
        MessageBannerStyle.Success,
        MessageBannerStyle.Beta,
    ].forEach(style => {
        example(`size: small, style: ${MessageBannerStyle[style]}`, () => {
            return render({ size: "small", style });
        });
    });
    example(`size: small, align: left`, () => {
        return render({ align: "left", size: "small" });
    });
    example(`size: small, align: "center"`, () => {
        return render({ align: "center", size: "small" });
    });
    example("isInHeaderlessModal: true", () => {
        return render({ isInHeaderlessModal: true });
    });
});
