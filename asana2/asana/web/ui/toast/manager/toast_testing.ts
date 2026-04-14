import type { InjectedProps } from "asana/web/services/toast_service";
import type * as ToastMock from "asana/web/test_mocks/toast_mock";
import assert from "luna/web/testing/assert";
import * as Functions from "luna/web/tsutil/functions";
import type * as React from "react";
export const getRenderedToast: <P extends {}>(toastService: ToastMock.ToastServiceMock, expectedType: React.ComponentType<P>) => React.ReactElement<P> = (toastService, expectedType) => {
    assertToastRendered(toastService);
    const toast = toastService.showToast.firstCall.args[0].renderToast({ onHide: Functions.noop });
    assert.react.isElementOfType(toast, expectedType);
    return toast;
};
export function assertToastHasTypeAndProps<P>(toastService: ToastMock.ToastServiceMock, toastType: React.ComponentType<InjectedProps & P>, expectedProps?: Partial<P>): void {
    const renderedToast = getRenderedToast(toastService, toastType);
    if (expectedProps) {
        assert.react.hasProps(renderedToast, expectedProps);
    }
}
export const assertNoToastRendered = (toastService: ToastMock.ToastServiceMock): void => {
    const callCount = toastService.showToast.callCount;
    assert.strictEqual(callCount, 0, `Expected ToastService.showToast to not be called, but was called ${callCount} times.`);
};
export const assertToastRendered = (toastService: ToastMock.ToastServiceMock): void => {
    const callCount = toastService.showToast.callCount;
    assert.strictEqual(callCount, 1, `Expected ToastService.showToast to be called once, but was called ${callCount} times.`);
};
export const assertToastDismissedWithId = (toastServices: ToastMock.ToastServiceMock, toastId: string): void => {
    const callCount = toastServices.dismissToastWithCustomId.callCount;
    assert.strictEqual(callCount, 1, `Expected ToastService.dismissToastWithCustomId to be called once, but was called ${callCount} times.`);
    toastServices.dismissToastWithCustomId.calledWithExactly(toastId);
};
