import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { Scrollable } from "asana/web/ui/scrollable/scrollable";
import { type StickinessListenerProps, StickinessListener, } from "asana/web/ui/scrollable/stickiness_listener";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "StickinessListener",
    category: "Sol misc",
}, s => s.install(uiServiceSet), t => {
    function render(props: Partial<StickinessListenerProps> = {}) {
        const Component = () => {
            const stickyElementRef = React.useRef<HTMLDivElement>(null);
            return (<StickinessListener services={t.services} sideToDetect="above" renderChild={isStuck => (<div style={{
                        position: "sticky",
                        top: props.sideToDetect === "below" ? undefined : 0,
                        bottom: props.sideToDetect === "below" ? 0 : undefined,
                    }} ref={stickyElementRef}>
                                {isStuck ? "stuck" : "not stuck"}
                            </div>)} stickyElementRef={stickyElementRef} {...props}/>);
        };
        return <Component />;
    }
    function renderInContext(props: Partial<StickinessListenerProps> = {}, context: {
        before?: number;
        after?: number;
        scrollTop?: number;
        scrollBottom?: number;
        height?: number;
    } = {}) {
        return (<div style={{
                height: context.height ?? 200,
                width: 100,
                display: "flex",
                flexDirection: "column",
            }}>
                    <Scrollable services={t.services} ref={instance => {
                if (!instance) {
                    return;
                }
                if (context.scrollTop !== undefined) {
                    instance.setScrollTop(context.scrollTop);
                }
                if (context.scrollBottom !== undefined) {
                    instance.setScrollBottom(context.scrollBottom);
                }
            }}>
                        <>
                            <div key="before" style={{ height: context.before ?? 0 }}/>
                            {render(props)}
                            <div key="after" style={{ height: context.after ?? 0 }}/>
                        </>
                    </Scrollable>
                </div>);
    }
    suite("top-sticky", () => {
        example("not yet at item", () => renderInContext({}, { before: 100, after: 300 }));
        example("scrolled exactly at item", () => renderInContext({}, { before: 100, after: 300, scrollTop: 100 }));
        example("scrolled past item", () => renderInContext({}, { after: 300, scrollTop: 200 }));
        example("within large margin", () => renderInContext({ margin: 50 }, { before: 100, after: 300, scrollTop: 125 }));
    });
    suite("bottom-sticky", () => {
        example("past item", () => renderInContext({ sideToDetect: "below" }, { before: 300, after: 100, scrollBottom: 0 }));
        example("scrolled exactly at item", () => renderInContext({ sideToDetect: "below" }, { before: 300, after: 100, scrollBottom: 100 }));
        example("scrolled past item", () => renderInContext({ sideToDetect: "below" }, { before: 300, scrollBottom: 200 }));
        example("within large margin", () => renderInContext({ sideToDetect: "below", margin: 50 }, { before: 300, after: 100, scrollBottom: 125 }));
    });
});
