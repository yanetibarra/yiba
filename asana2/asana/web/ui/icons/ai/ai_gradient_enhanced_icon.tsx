import { AiEnhancedIcon } from "asana/web/ui/icons/enhanced_icons/ai_enhanced_icon";
import type { EnhancedIconProps } from "asana/web/ui/icons/enhanced_icons/enhanced_icon";
import { pureComponent } from "luna/web/framework/pure_component";
import type React from "react";
export type AiGradientEnhancedIconProps = Omit<EnhancedIconProps, "color">;
export const AiGradientEnhancedIcon: React.FC<AiGradientEnhancedIconProps> = pureComponent(enhancedIconProps => {
    return <AiEnhancedIcon color="ai" {...enhancedIconProps}/>;
});
AiGradientEnhancedIcon.displayName = "AiGradientEnhancedIcon";
