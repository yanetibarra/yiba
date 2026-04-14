import * as Immutable from "immutable";
import * as React from "react";
export interface ToastManagerState {
    toasts: Immutable.List<React.ReactElement>;
    addToast: (toastComponent: React.ReactElement) => void;
    removeToast: (toastId: string) => boolean;
    removeAllToasts: () => void;
    nextId: string;
}
export const useToastManagerState = (): ToastManagerState => {
    const [toasts, setToasts] = React.useState<Immutable.List<React.ReactElement>>(Immutable.List());
    const [nextId, setNextId] = React.useState(0);
    const addToast = (toastComponent: React.ReactElement) => {
        setToasts(prevToasts => prevToasts.push(toastComponent));
        setNextId(prevNextId => prevNextId + 1);
    };
    const removeToast = (toastId: string): boolean => {
        const toastFound = !!toasts.find(toast => toast?.key === toastId);
        setToasts(prevToasts => prevToasts.filter(toast => toast?.key !== toastId).toList());
        return toastFound;
    };
    const removeAllToasts = () => setToasts(Immutable.List());
    return { toasts, addToast, removeToast, removeAllToasts, nextId: nextId.toString() };
};
