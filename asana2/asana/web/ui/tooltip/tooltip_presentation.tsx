import { LayerPositionContext } from "asana/web/ui/layer_core/context/layer_position_context";
import { Side, Align } from "asana/web/ui/layer_core/layer_anchor";
import cx from "asana/web/ui/util/class_names";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface TooltipPresentationProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
    children?: React.ReactNode;
}
export const TooltipPresentation: React.ForwardRefComponent<HTMLDivElement, TooltipPresentationProps> = pureComponent(React.forwardRef<HTMLDivElement, TooltipPresentationProps>(({ className, children, ...domProps }, ref) => {
    const { layerAlign, layerSide } = React.useContext(LayerPositionContext);
    return (<div className={cx("TooltipPresentation", "TooltipPresentation--align" + Align[layerAlign], "TooltipPresentation--tooltip" + Side[layerSide], className)} ref={ref} {...domProps}>
                    <div className="TooltipPresentation-body">{children}</div>
                    <div className="TooltipPresentation-caretPositioner">
                        <div className="TooltipPresentation-caret"/>
                    </div>
                </div>);
}));
TooltipPresentation.displayName = "TooltipPresentation";
