import cx from "asana/web/ui/util/class_names";
import { DecisionModal } from "asana/web/ui/modal/modal_core/decision_modal";
import { Modal } from "asana/web/ui/modal/modal_core/modal";
import { ModalContent } from "asana/web/ui/modal/modal_core/modal_content";
import { TextInput } from "asana/web/ui/forms/text_input/text_input";
import { Label } from "asana/web/ui/forms/label/label";
import { FormRowLayout } from "asana/web/ui/forms/form_row_layout";
import { useFormLabel } from "asana/web/ui/forms/use_form_label";
import { CircleImageLoadingAvatar } from "asana/web/ui/avatar/circle_image_loading_avatar";
import { InlineText } from "asana/web/ui/typography/inline_text";
import { Heading } from "asana/web/ui/typography/heading";
import { BlockText } from "asana/web/ui/typography/block_text";
import { CheckCircleFillIcon } from "asana/web/ui/icons/check_circle_fill_icon";
import { CheckCircleIcon } from "asana/web/ui/icons/check_circle_icon";
import { BellIcon } from "asana/web/ui/icons/bell_icon";
import { EmailIcon } from "asana/web/ui/icons/email_icon";
import { GoalSimpleFillIcon } from "asana/web/ui/icons/goal_simple_fill_icon";
import { GoalSimpleIcon } from "asana/web/ui/icons/goal_simple_icon";
import { HomeIcon } from "asana/web/ui/icons/home_icon";
import { NoteIcon } from "asana/web/ui/icons/note_icon";
import { PortfolioIcon } from "asana/web/ui/icons/portfolio_icon";
import { ProjectIcon } from "asana/web/ui/icons/project_icon";
import { RecordsFillIcon } from "asana/web/ui/icons/records_fill_icon";
import { RecordsIcon } from "asana/web/ui/icons/records_icon";
import { TimerIcon } from "asana/web/ui/icons/timer_icon";
import { UsersFillIcon } from "asana/web/ui/icons/users_fill_icon";
import { UsersIcon } from "asana/web/ui/icons/users_icon";
import { WorkflowFillIcon } from "asana/web/ui/icons/workflow_fill_icon";
import { WorkflowIcon } from "asana/web/ui/icons/workflow_icon";
import { PlusIcon } from "asana/web/ui/icons/plus_icon";
import { MoreIcon } from "asana/web/ui/icons/more_icon";
import { MapIcon } from "asana/web/ui/icons/map_icon";
import { ReportingIcon } from "asana/web/ui/icons/reporting_icon";
import { ResourcingIcon } from "asana/web/ui/icons/resourcing_icon";
import { TemplateIcon } from "asana/web/ui/icons/template_icon";
import { AiTeammateIcon } from "asana/web/ui/icons/ai_teammate_icon";
import { FieldsIcon } from "asana/web/ui/icons/fields_icon";
import { AutomationIcon } from "asana/web/ui/icons/automation_icon";
import { FormIcon } from "asana/web/ui/icons/form_icon";
import { CustomTaskTypeIcon } from "asana/web/ui/icons/custom_task_type_icon";
import { BundlesIcon } from "asana/web/ui/icons/bundles_icon";
import { UserIcon } from "asana/web/ui/icons/user_icon";
import { SettingsIcon } from "asana/web/ui/icons/settings_icon";
import { Switch } from "asana/web/ui/forms/switch/switch";
import { Menu } from "asana/web/ui/menus/menu/menu";
import { MenuItem } from "asana/web/ui/menus/menu_item/menu_item";
import { MenuAnchor, Align, Side } from "asana/web/ui/menus/util/menu_anchor";
import { CaretRightIcon } from "asana/web/ui/icons/caret_right_icon";
import { SecondaryButton } from "asana/web/ui/buttons/secondary_button";
import { DesignTokenThemeOverrideRegion } from "asana/web/ui/scss/tokens/theme_override_region/design_token_theme_override_region";
import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import React, { useState, useRef, useEffect } from "react";
import "./sidebar.scss";
import { ButtonBase } from "asana/web/ui/buttons/base/button_base";

