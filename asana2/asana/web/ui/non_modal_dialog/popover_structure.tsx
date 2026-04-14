import { LayerPositionContext } from "asana/web/ui/layer_core/context/layer_position_context";
import { Side, Align } from "asana/web/ui/layer_core/layer_anchor";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface PopoverStructureProps {
    className?: string;
    children?: React.ReactNode;
}
export const PopoverStructure: React.FC<PopoverStructureProps> = ({ className, children }) => {
    const { layerAlign, layerSide } = React.useContext(LayerPositionContext);
    return (<div className={withHighlightSol(cx("PopoverStructure", "PopoverStructure--align" + Align[layerAlign], "PopoverStructure--popover" + Side[layerSide], className))}>
            <svg className="PopoverStructure-caret" viewBox="0 0 32 56" xmlns="http://www.w3.org/2000/svg">
                <path className="PopoverStructure-caretInnerPath" d="M6.875 54.8171C4.34331 57.3314 7.45381e-05 55.5597 0 52.0124L2.07911e-06 28.2301C3.8453e-06 28.1505 0.0031347 28.0714 0.0078146 27.9928C0.00358008 27.9182 0.000986953 27.843 0.000978682 27.7673L0.000980761 3.98405C0.00132521 0.437018 4.34435 -1.33475 6.87598 1.17936L30.8223 24.9616C31.7118 25.8451 32.0635 26.9477 31.9912 28.0055C32.0593 29.0588 31.7067 30.1554 30.8213 31.0348L6.875 54.8171Z"/>
                <path className="PopoverStructure-caretOutlinePath" d="M0.000976562 3.98436C0.00132101 0.437324 4.34435 -1.33444 6.87598 1.17967L30.8223 24.9619C31.7117 25.8454 32.0635 26.9481 31.9912 28.0058C32.0592 29.059 31.7066 30.1558 30.8213 31.0351L6.875 54.8174L6.63281 55.04C4.15891 57.1487 0.261769 55.5591 0.0126953 52.3398L0 52.0127V28.2305C1.76377e-06 28.1509 0.00314327 28.0716 0.0078125 27.9931L0.000976562 27.7676V3.98436ZM1.00098 27.7676C1.00099 27.8206 1.00247 27.8767 1.00586 27.9365L1.00977 27.9941L1.00586 28.0527C1.00196 28.1182 1 28.1766 1 28.2305V52.0127C1.00034 54.646 4.25181 56.0121 6.16992 54.1074L30.1162 30.3252C30.7878 29.6581 31.0433 28.8479 30.9932 28.0703L30.9893 28.0039L30.9932 27.9375C31.0465 27.1561 30.7918 26.3409 30.1172 25.6709L6.1709 1.88865C4.25279 -0.015627 1.00123 1.35106 1.00098 3.98436V27.7676Z"/>
            </svg>
            <div className="PopoverStructure-contentContainer">{children}</div>
        </div>);
};
PopoverStructure.displayName = "PopoverStructure";
