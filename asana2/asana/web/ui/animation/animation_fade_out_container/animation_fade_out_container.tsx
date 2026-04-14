import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export interface AnimationFadeOutContainerProps {
    animationLength?: number;
    animationDelay?: number;
    children: React.ReactNode;
}
export class AnimationFadeOutContainer extends PureComponent<AnimationFadeOutContainerProps, {}> {
    static readonly displayName = "AnimationFadeOutContainer";
    render(): React.ReactNode {
        const animationLength = this.props.animationLength === undefined ? 1 : Math.max(this.props.animationLength, 0);
        const animationDelay = this.props.animationDelay === undefined ? 1.5 : Math.max(this.props.animationDelay, 0);
        return (<div className="AnimationFadeOutContainer" style={{
                animation: `${animationLength}s animation-fadeOut forwards`,
                animationDelay: `${animationDelay}s`,
            }}>
                {this.props.children}
            </div>);
    }
}
