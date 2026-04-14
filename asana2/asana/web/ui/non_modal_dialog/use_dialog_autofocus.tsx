import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import React from "react";
export default function useDialogAutofocus({ dialogRef, services, }: {
    dialogRef: React.RefObject<HTMLElement>;
    services: UiServiceSet;
}): void {
    React.useEffect(() => {
        const currentFocusedElement = services.document.activeElement() as HTMLElement;
        if (!dialogRef.current?.contains(currentFocusedElement)) {
            dialogRef.current?.focus();
        }
    }, []);
}
