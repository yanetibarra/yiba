import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { AiGradientEnhancedIcon } from "asana/web/ui/icons/ai/ai_gradient_enhanced_icon";
import type { EnhancedIconSize } from "asana/web/ui/icons/enhanced_icons/enhanced_icon";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({ name: "AiGradientEnhancedIcon", category: "AI Design Toolkit" }, s => s.install(uiServiceSet), t => {
    const sizes: EnhancedIconSize[] = ["small", "medium", "large"];
    sizes.forEach(size => {
        example(size, () => {
            return <AiGradientEnhancedIcon size={size} services={t.services}/>;
        });
    });
});
