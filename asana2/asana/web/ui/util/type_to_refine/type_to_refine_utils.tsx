import React from "react";
export const getSearchableTermFromString = (label: string): string => {
    return label.replace(/[^0-9a-z]/gi, "");
};
export const getSearchableTermFromLabel = (label: React.ReactNode): string | null => {
    if (typeof label === "number") {
        return getSearchableTermFromString(label.toString());
    }
    if (typeof label === "string") {
        return getSearchableTermFromString(label);
    }
    if (label instanceof Array) {
        return label.map(getSearchableTermFromLabel).join("");
    }
    if (label && typeof label === "object" && React.isValidElement(label)) {
        return getSearchableTermFromLabel(label.props.children);
    }
    return null;
};
