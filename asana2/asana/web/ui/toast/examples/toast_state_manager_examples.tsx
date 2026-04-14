import type { TxFragment } from "asana/web/services/localization/localization_service";
import * as ToastService from "asana/web/services/toast_service";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ToastAutoDismiss } from "asana/web/ui/toast/manager/toast_auto_dismiss";
import { ToastStateManager } from "asana/web/ui/toast/manager/toast_state_manager";
import { SuccessToast } from "asana/web/ui/toast/success_toast";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import * as Functions from "luna/web/tsutil/functions";
import type Releasable from "luna/web/tsutil/releasable";
import React from "react";
examplesSuite({
    name: "ToastStateManager",
    category: "Sol toasts",
    shouldSkipScreenshotTest: true,
}, s => s.install(uiServiceSet), t => {
    function createSuccessToast(message: TxFragment | string, lifespan: ToastService.Lifespan) {
        return {
            renderToast: (injectedProps: ToastService.InjectedProps) => (<ToastAutoDismiss {...injectedProps} render={() => (<SuccessToast message={message} onHide={Functions.noop} services={t.services}/>)} lifespan={lifespan} services={t.services}/>),
        };
    }
    example("simulation", () => {
        let i = 0;
        let releasable: Releasable;
        function abortRunningSimulation() {
            if (releasable) {
                releasable.release();
                releasable = null;
            }
        }
        return (<div style={{
                height: "500px",
            }}>
                    <ToastStateManager ref={ref => {
                abortRunningSimulation();
                if (!ref) {
                    return;
                }
                releasable = t.services.chronometer.interval(() => {
                    if (!ref) {
                        abortRunningSimulation();
                        return;
                    }
                    ref.addToast(createSuccessToast(`TEST CONTENT ${i++}`, ToastService.fromMs(Math.floor(1000 + Math.random() * Math.floor(29000)))));
                }, Math.floor(1000 + Math.random() * Math.floor(4000)));
            }} services={t.services}/>
                </div>);
    });
});
