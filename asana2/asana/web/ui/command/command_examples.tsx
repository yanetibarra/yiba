import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { Command } from "asana/web/ui/command/command";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    name: "Command",
    category: "Sol buttons",
}, s => s.install(uiServiceSet), t => {
    example(`default`, () => {
        return (<Command onClick={alertOnClick} services={t.services}>
                    command
                </Command>);
    });
    example(`disabled`, () => {
        return (<Command disabled onClick={alertOnClick} services={t.services}>
                    command
                </Command>);
    });
    example(`disabled, focusableIfDisabled={false}`, () => {
        return (<Command disabled focusableIfDisabled={false} onClick={alertOnClick} services={t.services}>
                    command
                </Command>);
    });
    example("clickOnEnter={false}", () => {
        return (<Command clickOnEnter={false} onClick={alertOnClick} services={t.services}>
                    command
                </Command>);
    });
    example("clickOnSpace={false}", () => {
        return (<Command clickOnSpace={false} onClick={alertOnClick} services={t.services}>
                    command
                </Command>);
    });
    example('as="a", clickOnSpace={false}', () => {
        return (<Command as="a" href="#" onClick={alertOnClick} clickOnSpace={false} services={t.services}>
                    command
                </Command>);
    });
    example('as="button"', () => {
        return (<Command as="button" onClick={alertOnClick} services={t.services}>
                    command
                </Command>);
    });
    example('as="input", clickOnSpace={false}', () => {
        return (<Command as="input" onClick={alertOnClick} placeholder="command" clickOnSpace={false} services={t.services}/>);
    });
});
const alertOnClick = () => alert("onClick");
