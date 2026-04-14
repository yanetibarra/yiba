import shallowEqual from "luna/web/tsutil/shallow_equal";
import React from "react";
export function pureComponent<P>(Component: React.FC<P>, options?: PureComponentOptions<P>): React.NamedExoticComponent<P>;
export function pureComponent<T extends React.ComponentType<P>, P = {}>(Component: T, options?: PureComponentOptions<P>): React.MemoExoticComponent<T>;
export function pureComponent<P>(component: React.FC<P> | React.ComponentType<P>, options: PureComponentOptions<P> = {}) {
    const { memoizeIf } = options;
    const memoizedComponent = React.memo(component, memoizeIf
        ? (prevProps, nextProps) => memoizeIf(nextProps) && shallowEqual(prevProps, nextProps)
        : shallowEqual);
    (memoizedComponent as React.ExoticComponent<P> as PureExoticComponent<P>)[pureComponentOptionsSymbol] = options;
    return memoizedComponent;
}
interface PureComponentOptions<P> {
    memoizeIf?: (nextProps: Partial<P>) => boolean;
}
class PureComponent<P, S> extends React.Component<P, S> {
    shouldComponentUpdate(nextProps: P, nextState: S): boolean {
        return !shallowEqual(this.props, nextProps) || !shallowEqual(this.state, nextState);
    }
}
export function getPureComponentOptions<P extends object = {}>(component: React.FC<P>): PureComponentOptions<P> | undefined {
    return (component as PureExoticComponent<P>)[pureComponentOptionsSymbol];
}
const pureComponentOptionsSymbol: unique symbol = Symbol("pureComponent.options");
type PureExoticComponent<P> = React.ExoticComponent<P> & {
    [pureComponentOptionsSymbol]: PureComponentOptions<P>;
};
export { PureComponent as default };
