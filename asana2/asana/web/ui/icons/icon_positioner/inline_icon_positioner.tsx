import { HStack } from "asana/web/ui/stack/h_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import type { TypographySize } from "asana/web/ui/typography/typography";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type Size = TypographySize;
export interface InlineIconPositionerProps extends React.PropsWithChildren<{}> {
    className?: string;
    size?: Size;
}
export const InlineIconPositioner: React.FC<InlineIconPositionerProps> = ({ children, className, size = "medium", }) => {
    return (<HStack className={withHighlightSol(cx("InlineIconPositioner", `InlineIconPositioner--${size}`, className), { type: "buildingBlock" })} align="center" justify="center" display="inline">
            {children}
        </HStack>);
};
InlineIconPositioner.displayName = "InlineIconPositioner";
