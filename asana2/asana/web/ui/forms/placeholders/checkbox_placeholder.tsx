import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import React from "react";
export const CheckboxPlaceholder: React.FC<{}> = () => {
    return <div aria-hidden className={withHighlightSol("CheckboxPlaceholder")}/>;
};
CheckboxPlaceholder.displayName = "CheckboxPlaceholder";
