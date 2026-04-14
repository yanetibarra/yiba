import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { ColorPickerLayout } from "asana/web/ui/color_picker/presentation/color_picker_layout";
import cx from "asana/web/ui/util/class_names";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "ColorPickerLayout",
    category: "Sol color pickers",
}, s => s.install(uiServiceSet), () => {
    example("template", () => {
        const TemplateSlot: React.FC<{
            children: React.ReactNode;
            className?: string;
        }> = ({ children, className, }) => (<div className={cx(className, "ColorPickerLayoutExamples-templateSlot")}>
                    {children}
                </div>);
        return (<ColorPickerLayout className="ColorPickerLayoutExamples" heading={<TemplateSlot className="ColorPickerLayoutExamples-heading">
                            heading
                        </TemplateSlot>} cellGrid={<TemplateSlot className="ColorPickerLayoutExamples-cellGrid">
                            cellGrid
                        </TemplateSlot>}/>);
    });
});
