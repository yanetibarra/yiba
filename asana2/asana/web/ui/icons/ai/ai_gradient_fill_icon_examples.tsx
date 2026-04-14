import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { AiGradientFillIcon } from "asana/web/ui/icons/ai/ai_gradient_fill_icon";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({ name: "AiGradientFillIcon", category: "AI Design Toolkit" }, s => s.install(uiServiceSet), t => {
    example("default to small", () => {
        return <AiGradientFillIcon />;
    });
    example("small", () => {
        return <AiGradientFillIcon size="small"/>;
    });
    example("large", () => {
        return <AiGradientFillIcon size="large"/>;
    });
});
