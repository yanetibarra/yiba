import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { ColorAssetInjector, type ColorAssetInjectorAsset, } from "asana/web/ui/scss/tokens/helpers/color_asset_injector";
export interface IrregularSizeLogosColorThemeAwareProps extends React.HTMLAttributes<HTMLImageElement> {
    className?: string;
    alt?: string;
    services: UiServiceSet;
}
export type IrregularSizeLogosColorThemeAware = React.FC<IrregularSizeLogosColorThemeAwareProps>;
const defineColorThemeAwareLogoImage: (name: string, asset: ColorAssetInjectorAsset<string>) => IrregularSizeLogosColorThemeAware = (name: string, asset: ColorAssetInjectorAsset<string>) => {
    const displayName = `${name}IrregularSizeLogosColorThemeAware`;
    const IrregularSizeLogosColorThemeAware: IrregularSizeLogosColorThemeAware = ({ className, alt, services, ...domProps }) => (<ColorAssetInjector asset={asset} render={src => (<img {...domProps} className={className} src={src} alt={alt} data-testid={displayName}/>)} services={services}/>);
    IrregularSizeLogosColorThemeAware.displayName = displayName;
    return IrregularSizeLogosColorThemeAware;
};
export const IrregularSizeLogos = {
    AlgoliaLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/c1c6a4f5ae14fdbb919b76a40841f06fbdd10232/4_Algolia.svg",
    AsanaLogoOnLight: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/96d14c69afe9e08b3d1b96f1eceab9d408c952cf/Asana-Logo-Horizontal-Coral-Black.svg",
    AsanaLogoOnDark: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/ca0c1e32771e1bdf0f307099826f5994e3dc59e4/Asana-Logo-Horizontal-Coral-White.svg",
    AsanaGovLogoOnDark: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/ec432a2c80584c87ae23157d26f96cf923ac26da/asanagovlogoDM.svg",
    AsanaGovLogoOnLight: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/39142f8aa8dddef3c8f997de5f87e4379b8df6c7/asanagovlogoLM.svg",
    AsanaAdminConsoleLogoLightMode: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/e51ddf2ec000b0c3385f2bf81ec76ec7078ee08f/admin_logo_light_mode.svg",
    AsanaAdminConsoleLogoDarkMode: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/23a070cf2b353ed28b893357796e5d87cb8885ba/admin_logo_dark_mode.svg",
    AsanaGovAdminConsoleLogoLightMode: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4dbf4c0b9c00aeb5d49660a52745c44f346c25ba/AsanaGovAdminlogoLM.svg",
    AsanaGovAdminConsoleLogoDarkMode: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/6686b529a9bfd9e6ea942870a85060e8a90862ca/AsanaGovAdminlogoDM.svg",
    AutodeskLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/2d40a9e2fd6b0713a05bf574a63d339650ae071a/2_AutoDesk.svg",
    BeiersdorfLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/ecae3db9b2c5d35f3bd122cbfdca1966f5439539/3_Beiersdorf.svg",
    BlinkistLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/c38641ec463b1c6f7f963f002f8c390716b9552f/8_Blinkist.svg",
    BobbiBrownLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/e5c9f5137f9b34947bf618df2a91a601aff13ffa/3_Bobbi Brown.svg",
    BoxLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4437d5cf47036c8fa96c5bfe1bc4e78e2ce681de/box_blue.png",
    CharlotteTilburyLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/ec6ceaef26cfad1678b06321064b97f08e9cf1b1/7_Charlotte Tilbury.svg",
    DanoneLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/ae106524a35dd494d7bec6264e90f144a09c08da/440px-Danone_logo 1.svg",
    DanoneLogoGrayscale: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/9a2024a99c18d8eb9cb8f822f6b5ea7d3a09dcec/Danone_Logo_Gray.png",
    DeloitteLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/8b458424206233e8403f72b2f98ee58cc1a8baff/deloitte.svg",
    DeloitteLogoGrayscale: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/dbc6d562648a476f75abdbf6b56a459976b3abf5/Deloitte_Logo_Gray.png",
    DeliveryHeroLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/00c107b2070c75ff41b996ba097a2650abda100a/5_Delivery Hero.svg",
    DHLLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4261ce041aef795d595d00b2631c3b24cd8a9130/1_DHL.svg",
    DoctolibLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/6f03b3c9de77f0616638c2bae52bb623a96c67a5/3_Doctolib.svg",
    DropboxLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/5fe3870e97ea438b4f7d21129b76f50c12c1d8b4/DropboxGlyph_Blue.svg",
    DrMartensLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/da62f2953430c0c89dc4192fa15ed8c8eb451263/8_Dr Martens.svg",
    EbiyaLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/9852a9bea905f439b90d8620c706368089a23037/7_Ebiya.svg",
    EngieLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/098ef7a63a48120b67a69955d3d832a3ae5ad2d7/8_Engie.svg",
    FiNCLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/6cbfd61695756d0acd9a080a1d4d8f31082991db/3_FiNC.svg",
    GeneralElectricLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/20bd19dbd6d460081743eff4dc3f0c1c2be58b43/general-electric.svg",
    GeneralElectricLogoGrayscale: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/e06824d10f294ba9799c9e28e1d492d890f1c99b/General_Electric_Logo_Gray.png",
    GmailLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/7ed00dea4df0d61d9117bcfc08c30e3322ea1492/gmail_irregular.png",
    GoogleDriveLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4f5c3d311b5534c877195e3c90f28b1aee01deae/drive-icon.png",
    JapanAirlinesLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/922d9c69d1d771c124a99d9b4379ef155f8a3cb4/1_Japan Airlines.svg",
    LeroyMerlinLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4d9c403acf3351486caa23cd997ce3aeb16337c7/6_LeroyMerlin.svg",
    LOrealLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/0e37c117fae8211d433f6fa263faf988372f453b/2_L' Oreal.svg",
    LVMHFragranceBrands: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/0b739311c54e2837fef755cad4d3f7c52e3934d6/5_LVMH Fragrance Brands.svg",
    MesseDusseldorfLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/f85f4e7706a7b8de428eef53bba7010854e48881/4_Messe Düsseldorf.svg",
    MoriBuildingLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/ceae288b758830867e1604b8630d9911ee8e018e/5_Mori Building.svg",
    NASALogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/c1dc8cfa0f91f76528d3b9bd2c1d1f479ad44f76/nasa.svg",
    NASALogoGrayscale: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/ff06b767b9cf9fb71b4b988698686dd88245940d/Nasa_Logo_Gray.png",
    NewYorkTimesLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/a55bcbd5c0988d1a8846fcf33e7c9238ed1d127a/new-york-times.svg",
    NewYorkTimesLogoGrayscale: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4e87ffe93a87a0d61441bc9e1e99c70861f534d4/New_York_Times_Logo_Gray.png",
    NikkeiLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/f59e5854c6ff63ca64f683315a705c609bf6c2c0/4_Nikkei.svg",
    OneDriveLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4d71341ae41a6ce1dd9458ec306ce9a1f767b3f2/one_drive.png",
    OutlookLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4c4d7aab353d0037ac9c83f2947bec29b61d5f52/outlook_logo.png",
    RicohLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/a7f4485345e3101154c4caab09b245c4795f704d/2_RICOH.svg",
    RocheLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/b1cd03f5d1c8ffd68839f295a2fc3214de618c2d/2_Roche.svg",
    SkyLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/b3a3f64c972a88e52c21379b9726e134c388ef48/5_Sky.svg",
    SlackLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/93e2304a5549c6fdd7b6f7d237d03bb951cc3492/slack_logo.png",
    SpotifyLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/c28a616b6b168b486d76717e5f6af3f6a1eb626b/spotify.svg",
    SpotifyLogoGrayscale: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/72b26dd3503b36ce071b13a84170a99f54b05e73/Spotify_Logo_Gray.png",
    StationFLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/c6a25ed280ca6744ce9a1a3c4b99c9594fbddb18/7_Station F.svg",
    TeamBeverageLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/2994b13a880d8bddf8866229624395aa4b728e67/6_Team Beverage.svg",
    TOTOLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/cb6012bae06c6ad21422479abb10fc78fbe91e9c/6_TOTO.svg",
    UnitedWayLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/0d5203027a3c42438116f4f41d00d5d8b3a6104c/United Way.svg",
    UnitedWayLogoGrayscale: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/0fa9416ca8c4a3095ad385e0c92a54c6b7fe09b7/United_Way_Logo_Gray.png",
    USAidLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/e899011aa73d8abfefac976d3ffc4461d26bb296/usaid.svg",
    USAidLogoGrayscale: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/5ba598c50d59ef70cbc029547459553c5fba5642/USAID_Logo_Gray.png",
    VaillantLogo: "https://d3ki9tyy5l5ruj.cloudfront.net/obj/62a88c2cc7e9bcc8c5f83b7c66613596121a734e/7_Vaillant.svg",
} as const;
export const ColorThemeAwareIrregularSizeLogos = {
    AsanaGovLogo: defineColorThemeAwareLogoImage("AsanaGovLogo", {
        defaultValue: IrregularSizeLogos.AsanaGovLogoOnLight,
        darkValue: IrregularSizeLogos.AsanaGovLogoOnDark,
    }) as IrregularSizeLogosColorThemeAware,
    AsanaLogo: defineColorThemeAwareLogoImage("AsanaLogo", {
        defaultValue: IrregularSizeLogos.AsanaLogoOnLight,
        darkValue: IrregularSizeLogos.AsanaLogoOnDark,
    }) as IrregularSizeLogosColorThemeAware,
    AsanaAdminConsoleLogo: defineColorThemeAwareLogoImage("AsanaAdminConsoleLogo", {
        defaultValue: IrregularSizeLogos.AsanaAdminConsoleLogoLightMode,
        darkValue: IrregularSizeLogos.AsanaAdminConsoleLogoDarkMode,
    }) as IrregularSizeLogosColorThemeAware,
    AsanaGovAdminConsoleLogo: defineColorThemeAwareLogoImage("AsanaGovAdminConsoleLogo", {
        defaultValue: IrregularSizeLogos.AsanaGovAdminConsoleLogoLightMode,
        darkValue: IrregularSizeLogos.AsanaGovAdminConsoleLogoDarkMode,
    }) as IrregularSizeLogosColorThemeAware,
} as const;
