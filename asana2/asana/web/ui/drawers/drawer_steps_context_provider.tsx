import type { DrawerStepKey } from "asana/web/services/drawer_service";
import { pureComponent } from "luna/web/framework/pure_component";
import React, { useContext } from "react";
export type DrawerStepsBackMap = Record<DrawerStepKey, DrawerStepKey | null>;
interface DrawerStepTransitionDetails {
    direction: "forward" | "back" | null;
    currentStep: DrawerStepKey | null;
}
interface DrawerStepsContextValue {
    backMap: DrawerStepsBackMap;
    step: (stepKey: DrawerStepKey) => void;
    back: () => void;
    isRoot: (stepKey: DrawerStepKey) => boolean;
    transitionInfo: DrawerStepTransitionDetails;
}
const DrawerStepsContext: React.Context<DrawerStepsContextValue | undefined> = React.createContext<DrawerStepsContextValue | undefined>(undefined);
export const useDrawerStepper = (): DrawerStepsContextValue => {
    const value = useContext(DrawerStepsContext);
    if (!value) {
        throw new Error("useDrawerStepper must be used within a DrawerSteps component");
    }
    return value;
};
interface DrawerStepsContextProviderProps {
    currentStep: DrawerStepKey | null;
    isOpen: boolean;
    onShowStep: (stepKey: DrawerStepKey) => void;
    onCloseDrawer: () => void;
    backMap: DrawerStepsBackMap;
    children: React.ReactNode;
}
export const DrawerStepsContextProvider: React.FC<DrawerStepsContextProviderProps> = pureComponent(({ currentStep, isOpen, onShowStep, onCloseDrawer, backMap, children }) => {
    const rootKey = Object.keys(backMap).find(key => backMap[key] === null)!;
    const prevStepRef = React.useRef<DrawerStepKey | null>(null);
    const [direction, setDirection] = React.useState<"forward" | "back" | null>(null);
    React.useLayoutEffect(() => {
        const outgoingStep = prevStepRef.current;
        const incomingStep = currentStep;
        if (incomingStep && outgoingStep) {
            if (backMap[incomingStep] === outgoingStep) {
                setDirection("forward");
            }
            else if (backMap[outgoingStep] === incomingStep) {
                setDirection("back");
            }
        }
        else if (!incomingStep || !outgoingStep) {
            setDirection(null);
        }
        prevStepRef.current = incomingStep ?? null;
    }, [backMap, currentStep]);
    React.useEffect(() => {
        if (isOpen && !currentStep) {
            onShowStep(rootKey);
        }
    }, [isOpen, currentStep, rootKey, onShowStep]);
    const step = React.useCallback((stepKey: DrawerStepKey) => {
        onShowStep(stepKey);
    }, [onShowStep]);
    const back = React.useCallback(() => {
        if (!currentStep || !backMap[currentStep]) {
            onCloseDrawer();
            return;
        }
        const previousStep = backMap[currentStep];
        onShowStep(previousStep);
    }, [currentStep, backMap, onShowStep, onCloseDrawer]);
    const isRoot = React.useCallback((stepKey: DrawerStepKey) => {
        return stepKey === rootKey;
    }, [rootKey]);
    return (<DrawerStepsContext.Provider value={{
            backMap,
            step,
            back,
            isRoot,
            transitionInfo: {
                direction,
                currentStep,
            },
        }}>
                {children}
            </DrawerStepsContext.Provider>);
});
DrawerStepsContextProvider.displayName = "DrawerStepsContextProvider";
