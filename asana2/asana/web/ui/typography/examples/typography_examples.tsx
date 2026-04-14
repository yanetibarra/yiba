import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { InlineText } from "asana/web/ui/typography/inline_text";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "Typography",
    category: "Sol typography",
}, s => s.install(uiServiceSet), t => {
    function renderTextSample({ children, typeScale, descriptions = [], }: {
        children?: React.ReactNode;
        typeScale?: React.ReactNode;
        descriptions?: string[];
    }) {
        return (<div className="ExamplesTextStyles-sample">
                    {children}
                    <ul className="ExamplesTextStyles-descriptionList">
                        {typeScale}
                        {descriptions.map((description: string) => {
                return (<li key={description} className="ExamplesTextStyles-descriptionItem">
                                    {description}
                                </li>);
            })}
                    </ul>
                </div>);
    }
    example("typography", () => {
        return renderTextSample({
            children: (<div>
                        <InlineText>
                            {"span is an inline element that is a generic container for styling content in-line "}
                        </InlineText>
                        <InlineText>
                            {"span is an inline element that is a generic container for styling content in-line "}
                        </InlineText>
                    </div>),
            descriptions: ['as="span": two spans align side by side'],
        });
    });
});