interface SidebarNavItemProps {
    icon: React.ReactNode;
    label: string;
    active?: boolean;
    indent?: boolean;
    colorDot?: string;
    iconShape?: "square" | "circle" | "none";
    onClick?: () => void;
}

function SidebarNavItem({
    icon,
    label,
    active = false,
    indent = false,
    colorDot,
    iconShape = "none",
    onClick,
}: SidebarNavItemProps) {
    return (
        <div
            className={cx("SidebarNavItem", { "SidebarNavItem--active": active, "SidebarNavItem--indent": indent })}
            onClick={onClick}
        >
            <div
                className={cx("SidebarNavItem-icon", `SidebarNavItem-icon--${iconShape}`, colorDot ? `SidebarNavItem-icon--${colorDot}` : undefined)}
            >
                {icon}
            </div>
            <InlineText className="SidebarNavItem-label" color="navigation" size="medium" overflow="truncate">{label}</InlineText>
        </div>
    );
}

interface SidebarSectionProps {
    title: string;
    children: React.ReactNode;
    collapsible?: boolean;
    onAdd?: () => void;
}

function SidebarSection({ title, children, collapsible = false, onAdd }: SidebarSectionProps) {
    const [expanded, setExpanded] = useState(true);

    return (
        <div className="SidebarSection">
            <div className="SidebarSection-header" onClick={collapsible ? () => setExpanded(!expanded) : undefined}>
                {collapsible && (
                    <CaretRightIcon
                        size="small"
                        className={cx("SidebarSection-chevron", { "SidebarSection-chevron--collapsed": !expanded })}
                    />
                )}
                <InlineText className="SidebarSection-title" color="navigation" size="small" fontWeight="medium">{title}</InlineText>
                {onAdd && (
                    <button className="SidebarSection-addButton" onClick={(e) => { e.stopPropagation(); onAdd(); }}>
                        <PlusIcon className="SidebarSection-addButtonIcon" />
                    </button>
                )}
            </div>
            {expanded && <div className="SidebarSection-items">{children}</div>}
        </div>
    );
}

const STARRED_ITEMS = [
    { label: "Q3 Product Launch", colorDot: "orange", iconShape: "square" as const },
    { label: "Brand Refresh 2026", colorDot: "indigo", iconShape: "square" as const },
    { label: "Mobile App Redesign", colorDot: "blue-green", iconShape: "square" as const },
    { label: "Customer Research Roundup", colorDot: "yellow", iconShape: "square" as const },
    { label: "Hiring Pipeline — Eng", colorDot: "green", iconShape: "square" as const },
    { label: "OKR Planning FY26", colorDot: "blue", iconShape: "square" as const },
    { label: "Jordan / Alex 1:1", colorDot: "cool-gray", iconShape: "circle" as const },
    { label: "Focus: Taylor Kim", colorDot: "hot-pink", iconShape: "circle" as const },
];

const WORK_ITEMS = [
    { label: "Q3 Product Launch", colorDot: "orange", iconShape: "square" as const },
    { label: "Infrastructure Reliability", colorDot: "blue-green", iconShape: "square" as const },
    { label: "Onboarding Redesign", colorDot: "indigo", iconShape: "square" as const },
    { label: "Data Privacy Audit", colorDot: "red", iconShape: "square" as const },
    { label: "Content Calendar H2", colorDot: "green", iconShape: "square" as const },
    { label: "API Platform Roadmap", colorDot: "blue", iconShape: "square" as const },
    { label: "Marketing Site Overhaul", colorDot: "yellow", iconShape: "square" as const },
    { label: "Support Ticket Backlog", colorDot: "magenta", iconShape: "square" as const },
    { label: "Engineering Guild", colorDot: "cool-gray", iconShape: "circle" as const },
    { label: "Vendor Contracts Review", colorDot: "yellow-green", iconShape: "square" as const },
];

const PEOPLE_TEAMS_ITEMS = [
    { label: "Product Design", colorDot: "indigo", iconShape: "circle" as const },
    { label: "Engineering", colorDot: "blue", iconShape: "circle" as const },
    { label: "Marketing", colorDot: "green", iconShape: "circle" as const },
    { label: "Sales", colorDot: "orange", iconShape: "circle" as const },
    { label: "Customer Success", colorDot: "yellow", iconShape: "circle" as const },
];

