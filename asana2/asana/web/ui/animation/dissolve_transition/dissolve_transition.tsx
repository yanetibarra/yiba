import { cx } from "asana/web/ui/util/class_names";
import React from "react";
import { CSSTransition, TransitionGroup } from "react-transition-group";
export type DissolveTransitionScale = "default" | "none";
export interface DissolveTransitionProps {
    children: React.ReactElement<{}>;
    scale?: DissolveTransitionScale;
}
export const DissolveTransition: React.FC<React.PropsWithChildren<DissolveTransitionProps>> = ({ children, scale = "default", }) => {
    if (!children) {
        return null;
    }
    const maybeWithScale = (className: string) => {
        return cx(className, { "DissolveTransition-transition--withScale": scale === "default" });
    };
    return (<TransitionGroup className="DissolveTransition">
            <CSSTransition key={React.Children.only(children).key} appear={false} exit timeout={5000} classNames={{
            enter: maybeWithScale("DissolveTransition-transition--enter"),
            enterActive: maybeWithScale("DissolveTransition-transition--enterActive"),
            exit: maybeWithScale("DissolveTransition-transition--exit"),
            exitActive: maybeWithScale("DissolveTransition-transition--exitActive"),
        }}>
                {children}
            </CSSTransition>
        </TransitionGroup>);
};
DissolveTransition.displayName = "DissolveTransition";
