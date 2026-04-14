import { SubtleIconButton } from "asana/web/ui/buttons/icon_buttons/subtle_icon_button";
import { BurgerExpandIcon } from "asana/web/ui/icons/burger_expand_icon";
import { LightModeIcon } from "asana/web/ui/icons/light_mode_icon";
import { DarkModeIcon } from "asana/web/ui/icons/dark_mode_icon";
import { QuestionMarkCircleIcon } from "asana/web/ui/icons/question_mark_circle_icon";
import { SearchIcon } from "asana/web/ui/icons/search_icon";
import { SystemSettingThemeIcon } from "asana/web/ui/icons/system_setting_theme_icon";
import { Select } from "asana/web/ui/forms/selects/select/select";
import { SingleSelectItem } from "asana/web/ui/forms/selects/select_item/single_select_item";
import { SelectAnchor, Align, Side } from "asana/web/ui/forms/selects/util/select_anchor";
import { HStack } from "asana/web/ui/stack/h_stack";
import { InlineText } from "asana/web/ui/typography/inline_text";
import React from "react";
import "./topbar.scss";
import { type NavTheme } from "./app";
import { type UiServiceSetMock } from "asana/web/test_mocks/ui_service_set/ui_service_set";

type Services = UiServiceSetMock;
interface Props {
    services: Services;
    navTheme: NavTheme;
    onSetNavTheme: (theme: NavTheme) => void;
    onToggleSidebar: () => void;
}

const NAV_THEME_ICON: Record<NavTheme, React.ReactElement> = {
    lightGray: <LightModeIcon className="Topbar-navButtonIcon" />,
    lightDark: <SystemSettingThemeIcon className="Topbar-navButtonIcon" />,
    dark: <DarkModeIcon className="Topbar-navButtonIcon" />,
};

const THEME_OPTIONS: { value: NavTheme; label: string; icon: React.ReactElement }[] = [
    { value: "lightGray", label: "Light", icon: <LightModeIcon /> },
    { value: "lightDark", label: "Duotone", icon: <SystemSettingThemeIcon /> },
    { value: "dark", label: "Dark", icon: <DarkModeIcon /> },
];

export function Topbar({ services, navTheme, onSetNavTheme, onToggleSidebar }: Props) {
    return (
        <div className="Topbar">
            <HStack className="Topbar-left" align="center" gap="spacing-4">
                <div className="Topbar-railAligned">
                    <SubtleIconButton
                        services={services}
                        icon={<BurgerExpandIcon className="Topbar-navButtonIcon" />}
                        aria-label="Toggle sidebar"
                        className="Topbar-navButton"
                        onClick={onToggleSidebar}
                    />
                </div>
            </HStack>

            <div className="Topbar-search">
                <SearchIcon className="Topbar-searchIcon" />
                <InlineText className="Topbar-searchPlaceholder" size="medium" overflow="truncate">Search Asana, Inc</InlineText>
            </div>

            <HStack className="Topbar-right" align="center" gap="spacing-4">
                <SelectAnchor
                    services={services}
                    layerSide={Side.Below}
                    layerAlign={Align.End}
                    renderButton={(buttonProps) => (
                        <SubtleIconButton
                            {...buttonProps}
                            services={services}
                            icon={NAV_THEME_ICON[navTheme]}
                            aria-label="Change theme"
                            className="Topbar-navButton"
                        />
                    )}
                    renderSelect={(selectProps) => (
                        <Select {...selectProps} services={services} selectionType="single">
                            {THEME_OPTIONS.map(option => (
                                <SingleSelectItem
                                    key={option.value}
                                    services={services}
                                    isSelected={navTheme === option.value}
                                    rightIcon={option.icon}
                                    onItemSelect={() => {
                                        onSetNavTheme(option.value);
                                        selectProps.onHide();
                                    }}
                                >
                                    {option.label}
                                </SingleSelectItem>
                            ))}
                        </Select>
                    )}
                />
<SubtleIconButton
                    services={services}
                    icon={<QuestionMarkCircleIcon className="Topbar-navButtonIcon" />}
                    aria-label="Help"
                    className="Topbar-navButton"
                />
            </HStack>
        </div>
    );
}
