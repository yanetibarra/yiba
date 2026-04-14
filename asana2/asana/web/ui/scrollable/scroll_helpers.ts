import type * as Cartesian from "asana/web/util/cartesian/cartesian";
const MAX_SCROLL_REGION_SIZE = 100;
const MAX_DRAG_RECT_SIZE = 100;
export function zeroOffset(offset: Cartesian.Vector): boolean {
    return offset.x === 0 && offset.y === 0;
}
export function scroll(scrollWindow: Element, offset: Cartesian.Vector): void {
    scrollWindow.scrollLeft += offset.x;
    scrollWindow.scrollTop += offset.y;
}
export function pushScrollSpeed(dragRect: Cartesian.Rect, scrollWindow: Element, clientOffset: Cartesian.Vector | null, checkScrollWindowBoundary = false, scrollSpeedFunction: typeof defaultScrollSpeedFunction = defaultScrollSpeedFunction): Cartesian.Vector {
    if (!clientOffset) {
        return { x: 0, y: 0 };
    }
    const boundingRect = scrollWindow.getBoundingClientRect();
    return {
        x: !checkScrollWindowBoundary ||
            _between(clientOffset.y, boundingRect.top, boundingRect.bottom)
            ? _horizontalPushScrollSpeed(dragRect, boundingRect, clientOffset, scrollSpeedFunction)
            : 0,
        y: !checkScrollWindowBoundary ||
            _between(clientOffset.x, boundingRect.left, boundingRect.right)
            ? _verticalPushScrollSpeed(dragRect, boundingRect, clientOffset, scrollSpeedFunction)
            : 0,
    };
}
export function defaultScrollSpeedFunction(x: number): number {
    return Math.max(Math.round(10 * x), 1);
}
function _between(x: number, low: number, high: number) {
    return x >= low && x <= high;
}
function _horizontalPushScrollSpeed(dragRect: Cartesian.Rect, boundingRect: Cartesian.Rect, clientOffset: Cartesian.Vector, scrollSpeedFunction: (x: number) => number) {
    const scrollRegionSize = boundingRect.right - boundingRect.left;
    const offsetBegin = Math.max(dragRect.left, clientOffset.x - MAX_DRAG_RECT_SIZE) - boundingRect.left;
    const offsetEnd = Math.min(dragRect.right, clientOffset.x + MAX_DRAG_RECT_SIZE) - boundingRect.left;
    return _pushScrollSpeed(offsetBegin, offsetEnd, scrollRegionSize, scrollSpeedFunction);
}
function _verticalPushScrollSpeed(dragRect: Cartesian.Rect, boundingRect: Cartesian.Rect, clientOffset: Cartesian.Vector, scrollSpeedFunction: (x: number) => number) {
    const scrollRegionSize = boundingRect.bottom - boundingRect.top;
    const offsetBegin = Math.max(dragRect.top, clientOffset.y - MAX_DRAG_RECT_SIZE) - boundingRect.top;
    const offsetEnd = Math.min(dragRect.bottom, clientOffset.y + MAX_DRAG_RECT_SIZE) - boundingRect.top;
    return _pushScrollSpeed(offsetBegin, offsetEnd, scrollRegionSize, scrollSpeedFunction);
}
function _pushScrollSpeed(offsetBegin: number, offsetEnd: number, totalScrollRegionSize: number, scrollSpeedFunction: (x: number) => number, pushScrollRatio = 1 / 5, maxScrollRegionSize = MAX_SCROLL_REGION_SIZE): number {
    const pushScrollRegionSize = Math.max(1, Math.min(totalScrollRegionSize * pushScrollRatio, maxScrollRegionSize));
    const begin = pushScrollRegionSize;
    const end = totalScrollRegionSize - pushScrollRegionSize;
    const negativeSpeed = -scrollSpeedFunction(Math.max(0, begin - offsetBegin) / pushScrollRegionSize);
    const positiveSpeed = scrollSpeedFunction(Math.max(0, offsetEnd - end) / pushScrollRegionSize);
    return negativeSpeed + positiveSpeed;
}
