import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Border, useSolPlaygroundTuningContext, } from "asana/web/sol_playground/context/sol_playground_tuning_context";
import { ButtonSecondaryPresentation } from "asana/web/ui/buttons/presentation/button_secondary_presentation";
import { HStack } from "asana/web/ui/stack/h_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import React, { useRef, useEffect, useCallback, useState, useLayoutEffect } from "react";
export type ButtonSegmentGroupSize = "small" | "medium" | "large" | "xlarge";
export interface ButtonSegmentGroupPresentationProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
    children: React.ReactNode;
    selectedIndex: number;
    size?: ButtonSegmentGroupSize;
    services: UiServiceSet;
}
export const ButtonSegmentGroupPresentation: React.FC<React.PropsWithChildren<ButtonSegmentGroupPresentationProps>> = ({ className, children, selectedIndex, services, size = "medium", ...domProps }) => {
    const solPlaygroundTuningContext = useSolPlaygroundTuningContext();
    const containerRef = useRef<HTMLDivElement>(null);
    const segmentRefs = useRef<Array<HTMLDivElement | null>>([]);
    const [indicatorStyle, setIndicatorStyle] = useState<{
        left: number;
        right: number;
    } | null>(null);
    const updateIndicatorPosition = useCallback(() => {
        if (selectedIndex === -1 || !containerRef.current) {
            return;
        }
        const selectedButton = segmentRefs.current[selectedIndex];
        if (!selectedButton) {
            return;
        }
        const containerRect = containerRef.current.getBoundingClientRect();
        const buttonRect = selectedButton.getBoundingClientRect();
        setIndicatorStyle({
            left: buttonRect.left - containerRect.left,
            right: containerRect.right - buttonRect.right,
        });
    }, [selectedIndex]);
    useLayoutEffect(() => {
        updateIndicatorPosition();
    }, [updateIndicatorPosition]);
    useEffect(() => {
        const releasable = services.window.addEventListener("resize", updateIndicatorPosition);
        return () => releasable.release();
    }, [services.window, updateIndicatorPosition]);
    const childrenWithRefs = React.Children.map(children, (child, index) => {
        if (!React.isValidElement(child)) {
            return child;
        }
        const childProps = child.props as {
            className?: string;
            ref?: React.Ref<HTMLDivElement>;
        };
        const childRef = (child as {
            ref?: React.Ref<HTMLDivElement>;
        }).ref;
        return React.cloneElement(child, {
            ref: (node: HTMLDivElement | null) => {
                segmentRefs.current[index] = node;
                if (typeof childRef === "function") {
                    childRef(node);
                }
                else if (childRef) {
                    (childRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
                }
            },
            className: cx("ButtonSegmentGroupPresentation-segment", childProps.className),
        });
    });
    return (<HStack {...domProps} ref={containerRef} display="inline" align="center" className={withHighlightSol(cx("ButtonSegmentGroupPresentation", className, {
            "ButtonSegmentGroupPresentation--playgroundBorderRadiusSoft": solPlaygroundTuningContext?.border === Border.Soft,
            "ButtonSegmentGroupPresentation--playgroundBorderRadiusSharp": solPlaygroundTuningContext?.border === Border.Sharp,
        }), {
            type: "buildingBlock",
        })}>
            {indicatorStyle && (<ButtonSecondaryPresentation services={services} size={size} aria-hidden className="ButtonSegmentGroupPresentation-indicator" style={{
                left: indicatorStyle.left,
                right: indicatorStyle.right,
            }}/>)}
            {childrenWithRefs}
        </HStack>);
};
ButtonSegmentGroupPresentation.displayName = "ButtonSegmentGroupPresentation";
