import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { LayerBoundsContext } from "asana/web/ui/layer_core/context/layer_bounds_context";
import { HStack } from "asana/web/ui/stack/h_stack";
import type { StackJustify } from "asana/web/ui/stack/stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import cx from "asana/web/ui/util/class_names";
import React from "react";
export interface ModalBufferProps {
    className?: string;
    isFullHeight?: boolean;
    services: UiServiceSet;
    isResponsive?: boolean;
    justify?: StackJustify;
}
export const ModalBuffer: {
    ({ className, isFullHeight, children, services, isResponsive, justify, }: React.PropsWithChildren<ModalBufferProps>): JSX.Element;
    displayName: string;
} = ({ className, isFullHeight, children, services, isResponsive, justify, }: React.PropsWithChildren<ModalBufferProps>) => {
    return (<LayerBoundsContext render={ref => (<VStack align="stretch" className={cx({
                "ModalBuffer--isFullHeight": !!isFullHeight,
                "ModalBuffer--notResponsive": !isResponsive,
                "ModalBuffer--responsive": isResponsive,
            }, "ModalBuffer", className)} justify={justify ?? "space-between"} ref={ref}>
                    <div className="ModalBuffer-topBuffer"/>
                    <HStack align="stretch" className={cx({ "ModalBuffer-content--isFullHeight": !!isFullHeight }, "ModalBuffer-content")} justify="center">
                        {children}
                    </HStack>
                    <div className="ModalBuffer-bottomBuffer"/>
                </VStack>)}/>);
};
ModalBuffer.displayName = "ModalBuffer";
