import { type ResizeSliderDragSide, type ResizeSliderProps, ResizeSlider, } from "asana/web/ui/drag_drop/resize_slider/resize_slider";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface ResizeBorderProps extends Omit<ResizeSliderProps, "dragSide"> {
    children: React.ReactNode;
    onDrag?: () => void;
}
export const ResizeBorder: React.FC<ResizeBorderProps> = props => {
    const [isDragging, setIsDragging] = React.useState<boolean>(false);
    const [isHovering, setIsHovering] = React.useState<boolean>(false);
    const [isHoveringContent, setIsHoveringContent] = React.useState<boolean>(false);
    const setIsDraggingWithSideEffect = (newValue: boolean) => {
        setIsDragging(newValue);
        if (props.onDrag) {
            props.onDrag();
        }
    };
    const renderResizeSlider = (side: ResizeSliderDragSide) => {
        return (<div className={cx({
                "ResizeBorder-sliderWrapper--left": side === "left",
                "ResizeBorder-sliderWrapper--right": side === "right",
            }, "ResizeBorder-sliderWrapper")}>
                <ResizeSlider invisibleDragHandleClassName={cx({
                "ResizeBorder-invisibleDragHandle--left": side === "left",
                "ResizeBorder-invisibleDragHandle--right": side === "right",
            })} visibleLineClassName={cx({
                "ResizeBorder-visibleLine--weak": !isDragging && isHoveringContent,
            }, "ResizeBorder-visibleLine")} isDraggingOverride={isDragging} setIsDraggingOverride={setIsDraggingWithSideEffect} isHoveringOverride={isHovering || isHoveringContent} setIsHoveringOverride={setIsHovering} dragSide={side} {...props}/>
            </div>);
    };
    return (<div className="ResizeBorder">
            {renderResizeSlider("left")}
            
            <div className={cx({
            "ResizeBorder-contentWrapper--isDragging": isDragging,
        })} onMouseOver={() => {
            setIsHoveringContent(true);
        }} onMouseLeave={() => {
            setIsHoveringContent(false);
        }}>
                {props.children}
            </div>
            {renderResizeSlider("right")}
        </div>);
};
ResizeBorder.displayName = "ResizeBorder";
