import { IconWithAiGradient } from "asana/web/ui/icons/ai/icon_with_ai_gradient";
import { AiFillMiniIcon } from "asana/web/ui/icons/ai_fill_mini_icon";
import type { MiniIconProps } from "asana/web/ui/icons/mini_icon";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
interface Props extends MiniIconProps {
    size?: "small" | "large";
    className?: string;
}
export const AiGradientFillMiniIcon: React.FC<Props> = pureComponent(miniIconProps => {
    return <IconWithAiGradient icon={<AiFillMiniIcon {...miniIconProps}/>}/>;
});
AiGradientFillMiniIcon.displayName = "AiGradientFillMiniIcon";
