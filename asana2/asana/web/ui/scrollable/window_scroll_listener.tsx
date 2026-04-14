import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { rafThrottle } from "asana/web/util/throttle_debounce/throttle_debounce";
import PureComponent from "luna/web/framework/pure_component";
import { ReleasableRef } from "luna/web/tsutil/releasable_ref";
import type * as React from "react";
export interface WindowScrollListenerProps {
    children: React.ReactNode;
    onScroll: (event: Event) => void;
    services: UiServiceSet;
}
export class WindowScrollListener extends PureComponent<WindowScrollListenerProps, {}> {
    static readonly displayName = "WindowScrollListener";
    private _isMounted = false;
    private readonly _windowEventHandle = new ReleasableRef();
    private _throttledInvokeScrollListeners = rafThrottle((event: Event) => {
        this.props.onScroll(event);
    }, this.props.services);
    componentDidMount(): void {
        this._isMounted = true;
        this._attachHandler();
    }
    componentWillUnmount(): void {
        this._isMounted = false;
        this._throttledInvokeScrollListeners.release();
        this._windowEventHandle.ensureReleased();
    }
    render(): React.ReactNode {
        return this.props.children;
    }
    private _attachHandler() {
        this._windowEventHandle.update(this.props.services.window.addEventListener("scroll", this._onWindowScroll));
    }
    private _onWindowScroll = (event: Event) => {
        if (!this._isMounted) {
            return;
        }
        this._throttledInvokeScrollListeners.invoke({ ...event });
    };
}