const WORKFLOW_RECENT_ITEMS = [
    { label: "Q3 Launch Automation", colorDot: "blue", iconShape: "square" as const },
    { label: "Onboarding Template", colorDot: "green", iconShape: "square" as const },
    { label: "Bug Triage Rules", colorDot: "red", iconShape: "square" as const },
    { label: "Sprint Planning Form", colorDot: "indigo", iconShape: "square" as const },
    { label: "Engineering Bundle", colorDot: "blue-green", iconShape: "square" as const },
];

const STRATEGY_RECENT_ITEMS = [
    { label: "FY26 Company Goals", colorDot: "blue", iconShape: "square" as const },
    { label: "H1 Growth Objectives", colorDot: "green", iconShape: "square" as const },
    { label: "Product Strategy 2026", colorDot: "indigo", iconShape: "square" as const },
    { label: "Q3 OKR Review", colorDot: "yellow", iconShape: "square" as const },
    { label: "Engineering Roadmap", colorDot: "blue-green", iconShape: "square" as const },
];

const RAIL_ITEMS: { Icon: React.FC<{ className?: string; size?: "large" | "small" }>; ActiveIcon: React.FC<{ className?: string; size?: "large" | "small" }>; label: string }[] = [
    { Icon: CheckCircleIcon, ActiveIcon: CheckCircleFillIcon, label: "Work" },
    { Icon: GoalSimpleIcon, ActiveIcon: GoalSimpleFillIcon, label: "Strategy" },
    { Icon: WorkflowIcon, ActiveIcon: WorkflowFillIcon, label: "Workflow" },
    { Icon: RecordsIcon, ActiveIcon: RecordsFillIcon, label: "Databases" },
    { Icon: UsersIcon, ActiveIcon: UsersFillIcon, label: "People" },
];

interface InviteModalProps {
    services: UiServiceSet;
    onDismiss: () => void;
}

function InviteModal({ services, onDismiss }: InviteModalProps) {
    const [inviteEmail, setInviteEmail] = useState("");
    const { labelProps, inputProps } = useFormLabel();

    return (
        <DecisionModal
            services={services}
            size="small"
            headingText="Invite teammates"
            onDismiss={onDismiss}
            primaryButtonProps={{
                children: "Send invite",
                onClick: onDismiss,
            }}
            secondaryButtonLabel="Cancel"
        >
            <FormRowLayout
                label={
                    <Label {...labelProps} services={services}>
                        Email address
                    </Label>
                }
            >
                <TextInput
                    {...inputProps}
                    services={services}
                    placeholder="Enter email address"
                    type="email"
                    value={inviteEmail}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInviteEmail(e.target.value)}
                    className="InviteModal-emailInput"
                />
            </FormRowLayout>
        </DecisionModal>
    );
}

interface SettingsNavItemProps {
    label: string;
    checked: boolean;
    onToggle: (checked: boolean) => void;
    services: UiServiceSet;
}

function SettingsNavItem({ label, checked, onToggle, services }: SettingsNavItemProps) {
    return (
        <div className="SettingsModalNavItem">
            <InlineText className="SettingsModalNavItem-label" size="medium">{label}</InlineText>
            <Switch
                id={`settings-nav-switch-${label}`}
                services={services}
                size="small"
                checked={checked}
                setChecked={onToggle}
            />
        </div>
    );
}

interface SidebarProps {
    services: UiServiceSet;
    isExpanded: boolean;
    navTheme: "lightGray" | "lightDark" | "dark";
    activeNavItem: string;
    onNavItemChange: (label: string) => void;
}

const RAIL_WIDTH = 64;
const MIN_SIDEBAR_WIDTH = 240;
const MAX_SIDEBAR_WIDTH = 400;

