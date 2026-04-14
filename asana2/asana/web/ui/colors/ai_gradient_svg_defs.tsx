import * as React from "react";
export interface AiGradientDefsProps {
    id: string;
    useLegacyGradient?: boolean;
}
export const AiGradientSvgDefs: React.FC<AiGradientDefsProps> = ({ id, useLegacyGradient }) => {
    return (<defs>
            <linearGradient id={id} x1="0%" y1="3.4%" x2="82%" y2="123%" gradientUnits="userSpaceOnUse">
                <stop offset="0.27" className={useLegacyGradient
            ? "AiGradientSvgDefs-legacyStop1"
            : "AiGradientSvgDefs-stop1"}/>
                <stop offset="0.83" className={useLegacyGradient
            ? "AiGradientSvgDefs-legacyStop2"
            : "AiGradientSvgDefs-stop2"}/>
            </linearGradient>
        </defs>);
};
AiGradientSvgDefs.displayName = "AiGradientSvgDefs";
