import { concatenateIds } from "asana/web/ui/util/ids";
import * as UniqueId from "asana/web/ui/util/unique_id";
import React from "react";
export interface BaseIconProps extends Pick<React.SVGAttributes<SVGElement>, "id" | "aria-labelledby" | "aria-describedby" | "viewBox" | "role"> {
    className?: string;
    ariaLabel?: string;
    children?: React.ReactNode;
    "data-testid"?: string;
}
export const BaseIcon: React.FC<BaseIconProps> = ({ className, ariaLabel, children, "data-testid": dataTestIdProp, ...svgAttributes }) => {
    const svgTitleId = React.useRef(`title${UniqueId.claim()}`).current;
    const ariaLabelledby = svgAttributes["aria-labelledby"];
    const { accessibilityAttributes, title, dataTestId } = ariaLabel
        ? {
            title: <title id={svgTitleId}>{ariaLabel}</title>,
            accessibilityAttributes: {
                "aria-labelledby": concatenateIds(ariaLabelledby, svgTitleId),
                role: "img",
            },
            dataTestId: undefined,
        }
        : {
            title: null,
            accessibilityAttributes: { "aria-hidden": true },
            dataTestId: dataTestIdProp,
        };
    return (<svg className={className} data-testid={dataTestId} {...svgAttributes} {...accessibilityAttributes} focusable="false">
            {title}
            {children}
        </svg>);
};
BaseIcon.displayName = "BaseIcon";