export function Sidebar({ services, isExpanded, navTheme, activeNavItem, onNavItemChange: setActiveNavItem }: SidebarProps) {
    const [activeRail, setActiveRail] = useState("Work");
    const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
    const moreButtonRef = useRef<HTMLDivElement>(null);
    const [isMoreModalOpen, setIsMoreModalOpen] = useState(false);
    const [visibleRailItems, setVisibleRailItems] = useState<Set<string>>(() => new Set(RAIL_ITEMS.map(i => i.label)));
    const [panelWidth, setPanelWidth] = useState(() => {
        const stored = localStorage.getItem("sidebarPanelWidth");
        return stored ? Math.max(MIN_SIDEBAR_WIDTH - RAIL_WIDTH, Math.min(MAX_SIDEBAR_WIDTH - RAIL_WIDTH, parseInt(stored, 10))) : 220;
    });
    const dragRef = useRef<{ startX: number; startWidth: number } | null>(null);
    const [isDragging, setIsDragging] = useState(false);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (!dragRef.current) return;
            const delta = e.clientX - dragRef.current.startX;
            const newWidth = Math.max(MIN_SIDEBAR_WIDTH - RAIL_WIDTH, Math.min(MAX_SIDEBAR_WIDTH - RAIL_WIDTH, dragRef.current.startWidth + delta));
            setPanelWidth(newWidth);
            localStorage.setItem("sidebarPanelWidth", String(newWidth));
        };
        const handleMouseUp = () => { dragRef.current = null; setIsDragging(false); };
        document.addEventListener("mousemove", handleMouseMove);
        document.addEventListener("mouseup", handleMouseUp);
        return () => {
            document.removeEventListener("mousemove", handleMouseMove);
            document.removeEventListener("mouseup", handleMouseUp);
        };
    }, []);

    const handleResizeStart = (e: React.MouseEvent) => {
        dragRef.current = { startX: e.clientX, startWidth: panelWidth };
        setIsDragging(true);
        e.preventDefault();
    };

    return (
        <div
            className={cx("Sidebar", { "Sidebar--collapsed": !isExpanded })}
            style={{ "--sidebar-panel-width": `${panelWidth}px` } as React.CSSProperties}
        >
            {/* Icon Rail */}
            <div className="SidebarRail">
                {RAIL_ITEMS.map(item => {
                    if (!visibleRailItems.has(item.label)) return null;
                    const isActive = activeRail === item.label;
                    const IconComponent = isActive ? item.ActiveIcon : item.Icon;
                    return (
                        <div key={item.label} className="SidebarRail-item">
                            <button
                                className={cx("SidebarRail-iconButton", { "SidebarRail-iconButton--active": isActive })}
                                onClick={() => setActiveRail(item.label)}
                                aria-label={item.label}
                            >
                                <IconComponent size="small" className="SidebarRail-iconSvg" />
                            </button>
                            <BlockText align="center" color="navigationWeak" size="small">{item.label}</BlockText>
                        </div>
                    );
                })}
                <div key="More" className="SidebarRail-item">
                    <MenuAnchor
                        services={services}
                        layerSide={Side.Right}
                        layerAlign={Align.Start}
                        renderButton={buttonProps => (
                            <ButtonBase
                                ref={moreButtonRef}
                                className={cx("SidebarRail-iconButton", { "SidebarRail-iconButton--active": buttonProps["aria-expanded"] })}
                                aria-label="More"
                                services={services}
                                {...buttonProps}
                            >
                                <MoreIcon size="small" className="SidebarRail-iconSvg" />
                            </ButtonBase>
                        )}
                        renderMenu={menuProps => (
                            <Menu onHide={menuProps.onHide} services={services}>
                                <MenuItem onItemSelect={() => { menuProps.onHide(); setIsMoreModalOpen(true); }} leftIcon={<SettingsIcon />} services={services} parentFileName="sidebar.tsx">Settings</MenuItem>
                            </Menu>
                        )}
                    />
                    <BlockText align="center" color="navigationWeak" size="small">More</BlockText>
                </div>
                <div className="SidebarRail-bottom">
                    <CircleImageLoadingAvatar
                        services={services}
                        size="sizing-28"
                        imgUrl={null}
                        text="C"
                        color="indigo"
                        className="SidebarRail-avatar"
                    />
                </div>
            </div>

            {/* Text Sidebar */}
            <div className="SidebarPanelContainer">
            <div className="SidebarPanelContainer-backdrop" />
            <div className="SidebarPanel">
                <div className={cx("SidebarPanel-resizeHandle", { "SidebarPanel-resizeHandle--dragging": isDragging })} onMouseDown={handleResizeStart} />
                <div className={cx("SidebarPanel-scrollable", { "SidebarPanel-scrollable--dark": navTheme === "dark" || navTheme === "lightDark" })}>
                    {activeRail === "Workflow" ? (
                        <>
                        <div className="SidebarPanel-top">
                            <SidebarNavItem icon={<HomeIcon className="SidebarNavItem-iconSvg" />} label="Home" active={activeNavItem ==="Home"} onClick={() => setActiveNavItem("Home")} />
                            <SidebarNavItem icon={<BellIcon className="SidebarNavItem-iconSvg" />} label="Inbox" active={activeNavItem ==="Inbox"} onClick={() => setActiveNavItem("Inbox")} />
                            <div className="SidebarPanel-divider" />
                            <SidebarNavItem icon={<TemplateIcon className="SidebarNavItem-iconSvg" />} label="Template gallery" active={activeNavItem ==="Template gallery"} onClick={() => setActiveNavItem("Template gallery")} />
                            <div className="SidebarPanel-divider SidebarPanel-divider--inset" />
                            <SidebarNavItem icon={<AiTeammateIcon className="SidebarNavItem-iconSvg" />} label="AI teammates" active={activeNavItem ==="AI teammates"} onClick={() => setActiveNavItem("AI teammates")} />
                            <SidebarNavItem icon={<TemplateIcon className="SidebarNavItem-iconSvg" />} label="Templates" active={activeNavItem ==="Templates"} onClick={() => setActiveNavItem("Templates")} />
                            <SidebarNavItem icon={<FieldsIcon className="SidebarNavItem-iconSvg" />} label="Custom fields" active={activeNavItem ==="Custom fields"} onClick={() => setActiveNavItem("Custom fields")} />
                            <SidebarNavItem icon={<AutomationIcon className="SidebarNavItem-iconSvg" />} label="Rules" active={activeNavItem ==="Rules"} onClick={() => setActiveNavItem("Rules")} />
                            <SidebarNavItem icon={<FormIcon className="SidebarNavItem-iconSvg" />} label="Forms" active={activeNavItem ==="Forms"} onClick={() => setActiveNavItem("Forms")} />
                            <SidebarNavItem icon={<CustomTaskTypeIcon className="SidebarNavItem-iconSvg" />} label="Task types" active={activeNavItem ==="Task types"} onClick={() => setActiveNavItem("Task types")} />
                            <SidebarNavItem icon={<BundlesIcon className="SidebarNavItem-iconSvg" />} label="Bundles" active={activeNavItem ==="Bundles"} onClick={() => setActiveNavItem("Bundles")} />
                        </div>
                        <SidebarSection title="Recent" collapsible>
                            {WORKFLOW_RECENT_ITEMS.map(item => (
                                <SidebarNavItem
                                    key={item.label}
                                    icon={null}
                                    label={item.label}
                                    indent
                                    colorDot={item.colorDot}
                                    iconShape={item.iconShape}
                                    active={activeNavItem ===item.label}
                                    onClick={() => setActiveNavItem(item.label)}
                                />
                            ))}
                        </SidebarSection>
                        </>
                    ) : activeRail === "Databases" ? (
                        <div className="SidebarPanel-top">
                            <SidebarNavItem icon={<HomeIcon className="SidebarNavItem-iconSvg" />} label="Home" active={activeNavItem ==="Home"} onClick={() => setActiveNavItem("Home")} />
                            <SidebarNavItem icon={<BellIcon className="SidebarNavItem-iconSvg" />} label="Inbox" active={activeNavItem ==="Inbox"} onClick={() => setActiveNavItem("Inbox")} />
                            <div className="SidebarPanel-divider" />
                            <SidebarNavItem icon={<RecordsIcon className="SidebarNavItem-iconSvg" />} label="Databases" active={activeNavItem ==="Databases"} onClick={() => setActiveNavItem("Databases")} />
                        </div>
                    ) : activeRail === "People" ? (
                        <>
                            <div className="SidebarPanel-top">
                                <SidebarNavItem icon={<HomeIcon className="SidebarNavItem-iconSvg" />} label="Home" active={activeNavItem ==="Home"} onClick={() => setActiveNavItem("Home")} />
                                <SidebarNavItem icon={<BellIcon className="SidebarNavItem-iconSvg" />} label="Inbox" active={activeNavItem ==="Inbox"} onClick={() => setActiveNavItem("Inbox")} />
                                <div className="SidebarPanel-divider" />
                                <SidebarNavItem icon={<ResourcingIcon className="SidebarNavItem-iconSvg" />} label="Resource hub" active={activeNavItem ==="Resource hub"} onClick={() => setActiveNavItem("Resource hub")} />
                                <SidebarNavItem icon={<UserIcon className="SidebarNavItem-iconSvg" />} label="Profile" active={activeNavItem ==="Profile"} onClick={() => setActiveNavItem("Profile")} />
                                <div className="SidebarPanel-divider SidebarPanel-divider--inset" />
                                <SidebarNavItem icon={<UsersIcon className="SidebarNavItem-iconSvg" />} label="People teams" active={activeNavItem ==="People teams"} onClick={() => setActiveNavItem("People teams")} />
                            </div>
                            <SidebarSection title="Teams" collapsible>
                                {PEOPLE_TEAMS_ITEMS.map(item => (
                                    <SidebarNavItem
                                        key={item.label}
                                        icon={null}
                                        label={item.label}
                                        indent
                                        colorDot={item.colorDot}
                                        iconShape={item.iconShape}
                                        active={activeNavItem ===item.label}
                                        onClick={() => setActiveNavItem(item.label)}
                                    />
                                ))}
                            </SidebarSection>
                        </>
                    ) : activeRail === "Strategy" ? (
                        <>
                            <div className="SidebarPanel-top">
                                <SidebarNavItem icon={<HomeIcon className="SidebarNavItem-iconSvg" />} label="Home" active={activeNavItem ==="Home"} onClick={() => setActiveNavItem("Home")} />
                                <SidebarNavItem icon={<BellIcon className="SidebarNavItem-iconSvg" />} label="Inbox" active={activeNavItem ==="Inbox"} onClick={() => setActiveNavItem("Inbox")} />
                                <div className="SidebarPanel-divider" />
                                <SidebarNavItem icon={<MapIcon className="SidebarNavItem-iconSvg" />} label="Strategy map" active={activeNavItem ==="Strategy map"} onClick={() => setActiveNavItem("Strategy map")} />
                                <div className="SidebarPanel-divider SidebarPanel-divider--inset" />
                                <SidebarNavItem icon={<GoalSimpleIcon className="SidebarNavItem-iconSvg" />} label="Goals" active={activeNavItem ==="Goals"} onClick={() => setActiveNavItem("Goals")} />
                                <SidebarNavItem icon={<ResourcingIcon className="SidebarNavItem-iconSvg" />} label="Resourcing" active={activeNavItem ==="Resourcing"} onClick={() => setActiveNavItem("Resourcing")} />
                                <SidebarNavItem icon={<ReportingIcon className="SidebarNavItem-iconSvg" />} label="Reporting" active={activeNavItem ==="Reporting"} onClick={() => setActiveNavItem("Reporting")} />
                            </div>
                            <SidebarSection title="Recent" collapsible>
                                {STRATEGY_RECENT_ITEMS.map(item => (
                                    <SidebarNavItem
                                        key={item.label}
                                        icon={null}
                                        label={item.label}
                                        indent
                                        colorDot={item.colorDot}
                                        iconShape={item.iconShape}
                                        active={activeNavItem ===item.label}
                                        onClick={() => setActiveNavItem(item.label)}
                                    />
                                ))}
                            </SidebarSection>
                        </>
                    ) : (
                        <>
                            <div className="SidebarPanel-top">
                                <SidebarNavItem icon={<HomeIcon className="SidebarNavItem-iconSvg" />} label="Home" active={activeNavItem ==="Home"} onClick={() => setActiveNavItem("Home")} />
                                <SidebarNavItem icon={<BellIcon className="SidebarNavItem-iconSvg" />} label="Inbox" active={activeNavItem ==="Inbox"} onClick={() => setActiveNavItem("Inbox")} />
                                <div className="SidebarPanel-divider" />
                                <SidebarNavItem icon={<CheckCircleIcon className="SidebarNavItem-iconSvg" />} label="My tasks" active={activeNavItem ==="My tasks"} onClick={() => setActiveNavItem("My tasks")} />
                                <SidebarNavItem icon={<TimerIcon className="SidebarNavItem-iconSvg" />} label="Timesheets" active={activeNavItem ==="Timesheets"} onClick={() => setActiveNavItem("Timesheets")} />
                                <div className="SidebarPanel-divider SidebarPanel-divider--inset" />
                                <SidebarNavItem icon={<ProjectIcon className="SidebarNavItem-iconSvg" />} label="Projects" active={activeNavItem ==="Projects"} onClick={() => setActiveNavItem("Projects")} />
                                <SidebarNavItem icon={<PortfolioIcon className="SidebarNavItem-iconSvg" />} label="Portfolios" active={activeNavItem ==="Portfolios"} onClick={() => setActiveNavItem("Portfolios")} />
                                <SidebarNavItem icon={<NoteIcon className="SidebarNavItem-iconSvg" />} label="Notes" active={activeNavItem ==="Notes"} onClick={() => setActiveNavItem("Notes")} />
                            </div>
                            <SidebarSection title="Starred" collapsible>
                                {STARRED_ITEMS.map(item => (
                                    <SidebarNavItem
                                        key={item.label}
                                        icon={null}
                                        label={item.label}
                                        indent
                                        colorDot={item.colorDot}
                                        iconShape={item.iconShape}
                                        active={activeNavItem ===item.label}
                                        onClick={() => setActiveNavItem(item.label)}
                                    />
                                ))}
                            </SidebarSection>
                            <SidebarSection title="Work" collapsible onAdd={() => {}}>
                                {WORK_ITEMS.map(item => (
                                    <SidebarNavItem
                                        key={item.label}
                                        icon={null}
                                        label={item.label}
                                        indent
                                        colorDot={item.colorDot}
                                        iconShape={item.iconShape}
                                        active={activeNavItem ===item.label}
                                        onClick={() => setActiveNavItem(item.label)}
                                    />
                                ))}
                            </SidebarSection>
                        </>
                    )}
                </div>

                <div className="SidebarPanel-divider SidebarPanel-divider--noTopMargin" />
                <div className="SidebarPanel-bottom">
                    {navTheme === "lightDark" ? (
                        <DesignTokenThemeOverrideRegion darkModeSetting="dark" services={services}>
                            <SecondaryButton
                                services={services}
                                icon={<EmailIcon />}
                                className="SidebarPanel-inviteButton"
                                onClick={() => setIsInviteModalOpen(true)}
                            >
                                Invite teammates
                            </SecondaryButton>
                        </DesignTokenThemeOverrideRegion>
                    ) : (
                        <SecondaryButton
                            services={services}
                            icon={<EmailIcon />}
                            className="SidebarPanel-inviteButton"
                            onClick={() => setIsInviteModalOpen(true)}
                        >
                            Invite teammates
                        </SecondaryButton>
                    )}
                </div>
                {isInviteModalOpen && (
                    <InviteModal
                        services={services}
                        onDismiss={() => setIsInviteModalOpen(false)}
                    />
                )}
                {isMoreModalOpen && (
                    <Modal
                        services={services}
                        size="small"
                        headingText="Settings"
                        onDismiss={() => setIsMoreModalOpen(false)}
                        isLoading={false}
                    >
                        <ModalContent size="small" services={services}>
                            <Heading level="h6">Navigation</Heading>
                            <div className="SettingsModalNavList">
                                {RAIL_ITEMS.map(item => (
                                    <SettingsNavItem
                                        key={item.label}
                                        label={item.label}
                                        checked={visibleRailItems.has(item.label)}
                                        onToggle={isChecked => {
                                            setVisibleRailItems(prev => {
                                                const next = new Set(prev);
                                                if (isChecked) {
                                                    next.add(item.label);
                                                } else {
                                                    next.delete(item.label);
                                                }
                                                return next;
                                            });
                                        }}
                                        services={services}
                                    />
                                ))}
                            </div>
                        </ModalContent>
                    </Modal>
                )}
            </div>
            </div>
        </div>
    );
}
