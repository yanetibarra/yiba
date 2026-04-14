import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { uiServiceSet } from "asana/web/test_mocks/ui_service_set/ui_service_set";
import { FocusReturnFallback } from "asana/web/ui/a11y/focus_return/focus_return_fallback";
import { FocusReturnRegion } from "asana/web/ui/a11y/focus_return/focus_return_region";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { CheckboxWithLabel } from "asana/web/ui/forms/checkable_inputs/checkbox_with_label";
import { Switch } from "asana/web/ui/forms/switch/switch";
import { LinkBase } from "asana/web/ui/link/link_base";
import { HStack } from "asana/web/ui/stack/h_stack";
import { VStack } from "asana/web/ui/stack/v_stack";
import { example, suite } from "luna/web/testing/examples/examples";
import { examplesSuite } from "luna/web/testing/examples/examples_suite";
import React from "react";
const ExampleCard: React.FC<{
    label: string;
    children: (props: React.HTMLAttributes<HTMLElement>) => React.ReactNode;
}> = ({ label, children }) => {
    const labelId = React.useId();
    return (<div style={{
            border: "1px solid #ddd",
            borderRadius: 8,
            padding: 16,
            minWidth: 120,
            display: "flex",
            flexDirection: "column",
            boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
        }}>
            <div id={labelId} style={{ marginBottom: 12 }}>
                {label}
            </div>
            {children({
            "aria-describedby": labelId,
        })}
        </div>);
};
const ExampleControls: React.FC<{
    resetLabel: string;
    handleReset: () => void;
    isDisabled: boolean;
    setIsDisabled: (isDisabled: boolean) => void;
    isFallbackEnabled: boolean;
    setIsFallbackEnabled: (isFallbackEnabled: boolean) => void;
    services: UiServiceSet;
}> = ({ resetLabel, handleReset, isDisabled, setIsDisabled, isFallbackEnabled, setIsFallbackEnabled, services, }) => {
    return (<HStack align="center" gap="spacing-16" style={{ marginBottom: 16 }}>
            <SecondaryButton onClick={handleReset} services={services}>
                {resetLabel}
            </SecondaryButton>
            <CheckboxWithLabel isChecked={!isDisabled} onChange={e => setIsDisabled(!isDisabled)} services={services}>
                FocusReturnRegion enabled
            </CheckboxWithLabel>
            <CheckboxWithLabel isChecked={isFallbackEnabled} onChange={e => setIsFallbackEnabled(!isFallbackEnabled)} services={services}>
                FocusReturnFallback included
            </CheckboxWithLabel>
        </HStack>);
};
examplesSuite({
    name: "FocusReturnRegion",
    category: "Sol utils",
    withoutMaxWidth: true,
}, s => s.install(uiServiceSet), t => {
    suite("With useCommandBase", () => {
        example("Focus management via SecondaryButton", () => {
            const INITIAL_CARDS = [
                { id: "1", label: "Card 1" },
                { id: "2", label: "Card 2" },
                { id: "3", label: "Card 3" },
                { id: "4", label: "Card 4" },
                { id: "5", label: "Card 5" },
            ];
            function Demo() {
                const [cards, setCards] = React.useState(INITIAL_CARDS);
                const [isDisabled, setIsDisabled] = React.useState(false);
                const [isFallbackEnabled, setIsFallbackEnabled] = React.useState(true);
                const handleReset = React.useCallback(() => setCards(INITIAL_CARDS), []);
                const handleRemove = React.useCallback((id: string) => setCards(prevCards => prevCards.filter(card => card.id !== id)), []);
                return (<div>
                            <ExampleControls resetLabel="Reset cards" handleReset={handleReset} isDisabled={isDisabled} setIsDisabled={setIsDisabled} isFallbackEnabled={isFallbackEnabled} setIsFallbackEnabled={setIsFallbackEnabled} services={t.services}/>
                            <FocusReturnRegion isDisabled={isDisabled} services={t.services}>
                                {isFallbackEnabled && (<FocusReturnFallback label="Start of card list"/>)}
                                <HStack gap="spacing-16">
                                    {cards.map(card => (<ExampleCard key={card.id} label={card.label}>
                                            {props => (<SecondaryButton {...props} onClick={() => handleRemove(card.id)} services={t.services}>
                                                    Remove
                                                </SecondaryButton>)}
                                        </ExampleCard>))}
                                </HStack>
                            </FocusReturnRegion>
                        </div>);
            }
            return <Demo />;
        });
    });
    suite("With useSwitchBase", () => {
        example("Focus management via Switch", () => {
            const INITIAL_SWITCHES = [
                { id: "switch1", label: "Switch 1", checked: false },
                { id: "switch2", label: "Switch 2", checked: false },
                { id: "switch3", label: "Switch 3", checked: false },
                { id: "switch4", label: "Switch 4", checked: false },
            ];
            function SwitchDemo() {
                const [switches, setSwitches] = React.useState(INITIAL_SWITCHES);
                const [isDisabled, setIsDisabled] = React.useState(false);
                const [isFallbackEnabled, setIsFallbackEnabled] = React.useState(true);
                const handleSwitchToggle = React.useCallback((id: string) => {
                    setSwitches(prev => prev.filter(sw => sw.id !== id));
                }, []);
                const handleReset = React.useCallback(() => {
                    setSwitches(INITIAL_SWITCHES);
                }, []);
                return (<div>
                            <ExampleControls resetLabel="Reset switches" handleReset={handleReset} isDisabled={isDisabled} setIsDisabled={setIsDisabled} isFallbackEnabled={isFallbackEnabled} setIsFallbackEnabled={setIsFallbackEnabled} services={t.services}/>
                            <FocusReturnRegion isDisabled={isDisabled} services={t.services}>
                                {isFallbackEnabled && (<FocusReturnFallback label="Start of switch list"/>)}
                                <VStack gap="spacing-12">
                                    {switches.map(switchItem => (<label key={switchItem.id} style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 12,
                        }}>
                                            <Switch checked={switchItem.checked} setChecked={() => handleSwitchToggle(switchItem.id)} services={t.services} aria-label={switchItem.label}/>
                                            {switchItem.label} (activate to remove)
                                        </label>))}
                                </VStack>
                            </FocusReturnRegion>
                        </div>);
            }
            return <SwitchDemo />;
        });
    });
    suite("With useLinkBase", () => {
        example("Focus management via LinkBase", () => {
            const INITIAL_LINKS = [
                { id: "link1", label: "Link 1", href: "#" },
                { id: "link2", label: "Link 2", href: "#" },
                { id: "link3", label: "Link 3", href: "#" },
                { id: "link4", label: "Link 4", href: "#" },
            ];
            function LinkDemo() {
                const [links, setLinks] = React.useState(INITIAL_LINKS);
                const [isDisabled, setIsDisabled] = React.useState(false);
                const [isFallbackEnabled, setIsFallbackEnabled] = React.useState(true);
                const handleLinkClick = React.useCallback((e: React.MouseEvent, id: string) => {
                    e.preventDefault();
                    setLinks(prev => prev.filter(link => link.id !== id));
                }, []);
                const handleReset = React.useCallback(() => {
                    setLinks(INITIAL_LINKS);
                }, []);
                return (<div>
                            <ExampleControls resetLabel="Reset links" handleReset={handleReset} isDisabled={isDisabled} setIsDisabled={setIsDisabled} isFallbackEnabled={isFallbackEnabled} setIsFallbackEnabled={setIsFallbackEnabled} services={t.services}/>
                            <FocusReturnRegion isDisabled={isDisabled} services={t.services}>
                                {isFallbackEnabled && (<FocusReturnFallback label="All links have been clicked"/>)}
                                <HStack gap="spacing-12">
                                    {links.map(link => (<LinkBase key={link.id} href={link.href} onClick={e => handleLinkClick(e, link.id)} services={t.services}>
                                            {link.label} (click to remove)
                                        </LinkBase>))}
                                </HStack>
                            </FocusReturnRegion>
                        </div>);
            }
            return <LinkDemo />;
        });
    });
});
