import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import * as LayerMap from "asana/web/ui/layer_core/helpers/layer_map";
import * as DomHelpers from "asana/web/util/dom_helpers/dom_helpers";
import ReleasableImpl from "luna/web/tsutil/releasable_impl";
import { ReleasableRef } from "luna/web/tsutil/releasable_ref";
export function isElementOutsideNode(attr: {
    element: Element;
    node: Node;
}): boolean {
    let element: null | undefined | Element = attr.element;
    while (element) {
        if (element === attr.node) {
            return false;
        }
        if (element.hasAttribute && element.hasAttribute(LayerMap.LAYER_ID_ATTRIBUTE_NAME)) {
            const layerIdString = element.getAttribute(LayerMap.LAYER_ID_ATTRIBUTE_NAME)!;
            element = LayerMap.layerOwner(parseInt(layerIdString, 10) as LayerMap.LayerId);
        }
        else {
            element = DomHelpers.parentElement(element);
        }
    }
    return true;
}
export function isAncestorDescendant(attr: {
    ancestor: Element;
    descendant: Element;
}): boolean {
    return !isElementOutsideNode({ element: attr.descendant, node: attr.ancestor });
}
export function focusAfterScroll(attr: {
    element: HTMLElement;
    services: UiServiceSet;
}): void {
    const { element } = attr;
    const scrollListenerRef = new ReleasableRef();
    const scrollableParent = DomHelpers.findFirstScrollableParent(element);
    if (scrollableParent && scrollableParent.scrollHeight > scrollableParent.clientHeight) {
        const eventListener = () => {
            element.focus({ preventScroll: true });
            scrollListenerRef.ensureReleased();
        };
        scrollableParent.addEventListener("scrollend", eventListener);
        scrollListenerRef.update(new ReleasableImpl(() => scrollableParent.removeEventListener("scrollend", eventListener)));
        element.scrollIntoView();
    }
    else {
        element.focus();
    }
}
