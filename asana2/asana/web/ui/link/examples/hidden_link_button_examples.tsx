import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { HiddenLinkButton, type HiddenLinkButtonProps, } from "asana/web/ui/link/link_button/hidden_link_button";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "HiddenLinkButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<HiddenLinkButtonProps> = {}) {
        return (<HiddenLinkButton services={t.services} {...props}>
                    Non-linkable interactive item like a tab
                </HiddenLinkButton>);
    }
    example("default", () => {
        return render();
    });
    example("darkGray2", () => {
        return render({ textColor: "darkGray2" });
    });
    example("darkGray1", () => {
        return render({ textColor: "darkGray1" });
    });
    example("default and disabled", () => {
        return render({ textColor: "default", isDisabled: true });
    });
    example("darkGray2 and disabled", () => {
        return render({ textColor: "darkGray2", isDisabled: true });
    });
    example("darkGray1 and disabled", () => {
        return render({ textColor: "darkGray1", isDisabled: true });
    });
});
