import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { type KeyboardShortcutLabelTheme, type KeyboardShortcutLabelProps, KeyboardShortcutLabel, } from "asana/web/ui/shortcuts/keyboard_shortcut_label";
import { example, beforeEach, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import type * as Sinon from "sinon";
examplesSuite({
    name: "KeyboardShortcutLabel",
    category: "Sol keyboard shortcut labels",
}, s => s.install(uiServiceSet), t => {
    function renderExamples(theme: KeyboardShortcutLabelTheme) {
        function render(overrideProps: Partial<KeyboardShortcutLabelProps>) {
            return (<KeyboardShortcutLabel services={t.services} theme={theme} {...overrideProps}/>);
        }
        example(`${theme} - no modifier keys applied to shortcut`, () => {
            return render({
                shortcutKey: "I",
            });
        });
        example(`${theme} - no modifier keys with German accented character`, () => {
            return render({
                shortcutKey: "ö",
            });
        });
        example(`${theme} - tab only`, () => {
            return render({
                hasTabKey: true,
            });
        });
        example(`${theme} - enter key`, () => {
            return render({
                shortcutKey: "Enter",
            });
        });
        example(`${theme} - alt key`, () => {
            return render({
                shortcutKey: "Alt",
            });
        });
        example(`${theme} - tab modifier key applied to shortcut`, () => {
            return render({
                hasTabKey: true,
                shortcutKey: "Q",
            });
        });
        example(`${theme} - metaOrCtrl and shift modifier keys applied to shortcut`, () => {
            return render({
                hasMetaOrCtrlKey: true,
                hasShiftKey: true,
                shortcutKey: "ArrowUp",
            });
        });
        example(`${theme} - all modifier keys applied to shortcut`, () => {
            return render({
                hasMetaOrCtrlKey: true,
                hasShiftKey: true,
                hasTabKey: true,
                shortcutKey: "B",
            });
        });
        example(`${theme} - Multiple shortcutKeys`, () => {
            return render({
                shortcutKey: ["A", "B", "C", "D"],
            });
        });
        example(`${theme} - large`, () => {
            return render({
                hasMetaOrCtrlKey: true,
                hasShiftKey: true,
                hasTabKey: true,
                shortcutKey: "B",
                size: "large",
            });
        });
        example(`${theme} - small`, () => {
            return render({
                hasMetaOrCtrlKey: true,
                hasShiftKey: true,
                hasTabKey: true,
                shortcutKey: "B",
                size: "small",
            });
        });
    }
    suite("Mac, default theme", () => {
        beforeEach(() => {
            (t.services.browserHost.isMac as Sinon.SinonStub).returns(true);
        });
        return renderExamples("light");
    });
    suite("Mac, dark theme", () => {
        beforeEach(() => {
            (t.services.browserHost.isMac as Sinon.SinonStub).returns(true);
        });
        return renderExamples("dark");
    });
    suite("Not Mac", () => {
        beforeEach(() => {
            (t.services.browserHost.isMac as Sinon.SinonStub).returns(false);
        });
        return renderExamples("light");
    });
});
