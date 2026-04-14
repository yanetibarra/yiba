import React from "react";
export type OnChange<T> = (prevValue: T, value: T) => void;
export type Equals<T> = (prevValue: T, value: T) => boolean;
export const useOnValueChange = <T extends any>(value: T, onChange: OnChange<T>, equals?: Equals<T>): void => {
    const prevValue = React.useRef(value);
    React.useEffect(() => {
        const resolvedEquals = equals ?? ((a, b) => a === b);
        if (!resolvedEquals(prevValue.current, value)) {
            onChange(prevValue.current, value);
            prevValue.current = value;
        }
    }, [value, onChange, equals]);
};
