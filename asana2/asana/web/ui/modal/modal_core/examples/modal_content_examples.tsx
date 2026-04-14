import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ModalContent, type ModalContentProps } from "asana/web/ui/modal/modal_core/modal_content";
import { ExampleModalContainer } from "luna/web/example_views/example_modal_container";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "ModalContent",
    category: "Sol modals",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<ModalContentProps> = {}) {
        const children = (<ModalContent size="small" services={t.services} {...props}>
                    Duis ex pariatur non veniam pariatur velit ullamco commodo dolor cillum.
                    Occaecat Lorem et incididunt laboris sint aute. Labore magna in esse deserunt
                    consequat. Irure laboris exercitation officia veniam sint aute nisi anim enim
                    veniam. Reprehenderit deserunt enim in nulla culpa do enim quis officia ad amet
                    quis consectetur.
                </ModalContent>);
        return (<ExampleModalContainer size={props.size || "small"}>
                    {children}
                </ExampleModalContainer>);
    }
    (["small", "medium", "large", "xlarge"] as const).map(size => {
        example(`size: ${size}`, () => {
            return render({ size });
        });
    });
});
