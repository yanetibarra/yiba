import { type SwitchPresentationProps, type SwitchPresentationSize, SwitchPresentation, } from "asana/web/ui/forms/switch/switch_presentation";
import PureComponent from "luna/web/framework/pure_component";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
type State = {
    checked?: boolean;
};
class StatefulExample extends PureComponent<SwitchPresentationProps, State> {
    static readonly displayName = "StatefulExample";
    state: State = {};
    render(): React.ReactNode {
        const checked = this.state.checked ?? this.props.isSelected;
        const check = () => this.setState({ checked: !checked });
        return (<div role="switch" aria-checked={checked} tabIndex={0} onClick={check} onKeyDown={e => {
                if (e.key === "Space") {
                    check();
                }
            }}>
                <SwitchPresentation {...this.props} isSelected={checked}/>
            </div>);
    }
}
examplesSuite({
    name: "SwitchPresentation",
    category: "Sol forms - other",
}, s => s, t => {
    function render(overrideProps: Partial<SwitchPresentationProps>) {
        return <StatefulExample isSelected={false} {...overrideProps}/>;
    }
    const sizes = ["small", "medium", "large"] as SwitchPresentationSize[];
    const isSelectedStates = [false, true];
    sizes.forEach(size => {
        suite(`${size} size`, () => {
            isSelectedStates.forEach(isSelected => {
                example(`isSelected ${isSelected}`, () => {
                    return render({
                        size,
                        isSelected,
                    });
                });
                example(`isSelected ${isSelected}, isDisabled true`, () => {
                    return render({
                        size,
                        isSelected,
                        isDisabled: true,
                    });
                });
            });
        });
    });
});
