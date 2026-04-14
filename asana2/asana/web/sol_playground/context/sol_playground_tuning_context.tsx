import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import React from "react";
import { z } from "zod";
export enum AnimationDurations {
    Off = "off",
    Slow = "slow",
    Fast = "fast"
}
export enum Border {
    Soft = 1,
    Today,
    Sharp
}
export enum Spacing {
    Small = 1,
    Default,
    Large
}
export enum Color {
    Mono = 1,
    Today
}
const ColorThemeSchema = z.enum([
    "vanilla",
    "wine",
    "forest",
    "blueberry",
]);
const HighlighterSchema: z.ZodObject<{
    highlightSol?: z.ZodOptional<z.ZodBoolean>;
    highlightSolBuildingBlocks?: z.ZodOptional<z.ZodBoolean>;
    highlightSolDeprecated?: z.ZodOptional<z.ZodBoolean>;
}> = z.object({
    highlightSol: z.optional(z.boolean()),
    highlightSolBuildingBlocks: z.optional(z.boolean()),
    highlightSolDeprecated: z.optional(z.boolean()),
});
const PlaygroundTuningConfig = z.object({
    animationDurations: z.optional(z.nativeEnum(AnimationDurations)),
    border: z.nativeEnum(Border),
    spacing: z.nativeEnum(Spacing),
    color: z.nativeEnum(Color),
    colorTheme: z.optional(ColorThemeSchema),
    pastelCustomization: z.optional(z.boolean()),
    declutterIcons: z.optional(z.boolean()),
    hideInaccessibleTooltips: z.optional(z.boolean()),
    declutterBorders: z.optional(z.boolean()),
    text: z.optional(z.boolean()),
    refreshHomePage: z.optional(z.boolean()),
    brandFonts: z.optional(z.boolean()),
    lighterButtonText: z.optional(z.boolean()),
    highlighters: z.optional(HighlighterSchema),
    updatedSegmentedControls: z.optional(z.boolean()),
    breadcrumbsPrototype: z.optional(z.boolean()),
    neutralPopouts: z.optional(z.boolean()),
});
const LocalStorageKey = "SolPlaygroundTuningConfig";
export type BiggerFonts = boolean;
export type DeclutterIcons = boolean;
export type HideInaccessibleTooltips = boolean;
export type DeclutterBorders = boolean;
export type PastelCustomization = boolean;
export type RefreshHomePage = boolean;
export type brandFonts = boolean;
export type LighterButtonText = boolean;
export type UpdatedSegmentedControls = boolean;
export type BreadcrumbsPrototype = boolean;
export type NeutralPopouts = boolean;
export type ColorTheme = z.infer<typeof ColorThemeSchema>;
export type Highlighters = z.infer<typeof HighlighterSchema>;
export type SolPlaygroundTuningContextValue = {
    animationDurations: AnimationDurations;
    border: Border;
    spacing: Spacing;
    color: Color;
    pastelCustomization: PastelCustomization;
    colorTheme: ColorTheme;
    declutterIcons: DeclutterIcons;
    hideInaccessibleTooltips: HideInaccessibleTooltips;
    declutterBorders: DeclutterBorders;
    text: BiggerFonts;
    refreshHomePage: RefreshHomePage;
    brandFonts: brandFonts;
    lighterButtonText: LighterButtonText;
    highlighters: Highlighters;
    updatedSegmentedControls: UpdatedSegmentedControls;
    breadcrumbsPrototype: BreadcrumbsPrototype;
    neutralPopouts: NeutralPopouts;
    activeOverrideCount: number;
    isProjectSolarFullyEnabled: boolean;
    setAnimationDurations: (animationDurations: AnimationDurations) => void;
    setBorder: (border: Border) => void;
    setSpacing: (spacing: Spacing) => void;
    setColor: (color: Color) => void;
    setPastelCustomization: (pastelCustomization: PastelCustomization) => void;
    setColorTheme: (colorTheme: ColorTheme) => void;
    setDeclutterIcons: (declutter: DeclutterIcons) => void;
    setDeclutterBorders: (declutter: DeclutterBorders) => void;
    setHideInaccessibleTooltips: (hideInaccessibleTooltips: HideInaccessibleTooltips) => void;
    setText: (text: BiggerFonts) => void;
    setRefreshHomePage: (refresh: RefreshHomePage) => void;
    setbrandFonts: (brandFonts: brandFonts) => void;
    setLighterButtonText: (lighterButtonText: LighterButtonText) => void;
    setHighlighters: (highlighters: Highlighters) => void;
    setUpdatedSegmentedControls: (updatedSegmentedControls: UpdatedSegmentedControls) => void;
    setBreadcrumbsPrototype: (breadcrumbsPrototype: BreadcrumbsPrototype) => void;
    setNeutralPopouts: (neutralPopouts: NeutralPopouts) => void;
    resetOverrides: () => void;
    enableAllProjectSolarOptions: () => void;
    disableAllProjectSolarOptions: () => void;
};
export const SolPlaygroundTuningContext: React.Context<SolPlaygroundTuningContextValue | null> = React.createContext<SolPlaygroundTuningContextValue | null>(null);
export interface SolPlaygroundTuningProviderProps {
    initialAnimationDurations?: AnimationDurations;
    initialBorder?: Border;
    initialSpacing?: Spacing;
    initialColor?: Color;
    initialColorTheme?: ColorTheme;
    initialPastelCustomization?: PastelCustomization;
    initialDeclutterIcons?: DeclutterIcons;
    initialHideInaccessibleTooltips?: HideInaccessibleTooltips;
    initialDeclutterBorders?: DeclutterBorders;
    initialText?: BiggerFonts;
    initialRefreshHomePage?: RefreshHomePage;
    initialbrandFonts?: brandFonts;
    initialLighterButtonText?: LighterButtonText;
    initialHighlighters?: Highlighters;
    initialUpdatedSegmentedControls?: UpdatedSegmentedControls;
    initialBreadcrumbsPrototype?: BreadcrumbsPrototype;
    initialNeutralPopouts?: NeutralPopouts;
    services: UiServiceSet;
}
export const SolPlaygroundTuningContextProvider: React.FC<React.PropsWithChildren<SolPlaygroundTuningProviderProps>> = ({ initialAnimationDurations = AnimationDurations.Off, initialBorder = Border.Today, initialSpacing = Spacing.Default, initialColor = Color.Today, initialColorTheme = "vanilla", initialPastelCustomization = false, initialDeclutterIcons = false, initialDeclutterBorders = false, initialText = false, initialRefreshHomePage = false, initialbrandFonts = false, initialLighterButtonText = false, initialHideInaccessibleTooltips = false, initialHighlighters = {}, initialUpdatedSegmentedControls = false, initialBreadcrumbsPrototype = false, initialNeutralPopouts = false, children, services, }) => {
    const [animationDurations, setAnimationDurations] = React.useState<AnimationDurations>(initialAnimationDurations);
    const [border, setBorder] = React.useState(initialBorder);
    const [spacing, setSpacing] = React.useState(initialSpacing);
    const [color, setColor] = React.useState(initialColor);
    const [colorTheme, setColorTheme] = React.useState(initialColorTheme);
    const [pastelCustomization, setPastelCustomization] = React.useState(initialPastelCustomization);
    const [declutterIcons, setDeclutterIcons] = React.useState(initialDeclutterIcons);
    const [declutterBorders, setDeclutterBorders] = React.useState(initialDeclutterBorders);
    const [text, setText] = React.useState(initialText);
    const [refreshHomePage, setRefreshHomePage] = React.useState(initialRefreshHomePage);
    const [brandFonts, setbrandFonts] = React.useState(initialbrandFonts);
    const [lighterButtonText, setLighterButtonText] = React.useState(initialLighterButtonText);
    const [hideInaccessibleTooltips, setHideInaccessibleTooltips] = React.useState(initialHideInaccessibleTooltips);
    const [highlighters, setHighlighters] = React.useState<Highlighters>(initialHighlighters);
    const [updatedSegmentedControls, setUpdatedSegmentedControls] = React.useState(initialUpdatedSegmentedControls);
    const [breadcrumbsPrototype, setBreadcrumbsPrototype] = React.useState(initialBreadcrumbsPrototype);
    const [neutralPopouts, setNeutralPopouts] = React.useState(initialNeutralPopouts);
    React.useEffect(() => {
        try {
            const localStorage = services.window.localStorage();
            const { data, success } = PlaygroundTuningConfig.safeParse(JSON.parse(localStorage.getItem(LocalStorageKey) ?? ""));
            if (success) {
                if (data.animationDurations) {
                    setAnimationDurations(data.animationDurations);
                }
                setBorder(data.border);
                setSpacing(data.spacing);
                setColor(data.color);
                setDeclutterIcons(!!data.declutterIcons);
                setHideInaccessibleTooltips(!!data.hideInaccessibleTooltips);
                setDeclutterBorders(!!data.declutterBorders);
                if (data.colorTheme) {
                    setColorTheme(data.colorTheme);
                }
                if (data.pastelCustomization) {
                    setPastelCustomization(data.pastelCustomization);
                }
                if (data.text) {
                    setText(data.text);
                }
                if (data.refreshHomePage) {
                    setRefreshHomePage(data.refreshHomePage);
                }
                if (data.brandFonts) {
                    setbrandFonts(data.brandFonts);
                }
                if (data.lighterButtonText) {
                    setLighterButtonText(data.lighterButtonText);
                }
                if (data.highlighters) {
                    setHighlighters(data.highlighters);
                }
                if (data.updatedSegmentedControls) {
                    setUpdatedSegmentedControls(data.updatedSegmentedControls);
                }
                if (data.breadcrumbsPrototype) {
                    setBreadcrumbsPrototype(data.breadcrumbsPrototype);
                }
                if (data.neutralPopouts) {
                    setNeutralPopouts(data.neutralPopouts);
                }
            }
        }
        catch {
        }
    }, [services]);
    React.useEffect(() => {
        const config: z.infer<typeof PlaygroundTuningConfig> = {
            animationDurations,
            border,
            spacing,
            color,
            colorTheme,
            pastelCustomization,
            declutterIcons,
            hideInaccessibleTooltips,
            declutterBorders,
            text,
            refreshHomePage,
            brandFonts,
            lighterButtonText,
            highlighters,
            updatedSegmentedControls,
            breadcrumbsPrototype,
            neutralPopouts,
        };
        try {
            const localStorage = services.window.localStorage();
            localStorage.setItem(LocalStorageKey, JSON.stringify(config));
        }
        catch {
        }
    }, [
        animationDurations,
        border,
        spacing,
        color,
        colorTheme,
        pastelCustomization,
        declutterIcons,
        hideInaccessibleTooltips,
        declutterBorders,
        text,
        refreshHomePage,
        brandFonts,
        lighterButtonText,
        highlighters,
        updatedSegmentedControls,
        breadcrumbsPrototype,
        neutralPopouts,
        services,
    ]);
    const resetOverrides = React.useCallback(() => {
        setAnimationDurations(AnimationDurations.Off);
        setBorder(Border.Today);
        setSpacing(Spacing.Default);
        setColor(Color.Today);
        setColorTheme("vanilla");
        setPastelCustomization(false);
        setHideInaccessibleTooltips(false);
        setDeclutterIcons(false);
        setDeclutterBorders(false);
        setText(false);
        setRefreshHomePage(false);
        setbrandFonts(false);
        setLighterButtonText(false);
        setHighlighters({});
        setUpdatedSegmentedControls(false);
        setBreadcrumbsPrototype(false);
        setNeutralPopouts(false);
    }, []);
    const enableAllProjectSolarOptions = React.useCallback(() => {
        setBorder(Border.Soft);
        setDeclutterIcons(true);
        setPastelCustomization(true);
        setDeclutterBorders(true);
        setRefreshHomePage(true);
        setNeutralPopouts(true);
    }, []);
    const disableAllProjectSolarOptions = React.useCallback(() => {
        setBorder(Border.Today);
        setDeclutterIcons(false);
        setPastelCustomization(false);
        setDeclutterBorders(false);
        setRefreshHomePage(false);
        setNeutralPopouts(false);
    }, []);
    const activeOverrideCount = React.useMemo(() => {
        let count = 0;
        if (animationDurations !== AnimationDurations.Off) {
            count++;
        }
        if (!!hideInaccessibleTooltips) {
            count++;
        }
        if (border !== Border.Today) {
            count++;
        }
        if (spacing !== Spacing.Default) {
            count++;
        }
        if (color !== Color.Today) {
            count++;
        }
        if (colorTheme !== "vanilla") {
            count++;
        }
        if (!!pastelCustomization) {
            count++;
        }
        if (declutterIcons) {
            count++;
        }
        if (declutterBorders) {
            count++;
        }
        if (!!text) {
            count++;
        }
        if (refreshHomePage) {
            count++;
        }
        if (brandFonts) {
            count++;
        }
        if (lighterButtonText) {
            count++;
        }
        if (highlighters.highlightSol ||
            highlighters.highlightSolBuildingBlocks ||
            highlighters.highlightSolDeprecated) {
            count++;
        }
        if (updatedSegmentedControls) {
            count++;
        }
        if (breadcrumbsPrototype && !services.experiments.enabled("dsys_breadcrumbs_prototype")) {
            count++;
        }
        if (neutralPopouts && !services.experiments.enabled("dsys_neutral_popouts")) {
            count++;
        }
        return count;
    }, [
        animationDurations,
        border,
        spacing,
        color,
        colorTheme,
        pastelCustomization,
        text,
        declutterIcons,
        hideInaccessibleTooltips,
        declutterBorders,
        refreshHomePage,
        brandFonts,
        lighterButtonText,
        highlighters,
        updatedSegmentedControls,
        breadcrumbsPrototype,
        neutralPopouts,
        services,
    ]);
    const isProjectSolarFullyEnabled = React.useMemo(() => {
        if (border !== Border.Soft) {
            return false;
        }
        if (!declutterIcons) {
            return false;
        }
        if (!pastelCustomization) {
            return false;
        }
        if (!declutterBorders) {
            return false;
        }
        if (!refreshHomePage) {
            return false;
        }
        if (!neutralPopouts && !services.experiments.enabled("dsys_neutral_popouts")) {
            return false;
        }
        return true;
    }, [
        border,
        declutterIcons,
        pastelCustomization,
        declutterBorders,
        refreshHomePage,
        neutralPopouts,
        services,
    ]);
    const value = React.useMemo<SolPlaygroundTuningContextValue>(() => ({
        animationDurations,
        border,
        spacing,
        color,
        colorTheme,
        pastelCustomization,
        declutterIcons,
        hideInaccessibleTooltips,
        declutterBorders,
        text,
        refreshHomePage,
        brandFonts,
        lighterButtonText,
        highlighters,
        updatedSegmentedControls,
        breadcrumbsPrototype,
        neutralPopouts,
        activeOverrideCount,
        isProjectSolarFullyEnabled,
        setAnimationDurations,
        setBorder,
        setSpacing,
        setColor,
        setColorTheme,
        setPastelCustomization,
        setDeclutterIcons,
        setHideInaccessibleTooltips,
        setDeclutterBorders,
        setText,
        setRefreshHomePage,
        setbrandFonts,
        setLighterButtonText,
        setHighlighters,
        setUpdatedSegmentedControls,
        setBreadcrumbsPrototype,
        setNeutralPopouts,
        resetOverrides,
        enableAllProjectSolarOptions,
        disableAllProjectSolarOptions,
    }), [
        animationDurations,
        border,
        spacing,
        color,
        colorTheme,
        pastelCustomization,
        declutterIcons,
        hideInaccessibleTooltips,
        declutterBorders,
        text,
        refreshHomePage,
        brandFonts,
        lighterButtonText,
        highlighters,
        updatedSegmentedControls,
        breadcrumbsPrototype,
        neutralPopouts,
        activeOverrideCount,
        isProjectSolarFullyEnabled,
        resetOverrides,
        enableAllProjectSolarOptions,
        disableAllProjectSolarOptions,
    ]);
    return (<SolPlaygroundTuningContext.Provider value={value}>
            {children}
        </SolPlaygroundTuningContext.Provider>);
};
SolPlaygroundTuningContextProvider.displayName = "SolPlaygroundTuningContext";
export function useSolPlaygroundTuningContext(): SolPlaygroundTuningContextValue | null {
    return React.useContext(SolPlaygroundTuningContext);
}
export function isPlaygroundAnimationEnabled(context: SolPlaygroundTuningContextValue | null): boolean {
    return (context?.animationDurations ?? AnimationDurations.Off) !== AnimationDurations.Off;
}
