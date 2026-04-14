import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { useLayerBoundsContext } from "asana/web/ui/layer_core/context/layer_bounds_context";
import { Align, Side } from "asana/web/ui/layer_core/position/constants";
import type * as Cartesian from "asana/web/util/cartesian/cartesian";
import React from "react";
export interface BoundedLayerPositionerProps {
    anchorTop: number;
    anchorBottom: number;
    anchorLeft: number;
    anchorRight: number;
    layerSide: Side;
    layerAlign: Align;
    services: UiServiceSet;
    boundingRect?: Cartesian.Rect;
    ignoreBounds?: boolean;
}
const useMemoizedRect = (rect: Cartesian.Rect) => {
    return React.useMemo(() => {
        return {
            top: rect.top,
            bottom: rect.bottom,
            left: rect.left,
            right: rect.right,
        };
    }, [rect.top, rect.bottom, rect.left, rect.right]);
};
const useBoundingRectOrWindow = (props: {
    boundingRect?: Cartesian.Rect;
    services: UiServiceSet;
}) => {
    const boundingContainer = useLayerBoundsContext();
    const getBoundingRect = () => {
        if (props.boundingRect?.top &&
            props.boundingRect?.bottom &&
            props.boundingRect?.left &&
            props.boundingRect?.right) {
            return {
                top: props.boundingRect.top,
                bottom: props.boundingRect.bottom,
                left: props.boundingRect.left,
                right: props.boundingRect.right,
            };
        }
        if (boundingContainer) {
            const boundingRect = boundingContainer.getBoundingClientRect();
            return {
                top: boundingRect.top,
                bottom: boundingRect.bottom,
                left: boundingRect.left,
                right: boundingRect.right,
            };
        }
        const window = props.services.window;
        return {
            bottom: window.innerHeight(),
            left: 0,
            right: window.innerWidth(),
            top: 0,
        };
    };
    return useMemoizedRect(getBoundingRect());
};
const useLayerSize = (services: UiServiceSet) => {
    const layerContainerRef = React.useRef<HTMLDivElement>(null);
    const [layerWidth, setLayerWidth] = React.useState<number>(0);
    const [layerHeight, setLayerHeight] = React.useState<number>(0);
    const layerSize = React.useMemo(() => ({
        width: layerWidth,
        height: layerHeight,
    }), [layerHeight, layerWidth]);
    const updateLayerSize = React.useCallback(() => {
        if (!layerContainerRef.current) {
            return;
        }
        const layerRect = layerContainerRef.current.getBoundingClientRect();
        const width: number = layerRect.width || layerRect.right - layerRect.left;
        const height: number = layerRect.height || layerRect.bottom - layerRect.top;
        setLayerWidth(width);
        setLayerHeight(height);
    }, []);
    React.useLayoutEffect(() => {
        updateLayerSize();
    }, [updateLayerSize, services.experiments]);
    return { layerSize, updateLayerSize, layerContainerRef };
};
export const useBoundedPositioning = (props: BoundedLayerPositionerProps): {
    layerContainerRef: React.RefObject<HTMLDivElement>;
    adjustedAlign: Align;
    adjustedSide: Side;
    adjustedAnchorTop: number;
    adjustedAnchorBottom: number;
    adjustedAnchorLeft: number;
    adjustedAnchorRight: number;
    updateLayerSize: () => void;
} => {
    const anchorRect = useMemoizedRect({
        top: props.anchorTop,
        bottom: props.anchorBottom,
        left: props.anchorLeft,
        right: props.anchorRight,
    });
    const boundingRect = useBoundingRectOrWindow({
        boundingRect: props.boundingRect,
        services: props.services,
    });
    const { layerSize, updateLayerSize, layerContainerRef } = useLayerSize(props.services);
    const { adjustedSide, adjustedAlign, adjustedAnchorRect } = React.useMemo(() => {
        if (props.ignoreBounds) {
            return {
                adjustedAnchorRect: anchorRect,
                adjustedSide: props.layerSide,
                adjustedAlign: props.layerAlign,
            };
        }
        return getUpdatedLayout({
            defaultLayerAlign: props.layerAlign,
            defaultLayerSide: props.layerSide,
            anchorRect,
            boundingRect,
            layerSize,
        });
    }, [
        anchorRect,
        boundingRect,
        layerSize,
        props.ignoreBounds,
        props.layerAlign,
        props.layerSide,
    ]);
    return {
        layerContainerRef,
        adjustedAlign,
        adjustedSide,
        adjustedAnchorTop: adjustedAnchorRect.top,
        adjustedAnchorBottom: adjustedAnchorRect.bottom,
        adjustedAnchorLeft: adjustedAnchorRect.left,
        adjustedAnchorRight: adjustedAnchorRect.right,
        updateLayerSize,
    };
};
export function getUpdatedLayout({ defaultLayerAlign, defaultLayerSide, anchorRect, boundingRect, layerSize, }: {
    defaultLayerAlign: Align;
    defaultLayerSide: Side;
    anchorRect: Cartesian.Rect;
    boundingRect: Cartesian.Rect;
    layerSize: {
        width: number;
        height: number;
    };
}): {
    adjustedSide: Side;
    adjustedAlign: Align;
    adjustedAnchorRect: Cartesian.Rect;
} {
    const newAdjustedSide = maybeAdjustSide({
        layerSide: defaultLayerSide,
        anchorRect,
        boundingRect,
        layerSize,
    });
    const newAdjustedAlign = maybeAdjustAlign({
        layerSide: newAdjustedSide,
        layerAlign: defaultLayerAlign,
        anchorRect,
        boundingRect,
        layerSize,
    });
    const adjustedAnchorRect = maybeAdjustAnchorRect({
        layerSide: newAdjustedSide,
        layerAlign: newAdjustedAlign,
        anchorRect,
        boundingRect,
        layerSize,
    });
    return {
        adjustedSide: newAdjustedSide,
        adjustedAlign: newAdjustedAlign,
        adjustedAnchorRect,
    };
}
function maybeAdjustSide(attrs: {
    layerSide: Side;
    anchorRect: Cartesian.Rect;
    boundingRect: Cartesian.Rect;
    layerSize: {
        width: number;
        height: number;
    };
}): Side {
    const { layerSide, anchorRect, boundingRect, layerSize } = attrs;
    if (layerSide === Side.Right || layerSide === Side.Left) {
        if (anchorRect.left - layerSize.width < boundingRect.left &&
            anchorRect.right + layerSize.width > boundingRect.right) {
            return maybeFlipSide({
                ...attrs,
                layerSide: Side.Below,
            });
        }
    }
    return maybeFlipSide(attrs);
}
function maybeFlipSide({ layerSide, anchorRect, boundingRect, layerSize, }: {
    layerSide: Side;
    anchorRect: Cartesian.Rect;
    boundingRect: Cartesian.Rect;
    layerSize: {
        width: number;
        height: number;
    };
}): Side {
    const aboveSpace = anchorRect.top - boundingRect.top - layerSize.height;
    const belowSpace = boundingRect.bottom - anchorRect.bottom - layerSize.height;
    const leftSpace = anchorRect.left - boundingRect.left - layerSize.width;
    const rightSpace = boundingRect.right - anchorRect.right - layerSize.width;
    switch (layerSide) {
        case Side.Above:
            if (layerSize.height > anchorRect.top - boundingRect.top) {
                if (belowSpace >= 0) {
                    return Side.Below;
                }
                if (rightSpace >= 0) {
                    return Side.Right;
                }
                if (leftSpace >= 0) {
                    return Side.Left;
                }
                if (belowSpace > aboveSpace) {
                    return Side.Below;
                }
            }
            return Side.Above;
        case Side.Below:
            if (layerSize.height > boundingRect.bottom - anchorRect.bottom) {
                if (aboveSpace >= 0) {
                    return Side.Above;
                }
                if (rightSpace >= 0) {
                    return Side.Right;
                }
                if (leftSpace >= 0) {
                    return Side.Left;
                }
                if (aboveSpace > belowSpace) {
                    return Side.Above;
                }
            }
            return Side.Below;
        case Side.Left:
            if (layerSize.width > anchorRect.left - boundingRect.left) {
                if (rightSpace >= 0) {
                    return Side.Right;
                }
                if (belowSpace >= 0) {
                    return Side.Below;
                }
                if (aboveSpace >= 0) {
                    return Side.Above;
                }
                if (rightSpace > leftSpace) {
                    return Side.Right;
                }
            }
            return Side.Left;
        case Side.Right:
            if (layerSize.width > boundingRect.right - anchorRect.right) {
                if (leftSpace >= 0) {
                    return Side.Left;
                }
                if (belowSpace >= 0) {
                    return Side.Below;
                }
                if (aboveSpace >= 0) {
                    return Side.Above;
                }
                if (leftSpace > rightSpace) {
                    return Side.Left;
                }
            }
            return Side.Right;
    }
}
function maybeAdjustAlign({ layerSide, layerAlign, anchorRect, boundingRect, layerSize, }: {
    layerSide: Side;
    layerAlign: Align;
    anchorRect: Cartesian.Rect;
    boundingRect: Cartesian.Rect;
    layerSize: {
        width: number;
        height: number;
    };
}): Align {
    switch (layerAlign) {
        case Align.Start:
            if (layerSide === Side.Above || layerSide === Side.Below) {
                if (isLayerRectOverflowingOnLeftAndRight({
                    anchorRect,
                    boundingRect,
                    layerSize,
                })) {
                    return maybeAdjustAlignIfOverflowsOnBothSides({
                        anchorRect,
                        boundingRect,
                        layerSize,
                        layerAlign,
                    });
                }
                else if (anchorRect.left + layerSize.width > boundingRect.right &&
                    anchorRect.right - layerSize.width >= boundingRect.left) {
                    return Align.End;
                }
            }
            if (layerSide === Side.Right || layerSide === Side.Left) {
                const spaceBelow = boundingRect.bottom - anchorRect.top - layerSize.height;
                if (spaceBelow >= 0) {
                    return Align.Start;
                }
                else {
                    const middleAnchor = (anchorRect.top + anchorRect.bottom) / 2;
                    const middleLayerHeight = layerSize.height / 2;
                    const middleAbove = middleAnchor - middleLayerHeight - boundingRect.top;
                    const middleBelow = boundingRect.bottom - middleAnchor - middleLayerHeight;
                    const alignments = [
                        {
                            alignment: Align.Start,
                            space: spaceBelow,
                        },
                        {
                            alignment: Align.End,
                            space: anchorRect.bottom - layerSize.height - boundingRect.top,
                        },
                        {
                            alignment: Align.Middle,
                            space: middleAbove > middleBelow ? middleBelow : middleAbove,
                        },
                    ];
                    const alignmentWithMaxSpace = alignments.reduce((previousAlignment, currentAlignment) => {
                        return previousAlignment.space > currentAlignment.space
                            ? previousAlignment
                            : currentAlignment;
                    });
                    return alignmentWithMaxSpace.alignment;
                }
            }
            break;
        case Align.End:
            if (layerSide === Side.Above || layerSide === Side.Below) {
                if (isLayerRectOverflowingOnLeftAndRight({
                    anchorRect,
                    boundingRect,
                    layerSize,
                })) {
                    return maybeAdjustAlignIfOverflowsOnBothSides({
                        anchorRect,
                        boundingRect,
                        layerSize,
                        layerAlign,
                    });
                }
                else if (anchorRect.right - layerSize.width < boundingRect.left &&
                    anchorRect.left + layerSize.width <= boundingRect.right) {
                    return Align.Start;
                }
            }
            if (layerSide === Side.Right || layerSide === Side.Left) {
                const fallsOffScreenAbove = anchorRect.bottom - layerSize.height < boundingRect.top;
                const fitsOnScreenBelow = anchorRect.top + layerSize.height <= boundingRect.bottom;
                if (fallsOffScreenAbove) {
                    if (fitsOnScreenBelow) {
                        return Align.Start;
                    }
                    return Align.Middle;
                }
            }
            break;
        case Align.Middle:
            if (layerSide === Side.Above || layerSide === Side.Below) {
                if (isLayerRectOverflowingOnLeftAndRight({
                    anchorRect,
                    boundingRect,
                    layerSize,
                })) {
                    return maybeAdjustAlignIfOverflowsOnBothSides({
                        anchorRect,
                        boundingRect,
                        layerSize,
                        layerAlign,
                    });
                }
                else if ((anchorRect.left + anchorRect.right) / 2 + layerSize.width / 2 >
                    boundingRect.right &&
                    anchorRect.right - layerSize.width >= boundingRect.left) {
                    return Align.End;
                }
                else if ((anchorRect.left + anchorRect.right) / 2 - layerSize.width / 2 <
                    boundingRect.left &&
                    anchorRect.left + layerSize.width <= boundingRect.right) {
                    return Align.Start;
                }
            }
            if (layerSide === Side.Right || layerSide === Side.Left) {
                if ((anchorRect.top + anchorRect.bottom) / 2 + layerSize.height / 2 >
                    boundingRect.bottom &&
                    anchorRect.bottom - layerSize.height >= boundingRect.top) {
                    return Align.End;
                }
                else if ((anchorRect.top + anchorRect.bottom) / 2 - layerSize.width / 2 <
                    boundingRect.top &&
                    anchorRect.top + layerSize.height <= boundingRect.bottom) {
                    return Align.Start;
                }
            }
            break;
    }
    return layerAlign;
}
function maybeAdjustAnchorRect({ layerSide, layerAlign, anchorRect, boundingRect, layerSize, }: {
    layerSide: Side;
    layerAlign: Align;
    anchorRect: Cartesian.Rect;
    boundingRect: Cartesian.Rect;
    layerSize: {
        width: number;
        height: number;
    };
}): Cartesian.Rect {
    if (isAnchorBoxLargerThanLeftAndRightOfBoundingBox({
        layerSide,
        layerAlign,
        anchorRect,
        boundingRect,
    }) ||
        (isLayerRectOverflowingOnLeftAndRight({
            anchorRect,
            boundingRect,
            layerSize,
        }) &&
            (layerSide === Side.Above || layerSide === Side.Below))) {
        return {
            top: anchorRect.top,
            bottom: anchorRect.bottom,
            left: boundingRect.left,
            right: boundingRect.right,
        };
    }
    if (isAnchorBoxLargerThanTopAndBottomOfBoundingBox({
        layerSide,
        layerAlign,
        anchorRect,
        boundingRect,
    }) ||
        (isLayerRectOverflowingOnTopAndBottom({
            anchorRect,
            boundingRect,
            layerSize,
        }) &&
            (layerSide === Side.Right || layerSide === Side.Left))) {
        return {
            top: boundingRect.top,
            bottom: boundingRect.bottom,
            left: anchorRect.left,
            right: anchorRect.right,
        };
    }
    return anchorRect;
}
function maybeAdjustAlignIfOverflowsOnBothSides({ anchorRect, boundingRect, layerSize, layerAlign, }: {
    anchorRect: Cartesian.Rect;
    boundingRect: Cartesian.Rect;
    layerSize: {
        width: number;
        height: number;
    };
    layerAlign: Align;
}): Align {
    const leftOverflowAmount = boundingRect.left - (anchorRect.right - layerSize.width);
    const rightOverflowAmount = anchorRect.left + layerSize.width - boundingRect.right;
    if (layerAlign === Align.Middle) {
        return Align.Middle;
    }
    if (layerAlign === Align.Start || layerAlign === Align.End) {
        const alignDirection = leftOverflowAmount < rightOverflowAmount ? Align.End : Align.Start;
        return alignDirection;
    }
    return layerAlign;
}
function isLayerRectOverflowingOnLeftAndRight({ anchorRect, boundingRect, layerSize, }: {
    anchorRect: Cartesian.Rect;
    boundingRect: Cartesian.Rect;
    layerSize: {
        width: number;
        height: number;
    };
}): boolean {
    const leftOverflowAmount = boundingRect.left - (anchorRect.right - layerSize.width);
    const rightOverflowAmount = anchorRect.left + layerSize.width - boundingRect.right;
    const hasHorizontalOverflow = leftOverflowAmount > 0 && rightOverflowAmount > 0;
    return hasHorizontalOverflow;
}
function isLayerRectOverflowingOnTopAndBottom({ anchorRect, boundingRect, layerSize, }: {
    anchorRect: Cartesian.Rect;
    boundingRect: Cartesian.Rect;
    layerSize: {
        width: number;
        height: number;
    };
}): boolean {
    const topOverflowAmount = boundingRect.top - (anchorRect.bottom - layerSize.height);
    const bottomOverflowAmount = anchorRect.top + layerSize.height - boundingRect.bottom;
    const hasVerticalOverflow = topOverflowAmount > 0 && bottomOverflowAmount > 0;
    return hasVerticalOverflow;
}
function isAnchorBoxLargerThanLeftAndRightOfBoundingBox({ layerSide, layerAlign, anchorRect, boundingRect, }: {
    layerSide: Side;
    layerAlign: Align;
    anchorRect: Cartesian.Rect;
    boundingRect: Cartesian.Rect;
}): boolean {
    if (layerSide === Side.Above || layerSide === Side.Below) {
        if (layerAlign === Align.Middle) {
            if (anchorRect.left < boundingRect.left && anchorRect.right > boundingRect.right) {
                return true;
            }
        }
    }
    return false;
}
function isAnchorBoxLargerThanTopAndBottomOfBoundingBox({ layerSide, layerAlign, anchorRect, boundingRect, }: {
    layerSide: Side;
    layerAlign: Align;
    anchorRect: Cartesian.Rect;
    boundingRect: Cartesian.Rect;
}): boolean {
    if (layerSide === Side.Left || layerSide === Side.Right) {
        if (layerAlign === Align.Middle) {
            if (anchorRect.top < boundingRect.top && anchorRect.bottom > boundingRect.bottom) {
                return true;
            }
        }
    }
    return false;
}
