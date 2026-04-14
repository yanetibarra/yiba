import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { type ModalBreakpointContextProps, useModalBreakpointContext, } from "asana/web/ui/modal/modal_breakpoint/modal_breakpoint_context";
import { ModalWrapper } from "asana/web/ui/modal/modal_core/modal_wrapper";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "ModalBreakpointContext",
    category: "Sol modals",
    allowDocumentBodyLayers: true,
}, s => s.install(uiServiceSet), t => {
    const render = (props?: Partial<ModalBreakpointContextProps>) => {
        const services = props?.services ?? t.services;
        const InternalComponent = () => {
            const [windowWidth, setPageWidth] = React.useState(window.innerWidth);
            const { breakpoint } = useModalBreakpointContext();
            React.useEffect(() => {
                const listener = t.services.window.addEventListener("resize", () => {
                    setPageWidth(window.innerWidth);
                });
                return () => listener.release();
            }, []);
            return (<HStack align="stretch" justify="center" style={{ height: "100%" }}>
                        <VStack align="stretch" justify="center">
                            <div>Window width: {windowWidth}</div>
                            <div>Current size: {breakpoint}</div>
                        </VStack>
                    </HStack>);
        };
        const MainExample = () => {
            const [isModalOpen, setIsModalOpen] = React.useState(false);
            return (<>
                        <SecondaryButton services={services} onClick={() => setIsModalOpen(true)}>
                            Open Modal
                        </SecondaryButton>
                        {isModalOpen && (<ModalWrapper headingId="" isLoading={false} size={props?.defaultSize ?? "medium"} onDismiss={() => setIsModalOpen(false)} isResponsive={props?.isResponsive} services={services} isFullHeight>
                                <InternalComponent />
                            </ModalWrapper>)}
                    </>);
        };
        return <MainExample />;
    };
    suite("not responsive", () => {
        example("default", () => {
            return render({ isResponsive: false, services: t.services });
        });
    });
    example("staring at large", () => {
        return render({ defaultSize: "large", isResponsive: true, services: t.services });
    });
    example("starting at xlarge", () => {
        return render({ defaultSize: "xlarge", isResponsive: true, services: t.services });
    });
});
