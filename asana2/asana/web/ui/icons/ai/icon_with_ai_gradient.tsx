import { useAiRebrandContext } from "asana/web/app_root/app_ui_context/ai_rebrand_context/ai_rebrand_context";
import { AiGradientSvgDefs } from "asana/web/ui/colors/ai_gradient_svg_defs";
import { cx } from "asana/web/ui/util/class_names";
import { useUniqueId } from "asana/web/ui/util/unique_id";
import * as React from "react";
export interface IconWithAiGradientProps {
    className?: string;
    icon: React.ReactElement<{
        className?: string;
        children?: React.ReactElement;
        fill?: string;
    }>;
    forceGradient?: boolean;
}
export const IconWithAiGradient: React.FC<IconWithAiGradientProps> = ({ icon, className, forceGradient, }) => {
    const gradientId = useUniqueId();
    const isAiRebrandEnabled = useAiRebrandContext();
    if (isAiRebrandEnabled && !forceGradient) {
        return React.cloneElement(icon, {
            className: cx(className, icon.props.className, "IconWithAiGradient--rebrand"),
        });
    }
    return React.cloneElement(icon, {
        className: cx(className, icon.props.className),
        fill: `url("#${gradientId}")`,
        children: <AiGradientSvgDefs id={gradientId} useLegacyGradient={forceGradient}/>,
    });
};
IconWithAiGradient.displayName = "IconWithAiGradient";
