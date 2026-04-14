import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { AiGradientFillMiniIcon } from "asana/web/ui/icons/ai/ai_gradient_fill_mini_icon";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({ name: "AiGradientFillMiniIcon", category: "AI Design Toolkit" }, s => s.install(uiServiceSet), t => {
    example("defaults to small", () => {
        return <AiGradientFillMiniIcon />;
    });
    example("small", () => {
        return <AiGradientFillMiniIcon size="small"/>;
    });
    example("large", () => {
        return <AiGradientFillMiniIcon size="large"/>;
    });
});
