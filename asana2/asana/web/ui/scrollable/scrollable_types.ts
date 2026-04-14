import type * as React from "react";
export type Direction = "vertical" | "horizontal" | "both";
export type HorizontalScrollDirection = "left" | "right";
export type VerticalScrollDirection = "up" | "down";
export type ScrollableEvent<T = HTMLElement> = React.UIEvent<T> & {
    horizontalDirection: HorizontalScrollDirection | null | undefined;
    verticalDirection: VerticalScrollDirection | null | undefined;
};
export type ScrollableEventHandler = (e: ScrollableEvent) => void;
