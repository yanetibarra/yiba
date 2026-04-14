import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface LayerBoxStructureProps {
    className?: string;
    children?: React.ReactNode;
}
export const LayerBoxStructure: React.ForwardRefComponent<HTMLDivElement, LayerBoxStructureProps> = React.forwardRef<HTMLDivElement, LayerBoxStructureProps>(({ className, children }, ref) => {
    return (<div className={cx("LayerBoxStructure", className)} ref={ref}>
                {children}
            </div>);
});
LayerBoxStructure.displayName = "LayerBoxStructure";
