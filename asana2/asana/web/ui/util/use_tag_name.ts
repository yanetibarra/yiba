import React from "react";
export const useTagName = (refOrElement?: React.RefObject<HTMLElement> | HTMLElement | null, type?: string | React.ComponentType): string | undefined => {
    const stringOrUndefined = (value?: string | React.ComponentType) => {
        if (typeof value !== "string") {
            return;
        }
        return value;
    };
    const [tagName, setTagName] = React.useState(() => stringOrUndefined(type));
    React.useLayoutEffect(() => {
        const element = refOrElement && "current" in refOrElement ? refOrElement.current : refOrElement;
        setTagName(element?.tagName.toLowerCase() || stringOrUndefined(type));
    }, [refOrElement, type]);
    return tagName;
};
