export const parentElement = (element: Element): Element | null | undefined => {
    if (element.parentElement) {
        return element.parentElement;
    }
    if (element.parentNode &&
        (element.parentNode as Element).hasAttribute) {
        return element.parentNode as Element;
    }
    return null;
};
export function findFirstAncestor(predicate: (e: Element) => boolean, initial: Element, includeInitial = false): Element | null {
    return findFirstAncestorInSubtree(predicate, initial, null, includeInitial);
}
export function findFirstAncestorInSubtree(predicate: (e: Element) => boolean, initial: Element, terminal: Element | null, includeInitial = false): Element | null {
    let elem = includeInitial ? initial : parentElement(initial);
    while (elem) {
        if (predicate(elem)) {
            return elem;
        }
        if (elem === terminal) {
            return null;
        }
        elem = parentElement(elem);
    }
    return null;
}
export function findFirstScrollableParent(initial: Element, { direction = "any", includeInitial = false, }: {
    direction?: "any" | "horizontal" | "vertical";
    includeInitial?: boolean;
} = {}): Element | null {
    const hasScrollableProperty = (e: Element, properties: string[]) => {
        const computedStyle = window.getComputedStyle(e);
        return (properties
            .map(p => computedStyle.getPropertyValue(p))
            .some((v: string) => v === "scroll" || v === "auto"));
    };
    const isScrollable = (e: Element) => {
        if (direction === "any") {
            return hasScrollableProperty(e, ["overflow", "overflow-x", "overflow-y"]);
        }
        if (direction === "horizontal") {
            return hasScrollableProperty(e, ["overflow", "overflow-x"]);
        }
        if (direction === "vertical") {
            return hasScrollableProperty(e, ["overflow", "overflow-y"]);
        }
        return false;
    };
    return findFirstAncestor(isScrollable, initial, includeInitial);
}
export function scrollHorizontallyIntoView(element: HTMLElement): void {
    const scrollableContainer = findFirstScrollableParent(element, { direction: "horizontal" });
    if (scrollableContainer) {
        scrollableContainer.scrollLeft = element.offsetLeft;
    }
}
export function scrollVerticallyIntoView(element: HTMLElement, scrollOptions?: ScrollOptions): void {
    const scrollableContainer = findFirstScrollableParent(element, { direction: "vertical" });
    if (scrollableContainer) {
        scrollableContainer.scroll({
            top: element.offsetTop,
            behavior: "smooth",
            ...scrollOptions,
        });
    }
}
export const getMetaTagByName = (name: string, documentService: Document = document): HTMLMetaElement | undefined => Array.from(documentService.getElementsByTagName("meta")).find(metaTag => metaTag.getAttribute("name") === name);
