import React from "react";
export type Handler<E extends React.SyntheticEvent<any>> = (event: E) => void;
export const useMergedHandlers = <E extends React.SyntheticEvent<any>>(handler1?: Handler<E>, handler2?: Handler<E>): Handler<E> => {
    return React.useCallback((event: E) => mergeHandlers(handler1, handler2)(event), [handler1, handler2]);
};
export const mergeHandlers = <E extends React.SyntheticEvent<any>>(handler1?: Handler<E>, handler2?: Handler<E>): Handler<E> => {
    return (event: E) => {
        handler1?.(event);
        handler2?.(event);
    };
};
