import { IconWithAiGradient } from "asana/web/ui/icons/ai/icon_with_ai_gradient";
import { AiFillIcon } from "asana/web/ui/icons/ai_fill_icon";
import type { IconProps } from "asana/web/ui/icons/icon";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
interface Props extends IconProps {
    className?: string;
    size?: "small" | "large";
    forceGradient?: boolean;
}
export const AiGradientFillIcon: React.FC<Props> = pureComponent(({ forceGradient, ...iconProps }) => {
    return (<IconWithAiGradient icon={<AiFillIcon {...iconProps}/>} forceGradient={forceGradient}/>);
});
AiGradientFillIcon.displayName = "AiGradientFillIcon";
