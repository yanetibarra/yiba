import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { debounce } from "asana/web/util/throttle_debounce/throttle_debounce";
import { pureComponent } from "luna/web/framework/pure_component";
import { useOnValueChange } from "luna/web/react/use_on_value_change";
import React from "react";
const DEFAULT_DELAY = 300;
export type DebouncedInputRenderInput<T> = (onInputChange: (value: T) => void, value: T, onBlur: () => void) => React.ReactNode;
export interface DebouncedInputProps<T> {
    renderInput: DebouncedInputRenderInput<T>;
    value: T;
    onInputCommit: (value: T) => void;
    onInputChange?: (value: T) => void;
    delay?: number;
    services: UiServiceSet;
}
export type DebouncedInput<T = string> = DebouncedInputHandle<T>;
type DebouncedInputHandle<T = string> = {
    value: () => T;
    commitChanges: () => void;
    clearPendingChanges: () => void;
};
function DebouncedInputImplInner<T = string>({ value: controlledValue, services, delay, onInputCommit, onInputChange, renderInput, }: DebouncedInputProps<T>, ref: React.Ref<DebouncedInputHandle<T>>): React.ReactElement {
    const [pendingValue, setPendingValue] = React.useState<T | null>(null);
    const arePendingChangesCurrentRef = React.useRef<boolean>(true);
    const pendingValueRef = React.useRef<T | null>(null);
    const controlledValueRef = React.useRef<T>(controlledValue);
    const prevControlledValueRef = React.useRef<T>(controlledValue);
    pendingValueRef.current = pendingValue;
    prevControlledValueRef.current = controlledValueRef.current;
    controlledValueRef.current = controlledValue;
    const clearPendingChanges = React.useCallback(() => {
        arePendingChangesCurrentRef.current = false;
        setPendingValue(null);
    }, []);
    const clearPendingChangesFnRef = React.useRef<() => void>(() => { });
    clearPendingChangesFnRef.current = clearPendingChanges;
    const debouncedCommit = React.useMemo(() => debounce(() => {
        if (arePendingChangesCurrentRef.current &&
            pendingValueRef.current !== null &&
            pendingValueRef.current !== controlledValueRef.current) {
            clearPendingChangesFnRef.current();
            onInputCommit(pendingValueRef.current!);
        }
    }, delay ?? DEFAULT_DELAY, services.chronometer), [delay, services.chronometer, onInputCommit]);
    React.useEffect(() => {
        return () => {
            debouncedCommit.release();
        };
    }, [debouncedCommit]);
    useOnValueChange(onInputCommit, prevOnInputCommit => {
        if (arePendingChangesCurrentRef.current && pendingValueRef.current !== null) {
            if (pendingValueRef.current !== prevControlledValueRef.current) {
                prevOnInputCommit(pendingValueRef.current);
            }
            setPendingValue(null);
        }
        arePendingChangesCurrentRef.current = true;
    });
    const value = React.useCallback((): T => {
        if (!arePendingChangesCurrentRef.current) {
            return controlledValueRef.current;
        }
        return pendingValueRef.current ?? controlledValueRef.current;
    }, []);
    const commitChanges = React.useCallback(() => {
        if (arePendingChangesCurrentRef.current &&
            pendingValueRef.current !== null &&
            pendingValueRef.current !== controlledValueRef.current) {
            onInputCommit(pendingValueRef.current);
            clearPendingChanges();
        }
    }, [onInputCommit, clearPendingChanges]);
    const handleInputChange = React.useCallback((nextValue: T) => {
        arePendingChangesCurrentRef.current = true;
        setPendingValue(nextValue);
        debouncedCommit.invoke();
        onInputChange?.(nextValue);
    }, [onInputChange, debouncedCommit]);
    React.useImperativeHandle(ref, () => ({
        value,
        commitChanges,
        clearPendingChanges,
    }), [value, commitChanges, clearPendingChanges]);
    const onUnmountFlushChangesRef = React.useRef<(() => void) | null>(null);
    React.useEffect(() => {
        onUnmountFlushChangesRef.current = commitChanges;
    }, [commitChanges]);
    React.useEffect(() => {
        return () => {
            onUnmountFlushChangesRef.current?.();
        };
    }, []);
    const currentValue = !arePendingChangesCurrentRef.current
        ? controlledValue
        : (pendingValue ?? controlledValue);
    return <>{renderInput(handleInputChange, currentValue, commitChanges)}</>;
}
type DebouncedInputComponent = {
    <T = string>(props: DebouncedInputProps<T> & React.RefAttributes<DebouncedInputHandle<T>>): React.ReactElement;
    displayName: string;
};
export const DebouncedInput = pureComponent(React.forwardRef(DebouncedInputImplInner)) as DebouncedInputComponent;
DebouncedInput.displayName = "DebouncedInput";
