import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { PresentationAria } from "asana/web/ui/a11y/presentation_aria";
import { VisuallyHiddenAnnounceRegion } from "asana/web/ui/a11y/visually_hidden_announce_region";
import { ShroudedIconButton } from "asana/web/ui/buttons/icon_buttons/shrouded_icon_button";
import { GlobalKeyboardShortcut, KeyCode } from "asana/web/ui/events/global_keyboard_shortcut";
import { ChevronLeftIcon } from "asana/web/ui/icons/chevron_left_icon";
import { ChevronRightIcon } from "asana/web/ui/icons/chevron_right_icon";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import cx from "asana/web/ui/util/class_names";
import PureComponent from "luna/web/framework/pure_component";
import React from "react";
export interface CarouselProps {
    className?: string;
    visibleChildIndex: number;
    shouldRenderArrows?: boolean;
    children: React.ReactElement<{}>[];
    onShowNext: () => void;
    onShowPrevious: () => void;
    services: UiServiceSet;
}
export class Carousel extends PureComponent<CarouselProps, {}> {
    static readonly displayName = "Carousel";
    render(): React.ReactNode {
        return (<div className={withHighlightSol(cx("Carousel", this.props.className))}>
                <GlobalKeyboardShortcut keyCode={KeyCode.ArrowLeft} handler={this.props.onShowPrevious}/>
                <GlobalKeyboardShortcut keyCode={KeyCode.ArrowRight} handler={this.props.onShowNext}/>
                {(this.props.children as React.ReactElement<{
                className: string;
            }>[]).map((child, index) => {
                return React.cloneElement(child, {
                    key: index,
                    className: cx({
                        "Carousel-visibleChild": index === this.props.visibleChildIndex,
                    }, "Carousel-child", child.props.className),
                });
            })}
                {this._maybeRenderArrows()}
            </div>);
    }
    private _renderArrowButton(attr: {
        className: string;
        ariaLabel: string;
        icon: React.ReactElement<{}>;
        onClick: React.MouseEventHandler;
    }) {
        return (<ShroudedIconButton className={attr.className} aria-label={attr.ariaLabel} icon={attr.icon} onClick={attr.onClick} size="large" services={this.props.services}/>);
    }
    private _maybeRenderArrows(): React.ReactNode {
        const shouldRenderArrows = this.props.shouldRenderArrows ?? true;
        return this.props.children.length > 1 && shouldRenderArrows ? (<ul aria-label={this.props.services.localization.tx("Carousel controls")}>
                <li className="Carousel-leftButtonContainer">
                    {this._renderArrowButton({
                className: "Carousel-leftButton",
                icon: <ChevronLeftIcon />,
                ariaLabel: this.props.services.localization.tx("Show previous"),
                onClick: (event: React.MouseEvent) => {
                    event.stopPropagation();
                    this.props.onShowPrevious();
                },
            })}
                </li>
                <li className="Carousel-rightButtonContainer">
                    {this._renderArrowButton({
                className: "Carousel-rightButton",
                icon: <ChevronRightIcon />,
                ariaLabel: this.props.services.localization.tx("Show next"),
                onClick: (event: React.MouseEvent) => {
                    event.stopPropagation();
                    this.props.onShowNext();
                },
            })}
                </li>
                <PresentationAria>
                    <VisuallyHiddenAnnounceRegion forceInterrupt={false} message={this.props.services.localization.tx("Showing slide {slideNumber}", {
                slideNumber: this.props.visibleChildIndex + 1,
            })}/>
                </PresentationAria>
            </ul>) : null;
    }
}
