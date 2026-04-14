import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ActivityIcon } from "asana/web/ui/icons/activity_icon";
import { IconWithAiGradient } from "asana/web/ui/icons/ai/icon_with_ai_gradient";
import { AiFillIcon } from "asana/web/ui/icons/ai_fill_icon";
import { AutomationFillIcon } from "asana/web/ui/icons/automation_fill_icon";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({ name: "IconWithAiGradient", category: "AI Design Toolkit" }, s => s.install(uiServiceSet), t => {
    example("renders small icon", () => {
        return <IconWithAiGradient icon={<ActivityIcon />}/>;
    });
    example("renders large icon", () => {
        return <IconWithAiGradient icon={<ActivityIcon size="large"/>}/>;
    });
    example("sparkle icon", () => {
        return <IconWithAiGradient icon={<AiFillIcon size="small"/>}/>;
    });
    example("lightning bolt icon", () => {
        return <IconWithAiGradient icon={<AutomationFillIcon size="large"/>}/>;
    });
});
