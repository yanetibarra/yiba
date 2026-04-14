import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { fillClassName, strokeClassName, } from "asana/web/ui/illustrations/story_telling/internal/storytelling_illustration_color_helpers";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React, { type ComponentType } from "react";
export interface StorytellingIllustrationProps {
    services: UiServiceSet;
    width: StorytellingIllustrationWidth;
}
export interface StorytellingIllustrationDefinitionProps extends StorytellingIllustrationProps {
    children: React.ReactElement<React.SVGProps<SVGPathElement>>[];
    displayName: string;
}
export type StorytellingIllustrationComponent = ComponentType<StorytellingIllustrationProps>;
export type StorytellingIllustrationWidth = "sizing-160" | "sizing-200" | "sizing-80" | "sizing-personalized-nux-intended-usage" | "sizing-120" | "sizing-400";
const widthClassName = {
    "sizing-160": "160",
    "sizing-200": "200",
    "sizing-80": "80",
    "sizing-personalized-nux-intended-usage": "96",
    "sizing-120": "120",
    "sizing-400": "400",
};
export const StorytellingIllustration: React.FC<StorytellingIllustrationDefinitionProps> = ({ displayName, children, width, services, }) => {
    return (<svg className={withHighlightSol(cx("StorytellingIllustration", `StorytellingIllustration--width${widthClassName[width]}`, displayName))} viewBox="0 0 200 200">
            {children.map((path, i) => {
            if (React.isValidElement(path) && path.type === "path") {
                const svgPath = path as React.ReactElement<React.SVGProps<SVGPathElement>>;
                const { stroke, fill, d } = svgPath.props;
                const strokeClass = strokeClassName(stroke);
                const fillClass = fillClassName(fill);
                return (<path key={i} className={cx({
                        [`StorytellingIllustration-path--stroke${strokeClass}`]: !!strokeClass,
                        [`StorytellingIllustration-path--fill${fillClass}`]: !!fillClass,
                    }, "StorytellingIllustration-path", displayName)} d={d}/>);
            }
            return null;
        })}
        </svg>);
};
StorytellingIllustration.displayName = "StorytellingIllustration";
