import { AriaHidden } from "asana/web/ui/a11y/aria_hidden";
import { ScreenReaderOnly } from "asana/web/ui/a11y/screen_reader_only";
import { type CustomizationColor, styleNameForColor } from "asana/web/ui/colors/color_helpers";
import type { IconProps } from "asana/web/ui/icons/icon";
import type { MiniIconProps } from "asana/web/ui/icons/mini_icon";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export enum CountWithIconCountPosition {
    Left = 1,
    Right
}
export type CountWithIconColor = CustomizationColor | "white" | "grayscale";
export enum CountWithIconCountSpacing {
    XXS
}
export interface CountWithIconProps {
    className?: string;
    colorScheme: CountWithIconColor;
    count: number;
    countPosition: CountWithIconCountPosition;
    countSpacing?: CountWithIconCountSpacing;
    icon: React.ReactElement<IconProps | MiniIconProps>;
    screenReaderText: string;
}
export const CountWithIcon: React.ForwardRefComponent<HTMLSpanElement, CountWithIconProps> = React.forwardRef((props: CountWithIconProps, ref: React.RefObject<HTMLSpanElement>) => {
    const renderCount = ({ count }: {
        count: number;
    }) => {
        return count > 0 ? <AriaHidden>{count}</AriaHidden> : null;
    };
    const countAndIcon = props.countPosition === CountWithIconCountPosition.Left
        ? [renderCount({ count: props.count }), props.icon]
        : [props.icon, renderCount({ count: props.count })];
    let colorStyle = "Grayscale";
    if (props.colorScheme === "white") {
        colorStyle = "White";
    }
    else if (props.colorScheme === "grayscale" || props.colorScheme === "none") {
        colorStyle = "Grayscale";
    }
    else {
        colorStyle = styleNameForColor(props.colorScheme);
    }
    return (<span ref={ref} className={withHighlightSol(cx({
            "CountWithIcon--xxsSpacing": props.countSpacing === CountWithIconCountSpacing.XXS,
        }, "CountWithIcon", `CountWithIcon--color${colorStyle}`, props.className))}>
                {props.count > 0 ? (<ScreenReaderOnly>{props.screenReaderText}</ScreenReaderOnly>) : null}
                {countAndIcon}
            </span>);
});
CountWithIcon.displayName = "CountWithIcon";
