import { asanaServiceSet } from "asana/web/test_mocks/asana_service_set/asana_service_set";
import { serverAndDatastore } from "asana/web/test_mocks/server_and_datastore/server_and_datastore";
import { PageHeaderThemeablePresentation } from "asana/web/ui/page_headers/container/presentation/page_header_themeable_presentation";
import { cx } from "asana/web/ui/util/class_names";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
type ExampleSize = "small" | "medium" | "large" | "xlarge";
examplesSuite({
    name: "PageHeaderThemeablePresentation",
    category: "Sol page headers",
}, s => s.install(serverAndDatastore).install(asanaServiceSet), t => {
    const sizes: ExampleSize[] = ["small", "medium", "large", "xlarge"];
    sizes.forEach((size: ExampleSize) => {
        example(`available content slots - ${size}`, () => {
            const { services } = t;
            return (<ExampleContainer size={size}>
                        <PageHeaderThemeablePresentation breadcrumbs={<ExampleItemSlot height={18}>Breadcrumbs</ExampleItemSlot>} title={<ExampleItemSlot height={28}>Title</ExampleItemSlot>} avatar={<ExampleItemSlot height={28}>Avatar</ExampleItemSlot>} titleActions={<ExampleItemSlot height={28}>Title actions</ExampleItemSlot>} actionsButtons={<ExampleItemSlot height={28}>Action buttons</ExampleItemSlot>} navigation={<ExampleItemSlot height={26}>Navigation (tabs)</ExampleItemSlot>} services={services}/>
                    </ExampleContainer>);
        });
    });
});
const ExampleContainer = ({ children, size }: {
    children: React.ReactNode;
    size: ExampleSize;
}) => {
    return (<div className={cx("PageHeaderThemeablePresentationExamples-container", `PageHeaderThemeablePresentationExamples-container--${size}`)}>
            {children}
        </div>);
};
export const ExampleItemSlot: React.FC<React.PropsWithChildren<{
    height: number;
}>> = ({ height, children, }) => {
    return (<div className="PageHeaderThemeablePresentationExamples-exampleItemSlot" style={{ minHeight: `${height}px` }}>
            {children}
        </div>);
};
