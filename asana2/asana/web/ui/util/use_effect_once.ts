import React from "react";
export const useEffectOnce = (effect: React.EffectCallback): void => {
    React.useEffect(effect, []);
};
