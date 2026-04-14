function getNodeName(node: Node | Window): string {
    if (isNode(node)) {
        return (node.nodeName || "").toLowerCase();
    }
    return "#document";
}
function getWindow(node: any): typeof window {
    return node?.ownerDocument?.defaultView || window;
}
function getDocumentElement(node: Node | Window): HTMLElement {
    return ((isNode(node) ? node.ownerDocument : node.document) || window.document)
        ?.documentElement;
}
function isNode(value: unknown): value is Node {
    return value instanceof Node || value instanceof getWindow(value).Node;
}
function isElement(value: unknown): value is Element {
    return value instanceof Element || value instanceof getWindow(value).Element;
}
function isHTMLElement(value: unknown): value is HTMLElement {
    return value instanceof HTMLElement || value instanceof getWindow(value).HTMLElement;
}
function isShadowRoot(value: unknown): value is ShadowRoot {
    if (typeof ShadowRoot === "undefined") {
        return false;
    }
    return value instanceof ShadowRoot || value instanceof getWindow(value).ShadowRoot;
}
function isTopLayer(element: Element): boolean {
    return [":popover-open", ":modal"].some(selector => {
        try {
            return element.matches(selector);
        }
        catch {
            return false;
        }
    });
}
function isContainingBlock(elementOrCss: Element | CSSStyleDeclaration): boolean {
    const webkit = isWebKit();
    const css = isElement(elementOrCss) ? getComputedStyle(elementOrCss) : elementOrCss;
    return (css.transform !== "none" ||
        css.perspective !== "none" ||
        (css.containerType ? css.containerType !== "normal" : false) ||
        (!webkit && (css.backdropFilter ? css.backdropFilter !== "none" : false)) ||
        (!webkit && (css.filter ? css.filter !== "none" : false)) ||
        ["transform", "perspective", "filter"].some(value => (css.willChange || "").includes(value)) ||
        ["paint", "layout", "strict", "content"].some(value => (css.contain || "").includes(value)));
}
export function getContainingBlock(element: Element): HTMLElement | null {
    let currentNode: Node | null = getParentNode(element);
    while (isHTMLElement(currentNode) && !isLastTraversableNode(currentNode)) {
        if (isContainingBlock(currentNode)) {
            return currentNode;
        }
        else if (isTopLayer(currentNode)) {
            return null;
        }
        currentNode = getParentNode(currentNode);
    }
    return null;
}
function isWebKit(): boolean {
    if (typeof CSS === "undefined" || !CSS.supports) {
        return false;
    }
    return CSS.supports("-webkit-backdrop-filter", "none");
}
function isLastTraversableNode(node: Node): boolean {
    return ["html", "body", "#document"].includes(getNodeName(node));
}
function getComputedStyle(element: Element): CSSStyleDeclaration {
    return getWindow(element).getComputedStyle(element);
}
function getParentNode(node: Node): Node {
    if (getNodeName(node) === "html") {
        return node;
    }
    const result = (node as any).assignedSlot ||
        node.parentNode ||
        (isShadowRoot(node) && node.host) ||
        getDocumentElement(node);
    return isShadowRoot(result) ? result.host : result;
}
