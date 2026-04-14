import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import React from "react";
export interface RequiredFieldIndicatorProps {
    services: UiServiceSet;
}
export const RequiredFieldIndicator: React.FC<RequiredFieldIndicatorProps> = ({ services }) => {
    return (<svg className={withHighlightSol("RequiredFieldIndicator")} viewBox="0 0 12 12" role="img">
            <path d="M 7.97721 7.61997 L 6.36863 6.50067 L 6.53619 8.43096 H 5.46381 L 5.63137 6.49397 L 4.02279 7.61997 L 3.5 6.66153 L 5.26944 5.85054 L 3.5 5.03284 L 4.02279 4.06099 L 5.63137 5.21381 L 5.46381 3.25 H 6.53619 L 6.36863 5.21381 L 7.97721 4.06099 L 8.5 5.03284 L 6.73727 5.85054 L 8.5 6.66153 L 7.97721 7.61997 Z"/>
            <title>{services.localization.tx("required [adj]")}</title>
        </svg>);
};
RequiredFieldIndicator.displayName = "RequiredFieldIndicator";
