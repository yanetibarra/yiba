import * as FocusHelpers from "asana/web/focus_helpers/focus_helpers";
import ReactDOM from "react-dom";
export const extractTabOrder = (nodes: HTMLElement[]): HTMLElement[] => {
    const zeroTabStops: HTMLElement[] = [];
    const nonZeroTabStops: HTMLElement[] = [];
    nodes.forEach(node => {
        const tabIndex = node.tabIndex || 0;
        if (tabIndex === 0) {
            zeroTabStops.push(node);
        }
        else if (tabIndex > 0) {
            nonZeroTabStops.push(node);
        }
    });
    return nonZeroTabStops
        .map((node, index) => {
        return { node, index };
    })
        .sort((objA, objB) => {
        const tabIndexA = objA.node.tabIndex;
        const tabIndexB = objB.node.tabIndex;
        return tabIndexA === tabIndexB ? objA.index - objB.index : tabIndexA - tabIndexB;
    })
        .map(obj => obj.node)
        .concat(zeroTabStops);
};
const _focusInBatch = (node: HTMLElement) => {
    ReactDOM.unstable_batchedUpdates(() => {
        node.focus({ focusVisible: true });
    });
};
export const requestMoveFocus = (root: Document | Element, forward: boolean): void => {
    const nodes = FocusHelpers.focusableNodes(root);
    const focusedNode = document.activeElement as HTMLElement;
    if (focusedNode.tabIndex < 0) {
        let i = nodes.indexOf(focusedNode) + (forward ? 1 : -1);
        for (; 0 <= i && i < nodes.length; i += forward ? 1 : -1) {
            const node = nodes[i];
            if (node.tabIndex >= 0) {
                _focusInBatch(node);
                return;
            }
        }
    }
    const tabOrder = extractTabOrder(nodes);
    if (tabOrder.length === 0) {
        focusedNode.blur();
        return;
    }
    const indexInTabOrder = tabOrder.indexOf(focusedNode);
    if (indexInTabOrder === -1) {
        _focusInBatch(tabOrder[forward ? 0 : tabOrder.length - 1]);
    }
    else {
        const indexToFocus = (indexInTabOrder + (forward ? 1 : -1) + tabOrder.length) % tabOrder.length;
        _focusInBatch(tabOrder[indexToFocus]);
    }
};
