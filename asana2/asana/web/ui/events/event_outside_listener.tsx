import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import * as LayerHelpers from "asana/web/ui/layer_core/helpers/layer_helpers";
import { FindAnchorDOMNode, type FindAnchorDOMNodeProps, } from "asana/web/ui/util/find_anchor_dom_node";
import { ReleasableRef } from "luna/web/tsutil/releasable_ref";
import React, { useLayoutEffect } from "react";
export type EventOutsideListenerEventName = "mousedown" | "focus" | "contextmenu" | "click";
export interface EventOutsideListenerProps {
    eventName: EventOutsideListenerEventName;
    isEnabled: boolean;
    onEventOutside: (event: Event) => void;
    services: UiServiceSet;
    elementRef: React.RefObject<HTMLElement | null>;
    updateElementRef?: () => void;
}
export const EventOutsideListener: React.FC<React.PropsWithChildren<EventOutsideListenerProps>> = ({ children, ...props }) => {
    useEventOutsideListener(props);
    return <>{children}</>;
};
EventOutsideListener.displayName = "EventOutsideListener";
export const useEventOutsideListener = ({ eventName, isEnabled, onEventOutside, services, elementRef, updateElementRef, }: EventOutsideListenerProps): void => {
    useLayoutEffect(() => {
        const releaseableRef = new ReleasableRef();
        const attachHandler = () => {
            const document = services.document;
            return document.addEventListener(eventName, onDocumentEvent, true);
        };
        const onDocumentEvent = (event: Event) => {
            try {
                updateElementRef?.();
            }
            catch (error) {
                services.errorNotification.recordWarning("useEventOutsideListener attempted to use findDOMNode on an unmounted component", {
                    error,
                    extraMessages: [error.message],
                    assigneeTaskId: "1202843871597503",
                });
            }
            const elementNode = elementRef.current;
            if (elementNode === null) {
                services.errorNotification.recordWarning("useEventOutsideListener's elementRef.current is null", {
                    assigneeTaskId: "1202843871597503",
                });
            }
            else {
                if (LayerHelpers.isElementOutsideNode({
                    element: event.target as Element,
                    node: elementNode,
                })) {
                    onEventOutside(event);
                }
            }
        };
        if (isEnabled) {
            releaseableRef.update(attachHandler());
        }
        return () => {
            releaseableRef.ensureReleased();
        };
    }, [
        elementRef,
        eventName,
        isEnabled,
        onEventOutside,
        services.document,
        services.errorNotification,
        updateElementRef,
    ]);
};
export interface DeprecatedEventOutsideListenerProps extends Omit<EventOutsideListenerProps, "elementRef" | "updateElementRef"> {
}
export const DeprecatedEventOutsideListener: React.FC<React.PropsWithChildren<DeprecatedEventOutsideListenerProps>> = ({ eventName, isEnabled, onEventOutside, services, children }) => {
    const render = React.useCallback<FindAnchorDOMNodeProps["render"]>(({ updateAnchorRef, anchorRef }) => (<EventOutsideListener eventName={eventName} isEnabled={isEnabled} onEventOutside={onEventOutside} services={services} elementRef={anchorRef} updateElementRef={updateAnchorRef}>
                {children}
            </EventOutsideListener>), [eventName, isEnabled, onEventOutside, services, children]);
    return <FindAnchorDOMNode render={render}/>;
};
DeprecatedEventOutsideListener.displayName = "DeprecatedEventOutsideListener";
