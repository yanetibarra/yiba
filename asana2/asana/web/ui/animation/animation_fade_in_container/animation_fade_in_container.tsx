import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export interface AnimationFadeInContainerProps {
    animationLength?: number;
    animationDelay?: number;
    children: React.ReactNode;
}
export class AnimationFadeInContainer extends PureComponent<AnimationFadeInContainerProps, {}> {
    static readonly displayName = "AnimationFadeInContainer";
    render(): React.ReactNode {
        const animationLength = this.props.animationLength === undefined ? 3 : Math.max(this.props.animationLength, 0);
        const animationDelay = this.props.animationDelay === undefined ? 1 : Math.max(this.props.animationDelay, 0);
        return (<div className="AnimationFadeInContainer" style={{
                animation: `${animationLength}s animation-fadeIn backwards`,
                animationDelay: `${animationDelay}s`,
            }}>
                {this.props.children}
            </div>);
    }
}
