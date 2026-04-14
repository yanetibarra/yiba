import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { isPlaygroundAnimationEnabled, useSolPlaygroundTuningContext, } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { PresentationAria } from "asana/web/ui/a11y/presentation_aria";
import { useOpacityTransition } from "asana/web/ui/animation/use_opacity_transition";
import { useScaleTransition, type UseScaleTransformTransformOrigins, } from "asana/web/ui/animation/use_scale_transition";
import { LayerPositionContext } from "asana/web/ui/layer_core/context/layer_position_context";
import { useBoundedPositioning } from "asana/web/ui/layer_core/internal/use_bounded_positioning";
import { Align, Side } from "asana/web/ui/layer_core/position/constants";
import { DesignTokenThemeOverrideRegion, useDesignTokenThemeOverrideRegionContext, } from "asana/web/ui/scss/tokens/theme_override_region/design_token_theme_override_region";
import cx from "asana/web/ui/util/class_names";
import { mergeRefs } from "asana/web/ui/util/merge_refs";
import type * as Cartesian from "asana/web/util/cartesian/cartesian";
import React from "react";
export { Align, Side };
export interface LayerPositionerProps {
    className?: string;
    animatePositionChanges?: boolean;
    layerContents: React.ReactNode;
    services: UiServiceSet;
    isLayerVisible?: boolean;
    shouldAnimateOpenAndClosed?: boolean;
    anchorTop: number;
    anchorBottom: number;
    anchorLeft: number;
    anchorRight: number;
    layerSide: Side;
    layerAlign: Align;
    boundingRect?: Cartesian.Rect;
    ignoreBounds?: boolean;
}
export const LAYER_POSITIONER_LAYER_TEST_ID = "layer-positioner-layer";
const MaybeThemeOverrideRegion = ({ children, services, }: {
    children: React.ReactElement;
    services: UiServiceSet;
}) => {
    const { darkModeSettingOverride, flagOverrides } = useDesignTokenThemeOverrideRegionContext();
    if (darkModeSettingOverride) {
        return (<DesignTokenThemeOverrideRegion darkModeSetting={darkModeSettingOverride} flags={flagOverrides} services={services}>
                {children}
            </DesignTokenThemeOverrideRegion>);
    }
    return children;
};
const getTransformOrigin = ({ align, side, }: {
    align: Align;
    side: Side;
}): UseScaleTransformTransformOrigins => {
    if (side === Side.Above) {
        switch (align) {
            case Align.Start:
                return "bottomLeft";
            case Align.Middle:
                return "bottomCenter";
            case Align.End:
                return "bottomRight";
            case Align.Stretch:
                return "bottomCenter";
        }
    }
    else if (side === Side.Below) {
        switch (align) {
            case Align.Start:
                return "topLeft";
            case Align.Middle:
                return "topCenter";
            case Align.End:
                return "topRight";
            case Align.Stretch:
                return "topCenter";
        }
    }
    else if (side === Side.Left) {
        switch (align) {
            case Align.Start:
                return "topRight";
            case Align.Middle:
                return "centerRight";
            case Align.End:
                return "bottomRight";
            case Align.Stretch:
                return "centerRight";
        }
    }
    else {
        switch (align) {
            case Align.Start:
                return "topLeft";
            case Align.Middle:
                return "centerLeft";
            case Align.End:
                return "bottomLeft";
            case Align.Stretch:
                return "centerLeft";
        }
    }
};
interface MaybeLayerTransitionerProps {
    children: React.ReactNode;
    services: UiServiceSet;
    scaleClassName: string;
    opacityClassName: string;
}
const MaybeLayerTransitioner = ({ children, services, scaleClassName, opacityClassName, }: MaybeLayerTransitionerProps) => {
    const isAnimationsEnabled = isPlaygroundAnimationEnabled(useSolPlaygroundTuningContext());
    return isAnimationsEnabled ? (<div className={cx("LayerPositioner-transitioner", scaleClassName)}>
            <div className={cx("LayerPositioner-transitioner", opacityClassName)}>{children}</div>
        </div>) : (<>{children}</>);
};
export const LayerPositioner: React.FC<LayerPositionerProps> = ({ className = "", layerContents, animatePositionChanges, services, isLayerVisible = true, shouldAnimateOpenAndClosed = false, ...boundingPositionProps }) => {
    const { layerContainerRef, adjustedSide: layerSide, adjustedAlign: layerAlign, adjustedAnchorTop: anchorTop, adjustedAnchorBottom: anchorBottom, adjustedAnchorLeft: anchorLeft, adjustedAnchorRight: anchorRight, updateLayerSize, } = useBoundedPositioning({
        ...boundingPositionProps,
        services,
    });
    const playgroundAnimationEnabled = isPlaygroundAnimationEnabled(useSolPlaygroundTuningContext());
    const { className: scaleClassName, isOpen } = useScaleTransition({
        isOpen: isLayerVisible,
        isDisabled: !playgroundAnimationEnabled || !shouldAnimateOpenAndClosed,
        transformOrigin: getTransformOrigin({
            align: layerAlign,
            side: layerSide,
        }),
        services,
    });
    const { className: opacityClassName } = useOpacityTransition({
        isDisabled: !playgroundAnimationEnabled || !shouldAnimateOpenAndClosed,
        isOpen: isLayerVisible,
        services,
    });
    const resizingDivRef = React.useRef<HTMLDivElement>();
    React.useLayoutEffect(() => {
        try {
            const resizeObserver = updateLayerSize
                ? new ResizeObserver(() => updateLayerSize())
                : null;
            if (resizeObserver && resizingDivRef.current) {
                resizeObserver.observe(resizingDivRef.current);
                return () => {
                    resizeObserver.disconnect();
                };
            }
        }
        catch {
        }
        return () => { };
    }, [isOpen]);
    function _aboveOrBelow() {
        return layerSide === Side.Above || layerSide === Side.Below;
    }
    function _isDefaultSideAboveOrBelow() {
        return (boundingPositionProps.layerSide === Side.Above ||
            boundingPositionProps.layerSide === Side.Below);
    }
    function _sideClassName() {
        switch (layerSide) {
            case Side.Below:
                return "below";
            case Side.Above:
                return "above";
            case Side.Left:
                return "left";
            case Side.Right:
                return "right";
        }
    }
    function _alignClassName() {
        switch (layerAlign) {
            case Align.Start:
                return _aboveOrBelow() ? "alignLeft" : "alignTop";
            case Align.Middle:
                return _aboveOrBelow() ? "alignCenter" : "alignMiddle";
            case Align.End:
                return _aboveOrBelow() ? "alignRight" : "alignBottom";
            case Align.Stretch:
                return "alignStretch";
            default:
                throw new Error(`Unexpected align: ${layerAlign}`);
        }
    }
    function _positionerX() {
        return _positionerCoord(Side.Left, Side.Right, anchorLeft, anchorRight);
    }
    function _positionerY() {
        return _positionerCoord(Side.Above, Side.Below, anchorTop, anchorBottom);
    }
    function _positionerCoord(side1: Side, side2: Side, x1: number, x2: number) {
        if (layerSide === side1) {
            return x1;
        }
        else if (layerSide === side2) {
            return x2;
        }
        else {
            switch (layerAlign) {
                case Align.Start:
                case Align.Stretch:
                    return x1;
                case Align.Middle:
                    return (x1 + x2) / 2;
                case Align.End:
                    return x2;
                default:
                    throw new Error(`Unexpected align: ${layerAlign}`);
            }
        }
    }
    const _stopPropagation = (event: React.SyntheticEvent) => {
        event.stopPropagation();
    };
    return isOpen ? (<PresentationAria className={cx("LayerPositioner", `LayerPositioner--${_alignClassName()}`, `LayerPositioner--${_sideClassName()}`, animatePositionChanges && "LayerPositioner--animatePositionChanges", className)} style={{
            transform: `translate3d(${_positionerX()}px, ${_positionerY()}px, 0px)`,
            top: 0,
            left: 0,
        }} onClick={_stopPropagation} onContextMenu={_stopPropagation}>
            <MaybeThemeOverrideRegion services={services}>
                <div ref={mergeRefs([layerContainerRef, resizingDivRef])} className="LayerPositioner-layer" style={layerAlign === Align.Stretch
            ? _isDefaultSideAboveOrBelow()
                ? { width: anchorRight - anchorLeft }
                : { height: anchorBottom - anchorTop }
            : undefined} data-testid={LAYER_POSITIONER_LAYER_TEST_ID}>
                    <LayerPositionContext.Provider value={{ layerSide, layerAlign }}>
                        <MaybeLayerTransitioner services={services} scaleClassName={scaleClassName} opacityClassName={opacityClassName}>
                            {layerContents}
                        </MaybeLayerTransitioner>
                    </LayerPositionContext.Provider>
                </div>
            </MaybeThemeOverrideRegion>
        </PresentationAria>) : null;
};
LayerPositioner.displayName = "LayerPositioner";
