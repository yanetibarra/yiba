import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import * as Functions from "luna/web/tsutil/functions";
import React from "react";
interface ModalTransitionerContextType {
    isOpen: boolean;
    onHide: () => void;
}
export const ModalTransitionerContext: React.Context<ModalTransitionerContextType> = React.createContext<ModalTransitionerContextType>({
    isOpen: true,
    onHide: Functions.noop,
});
interface ModalTransitionerProps {
    renderModal: ({ onHide }: {
        onHide: () => void;
    }) => React.ReactNode;
    services: UiServiceSet;
    onHide: () => void;
}
export const ModalTransitioner: React.FC<ModalTransitionerProps> = ({ renderModal, onHide }) => {
    const [isOpen, setIsOpen] = React.useState(true);
    return (<ModalTransitionerContext.Provider value={{ isOpen, onHide }}>
            {renderModal({ onHide: () => setIsOpen(false) })}
        </ModalTransitionerContext.Provider>);
};
ModalTransitioner.displayName = "ModalTransitioner";
