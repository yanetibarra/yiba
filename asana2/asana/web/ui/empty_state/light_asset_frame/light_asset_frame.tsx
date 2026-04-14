import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface LightAssetFrameProps {
    className?: string;
    children?: React.ReactNode;
}
export const LightAssetFrame: React.FC<LightAssetFrameProps> = ({ className, children }) => {
    return <div className={withHighlightSol(cx("LightAssetFrame", className))}>{children}</div>;
};
LightAssetFrame.displayName = "LightAssetFrame";
