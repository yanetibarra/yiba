import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { DeprecatedMenuItem } from "asana/web/ui/dropdown/deprecated/menu/items/deprecated_menu_item";
import { FloatingSelectStyle, type FloatingSelectProps, FloatingSelect, } from "asana/web/ui/forms/floating_select";
import { loremIpsum } from "luna/web/test_data_generator/index";
import { example } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
examplesSuite({
    category: "Sol forms - other",
    name: "FloatingSelect",
}, s => s.install(uiServiceSet), t => {
    function render(overrideProps?: Partial<FloatingSelectProps>) {
        return (<FloatingSelect label="Select one" menuStyle={FloatingSelectStyle.Actionable} menuItems={[]} services={t.services} {...overrideProps}/>);
    }
    const styles: FloatingSelectStyle[] = Object.keys(FloatingSelectStyle)
        .filter((k: string) => !isNaN(Number(k)))
        .map((key: string) => Number(key));
    styles.forEach(menuStyle => {
        example(`${FloatingSelectStyle[menuStyle]} style - with a few options`, () => {
            return render({
                menuItems: [
                    <DeprecatedMenuItem key="one" label="One" services={t.services}/>,
                    <DeprecatedMenuItem key="two" label="Two" services={t.services}/>,
                    <DeprecatedMenuItem key="three" label="Three" isSelected={menuStyle === FloatingSelectStyle.Selectable} services={t.services}/>,
                ],
                menuStyle,
            });
        });
        example(`${FloatingSelectStyle[menuStyle]} style - with a lot of options`, () => {
            const options = loremIpsum({ sentenceCount: 2 })
                .split(" ")
                .map(word => (<DeprecatedMenuItem key={word} label={word} services={t.services}/>));
            return render({
                menuItems: [
                    ...(menuStyle === FloatingSelectStyle.Selectable
                        ? [
                            <DeprecatedMenuItem key="selected" label="selected" isSelected services={t.services}/>,
                        ]
                        : []),
                    ...options,
                ],
                menuStyle,
            });
        });
        example(`${FloatingSelectStyle[menuStyle]} style - with a long option`, () => {
            return render({
                menuItems: [
                    <DeprecatedMenuItem key="long-option" label={loremIpsum({ sentenceCount: 2 })} isSelected={menuStyle === FloatingSelectStyle.Selectable} services={t.services}/>,
                    <DeprecatedMenuItem key="two" label="two" services={t.services}/>,
                ],
                menuStyle,
            });
        });
    });
});
