import React from "react";
export function useSet<T>(): {
    items: Set<T>;
    addItems: (values: T[]) => void;
    removeItem: (value: T) => void;
    reset: () => void;
} {
    const [items, setItems] = React.useState(new Set<T>());
    const addItems = (values: T[]) => setItems(prev => {
        const result = new Set(prev);
        values.forEach(val => result.add(val));
        return result;
    });
    const removeItem = (value: T) => setItems(prev => {
        const result = new Set(prev);
        result.delete(value);
        return result;
    });
    const reset = () => setItems(new Set());
    return {
        items,
        addItems,
        removeItem,
        reset,
    };
}
