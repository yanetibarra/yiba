import type { AnchorPosition } from "asana/web/ui/layer_core/use_throttled_position";
import type { ScrollableContext } from "asana/web/ui/scrollable/scrollable";
import * as React from "react";
export interface UseIsOutsideScrollParentOptions {
    context?: React.ContextType<typeof ScrollableContext>;
    anchorPosition: AnchorPosition;
}
export const useIsOutsideScrollParent = ({ context, anchorPosition, }: UseIsOutsideScrollParentOptions) => {
    const [isOutsideScrollParent, setIsOutsideScrollParent] = React.useState(false);
    React.useLayoutEffect(() => {
        if (context && context.scrollParent) {
            if (anchorPosition !== null) {
                const { anchorTop, anchorBottom, anchorLeft, anchorRight } = anchorPosition;
                const { top: scrollParentTop, bottom: scrollParentBottom, left: scrollParentLeft, right: scrollParentRight, } = context.scrollParent.getBoundingClientRect();
                const newIsOutsideScrollParent = anchorBottom < scrollParentTop ||
                    anchorTop > scrollParentBottom ||
                    anchorRight < scrollParentLeft ||
                    anchorLeft > scrollParentRight;
                if (newIsOutsideScrollParent !== isOutsideScrollParent) {
                    setIsOutsideScrollParent(newIsOutsideScrollParent);
                }
            }
        }
    }, [anchorPosition, context, isOutsideScrollParent]);
    return { isOutsideScrollParent };
};
