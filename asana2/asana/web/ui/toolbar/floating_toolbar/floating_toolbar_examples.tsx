import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { PencilCrossIcon } from "asana/web/ui/icons/pencil_cross_icon";
import { PencilIcon } from "asana/web/ui/icons/pencil_icon";
import { FloatingToolbar } from "asana/web/ui/toolbar/floating_toolbar/floating_toolbar";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "FloatingToolbar",
    category: "Sol toolbars",
}, s => s.install(uiServiceSet), t => {
    example("with one button", () => {
        return (<FloatingToolbar>
                    {[
                <SubtleIconButton key="button" icon={<PencilIcon />} aria-label="Example button" services={t.services}/>,
            ]}
                </FloatingToolbar>);
    });
    example("with multiple buttons", () => {
        return (<FloatingToolbar>
                    {[
                <SubtleIconButton key="button-1" icon={<PencilCrossIcon />} aria-label="Example button" services={t.services}/>,
                <SubtleIconButton key="button-2" icon={<PencilIcon />} aria-label="Example button" services={t.services}/>,
            ]}
                </FloatingToolbar>);
    });
});
