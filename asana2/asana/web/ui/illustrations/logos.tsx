import type UiServiceSet from "asana/web/service_sets/ui_service_set";
import { Logo as InternalLogo, type LogoProps } from "asana/web/ui/illustrations/internal/logo";
import { withHighlightSol } from "asana/web/ui/system/highlight_sol";
import React from "react";
export type LogosProps = Omit<LogoProps, "src">;
export type Logo = React.FC<LogosProps>;
export type LogosColorThemeAwareProps = LogosProps & {
    services: UiServiceSet;
};
export type LogosColorThemeAware = React.FC<LogosColorThemeAwareProps>;
const defineNonColorThemeAwareIllustration: (name: string, src: string) => Logo = (name: string, src: string) => {
    const displayName = `${name}Logo`;
    const Logo: Logo = ({ alt, className, size, ...domProps }) => (<InternalLogo {...domProps} className={withHighlightSol(className)} size={size} alt={alt} src={src} data-testid={displayName}/>);
    Logo.displayName = displayName;
    return Logo;
};
export const Logos = {
    AdobeAcrobat: defineNonColorThemeAwareIllustration("AdobeAcrobat", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/7cead000c8d748a5cb8618721af38235c81fd909/Adobe_Acrobat_DC_logo_2020.svg.svg") as Logo,
    AdobeXd: defineNonColorThemeAwareIllustration("AdobeXd", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/520a7631fc8e0e42bfdf4b24f2c075a7c852e14e/adobe_xd_logo.png") as Logo,
    Airtable: defineNonColorThemeAwareIllustration("Airtable", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/deee37347a339bde6dd3ca8103de6fe875f1b1d3/airtable_logo.svg") as Logo,
    AmericanExpress: defineNonColorThemeAwareIllustration("AmericanExpress", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4d3eaa486acba850c84b2ae2f95a958df0fabb5e/American_express.svg") as Logo,
    AmericanExpressUpdate: defineNonColorThemeAwareIllustration("AmericanExpressUpdate", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/3752ce82d77009e2cd08de86a64f4b07f319ea90/Amex.svg") as Logo,
    AppsIcon: defineNonColorThemeAwareIllustration("AppsIcon", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/fcaa2f1e2f7bf075016d47f38dd86465c88b2404/apps_icon.png") as Logo,
    AsanaLogo: defineNonColorThemeAwareIllustration("AsanaLogo", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/5b1d2f3e3e12d6b04478735dffd7b91418050e67/Asana-Logo-Dots-Coral.svg") as Logo,
    Canva: defineNonColorThemeAwareIllustration("Canva", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/8f53ace77f919d0e4505ac615efa322231064b5e/Canva.png") as Logo,
    Dovetail: defineNonColorThemeAwareIllustration("Dovetail", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/2516dc92193cca0c9b52b6985a0cda48cf65678e/dovetail_logo.svg") as Logo,
    Discover: defineNonColorThemeAwareIllustration("Discover", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/dbb67867a9b82dd8534f123e6cfdc850fb1ee37a/Discover.svg") as Logo,
    DiscoverUpdate: defineNonColorThemeAwareIllustration("DiscoverUpdate", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/d1a447c8f930bf5ab6d03da6c70bec1240c25a1c/Discover.svg") as Logo,
    DriveLogo: defineNonColorThemeAwareIllustration("DriveLogo", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/34ed70b24b4238d53e4aa84f02434b36c8b53bb3/DriveIllustration.png") as Logo,
    DriveLogo2: defineNonColorThemeAwareIllustration("DriveLogo2", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/cb7167fa5d3f2c8d02bc19af52e72a961a406b0d/google_drive.png") as Logo,
    Figma: defineNonColorThemeAwareIllustration("Figma", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/a3bf07fe521e56c9411e08308c5dd6ce72297909/figma.svg") as Logo,
    GenericCard: defineNonColorThemeAwareIllustration("GenericCard", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/77e0d8b8bb2610e227e247fd3d55e47c4c142163/GenericCard.svg") as Logo,
    Gmail: defineNonColorThemeAwareIllustration("Gmail", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/95753aa6abbf7e0950769a40eb56de74974e719a/gmail_Miniillustration.png") as Logo,
    GoogleCalendar: defineNonColorThemeAwareIllustration("GoogleCalendar", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/559e214785afc9a17b6e64f14fe52464d868bf24/google_calendar.svg") as Logo,
    GoogleSheets: defineNonColorThemeAwareIllustration("GoogleSheets", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/2a9b3fceb5e2320bf6cdf0ed871b7cc8ab94403a/google-sheets_logo.svg") as Logo,
    GoogleDocs: defineNonColorThemeAwareIllustration("GoogleDocs", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/c8e4484a4ad946ec5c7193a4e64f26faba60f3fd/gdrive_docs_asset_icon.png") as Logo,
    GoogleSlides: defineNonColorThemeAwareIllustration("GoogleSlides", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/6a583e624c4af5606538cf7185ca288047cefcc1/gdrive_slides_asset_icon.png") as Logo,
    ICal: defineNonColorThemeAwareIllustration("iCalIcon", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/01469f8fdc249a006e5c1ae1baccb775fc125cae/941b3852f089696217cabe420c7a459f.png") as Logo,
    JCB: defineNonColorThemeAwareIllustration("JCB", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/863562bf7f1b646426652438974456e0af388b6e/JCB.svg") as Logo,
    JCBUpdate: defineNonColorThemeAwareIllustration("JCBUpdate", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/1b1578c1e012668fa28ef9a77c18b822fe8b442d/JCB.svg") as Logo,
    JiraCloudLogo: defineNonColorThemeAwareIllustration("JiraCloudLogo", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/3e5878c3c50f37addd61574f67160dfaaf87c94d/jira_cloud.png") as Logo,
    Lucidchart: defineNonColorThemeAwareIllustration("Lucidchart", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/6afd6e8364016c96413d45f78f43cc40aa403ea3/lucidchart_logo.svg") as Logo,
    Loom: defineNonColorThemeAwareIllustration("Loom", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/4933bc854f1b3743f9184ed87f8c8b388bc753db/Size=32, Integration=Loom, Color scheme=Default.png") as Logo,
    Maestro: defineNonColorThemeAwareIllustration("Maestro", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/a8a868b690e9e99215ef2c3c37c7c4b1ca03ccef/maestro.svg") as Logo,
    MaestroUpdate: defineNonColorThemeAwareIllustration("MaestroUpdate", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/3bfaadbb806316359043c2f7bdf93643e8393ad2/Maestro.svg") as Logo,
    Mastercard: defineNonColorThemeAwareIllustration("Mastercard", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/41b7e070ec7de842351aad9a3026f39eb3f807ca/Mastercard.svg") as Logo,
    MastercardUpdate: defineNonColorThemeAwareIllustration("MastercardUpdate", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/e23530c0f34c9e058bd43ea3a71a3812607b7776/MC.svg") as Logo,
    MicrosoftExcel: defineNonColorThemeAwareIllustration("MicrosoftExcel", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/3c4b1e434ac3fc3a5d16958692ff8ddf9cdad2e9/Microsoft_Office_Excel_(2019–present).svg.svg") as Logo,
    MicrosoftWord: defineNonColorThemeAwareIllustration("MicrosoftWord", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/dc80ef8bb4fd5143235a9807515ac539052649fd/Microsoft_Office_Word_(2019–present).svg") as Logo,
    MicrosoftOutlookCalendar: defineNonColorThemeAwareIllustration("MicrosoftOutlookCalendarIcon", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/a973318a4b12242283bfd962bc9fe1d19563c0e2/outlook-calendar-logo.png") as Logo,
    MicrosoftPowerPoint: defineNonColorThemeAwareIllustration("MicrosoftPowerPoint", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/b0daccf85f7748e38a19d641ae5064e2b2ee6aa9/Microsoft_Office_PowerPoint_(2019–present).svg.svg") as Logo,
    MicrosoftSharepoint: defineNonColorThemeAwareIllustration("MicrosoftSharepoint", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/603ad1b3c70f4d16fd60412e48b6596d54f8843c/microsoft_sharepoint_logo.svg") as Logo,
    MicrosoftTeamsLogoWithMargin: defineNonColorThemeAwareIllustration("MicrosoftTeams", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/b41c6be1ca4e22d3505ab3cd0dd607961ca728c9/MicrosoftTeams.png") as Logo,
    Miro: defineNonColorThemeAwareIllustration("Miro", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/c0db06d74e8dd507c5ec1f5645333f503c1a6c66/miro_logo.svg") as Logo,
    Mural: defineNonColorThemeAwareIllustration("Mural", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/23400eec2a3f13da96d2e51aeb0abeb87850020a/mural_logo.svg") as Logo,
    OutlookLogo: defineNonColorThemeAwareIllustration("OutlookLogo", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/94be200f0db5714874ebba3eae4e97a664d6159d/microsoft_outlook.png") as Logo,
    PayPal: defineNonColorThemeAwareIllustration("PayPal", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/35dfb9762e7ca715b8a3fa79ca358c36bceb9f1b/paypal.svg") as Logo,
    PayPalUpdate: defineNonColorThemeAwareIllustration("PayPalUpdate", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/5e651380d5a2bf6d46e5a88e60c0dbc01a1239e0/Paypal.svg") as Logo,
    Sepa: defineNonColorThemeAwareIllustration("Sepa", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/780e55d68562f7aa93e7190948e25049003bfc2c/sepa.svg") as Logo,
    SepaUpdate: defineNonColorThemeAwareIllustration("SepaUpdate", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/d28d4d18946a27fcdeb37e9b95806bbe6aed118e/SEPA.svg") as Logo,
    SharepointLogo: defineNonColorThemeAwareIllustration("SharepointLogo", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/ac594a4f158f4fa9909facaaa73f7ea1622786a4/Sharepoint.svg") as Logo,
    SlackLogo: defineNonColorThemeAwareIllustration("SlackLogo", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/844d2ed24df1584e3dbdebc75087a24c1b0237b3/slack_logo.svg") as Logo,
    SlackLogoWithMargin: defineNonColorThemeAwareIllustration("Slack", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/54589efa344f4ff56052708106973d866d5bb0ce/Slack.png") as Logo,
    Tableau: defineNonColorThemeAwareIllustration("Tableau", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/389fe4b481cdc06fb6669173feaac3d7640f7d2d/tableau_logo.svg") as Logo,
    TeamsLogo: defineNonColorThemeAwareIllustration("TeamsLogo", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/cd54dfdf9edaf669ea4de2324b88de149a706553/microsoft_teams.png") as Logo,
    UnionPay: defineNonColorThemeAwareIllustration("UnionPay", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/430327322a4b429b5ad53bdfae0bc63924fb50c4/union_pay.svg") as Logo,
    UnionPayUpdate: defineNonColorThemeAwareIllustration("UnionPayUpdate", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/63c4802f799b6b826a533327c8970643a4b86ae0/Union.svg") as Logo,
    Vimeo: defineNonColorThemeAwareIllustration("Vimeo", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/a8e4090b870f6a248d205af1af4bad5945395628/vimeo_logo.png") as Logo,
    Visa: defineNonColorThemeAwareIllustration("Visa", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/6603f35bc70330c89acda58f723039c6002fde0c/VISA.svg") as Logo,
    VisaUpdate: defineNonColorThemeAwareIllustration("VisaUpdate", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/db85d7ad562a5fc1f60277d4854432f3dce7610e/Visa.svg") as Logo,
    Whimsical: defineNonColorThemeAwareIllustration("Whimsical", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/a31e34d1d76cbe047abfb74aed221045dd4c5598/whimsical_logo.svg") as Logo,
    WireTransfer: defineNonColorThemeAwareIllustration("WireTransfer", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/ec04ac2de6795b7e1597b5f1268e055213c27b35/wire_transfer.svg") as Logo,
    WireTransferUpdate: defineNonColorThemeAwareIllustration("WireTransferUpdate", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/38f7742f17dc33ebf2d56179b51d08dfbe125380/Bank_transfer.svg") as Logo,
    Wistia: defineNonColorThemeAwareIllustration("Wistia", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/8a85ca5849d730f6c6c351c7a1a4aeceee272e4c/wistia_logo.svg") as Logo,
    Youtube: defineNonColorThemeAwareIllustration("Youtube", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/8a12a82f529a77e0ac84d63efec29da311bae7e5/youtube.svg") as Logo,
} as const;
export const SampleLogo: Logo = defineNonColorThemeAwareIllustration("Placeholder", "https://d3ki9tyy5l5ruj.cloudfront.net/obj/e4899eee83053703e07a50549871c1393d2b4801/mini_placeholder.svg");
