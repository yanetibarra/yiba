import type { TabIndex, Target } from "asana/web/ui/link/interfaces/link_props";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface DeprecatedAnchorAnchorAttributes extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "tabIndex" | "target"> {
}
export interface DeprecatedAnchorProps extends DeprecatedAnchorAnchorAttributes {
    className?: string;
    tabIndex?: TabIndex;
    target?: Target;
}
export const DeprecatedAnchor: React.ForwardRefComponent<HTMLAnchorElement, DeprecatedAnchorProps> = React.forwardRef<HTMLAnchorElement, DeprecatedAnchorProps>((props, ref) => {
    const { children, className, target, ...restProps } = props;
    return (<a ref={ref} {...restProps} {...(target === "_blank" && {
        target: "_blank",
        rel: "noreferrer noopener",
    })} className={withHighlightSol(cx(className, "DeprecatedAnchor"), {
            type: "deprecated",
        })}>
                {children}
            </a>);
});
DeprecatedAnchor.displayName = "DeprecatedAnchor";
