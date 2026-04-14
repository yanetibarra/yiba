import type DocumentService from "asana/web/services/document_service/document_service";
import type WindowService from "asana/web/services/window/window_service";
import * as Functions from "luna/web/tsutil/functions";
export function copyTextToClipboard(text: string, documentService: DocumentService, onCopy: (event: ClipboardEvent) => void = Functions.noop, refocusPreviouslySelected = false): void {
    const prevSelectedElement = refocusPreviouslySelected ? documentService.activeElement() : null;
    const textArea = documentService.createElement("textarea") as HTMLTextAreaElement;
    textArea.style.position = "fixed";
    textArea.style.top = "0";
    textArea.style.left = "0";
    textArea.style.width = "2em";
    textArea.style.height = "2em";
    textArea.style.padding = "0";
    textArea.style.border = "none";
    textArea.style.outline = "none";
    textArea.style.boxShadow = "none";
    textArea.style.background = "transparent";
    textArea.value = text;
    documentService.body().appendChild(textArea);
    textArea.select();
    textArea.addEventListener("copy", onCopy);
    documentService.execCommand("copy");
    documentService.body().removeChild(textArea);
    maybeRefocusPreviouslySelectedElement(prevSelectedElement);
}
export function copyHtmlToClipboard(domNode: HTMLElement, windowService: WindowService, documentService: DocumentService, { refocusPreviouslySelected = false, }: {
    refocusPreviouslySelected?: boolean;
} = {}): void {
    const prevSelectedElement = refocusPreviouslySelected ? documentService.activeElement() : null;
    const selection = windowService.getSelection();
    const range = document.createRange();
    range.selectNodeContents(domNode);
    selection.removeAllRanges();
    selection.addRange(range);
    documentService.execCommand("copy");
    windowService.getSelection()?.removeAllRanges();
    maybeRefocusPreviouslySelectedElement(prevSelectedElement);
}
const maybeRefocusPreviouslySelectedElement = (prevSelectedElement: Element | null | undefined) => {
    if (prevSelectedElement instanceof HTMLElement) {
        prevSelectedElement.focus();
    }
};
export function triggerCopyEvent(documentService: DocumentService, onCopy: (event: ClipboardEvent) => void): void {
    const prevSelectedElement = documentService.activeElement();
    copyTextToClipboard("[text]", documentService, (event: ClipboardEvent) => {
        maybeRefocusPreviouslySelectedElement(prevSelectedElement);
        onCopy(event);
    }, false);
}
