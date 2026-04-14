import React from "react";
export const useUpdateEffect = (effect: () => void, dependencies?: React.DependencyList): void => {
    const isFirstRender = React.useRef(true);
    React.useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }
        effect();
    }, dependencies);
};
