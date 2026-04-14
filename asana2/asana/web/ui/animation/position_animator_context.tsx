import type { PositionAnimator } from "asana/web/ui/animation/position_animator";
import PureComponent from "luna/web/framework/pure_component";
import * as Lists from "luna/web/tsutil/lists";
import { checkShallowEqualityForProp } from "luna/web/tsutil/shallow_equal";
import React from "react";
export interface PositionAnimatorContextProps {
    animateOnChange: Record<string, unknown>;
    children?: React.ReactNode;
}
const defaultContextValue = {
    flipManager: {
        onPositionAnimatorMount: (el: PositionAnimator): void => { },
        onPositionAnimatorUnmount: (el: PositionAnimator): void => { },
    } as const,
} as const;
export type PositionAnimatorContextType = typeof defaultContextValue;
export const PositionAnimatorContext: React.Context<PositionAnimatorContextType> = React.createContext(defaultContextValue);
export class PositionAnimatorContextProvider extends PureComponent<PositionAnimatorContextProps, {}> {
    static readonly displayName = "PositionAnimatorContextProvider";
    private _positionAnimators: PositionAnimator[] = [];
    UNSAFE_componentWillReceiveProps(nextProps: PositionAnimatorContextProps): void {
        const currentAnimateProps = this.props.animateOnChange;
        const newAnimateProps = nextProps.animateOnChange;
        const keysWithChangedValues = Object.keys(currentAnimateProps).filter(key => {
            return !checkShallowEqualityForProp(currentAnimateProps[key], newAnimateProps[key]);
        });
        if (keysWithChangedValues.length > 0) {
            this._positionAnimators.forEach(el => el.onBeforeAnimateFromContext(keysWithChangedValues));
        }
    }
    render(): React.ReactNode {
        return (<PositionAnimatorContext.Provider value={this._contextValue}>
                {this.props.children}
            </PositionAnimatorContext.Provider>);
    }
    private _onPositionAnimatorMount = (el: PositionAnimator) => {
        this._positionAnimators.push(el);
    };
    private _onPositionAnimatorUnmount = (el: PositionAnimator) => {
        this._positionAnimators = Lists.remove(this._positionAnimators, el);
    };
    private readonly _contextValue: PositionAnimatorContextType = {
        flipManager: {
            onPositionAnimatorMount: this._onPositionAnimatorMount,
            onPositionAnimatorUnmount: this._onPositionAnimatorUnmount,
        },
    };
}
