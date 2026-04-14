import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { debounce } from "asana/web/util/throttle_debounce/throttle_debounce";
import React from "react";
export const DEFAULT_DELAY = 300;
export interface UseDebounceTextInputStateProps {
    services: UiServiceSet;
    delay?: number;
    onInputChange?: (value: string) => void;
    onInputCommit: (value: string) => void;
}
export interface UseDebounceTextInputStateState {
    value: string;
    committedValue: string;
    hasPendingChanges: boolean;
    setValue: (value: string) => void;
    setValueImmediate: (value: string) => void;
    commitImmediate: () => void;
}
export const useDebounceTextInputState = ({ services, delay = DEFAULT_DELAY, onInputChange, onInputCommit, }: UseDebounceTextInputStateProps): UseDebounceTextInputStateState => {
    const [value, setValue] = React.useState<string>("");
    const [committedValue, setCommittedValue] = React.useState<string>("");
    const [hasPendingChanges, setHasPendingChanges] = React.useState<boolean>(false);
    const committedValueRef = React.useRef<string>(committedValue);
    committedValueRef.current = committedValue;
    const prevOnInputCommitRef = React.useRef<((value: string) => void) | null>(null);
    const pendingValueRef = React.useRef<string | null>(null);
    const clearPendingChanges = React.useCallback(() => {
        pendingValueRef.current = null;
        setHasPendingChanges(false);
    }, []);
    const debouncedCommit = React.useMemo(() => debounce(() => {
        if (pendingValueRef.current !== null &&
            pendingValueRef.current !== committedValueRef.current) {
            const nextCommitted = pendingValueRef.current;
            clearPendingChanges();
            setCommittedValue(nextCommitted);
            onInputCommit(nextCommitted);
        }
    }, delay, services.chronometer), [delay, services.chronometer, onInputCommit, clearPendingChanges]);
    React.useEffect(() => {
        return () => {
            debouncedCommit.release();
        };
    }, [debouncedCommit]);
    React.useEffect(() => {
        if (onInputCommit !== prevOnInputCommitRef.current) {
            if (prevOnInputCommitRef.current !== null &&
                pendingValueRef.current !== null &&
                pendingValueRef.current !== committedValueRef.current) {
                prevOnInputCommitRef.current?.(pendingValueRef.current);
                clearPendingChanges();
            }
            prevOnInputCommitRef.current = onInputCommit;
        }
        return () => {
            if (pendingValueRef.current !== null &&
                pendingValueRef.current !== committedValueRef.current) {
                onInputCommit(pendingValueRef.current);
            }
        };
    }, [onInputCommit, clearPendingChanges]);
    const setValueImmediate = React.useCallback((nextValue: string) => {
        debouncedCommit.reset();
        setValue(nextValue);
        clearPendingChanges();
        setCommittedValue(nextValue);
    }, [debouncedCommit, clearPendingChanges, setCommittedValue]);
    const commitImmediate = React.useCallback(() => {
        if (pendingValueRef.current !== null &&
            pendingValueRef.current !== committedValueRef.current) {
            const nextCommitted = pendingValueRef.current;
            clearPendingChanges();
            setCommittedValue(nextCommitted);
            onInputCommit(nextCommitted);
        }
    }, [onInputCommit, clearPendingChanges]);
    const setValueAndScheduleCommit = React.useCallback((nextValue: string) => {
        setValue(nextValue);
        pendingValueRef.current = nextValue;
        setHasPendingChanges(nextValue !== committedValueRef.current);
        onInputChange?.(nextValue);
        debouncedCommit.invoke();
    }, [onInputChange, debouncedCommit]);
    return React.useMemo(() => ({
        value,
        committedValue,
        hasPendingChanges,
        setValue: setValueAndScheduleCommit,
        setValueImmediate,
        commitImmediate,
    }), [
        value,
        committedValue,
        hasPendingChanges,
        setValueAndScheduleCommit,
        setValueImmediate,
        commitImmediate,
    ]);
};
