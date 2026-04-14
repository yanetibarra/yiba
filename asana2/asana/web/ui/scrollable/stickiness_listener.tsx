import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ScrollableContext } from "asana/web/ui/scrollable/scrollable";
import { useEffectOnce } from "asana/web/ui/util/use_effect_once";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
type SideToDetect = "above" | "below";
export interface StickinessListenerProps {
    renderChild: (isStuck: boolean) => React.ReactNode;
    margin?: number;
    sideToDetect: SideToDetect;
    services: UiServiceSet;
    stickyElementRef: React.RefObject<HTMLElement>;
}
const defaultMargin = 5;
type ScrollableIntersectionObserverCallbackWithoutRoot = (entries: IntersectionObserverEntry[]) => void;
export interface StickinessListenerRef {
    _setSensor: (sensor: HTMLElement | null) => void;
    _onSensorIntersection: ScrollableIntersectionObserverCallbackWithoutRoot;
    _onContentsIntersection: ScrollableIntersectionObserverCallbackWithoutRoot;
}
export const StickinessListener: React.ForwardRefComponent<StickinessListenerRef, StickinessListenerProps> = pureComponent(React.forwardRef((props: StickinessListenerProps, ref: React.Ref<StickinessListenerRef>) => {
    const context = React.useContext(ScrollableContext);
    const [isSensorOutOfView, setIsSensorOutOfView] = React.useState(false);
    const [isContentsInView, setIsContentsInView] = React.useState(false);
    const maybeSensor = React.useRef<HTMLElement | null>(null);
    const sensorIntersectionObserver = React.useRef<IntersectionObserver | undefined>(undefined);
    const contentsIntersectionObserver = React.useRef<IntersectionObserver | undefined>(undefined);
    function render(): JSX.Element {
        const sideToDetect = props.sideToDetect;
        const isStuck = isSensorOutOfView && isContentsInView;
        return (<>
                    {sideToDetect === "above" ? (<div className="StickinessListener" ref={setSensor} data-testid="StickinessListener"/>) : null}
                    {props.renderChild(isStuck)}
                    {sideToDetect === "below" ? (<div className="StickinessListener" ref={setSensor} data-testid="StickinessListener"/>) : null}
                </>);
    }
    function componentDidMount(): void {
        newObservers();
        setupObservers();
    }
    function componentWillUnmount(): void {
        cleanup();
    }
    useEffectOnce(() => {
        componentDidMount();
        return componentWillUnmount;
    });
    function setSensor(sensor: HTMLElement | null): void {
        maybeSensor.current = sensor;
        setupObservers();
    }
    function getMargin(): number {
        return props.margin ?? defaultMargin;
    }
    function getMarginString(): string {
        const margin = getMargin();
        switch (props.sideToDetect) {
            case "above":
                return `${margin}px 0px 0px 0px`;
            case "below":
                return `0px 0px ${margin}px 0px`;
        }
    }
    function onSensorIntersection(entries: IntersectionObserverEntry[]): void {
        entries.forEach(entry => setIsSensorOutOfView(!entry.isIntersecting));
    }
    function onContentsIntersection(entries: IntersectionObserverEntry[]): void {
        entries.forEach(entry => setIsContentsInView(entry.isIntersecting));
    }
    React.useImperativeHandle(ref, () => {
        return {
            _setSensor: setSensor,
            _onSensorIntersection: onSensorIntersection,
            _onContentsIntersection: onContentsIntersection,
        };
    });
    function cleanup(): void {
        if (sensorIntersectionObserver.current !== undefined) {
            sensorIntersectionObserver.current.disconnect();
        }
        if (contentsIntersectionObserver.current !== undefined) {
            contentsIntersectionObserver.current.disconnect();
        }
    }
    function newObservers(): void {
        const node = context.scrollParent!.getDomNode();
        sensorIntersectionObserver.current = _constructIntersectionObserver(onSensorIntersection, {
            rootMargin: getMarginString(),
            root: node,
        });
        contentsIntersectionObserver.current = _constructIntersectionObserver(onContentsIntersection, {
            rootMargin: getMarginString(),
            root: node,
        });
    }
    function setupObservers(): void {
        if (sensorIntersectionObserver.current !== undefined &&
            maybeSensor.current !== null &&
            contentsIntersectionObserver.current !== undefined &&
            props.stickyElementRef.current !== null) {
            cleanup();
            sensorIntersectionObserver.current.observe(maybeSensor.current);
            contentsIntersectionObserver.current.observe(props.stickyElementRef.current);
        }
    }
    return render();
}));
StickinessListener.displayName = "StickinessListener";
export const _constructIntersectionObserver = function (callback: IntersectionObserverCallback, options?: IntersectionObserverInit): IntersectionObserver | undefined {
    try {
        IntersectionObserver;
    }
    catch {
        return undefined;
    }
    return new IntersectionObserver(callback, options);
};
