import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ErrorText } from "asana/web/ui/forms/error_text";
import { DebouncedFormInput } from "asana/web/ui/forms/text_input/debounced_form_input";
import { TextInput } from "asana/web/ui/forms/text_input/text_input";
import { VStack } from "asana/web/ui/stack/v_stack";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import { OverflowTooltipAnchor } from "asana/web/ui/tooltip/overflow/overflow_tooltip_anchor";
import { Heading, type HeadingProps } from "asana/web/ui/typography/heading";
import cx from "asana/web/ui/util/class_names";
import { KeyCode } from "asana/web/util/event_helpers/index";
import { pureComponent } from "luna/web/framework/pure_component";
import React from "react";
export interface PageHeaderEditableTitleProps extends Omit<HeadingProps, "title" | "level" | "children"> {
    level?: HeadingProps["level"];
    className?: string;
    services: UiServiceSet;
    id?: string;
    maxCharacterCount?: number;
    title: string;
    onTitleChange: (title: string) => void;
    onBlurCallback?: () => void;
}
export const PageHeaderEditableTitle: React.ForwardRefComponent<HTMLHeadingElement, PageHeaderEditableTitleProps> = pureComponent(React.forwardRef<HTMLHeadingElement, PageHeaderEditableTitleProps>(({ className, title, onTitleChange, onBlurCallback, services, id, level, maxCharacterCount, ...otherProps }, ref) => {
    const inputRef = React.useRef<HTMLInputElement | null>(null);
    const [currentTitle, setCurrentTitle] = React.useState<string>(title);
    const [exceedsMaxLength, setExceedsMaxLength] = React.useState(false);
    const errorId = React.useId();
    const errorMessage = services.localization.tx("Title is too long");
    const inputExceedsMaxLength = React.useCallback((value: string) => maxCharacterCount !== undefined && value.length > maxCharacterCount, [maxCharacterCount]);
    React.useEffect(() => {
        setCurrentTitle(title);
        setExceedsMaxLength(false);
    }, [title]);
    const onKeyDown = (event: React.KeyboardEvent) => {
        switch (event.keyCode) {
            case KeyCode.Enter:
                if (!exceedsMaxLength) {
                    inputRef.current?.blur();
                }
                else {
                    setCurrentTitle(title);
                    setExceedsMaxLength(false);
                    inputRef.current?.blur();
                }
                event.preventDefault();
                break;
        }
    };
    const onInputCommit = (value: string) => {
        if (value !== "" && !inputExceedsMaxLength(value)) {
            onTitleChange(value);
        }
        setCurrentTitle(value);
    };
    return (<VStack gap="spacing-4">
                    <Heading {...otherProps} className={withHighlightSol(cx(className, "PageHeaderEditableTitle"), {
            type: "core",
        })} ref={ref} id={id} as="h1" level={level ?? "h4"} overflow="truncate">
                        <DebouncedFormInput renderInput={(onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, inputValue: string, onBlur: () => void) => (<div className="PageHeaderEditableTitle-container">
                                    <OverflowTooltipAnchor tooltipContents={inputValue} delayShowMs={100} services={services}>
                                        <TextInput className="PageHeaderEditableTitle-input" ref={inputRef} value={inputValue} aria-label={inputValue} inputSize="small" onBlur={() => {
                onBlur();
                const wasCleared = inputValue.trim() === "";
                if (wasCleared ||
                    inputExceedsMaxLength(inputValue)) {
                    setCurrentTitle(title);
                }
                setExceedsMaxLength(false);
                onBlurCallback?.();
            }} onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setExceedsMaxLength(inputExceedsMaxLength(e.target.value));
                onChange(e);
            }} onKeyDown={onKeyDown} tabIndex={0} invalid={exceedsMaxLength} aria-describedby={exceedsMaxLength ? errorId : undefined} services={services}/>
                                    </OverflowTooltipAnchor>
                                    <div className="PageHeaderEditableTitle-shadow" aria-hidden>
                                        {`${inputValue}`}
                                    </div>
                                </div>)} value={currentTitle} onInputCommit={onInputCommit} services={services}/>
                    </Heading>
                    {exceedsMaxLength && <ErrorText id={errorId}>{errorMessage}</ErrorText>}
                </VStack>);
}));
PageHeaderEditableTitle.displayName = "PageHeaderEditableTitle";
