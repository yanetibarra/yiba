export interface Rect {
    bottom: number;
    left: number;
    right: number;
    top: number;
}
export interface Size {
    height: number;
    width: number;
}
export interface Vector {
    x: number;
    y: number;
}
export const doRectsIntersect = (rect1: Rect, rect2: Rect): boolean => {
    return (rect1.bottom >= rect2.top &&
        rect1.left <= rect2.right &&
        rect1.right >= rect2.left &&
        rect1.top <= rect2.bottom);
};
