import { CheckboxPlaceholder } from "asana/web/ui/forms/placeholders/checkbox_placeholder";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
examplesSuite({
    name: "CheckboxPlaceholder",
    category: "Sol forms - inputs",
}, s => s, t => {
    function _wrapInPaddedContainer(node: React.ReactNode) {
        return (<div style={{
                padding: "5px",
            }}>
                    {node}
                </div>);
    }
    example("CheckboxPlaceholder", () => {
        return <>{_wrapInPaddedContainer(<CheckboxPlaceholder />)}</>;
    });
});
