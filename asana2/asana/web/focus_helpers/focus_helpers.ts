export const isNaturallyFocusableTag = (tagName: string): boolean => {
    const tag = tagName.toUpperCase();
    return [
        "A",
        "AREA",
        "BUTTON",
        "SUMMARY",
        "IFRAME",
        "INPUT",
        "OBJECT",
        "SELECT",
        "TEXTAREA",
    ].includes(tag);
};
const isInertOrHasInertAncestor = (element: HTMLElement): boolean => {
    let current: Element | null = element;
    while (current) {
        if (current.hasAttribute("inert")) {
            return true;
        }
        current = current.parentElement;
    }
    return false;
};
export const focusableNodes = (root: Document | Element): HTMLElement[] => {
    const nodes: HTMLElement[] = [];
    const focusableQueryString = "a[href]," +
        "button:not([disabled])," +
        "iframe[name^=__privateStripeFrame]," +
        'input:not([disabled]):not([type="hidden"]),' +
        "select:not([disabled])," +
        "textarea:not([disabled])," +
        "[contenteditable]," +
        "[tabindex]";
    if ("matches" in root &&
        root.matches(focusableQueryString) &&
        !isInertOrHasInertAncestor(root as HTMLElement)) {
        nodes.push(root as HTMLElement);
    }
    (Array.prototype.slice.call(root.querySelectorAll(focusableQueryString)) as HTMLElement[]).forEach(node => {
        if (node.offsetParent === null) {
            return;
        }
        if (nodes.length > 0) {
            const lastFocusableNode = nodes[nodes.length - 1]!;
            if (lastFocusableNode.isContentEditable && lastFocusableNode.contains(node)) {
                return;
            }
        }
        if (window.getComputedStyle(node).visibility === "hidden") {
            return;
        }
        if (isInertOrHasInertAncestor(node)) {
            return;
        }
        nodes.push(node);
    });
    return nodes;
};
