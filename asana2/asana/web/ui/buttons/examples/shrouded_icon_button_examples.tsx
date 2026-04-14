import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type ShroudedIconButtonProps, ShroudedIconButton, } from "asana/web/ui/buttons/icon_buttons/shrouded_icon_button";
import { LightBulbGlowIcon } from "asana/web/ui/icons/light_bulb_glow_icon";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
examplesSuite({
    name: "ShroudedIconButton",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<ShroudedIconButtonProps> = {}) {
        return (<ShroudedIconButton aria-label="Close dialog" onClick={Functions.noop} icon={<LightBulbGlowIcon />} services={t.services} {...props}/>);
    }
    example("medium", () => {
        return render({ size: "medium" });
    });
    example("large", () => {
        return render({ size: "large" });
    });
});
