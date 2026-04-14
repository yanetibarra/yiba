import TabKeyManager from "asana/web/keyboard_shortcuts/tab_key_manager";
import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ReleasableRef } from "luna/web/tsutil/releasable_ref";
import React from "react";
interface Params {
    trapOnMount?: boolean;
    trapOnContainer?: boolean;
    services: UiServiceSet;
}
function usePrevious<T>(value: T): React.MutableRefObject<T | undefined>["current"] {
    const ref = React.useRef<T>();
    React.useEffect(() => {
        ref.current = value;
    }, [value]);
    return ref.current;
}
export default function useFocusTrap({ trapOnMount = true, trapOnContainer = false, services, }: Params): <Type extends HTMLElement>(n: Type) => Type {
    const [activeElement, setActiveElement] = React.useState<HTMLElement>();
    const previousActiveElement = usePrevious(activeElement);
    const tabKeyManagerContext = React.useContext(TabKeyManager.Context);
    const focusListenerRef = React.useRef(new ReleasableRef());
    const tabContextRef = React.useRef(new ReleasableRef());
    const focusTrapContainerNodeRef = React.useRef<HTMLElement>();
    React.useEffect(() => {
        const focusListener = focusListenerRef.current;
        const tabContext = tabContextRef.current;
        const focusTrapContainer = focusTrapContainerNodeRef.current;
        focusListener.update(services.document.addEventListener("focusin", () => {
            setActiveElement(services.document.activeElement() as HTMLElement);
        }));
        if (tabKeyManagerContext && focusTrapContainer) {
            if (trapOnMount) {
                tabContext.update(tabKeyManagerContext.pushContext(focusTrapContainer));
            }
        }
        else {
            services.errorNotification.recordWarning("FocusTrap: missing TabKeyManager. Did you forget to mount with a AppUiContext?", {
                allowMultiple: true,
            });
        }
        return () => {
            focusListener.ensureReleased();
            tabContext.ensureReleased();
        };
    }, [services.document, services.errorNotification, tabKeyManagerContext, trapOnMount]);
    React.useEffect(() => {
        const tabContext = tabContextRef.current;
        const focusTrapContainer = focusTrapContainerNodeRef.current;
        const activeElementIsInFocusTrapContainer = activeElement && focusTrapContainer?.contains(activeElement);
        const activeElementIsFocusTrapContainer = activeElement === focusTrapContainer;
        const activeElementIsNotInFocusTrapContainer = activeElement && !focusTrapContainer?.contains(activeElement);
        const previousActiveElementIsNotInFocusTrapContainer = previousActiveElement && !focusTrapContainer?.contains(previousActiveElement);
        const transitionedOutOfTrap = activeElementIsNotInFocusTrapContainer;
        const transitionedIntoTrap = activeElementIsInFocusTrapContainer &&
            (trapOnContainer || !activeElementIsFocusTrapContainer) &&
            (!previousActiveElement || previousActiveElementIsNotInFocusTrapContainer);
        if (transitionedOutOfTrap) {
            tabContext.ensureReleased();
        }
        else if (tabKeyManagerContext && focusTrapContainer && transitionedIntoTrap) {
            tabContext.update(tabKeyManagerContext.pushContext(focusTrapContainer));
        }
    }, [activeElement, previousActiveElement, tabKeyManagerContext, trapOnContainer]);
    function focusTrapRef<Type extends HTMLElement>(n: Type) {
        return (focusTrapContainerNodeRef.current = n);
    }
    return focusTrapRef;
}
