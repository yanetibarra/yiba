import { functionComponentWithFeatureNameAsExecutionContext, type FunctionComponentWithFeatureNameAsExecutionContext, } from "asana/web/exception_handling/with_feature_name_as_execution_context";
import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import type { LunaUiEventWithActionLocation } from "asana/web/services/logging/logging_service";
import { SliderBase } from "asana/web/ui/a11y/slider_base";
import { MouseHeldListener } from "asana/web/ui/events/mouse_held_listener";
import { InaccessibleHoverAnchor, Side, Align, } from "asana/web/ui/layer_core/inaccessible_hover_anchor";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export type ResizeSliderDragSide = "right" | "left";
export interface ResizeSliderProps {
    dragAnchorClassName?: string;
    invisibleDragHandleClassName?: string;
    visibleLineClassName?: string;
    resizableElementWidth: number;
    setResizableElementWidth: (width: number) => void;
    minResizableElementWidth: number;
    maxResizableElementWidth: number;
    dragSide: ResizeSliderDragSide;
    onStartDrag?: () => void;
    onEndDrag?: (width: number) => void;
    onEndDragLogEvent?: LunaUiEventWithActionLocation;
    isHoveringOverride?: boolean;
    setIsHoveringOverride?: React.Dispatch<React.SetStateAction<boolean>>;
    isDraggingOverride?: boolean;
    setIsDraggingOverride?: (value: boolean) => void;
    dragToCollapse?: boolean;
    collapsedWidth?: number;
    isCollapsed?: boolean;
    toggleIsCollapsed?: () => void;
    collapseWidthTolerance?: number;
    services: UiServiceSet;
}
const DRAG_HANDLE_WIDTH = 8;
const InnerComponent: React.FC<ResizeSliderProps> = ({ dragAnchorClassName, invisibleDragHandleClassName, visibleLineClassName, resizableElementWidth, setResizableElementWidth, minResizableElementWidth, maxResizableElementWidth, dragSide, onStartDrag, onEndDrag, onEndDragLogEvent, isHoveringOverride, setIsHoveringOverride, isDraggingOverride, setIsDraggingOverride, dragToCollapse, collapsedWidth, isCollapsed, toggleIsCollapsed, collapseWidthTolerance, services, }) => {
    const sliderAnchorRef = React.useRef<HTMLDivElement>(null);
    const [localIsDragging, localSetIsDragging] = React.useState<boolean>(false);
    const isDragging = isDraggingOverride || localIsDragging;
    const setIsDragging = setIsDraggingOverride || localSetIsDragging;
    const [localIsHovering, localSetIsHovering] = React.useState<boolean>(false);
    const isHovering = isHoveringOverride || localIsHovering;
    const setIsHovering = setIsHoveringOverride || localSetIsHovering;
    const [dragStartX, setDragStartX] = React.useState<number>(0);
    const [dragDistance, setDragDistance] = React.useState<number>(0);
    const [resizableElementWidthAtDragStart, setResizableElementWidthAtDragStart] = React.useState<number>(0);
    const onMouseDown: React.MouseEventHandler = event => {
        onStartDrag?.();
        setIsDragging(true);
        setDragStartX(event.screenX);
        setDragDistance(0);
        setResizableElementWidthAtDragStart(dragToCollapse
            ? isCollapsed
                ? (collapsedWidth ?? 0)
                : resizableElementWidth
            : resizableElementWidth);
        event.preventDefault();
        event.stopPropagation();
    };
    const onMouseMove = (event: MouseEvent) => {
        const newDragDistance = dragSide === "left" ? dragStartX - event.screenX : event.screenX - dragStartX;
        if (dragDistance !== newDragDistance) {
            const newWidth = getValidResizeWidth(resizableElementWidthAtDragStart + newDragDistance, dragDistance < newDragDistance);
            setResizableElementWidth(newWidth);
            maybeToggleCollapseElement(newWidth, dragDistance < newDragDistance);
            setDragDistance(newDragDistance);
        }
    };
    const onMouseEnter = () => {
        setIsHovering(true);
    };
    const onMouseLeave = () => {
        setIsHovering(false);
    };
    const maybeToggleCollapseElement = (newWidth: number, isGettingLarger: boolean) => {
        if (!!dragToCollapse &&
            toggleIsCollapsed &&
            (shouldCollapse(newWidth, isGettingLarger) || shouldExpand(newWidth, isGettingLarger))) {
            toggleIsCollapsed();
        }
    };
    const onMouseUp = () => {
        if (onEndDragLogEvent) {
            services.logger.buildAndLogUserActionEvent({
                ...onEndDragLogEvent,
                prevWidth: resizableElementWidthAtDragStart,
                newWidth: resizableElementWidth,
            });
        }
        setIsDragging(false);
        setDragStartX(0);
        setDragDistance(0);
        setResizableElementWidthAtDragStart(0);
        if (onEndDrag) {
            onEndDrag(resizableElementWidth);
        }
    };
    const onClick: React.MouseEventHandler = event => {
        event.stopPropagation();
    };
    const getValidResizeWidth = (currentlyDraggedWidth: number, isGettingLarger: boolean) => {
        if (dragToCollapse) {
            return shouldBeCollapsed(currentlyDraggedWidth, isGettingLarger) && collapsedWidth
                ? collapsedWidth
                : Math.max(Math.min(currentlyDraggedWidth, maxResizableElementWidth), minResizableElementWidth);
        }
        return Math.max(Math.min(currentlyDraggedWidth, maxResizableElementWidth), minResizableElementWidth);
    };
    const isAtMaxWidth = () => resizableElementWidth >= maxResizableElementWidth;
    const isAtMinWidth = () => {
        return dragToCollapse ? isCollapsed : resizableElementWidth <= minResizableElementWidth;
    };
    const shouldBeCollapsed = (currentlyDraggedWidth: number, isGettingLarger: boolean) => {
        return (shouldCollapse(currentlyDraggedWidth, isGettingLarger) ||
            (isCollapsed && !shouldExpand(currentlyDraggedWidth, isGettingLarger)));
    };
    const shouldCollapse = (newWidth: number, isGettingLarger: boolean) => {
        return (!isGettingLarger &&
            !isCollapsed &&
            newWidth <= minResizableElementWidth - (collapseWidthTolerance ?? 40));
    };
    const shouldExpand = (newWidth: number, isGettingLarger: boolean) => {
        return (isGettingLarger &&
            isCollapsed &&
            newWidth >= (collapsedWidth ?? 0) + (collapseWidthTolerance ?? 40));
    };
    return (<MouseHeldListener onMouseDown={onMouseDown} onMouseMove={onMouseMove} onMouseUp={onMouseUp} renderChildren={enhancedMouseDown => (<InaccessibleHoverAnchor anchorRef={sliderAnchorRef} overrideIsVisible={isHovering} side={Side.Right} align={Align.Stretch} layer={<SliderBase className={cx({
                    "ResizeSlider-invisibleDragHandle--resizeLeft": dragSide === "left" ? isAtMinWidth() : isAtMaxWidth(),
                    "ResizeSlider-invisibleDragHandle--resizeRight": dragSide === "left" ? isAtMaxWidth() : isAtMinWidth(),
                }, "ResizeSlider-invisibleDragHandle", invisibleDragHandleClassName)} style={{
                    left: dragDistance - DRAG_HANDLE_WIDTH,
                }} onMouseDown={enhancedMouseDown} onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave} onClick={onClick} aria-valuenow={resizableElementWidth}/>} services={services}>
                    <div ref={sliderAnchorRef} className={cx({
                "ResizeSlider-dragAnchor--isHoveringOrDragging": isHovering || isDragging,
                "ResizeSlider-dragAnchor--isOnLeftSideOfResizableElement": dragSide === "left",
                "ResizeSlider-dragAnchor--isOnRightSideOfResizableElement": dragSide === "right",
            }, "ResizeSlider-dragAnchor", dragAnchorClassName)}>
                        <div className={cx("ResizeSlider-visibleLine", visibleLineClassName)}/>
                    </div>
                </InaccessibleHoverAnchor>)} services={services}/>);
};
InnerComponent.displayName = "ResizeSlider";
InnerComponent.featureName = "ResizeSlider";
export const ResizeSlider: FunctionComponentWithFeatureNameAsExecutionContext<ResizeSliderProps> = functionComponentWithFeatureNameAsExecutionContext(InnerComponent);
