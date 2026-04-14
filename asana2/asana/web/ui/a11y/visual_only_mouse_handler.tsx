import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Base } from "asana/web/ui/base/base";
import { createComponent, createHook } from "asana/web/ui/base/system";
import type { TypesAs, TypesOptions, TypesProps, Types, TypesHook } from "asana/web/ui/base/types";
import React from "react";
export const VisualOnlyMouseHandler: Types<VisualOnlyMouseHandlerOptions> = createComponent<VisualOnlyMouseHandlerOptions>(({ ref, children, ...props }) => {
    const htmlProps = useVisualOnlyMouseHandler(props);
    return (<Base {...htmlProps} as={props.as ?? defaultElement}>
                {children}
            </Base>);
});
VisualOnlyMouseHandler.displayName = "VisualOnlyMouseHandler";
const defaultElement = "div" as const;
type DefaultElement = typeof defaultElement;
export type VisualOnlyMouseHandlerProps<T extends TypesAs = DefaultElement> = TypesProps<VisualOnlyMouseHandlerOptions<T>>;
export type VisualOnlyMouseHandlerOptions<T extends TypesAs = DefaultElement> = TypesOptions<T> & {
    "data-testid"?: string;
    services: UiServiceSet;
};
export const useVisualOnlyMouseHandler: TypesHook<VisualOnlyMouseHandlerOptions> = createHook<VisualOnlyMouseHandlerOptions>(props => {
    return {
        id: props.id,
        className: props.className,
        onClick: props.onClick,
        onMouseDown: props.onMouseDown,
        onMouseEnter: props.onMouseEnter,
        onMouseLeave: props.onMouseLeave,
        onMouseMove: props.onMouseMove,
        "data-testid": props["data-testid"],
        role: "presentation",
    };
});
