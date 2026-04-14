import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type RemoveButtonProps, RemoveButton, } from "asana/web/ui/buttons/icon_buttons/remove_button";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "RemoveButton",
    category: "Sol forms - other",
}, s => s.install(uiServiceSet), t => {
    function render(props?: Partial<RemoveButtonProps>) {
        return <RemoveButton services={t.services} onClick={() => { }} {...props}/>;
    }
    (["small", "medium"] as const).forEach(size => {
        example(`${size}, enabled`, () => {
            return render({ size });
        });
        example(`${size}, disabled`, () => {
            return render({ size, isDisabled: true });
        });
    });
});
