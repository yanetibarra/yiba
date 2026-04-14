import React from "react";
let _idCounter = 0;
export const claim = () => {
    return `lui_${_idCounter++}`;
};
export const useUniqueId = (): string => {
    return React.useMemo(() => claim(), []);
};
