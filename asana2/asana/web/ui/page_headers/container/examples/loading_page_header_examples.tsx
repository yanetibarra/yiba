import { asanaServiceSet } from "asana/web/test_mocks/asana_service_set/asana_service_set";
import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import * as BreakpointContext from "asana/web/ui/breakpoint/internal/breakpoint_context";
import { LoadingPageHeader } from "asana/web/ui/page_headers/container/loading_page_header";
import { cx } from "asana/web/ui/util/class_names";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "LoadingPageHeader",
    category: "Sol page headers",
}, s => s.install(serverAndDatastore).install(asanaServiceSet), t => {
    example("basic LoadingPageHeader", () => {
        const { services } = t;
        return (<ExampleContainer size="medium">
                    <LoadingPageHeader breadcrumbs title avatar titleActions actionsButtons navigation services={services}/>
                </ExampleContainer>);
    });
    example("mobile LoadingPageHeader", () => {
        const { services } = t;
        return (<BreakpointContext.Context.Provider value="mobile">
                    <ExampleContainer size="small">
                        <LoadingPageHeader breadcrumbs title avatar titleActions actionsButtons navigation services={services}/>
                    </ExampleContainer>
                </BreakpointContext.Context.Provider>);
    });
    example("PageHeader without navigation", () => {
        const { services } = t;
        return (<ExampleContainer size="medium">
                    <LoadingPageHeader breadcrumbs title avatar titleActions actionsButtons navigation={false} services={services}/>
                </ExampleContainer>);
    });
    example("PageHeader without breadcrumbs", () => {
        const { services } = t;
        return (<ExampleContainer size="medium">
                    <LoadingPageHeader breadcrumbs={false} title avatar titleActions actionsButtons navigation services={services}/>
                </ExampleContainer>);
    });
    example("PageHeader without actionButtons", () => {
        const { services } = t;
        return (<ExampleContainer size="medium">
                    <LoadingPageHeader breadcrumbs title avatar titleActions actionsButtons={false} navigation services={services}/>
                </ExampleContainer>);
    });
    example("PageHeader without navigation or breadcrumbs", () => {
        const { services } = t;
        return (<ExampleContainer size="medium">
                    <LoadingPageHeader breadcrumbs={false} title avatar titleActions actionsButtons navigation={false} services={services}/>
                </ExampleContainer>);
    });
    example("PageHeader with just a title", () => {
        const { services } = t;
        return (<ExampleContainer size="medium">
                    <LoadingPageHeader breadcrumbs={false} title avatar={false} titleActions={false} actionsButtons={false} navigation={false} services={services}/>
                </ExampleContainer>);
    });
});
const ExampleContainer = ({ children, size, }: {
    children: React.ReactNode;
    size: "small" | "medium" | "large" | "xlarge";
}) => {
    return (<div className={cx("LoadingPageHeaderExamples-container", `LoadingPageHeaderExamples-container--${size}`)}>
            {children}
        </div>);
};
