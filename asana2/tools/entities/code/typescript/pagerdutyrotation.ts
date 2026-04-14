import type { PagerDutyRotation, Team } from "tools/entities/code/typescript/entities";
import { PagerDutyRotationRegistry, TeamRegistry } from "tools/entities/code/typescript/entities";
import type { AsanaGid } from "tools/entities/code/typescript/types";
function createPagerDutyRotationWithGetters(data: Omit<PagerDutyRotation, "team">): PagerDutyRotation {
    const instance = data as PagerDutyRotation;
    Object.defineProperty(instance, "team", {
        get(): Team | undefined {
            if (this.teamId === undefined) {
                return undefined;
            }
            return TeamRegistry.get(this.teamId!);
        },
        enumerable: true,
        configurable: true,
    });
    Object.defineProperty(instance, "toJSON", {
        value: function () {
            return {
                description: this.description,
                id: this.id,
                inboxProjectGid: this.inboxProjectGid,
                name: this.name,
                oncallTaskGid: this.oncallTaskGid,
                pagerdutyScheduleId: this.pagerdutyScheduleId,
                slackChannelId: this.slackChannelId,
                slackChannelTopicTemplate: this.slackChannelTopicTemplate,
                slackGroupIds: this.slackGroupIds,
                teamId: this.teamId,
            };
        },
        enumerable: false,
        configurable: true,
    });
    return instance;
}
export type PagerDutyRotationsType = {
    readonly ApiHelpOncall: PagerDutyRotation;
    readonly ApiLsiSecondary: PagerDutyRotation;
    readonly ApiOncall: PagerDutyRotation;
    readonly ApiOncallTrainee: PagerDutyRotation;
    readonly AppsOncall: PagerDutyRotation;
    readonly AppsOncallTrainee: PagerDutyRotation;
    readonly AsanaServicesOncall: PagerDutyRotation;
    readonly AsanaServicesTrainee: PagerDutyRotation;
    readonly AsanadotcomOncall: PagerDutyRotation;
    readonly AuthzOncall: PagerDutyRotation;
    readonly CatOncall: PagerDutyRotation;
    readonly CicdOncall: PagerDutyRotation;
    readonly CicdOncallTrainee: PagerDutyRotation;
    readonly CommsHelp: PagerDutyRotation;
    readonly CommsHelpBackup: PagerDutyRotation;
    readonly CommsiOncall: PagerDutyRotation;
    readonly CorporateSecurityOncall: PagerDutyRotation;
    readonly CprPrimaryOncall: PagerDutyRotation;
    readonly CprSecondaryOncall: PagerDutyRotation;
    readonly CsiActiveTrainee: PagerDutyRotation;
    readonly CsiObservingTrainee: PagerDutyRotation;
    readonly CsiOncall: PagerDutyRotation;
    readonly CustomerInvestigationsEscalator: PagerDutyRotation;
    readonly CustomerInvestigationsOncallPrimary: PagerDutyRotation;
    readonly CustomerInvestigationsOncallSecondary: PagerDutyRotation;
    readonly DataInfraIncidentCommander: PagerDutyRotation;
    readonly DataInfraOncall: PagerDutyRotation;
    readonly DataInfraOncallSecondary: PagerDutyRotation;
    readonly DataInfraOncallTrainee: PagerDutyRotation;
    readonly DataInfraOncallWarsaw: PagerDutyRotation;
    readonly DataQualityOncall: PagerDutyRotation;
    readonly DesktopOncall: PagerDutyRotation;
    readonly EdiOncall: PagerDutyRotation;
    readonly ExperimentFrameworkOncall: PagerDutyRotation;
    readonly LunadbOncall: PagerDutyRotation;
    readonly LunadbOncallSecondary: PagerDutyRotation;
    readonly LunadbOncallTrainee: PagerDutyRotation;
    readonly MarketingDsOncall: PagerDutyRotation;
    readonly MartechOncall: PagerDutyRotation;
    readonly MobileAndroidHelp: PagerDutyRotation;
    readonly MobileAndroidReleaseRotation: PagerDutyRotation;
    readonly MobileBugsOncall: PagerDutyRotation;
    readonly MobileIosHelp: PagerDutyRotation;
    readonly MobileIosReleaseRotation: PagerDutyRotation;
    readonly MobileServerHelp: PagerDutyRotation;
    readonly MobileServerHelpEastern: PagerDutyRotation;
    readonly ObjectsClonerOncall: PagerDutyRotation;
    readonly ObservabilityOncall: PagerDutyRotation;
    readonly ObservabilityOncallTrainee: PagerDutyRotation;
    readonly OttoOncallPrimary: PagerDutyRotation;
    readonly OttoOncallTrainee: PagerDutyRotation;
    readonly PacificOncall: PagerDutyRotation;
    readonly PacificOncallTrainee: PagerDutyRotation;
    readonly RevenueServiceOncallPrimary: PagerDutyRotation;
    readonly RevenueServiceOncallSecondary: PagerDutyRotation;
    readonly RevenueServiceOncallTrainee: PagerDutyRotation;
    readonly RevtechOncall: PagerDutyRotation;
    readonly RndSecurityOncall: PagerDutyRotation;
    readonly RulesOncall: PagerDutyRotation;
    readonly SecurityArchOncall: PagerDutyRotation;
    readonly SecurityExecutiveSponsorOncall: PagerDutyRotation;
    readonly SecurityIncidentCoordinatorOncall: PagerDutyRotation;
    readonly SecurityRiskAndComplianceOncall: PagerDutyRotation;
    readonly ServiceBoundariesOncallUs: PagerDutyRotation;
    readonly ServiceBoundariesOncallUtc: PagerDutyRotation;
    readonly SrsOncall: PagerDutyRotation;
    readonly StagingOncall: PagerDutyRotation;
    readonly TopologyOncall: PagerDutyRotation;
    readonly UtcOncallPrimary: PagerDutyRotation;
    readonly UtcOncallSecondary: PagerDutyRotation;
    readonly UtcOncallTrainee: PagerDutyRotation;
    readonly WebOncall: PagerDutyRotation;
    readonly WebOncallNyc: PagerDutyRotation;
    readonly WebOncallSecondary: PagerDutyRotation;
    readonly WebOncallTrainee: PagerDutyRotation;
    readonly WebOncallTrainee2: PagerDutyRotation;
    readonly WebOncallWarsaw: PagerDutyRotation;
    readonly WebOncallWarsawTrainee: PagerDutyRotation;
    readonly WebOncallWarsawTrainee2: PagerDutyRotation;
};
export const PagerDutyRotations: PagerDutyRotationsType = {
    ApiHelpOncall: createPagerDutyRotationWithGetters({
        description: "ApiHelpOncall oncall rotation",
        id: 2531910139,
        inboxProjectGid: undefined,
        name: "ApiHelpOncall",
        oncallTaskGid: 1199509409583685 as AsanaGid,
        pagerdutyScheduleId: "PE62YDM",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S01GE16UX5F"],
        teamId: undefined,
    }),
    ApiLsiSecondary: createPagerDutyRotationWithGetters({
        description: "ApiLsiSecondary oncall rotation",
        id: 2647522965,
        inboxProjectGid: 7397721627616 as AsanaGid,
        name: "ApiLsiSecondary",
        oncallTaskGid: 1206743199267739 as AsanaGid,
        pagerdutyScheduleId: "PX3VS4Y",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: undefined,
        teamId: undefined,
    }),
    ApiOncall: createPagerDutyRotationWithGetters({
        description: "ApiOncall oncall rotation",
        id: 734429888,
        inboxProjectGid: undefined,
        name: "ApiOncall",
        oncallTaskGid: 99870478211146 as AsanaGid,
        pagerdutyScheduleId: "PI1LLCU",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S4AG8JRBQ"],
        teamId: undefined,
    }),
    ApiOncallTrainee: createPagerDutyRotationWithGetters({
        description: "ApiOncallTrainee oncall rotation",
        id: 4272097961,
        inboxProjectGid: undefined,
        name: "ApiOncallTrainee",
        oncallTaskGid: 1128441383841577 as AsanaGid,
        pagerdutyScheduleId: "PXLKW35",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S4AG8JRBQ"],
        teamId: undefined,
    }),
    AppsOncall: createPagerDutyRotationWithGetters({
        description: "AppsOncall oncall rotation",
        id: 328479806,
        inboxProjectGid: undefined,
        name: "AppsOncall",
        oncallTaskGid: 1134796358158284 as AsanaGid,
        pagerdutyScheduleId: "P5OK434",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["SM5QXLG93"],
        teamId: undefined,
    }),
    AppsOncallTrainee: createPagerDutyRotationWithGetters({
        description: "AppsOncallTrainee oncall rotation",
        id: 4169283479,
        inboxProjectGid: undefined,
        name: "AppsOncallTrainee",
        oncallTaskGid: 1134796358158286 as AsanaGid,
        pagerdutyScheduleId: "PAMXZBG",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["SM5QXLG93"],
        teamId: undefined,
    }),
    AsanaServicesOncall: createPagerDutyRotationWithGetters({
        description: "AsanaServicesOncall oncall rotation",
        id: 4044135519,
        inboxProjectGid: undefined,
        name: "AsanaServicesOncall",
        oncallTaskGid: undefined,
        pagerdutyScheduleId: "P9W139N",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["SGR9PS9RA"],
        teamId: undefined,
    }),
    AsanaServicesTrainee: createPagerDutyRotationWithGetters({
        description: "AsanaServicesTrainee oncall rotation",
        id: 356749723,
        inboxProjectGid: undefined,
        name: "AsanaServicesTrainee",
        oncallTaskGid: undefined,
        pagerdutyScheduleId: "P2KDAUO",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["SGR9PS9RA"],
        teamId: undefined,
    }),
    AsanadotcomOncall: createPagerDutyRotationWithGetters({
        description: "AsanadotcomOncall oncall rotation",
        id: 2273453096,
        inboxProjectGid: undefined,
        name: "AsanadotcomOncall",
        oncallTaskGid: 494626929656451 as AsanaGid,
        pagerdutyScheduleId: "PRQJZCC",
        slackChannelId: "C02TJ376A",
        slackChannelTopicTemplate: "Have <https://www.asana.com|asana.com> questions or requests? <https://app.asana.com/0/1199555172551485>",
        slackGroupIds: ["S9U9BL8KC"],
        teamId: undefined,
    }),
    AuthzOncall: createPagerDutyRotationWithGetters({
        description: "AuthzOncall oncall rotation",
        id: 2422440597,
        inboxProjectGid: 1201091184415156 as AsanaGid,
        name: "AuthzOncall",
        oncallTaskGid: 1202788669524680 as AsanaGid,
        pagerdutyScheduleId: "PLV1EPK",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: undefined,
        teamId: undefined,
    }),
    CatOncall: createPagerDutyRotationWithGetters({
        description: "CatOncall oncall rotation",
        id: 3936158727,
        inboxProjectGid: undefined,
        name: "CatOncall",
        oncallTaskGid: 1205644674159778 as AsanaGid,
        pagerdutyScheduleId: "PT8IUUX",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: undefined,
        teamId: undefined,
    }),
    CicdOncall: createPagerDutyRotationWithGetters({
        description: "CicdOncall oncall rotation",
        id: 320666841,
        inboxProjectGid: 1209848726729104 as AsanaGid,
        name: "CicdOncall",
        oncallTaskGid: 1190182717786578 as AsanaGid,
        pagerdutyScheduleId: "P604HW5",
        slackChannelId: "C028Y69J1",
        slackChannelTopicTemplate: "See pinned links. For spurious test failures, see #eng-workflow. Testville completely broken and need urgent fix? You can use Workflow &gt; Page Testing Oncall",
        slackGroupIds: ["S48JE0153"],
        teamId: undefined,
    }),
    CicdOncallTrainee: createPagerDutyRotationWithGetters({
        description: "CicdOncallTrainee oncall rotation",
        id: 3215554468,
        inboxProjectGid: undefined,
        name: "CicdOncallTrainee",
        oncallTaskGid: 1199711260517296 as AsanaGid,
        pagerdutyScheduleId: "PW0QO7T",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S48JE0153"],
        teamId: undefined,
    }),
    CommsHelp: createPagerDutyRotationWithGetters({
        description: "CommsHelp oncall rotation",
        id: 2894920420,
        inboxProjectGid: undefined,
        name: "CommsHelp",
        oncallTaskGid: 1201197561563610 as AsanaGid,
        pagerdutyScheduleId: "P77U9G3",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S02LS7PV151"],
        teamId: undefined,
    }),
    CommsHelpBackup: createPagerDutyRotationWithGetters({
        description: "CommsHelpBackup oncall rotation",
        id: 469265920,
        inboxProjectGid: undefined,
        name: "CommsHelpBackup",
        oncallTaskGid: 1204255307654652 as AsanaGid,
        pagerdutyScheduleId: "P8BMX27",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S02LS7PV151"],
        teamId: undefined,
    }),
    CommsiOncall: createPagerDutyRotationWithGetters({
        description: "CommsiOncall oncall rotation",
        id: 723348594,
        inboxProjectGid: undefined,
        name: "CommsiOncall",
        oncallTaskGid: 1210734408993858 as AsanaGid,
        pagerdutyScheduleId: "P04E2HT",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S08N92EGB9R"],
        teamId: undefined,
    }),
    CorporateSecurityOncall: createPagerDutyRotationWithGetters({
        description: "CorporateSecurityOncall oncall rotation",
        id: 1563490981,
        inboxProjectGid: 1207545237322689 as AsanaGid,
        name: "CorporateSecurityOncall",
        oncallTaskGid: 1206051697194889 as AsanaGid,
        pagerdutyScheduleId: "PLDFRFO",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["SRZ560XM4", "S078HULHD0S"],
        teamId: undefined,
    }),
    CprPrimaryOncall: createPagerDutyRotationWithGetters({
        description: "CprPrimaryOncall oncall rotation",
        id: 3578750750,
        inboxProjectGid: 1200257246455424 as AsanaGid,
        name: "CprPrimaryOncall",
        oncallTaskGid: 1201320295836488 as AsanaGid,
        pagerdutyScheduleId: "PVSY3LR",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S032NTA8XAP"],
        teamId: undefined,
    }),
    CprSecondaryOncall: createPagerDutyRotationWithGetters({
        description: "CprSecondaryOncall oncall rotation",
        id: 900470246,
        inboxProjectGid: undefined,
        name: "CprSecondaryOncall",
        oncallTaskGid: 1203144741311953 as AsanaGid,
        pagerdutyScheduleId: "PG4QTPC",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: undefined,
        teamId: undefined,
    }),
    CsiActiveTrainee: createPagerDutyRotationWithGetters({
        description: "CsiActiveTrainee oncall rotation",
        id: 2603934589,
        inboxProjectGid: undefined,
        name: "CsiActiveTrainee",
        oncallTaskGid: undefined,
        pagerdutyScheduleId: "PZRINMS",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S02L068AU0M"],
        teamId: undefined,
    }),
    CsiObservingTrainee: createPagerDutyRotationWithGetters({
        description: "CsiObservingTrainee oncall rotation",
        id: 1593512773,
        inboxProjectGid: undefined,
        name: "CsiObservingTrainee",
        oncallTaskGid: 207191281058267 as AsanaGid,
        pagerdutyScheduleId: "PMO3TNP",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S02L068AU0M"],
        teamId: undefined,
    }),
    CsiOncall: createPagerDutyRotationWithGetters({
        description: "CsiOncall oncall rotation",
        id: 1309722917,
        inboxProjectGid: 62303611729063 as AsanaGid,
        name: "CsiOncall",
        oncallTaskGid: 2957088088991 as AsanaGid,
        pagerdutyScheduleId: "PTV1BPJ",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S02L068AU0M"],
        teamId: undefined,
    }),
    CustomerInvestigationsEscalator: createPagerDutyRotationWithGetters({
        description: "CustomerInvestigationsEscalator oncall rotation",
        id: 1560501018,
        inboxProjectGid: 162369883692362 as AsanaGid,
        name: "CustomerInvestigationsEscalator",
        oncallTaskGid: undefined,
        pagerdutyScheduleId: "P30HMGI",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: undefined,
        teamId: undefined,
    }),
    CustomerInvestigationsOncallPrimary: createPagerDutyRotationWithGetters({
        description: "CustomerInvestigationsOncallPrimary oncall rotation",
        id: 3638723799,
        inboxProjectGid: 840181529432528 as AsanaGid,
        name: "CustomerInvestigationsOncallPrimary",
        oncallTaskGid: 1138661256218713 as AsanaGid,
        pagerdutyScheduleId: "PCPIHRX",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: undefined,
        teamId: undefined,
    }),
    CustomerInvestigationsOncallSecondary: createPagerDutyRotationWithGetters({
        description: "CustomerInvestigationsOncallSecondary oncall rotation",
        id: 1921410646,
        inboxProjectGid: undefined,
        name: "CustomerInvestigationsOncallSecondary",
        oncallTaskGid: 1213758116412445 as AsanaGid,
        pagerdutyScheduleId: "PKRLEV8",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: undefined,
        teamId: undefined,
    }),
    DataInfraIncidentCommander: createPagerDutyRotationWithGetters({
        description: "DataInfraIncidentCommander oncall rotation",
        id: 3609698571,
        inboxProjectGid: undefined,
        name: "DataInfraIncidentCommander",
        oncallTaskGid: 1204542268269567 as AsanaGid,
        pagerdutyScheduleId: "PAAMGPC",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S056VR3UP4H", "S01RW4JMZNX"],
        teamId: undefined,
    }),
    DataInfraOncall: createPagerDutyRotationWithGetters({
        description: "DataInfraOncall oncall rotation",
        id: 52858645,
        inboxProjectGid: undefined,
        name: "DataInfraOncall",
        oncallTaskGid: 18007289445712 as AsanaGid,
        pagerdutyScheduleId: "PYWRTWP",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S8H7ENJRX", "S01RW4JMZNX"],
        teamId: undefined,
    }),
    DataInfraOncallSecondary: createPagerDutyRotationWithGetters({
        description: "DataInfraOncallSecondary oncall rotation",
        id: 41469339,
        inboxProjectGid: undefined,
        name: "DataInfraOncallSecondary",
        oncallTaskGid: 1201171728482455 as AsanaGid,
        pagerdutyScheduleId: "PLN5YLV",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S8H7ENJRX", "S01RW4JMZNX"],
        teamId: undefined,
    }),
    DataInfraOncallTrainee: createPagerDutyRotationWithGetters({
        description: "DataInfraOncallTrainee oncall rotation",
        id: 4003381901,
        inboxProjectGid: undefined,
        name: "DataInfraOncallTrainee",
        oncallTaskGid: 1112817148650774 as AsanaGid,
        pagerdutyScheduleId: "PR6DJKJ",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S8H7ENJRX", "S01RW4JMZNX"],
        teamId: undefined,
    }),
    DataInfraOncallWarsaw: createPagerDutyRotationWithGetters({
        description: "DataInfraOncallWarsaw oncall rotation",
        id: 1745597399,
        inboxProjectGid: undefined,
        name: "DataInfraOncallWarsaw",
        oncallTaskGid: 1213327700655174 as AsanaGid,
        pagerdutyScheduleId: "PJXQN03",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S8H7ENJRX", "S01RW4JMZNX"],
        teamId: undefined,
    }),
    DataQualityOncall: createPagerDutyRotationWithGetters({
        description: "DataQualityOncall oncall rotation",
        id: 927357509,
        inboxProjectGid: undefined,
        name: "DataQualityOncall",
        oncallTaskGid: 1211334018041090 as AsanaGid,
        pagerdutyScheduleId: "PG4D7VG",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S09EEHR0UQ7"],
        teamId: undefined,
    }),
    DesktopOncall: createPagerDutyRotationWithGetters({
        description: "DesktopOncall oncall rotation",
        id: 1218396940,
        inboxProjectGid: undefined,
        name: "DesktopOncall",
        oncallTaskGid: 1199544220014563 as AsanaGid,
        pagerdutyScheduleId: "P8LRINI",
        slackChannelId: "C01679H9XH7",
        slackChannelTopicTemplate: "The desktop team is currently on hiatus and will be slow to respond. For more info, see <https://app.asana.com/0/1183946591898721/1203111718038913>",
        slackGroupIds: ["S04A8H17L8Z"],
        teamId: undefined,
    }),
    EdiOncall: createPagerDutyRotationWithGetters({
        description: "EdiOncall oncall rotation",
        id: 1185461105,
        inboxProjectGid: undefined,
        name: "EdiOncall",
        oncallTaskGid: 1208907551017725 as AsanaGid,
        pagerdutyScheduleId: "PFLZVGK",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S084TUE4AH2", "S01RW4JMZNX"],
        teamId: undefined,
    }),
    ExperimentFrameworkOncall: createPagerDutyRotationWithGetters({
        description: "ExperimentFrameworkOncall oncall rotation",
        id: 4041696476,
        inboxProjectGid: undefined,
        name: "ExperimentFrameworkOncall",
        oncallTaskGid: 1207606353340693 as AsanaGid,
        pagerdutyScheduleId: "PV9AIX3",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S076YSAU589"],
        teamId: undefined,
    }),
    LunadbOncall: createPagerDutyRotationWithGetters({
        description: "LunadbOncall oncall rotation",
        id: 1421378581,
        inboxProjectGid: 1199618349737354 as AsanaGid,
        name: "LunadbOncall",
        oncallTaskGid: 120045913816538 as AsanaGid,
        pagerdutyScheduleId: "P6DBXR6",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S49TP84A0"],
        teamId: undefined,
    }),
    LunadbOncallSecondary: createPagerDutyRotationWithGetters({
        description: "LunadbOncallSecondary oncall rotation",
        id: 3527692503,
        inboxProjectGid: 1199610918927049 as AsanaGid,
        name: "LunadbOncallSecondary",
        oncallTaskGid: 1202976260333434 as AsanaGid,
        pagerdutyScheduleId: "PY8OJCO",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: undefined,
        teamId: undefined,
    }),
    LunadbOncallTrainee: createPagerDutyRotationWithGetters({
        description: "LunadbOncallTrainee oncall rotation",
        id: 2233060960,
        inboxProjectGid: undefined,
        name: "LunadbOncallTrainee",
        oncallTaskGid: 682079573173034 as AsanaGid,
        pagerdutyScheduleId: "PCDHHNR",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S49TP84A0"],
        teamId: undefined,
    }),
    MarketingDsOncall: createPagerDutyRotationWithGetters({
        description: "MarketingDsOncall oncall rotation",
        id: 1435653268,
        inboxProjectGid: undefined,
        name: "MarketingDsOncall",
        oncallTaskGid: 1210357910953415 as AsanaGid,
        pagerdutyScheduleId: "PQU00OV",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S07M1NTETH8"],
        teamId: undefined,
    }),
    MartechOncall: createPagerDutyRotationWithGetters({
        description: "MartechOncall oncall rotation",
        id: 2617725458,
        inboxProjectGid: undefined,
        name: "MartechOncall",
        oncallTaskGid: 1210050670193435 as AsanaGid,
        pagerdutyScheduleId: "P90YY6C",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S08PG7LHW2C"],
        teamId: undefined,
    }),
    MobileAndroidHelp: createPagerDutyRotationWithGetters({
        description: "MobileAndroidHelp oncall rotation",
        id: 1466499660,
        inboxProjectGid: undefined,
        name: "MobileAndroidHelp",
        oncallTaskGid: 1200290472607943 as AsanaGid,
        pagerdutyScheduleId: "PIY33IH",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S0120TLL8TE"],
        teamId: undefined,
    }),
    MobileAndroidReleaseRotation: createPagerDutyRotationWithGetters({
        description: "MobileAndroidReleaseRotation oncall rotation",
        id: 1609249609,
        inboxProjectGid: undefined,
        name: "MobileAndroidReleaseRotation",
        oncallTaskGid: 1201041180970115 as AsanaGid,
        pagerdutyScheduleId: "PMSES3C",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S02G0NC5RTJ"],
        teamId: undefined,
    }),
    MobileBugsOncall: createPagerDutyRotationWithGetters({
        description: "MobileBugsOncall oncall rotation",
        id: 1240990296,
        inboxProjectGid: 1200218673164011 as AsanaGid,
        name: "MobileBugsOncall",
        oncallTaskGid: 1200160963528856 as AsanaGid,
        pagerdutyScheduleId: "PX3G7BY",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: undefined,
        teamId: undefined,
    }),
    MobileIosHelp: createPagerDutyRotationWithGetters({
        description: "MobileIosHelp oncall rotation",
        id: 1445577159,
        inboxProjectGid: undefined,
        name: "MobileIosHelp",
        oncallTaskGid: 1200290472607827 as AsanaGid,
        pagerdutyScheduleId: "P89PB7Y",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S011F5F0JAH"],
        teamId: undefined,
    }),
    MobileIosReleaseRotation: createPagerDutyRotationWithGetters({
        description: "MobileIosReleaseRotation oncall rotation",
        id: 2831876183,
        inboxProjectGid: undefined,
        name: "MobileIosReleaseRotation",
        oncallTaskGid: 1202708301362956 as AsanaGid,
        pagerdutyScheduleId: "POLTHTQ",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S03RY5H7T37"],
        teamId: undefined,
    }),
    MobileServerHelp: createPagerDutyRotationWithGetters({
        description: "MobileServerHelp oncall rotation",
        id: 3211555229,
        inboxProjectGid: undefined,
        name: "MobileServerHelp",
        oncallTaskGid: 1149473659907870 as AsanaGid,
        pagerdutyScheduleId: "PZEMUXI",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["SQKU27TSA"],
        teamId: undefined,
    }),
    MobileServerHelpEastern: createPagerDutyRotationWithGetters({
        description: "MobileServerHelpEastern oncall rotation",
        id: 1194873468,
        inboxProjectGid: undefined,
        name: "MobileServerHelpEastern",
        oncallTaskGid: undefined,
        pagerdutyScheduleId: "P8N2ICZ",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["SQKU27TSA"],
        teamId: undefined,
    }),
    ObjectsClonerOncall: createPagerDutyRotationWithGetters({
        description: "ObjectsClonerOncall oncall rotation",
        id: 4238164207,
        inboxProjectGid: 1203895044518894 as AsanaGid,
        name: "ObjectsClonerOncall",
        oncallTaskGid: 1203895044518910 as AsanaGid,
        pagerdutyScheduleId: "PPFPT03",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S04NA03SL2K"],
        teamId: undefined,
    }),
    ObservabilityOncall: createPagerDutyRotationWithGetters({
        description: "ObservabilityOncall oncall rotation",
        id: 3359784529,
        inboxProjectGid: undefined,
        name: "ObservabilityOncall",
        oncallTaskGid: 1199903424502607 as AsanaGid,
        pagerdutyScheduleId: "POGZSA9",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S0162660YLE"],
        teamId: undefined,
    }),
    ObservabilityOncallTrainee: createPagerDutyRotationWithGetters({
        description: "ObservabilityOncallTrainee oncall rotation",
        id: 3247436337,
        inboxProjectGid: undefined,
        name: "ObservabilityOncallTrainee",
        oncallTaskGid: 1199903424502613 as AsanaGid,
        pagerdutyScheduleId: "PB8IHVF",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S0162660YLE"],
        teamId: undefined,
    }),
    OttoOncallPrimary: createPagerDutyRotationWithGetters({
        description: "OttoOncallPrimary oncall rotation",
        id: 2306137781,
        inboxProjectGid: undefined,
        name: "OttoOncallPrimary",
        oncallTaskGid: 1201091105846855 as AsanaGid,
        pagerdutyScheduleId: "PC5RC06",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S01LM649VL3"],
        teamId: undefined,
    }),
    OttoOncallTrainee: createPagerDutyRotationWithGetters({
        description: "OttoOncallTrainee oncall rotation",
        id: 1776020459,
        inboxProjectGid: undefined,
        name: "OttoOncallTrainee",
        oncallTaskGid: 1201080768375911 as AsanaGid,
        pagerdutyScheduleId: "PS5ZPXS",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S01LM649VL3"],
        teamId: undefined,
    }),
    PacificOncall: createPagerDutyRotationWithGetters({
        description: "PacificOncall oncall rotation",
        id: 3949033951,
        inboxProjectGid: undefined,
        name: "PacificOncall",
        oncallTaskGid: 1210268177109765 as AsanaGid,
        pagerdutyScheduleId: "PVFRX2S",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S08HZDPD75X"],
        teamId: undefined,
    }),
    PacificOncallTrainee: createPagerDutyRotationWithGetters({
        description: "PacificOncallTrainee oncall rotation",
        id: 2919669482,
        inboxProjectGid: undefined,
        name: "PacificOncallTrainee",
        oncallTaskGid: 1209862210168350 as AsanaGid,
        pagerdutyScheduleId: "PCKPPH7",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S08HZDPD75X"],
        teamId: undefined,
    }),
    RevenueServiceOncallPrimary: createPagerDutyRotationWithGetters({
        description: "RevenueServiceOncallPrimary oncall rotation",
        id: 4201721681,
        inboxProjectGid: undefined,
        name: "RevenueServiceOncallPrimary",
        oncallTaskGid: 1120799670587711 as AsanaGid,
        pagerdutyScheduleId: "POA3VU0",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["SHZEC1A8K"],
        teamId: undefined,
    }),
    RevenueServiceOncallSecondary: createPagerDutyRotationWithGetters({
        description: "RevenueServiceOncallSecondary oncall rotation",
        id: 3873622771,
        inboxProjectGid: undefined,
        name: "RevenueServiceOncallSecondary",
        oncallTaskGid: 1193486510864801 as AsanaGid,
        pagerdutyScheduleId: "PSY54BI",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["SHZEC1A8K"],
        teamId: undefined,
    }),
    RevenueServiceOncallTrainee: createPagerDutyRotationWithGetters({
        description: "RevenueServiceOncallTrainee oncall rotation",
        id: 4156671973,
        inboxProjectGid: undefined,
        name: "RevenueServiceOncallTrainee",
        oncallTaskGid: 1170126983129625 as AsanaGid,
        pagerdutyScheduleId: "P35BZ3S",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["SHZEC1A8K"],
        teamId: undefined,
    }),
    RevtechOncall: createPagerDutyRotationWithGetters({
        description: "RevtechOncall oncall rotation",
        id: 1677546159,
        inboxProjectGid: undefined,
        name: "RevtechOncall",
        oncallTaskGid: 1210200211963060 as AsanaGid,
        pagerdutyScheduleId: "PO3QKM3",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S08R2UE6UHY"],
        teamId: undefined,
    }),
    RndSecurityOncall: createPagerDutyRotationWithGetters({
        description: "RndSecurityOncall oncall rotation",
        id: 3927754750,
        inboxProjectGid: 1211097271056859 as AsanaGid,
        name: "RndSecurityOncall",
        oncallTaskGid: 1211096784535425 as AsanaGid,
        pagerdutyScheduleId: "PZHITAQ",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["SRZ560XM4", "S09ASFV3DUP"],
        teamId: undefined,
    }),
    RulesOncall: createPagerDutyRotationWithGetters({
        description: "RulesOncall oncall rotation",
        id: 3716382422,
        inboxProjectGid: undefined,
        name: "RulesOncall",
        oncallTaskGid: 1202410274287177 as AsanaGid,
        pagerdutyScheduleId: "PI86B3W",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S03JPS236HZ"],
        teamId: undefined,
    }),
    SecurityArchOncall: createPagerDutyRotationWithGetters({
        description: "SecurityArchOncall oncall rotation",
        id: 4019921779,
        inboxProjectGid: 1211569373632041 as AsanaGid,
        name: "SecurityArchOncall",
        oncallTaskGid: 1213725754264819 as AsanaGid,
        pagerdutyScheduleId: "PBW2BTJ",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["SRZ560XM4", "S0AM5B4DE86"],
        teamId: undefined,
    }),
    SecurityExecutiveSponsorOncall: createPagerDutyRotationWithGetters({
        description: "SecurityExecutiveSponsorOncall oncall rotation",
        id: 383113315,
        inboxProjectGid: undefined,
        name: "SecurityExecutiveSponsorOncall",
        oncallTaskGid: 1203279716333147 as AsanaGid,
        pagerdutyScheduleId: "P8K0SNO",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S0499K1A42G", "S0490E3HWKD"],
        teamId: undefined,
    }),
    SecurityIncidentCoordinatorOncall: createPagerDutyRotationWithGetters({
        description: "SecurityIncidentCoordinatorOncall oncall rotation",
        id: 2215036879,
        inboxProjectGid: undefined,
        name: "SecurityIncidentCoordinatorOncall",
        oncallTaskGid: 1203279716333145 as AsanaGid,
        pagerdutyScheduleId: "PKN5Q2S",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S0499K1A42G", "S048L1CCP0X"],
        teamId: undefined,
    }),
    SecurityRiskAndComplianceOncall: createPagerDutyRotationWithGetters({
        description: "SecurityRiskAndComplianceOncall oncall rotation",
        id: 2832236251,
        inboxProjectGid: 1181702562755778 as AsanaGid,
        name: "SecurityRiskAndComplianceOncall",
        oncallTaskGid: 1181702562751778 as AsanaGid,
        pagerdutyScheduleId: "PTH5ASI",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["SRZ560XM4", "S0154CKHXKL"],
        teamId: undefined,
    }),
    ServiceBoundariesOncallUs: createPagerDutyRotationWithGetters({
        description: "ServiceBoundariesOncallUs oncall rotation",
        id: 776342542,
        inboxProjectGid: undefined,
        name: "ServiceBoundariesOncallUs",
        oncallTaskGid: undefined,
        pagerdutyScheduleId: "PY8L362",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S07HTFWU0Q0"],
        teamId: undefined,
    }),
    ServiceBoundariesOncallUtc: createPagerDutyRotationWithGetters({
        description: "ServiceBoundariesOncallUtc oncall rotation",
        id: 365238986,
        inboxProjectGid: undefined,
        name: "ServiceBoundariesOncallUtc",
        oncallTaskGid: undefined,
        pagerdutyScheduleId: "PKBAAGP",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S07HTFWU0Q0"],
        teamId: undefined,
    }),
    SrsOncall: createPagerDutyRotationWithGetters({
        description: "SrsOncall oncall rotation",
        id: 1802176437,
        inboxProjectGid: undefined,
        name: "SrsOncall",
        oncallTaskGid: 1211758977049848 as AsanaGid,
        pagerdutyScheduleId: "P5VBGUS",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S09P1RTSB62"],
        teamId: undefined,
    }),
    StagingOncall: createPagerDutyRotationWithGetters({
        description: "StagingOncall oncall rotation",
        id: 51621656,
        inboxProjectGid: undefined,
        name: "StagingOncall",
        oncallTaskGid: 482982344533372 as AsanaGid,
        pagerdutyScheduleId: "PP27OK8",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S82HXK3HB"],
        teamId: undefined,
    }),
    TopologyOncall: createPagerDutyRotationWithGetters({
        description: "TopologyOncall oncall rotation",
        id: 3321691828,
        inboxProjectGid: 1203578662582179 as AsanaGid,
        name: "TopologyOncall",
        oncallTaskGid: 1203547158126423 as AsanaGid,
        pagerdutyScheduleId: "P0L21LK",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S04FTMQDPPD"],
        teamId: undefined,
    }),
    UtcOncallPrimary: createPagerDutyRotationWithGetters({
        description: "UtcOncallPrimary oncall rotation",
        id: 2053991855,
        inboxProjectGid: undefined,
        name: "UtcOncallPrimary",
        oncallTaskGid: 1148966692474865 as AsanaGid,
        pagerdutyScheduleId: "PQ4DITV",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: [
            "S02L068AU0M",
            "SGR9PS9RA",
            "S49TP84A0",
            "SQDNL9UAZ",
            "S04FTMQDPPD",
            "SQDNL9UAZ",
        ],
        teamId: undefined,
    }),
    UtcOncallSecondary: createPagerDutyRotationWithGetters({
        description: "UtcOncallSecondary oncall rotation",
        id: 3789257610,
        inboxProjectGid: undefined,
        name: "UtcOncallSecondary",
        oncallTaskGid: 1148966692474867 as AsanaGid,
        pagerdutyScheduleId: "PQV1CHG",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["SQDNL9UAZ"],
        teamId: undefined,
    }),
    UtcOncallTrainee: createPagerDutyRotationWithGetters({
        description: "UtcOncallTrainee oncall rotation",
        id: 1271130903,
        inboxProjectGid: undefined,
        name: "UtcOncallTrainee",
        oncallTaskGid: 1200254714688745 as AsanaGid,
        pagerdutyScheduleId: "P1KUJK3",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["SQDNL9UAZ"],
        teamId: undefined,
    }),
    WebOncall: createPagerDutyRotationWithGetters({
        description: "WebOncall oncall rotation",
        id: 3495876098,
        inboxProjectGid: undefined,
        name: "WebOncall",
        oncallTaskGid: 2957088088993 as AsanaGid,
        pagerdutyScheduleId: "PEPLDTM",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S48DSLQHZ"],
        teamId: undefined,
    }),
    WebOncallNyc: createPagerDutyRotationWithGetters({
        description: "WebOncallNyc oncall rotation",
        id: 4205656728,
        inboxProjectGid: undefined,
        name: "WebOncallNyc",
        oncallTaskGid: undefined,
        pagerdutyScheduleId: "PICE10A",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S48DSLQHZ"],
        teamId: undefined,
    }),
    WebOncallSecondary: createPagerDutyRotationWithGetters({
        description: "WebOncallSecondary oncall rotation",
        id: 4208200664,
        inboxProjectGid: undefined,
        name: "WebOncallSecondary",
        oncallTaskGid: 1140113887586145 as AsanaGid,
        pagerdutyScheduleId: "PTQNATX",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S48DSLQHZ"],
        teamId: undefined,
    }),
    WebOncallTrainee: createPagerDutyRotationWithGetters({
        description: "WebOncallTrainee oncall rotation",
        id: 968697968,
        inboxProjectGid: undefined,
        name: "WebOncallTrainee",
        oncallTaskGid: 175158821626991 as AsanaGid,
        pagerdutyScheduleId: "PD0UVFX",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S48DSLQHZ"],
        teamId: undefined,
    }),
    WebOncallTrainee2: createPagerDutyRotationWithGetters({
        description: "WebOncallTrainee2 oncall rotation",
        id: 3761226247,
        inboxProjectGid: undefined,
        name: "WebOncallTrainee2",
        oncallTaskGid: 1199994293229207 as AsanaGid,
        pagerdutyScheduleId: "PZPH5SY",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S48DSLQHZ"],
        teamId: undefined,
    }),
    WebOncallWarsaw: createPagerDutyRotationWithGetters({
        description: "WebOncallWarsaw oncall rotation",
        id: 3653872867,
        inboxProjectGid: undefined,
        name: "WebOncallWarsaw",
        oncallTaskGid: 1212569082986808 as AsanaGid,
        pagerdutyScheduleId: "PUNN6DO",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S48DSLQHZ"],
        teamId: undefined,
    }),
    WebOncallWarsawTrainee: createPagerDutyRotationWithGetters({
        description: "WebOncallWarsawTrainee oncall rotation",
        id: 250765803,
        inboxProjectGid: undefined,
        name: "WebOncallWarsawTrainee",
        oncallTaskGid: undefined,
        pagerdutyScheduleId: "PKBBM0E",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S48DSLQHZ"],
        teamId: undefined,
    }),
    WebOncallWarsawTrainee2: createPagerDutyRotationWithGetters({
        description: "WebOncallWarsawTrainee2 oncall rotation",
        id: 2487189231,
        inboxProjectGid: undefined,
        name: "WebOncallWarsawTrainee2",
        oncallTaskGid: undefined,
        pagerdutyScheduleId: "PH2QLOR",
        slackChannelId: undefined,
        slackChannelTopicTemplate: undefined,
        slackGroupIds: ["S48DSLQHZ"],
        teamId: undefined,
    }),
} as const;
PagerDutyRotationRegistry.register(2531910139, PagerDutyRotations.ApiHelpOncall);
PagerDutyRotationRegistry.register(2647522965, PagerDutyRotations.ApiLsiSecondary);
PagerDutyRotationRegistry.register(734429888, PagerDutyRotations.ApiOncall);
PagerDutyRotationRegistry.register(4272097961, PagerDutyRotations.ApiOncallTrainee);
PagerDutyRotationRegistry.register(328479806, PagerDutyRotations.AppsOncall);
PagerDutyRotationRegistry.register(4169283479, PagerDutyRotations.AppsOncallTrainee);
PagerDutyRotationRegistry.register(4044135519, PagerDutyRotations.AsanaServicesOncall);
PagerDutyRotationRegistry.register(356749723, PagerDutyRotations.AsanaServicesTrainee);
PagerDutyRotationRegistry.register(2273453096, PagerDutyRotations.AsanadotcomOncall);
PagerDutyRotationRegistry.register(2422440597, PagerDutyRotations.AuthzOncall);
PagerDutyRotationRegistry.register(3936158727, PagerDutyRotations.CatOncall);
PagerDutyRotationRegistry.register(320666841, PagerDutyRotations.CicdOncall);
PagerDutyRotationRegistry.register(3215554468, PagerDutyRotations.CicdOncallTrainee);
PagerDutyRotationRegistry.register(2894920420, PagerDutyRotations.CommsHelp);
PagerDutyRotationRegistry.register(469265920, PagerDutyRotations.CommsHelpBackup);
PagerDutyRotationRegistry.register(723348594, PagerDutyRotations.CommsiOncall);
PagerDutyRotationRegistry.register(1563490981, PagerDutyRotations.CorporateSecurityOncall);
PagerDutyRotationRegistry.register(3578750750, PagerDutyRotations.CprPrimaryOncall);
PagerDutyRotationRegistry.register(900470246, PagerDutyRotations.CprSecondaryOncall);
PagerDutyRotationRegistry.register(2603934589, PagerDutyRotations.CsiActiveTrainee);
PagerDutyRotationRegistry.register(1593512773, PagerDutyRotations.CsiObservingTrainee);
PagerDutyRotationRegistry.register(1309722917, PagerDutyRotations.CsiOncall);
PagerDutyRotationRegistry.register(1560501018, PagerDutyRotations.CustomerInvestigationsEscalator);
PagerDutyRotationRegistry.register(3638723799, PagerDutyRotations.CustomerInvestigationsOncallPrimary);
PagerDutyRotationRegistry.register(1921410646, PagerDutyRotations.CustomerInvestigationsOncallSecondary);
PagerDutyRotationRegistry.register(3609698571, PagerDutyRotations.DataInfraIncidentCommander);
PagerDutyRotationRegistry.register(52858645, PagerDutyRotations.DataInfraOncall);
PagerDutyRotationRegistry.register(41469339, PagerDutyRotations.DataInfraOncallSecondary);
PagerDutyRotationRegistry.register(4003381901, PagerDutyRotations.DataInfraOncallTrainee);
PagerDutyRotationRegistry.register(1745597399, PagerDutyRotations.DataInfraOncallWarsaw);
PagerDutyRotationRegistry.register(927357509, PagerDutyRotations.DataQualityOncall);
PagerDutyRotationRegistry.register(1218396940, PagerDutyRotations.DesktopOncall);
PagerDutyRotationRegistry.register(1185461105, PagerDutyRotations.EdiOncall);
PagerDutyRotationRegistry.register(4041696476, PagerDutyRotations.ExperimentFrameworkOncall);
PagerDutyRotationRegistry.register(1421378581, PagerDutyRotations.LunadbOncall);
PagerDutyRotationRegistry.register(3527692503, PagerDutyRotations.LunadbOncallSecondary);
PagerDutyRotationRegistry.register(2233060960, PagerDutyRotations.LunadbOncallTrainee);
PagerDutyRotationRegistry.register(1435653268, PagerDutyRotations.MarketingDsOncall);
PagerDutyRotationRegistry.register(2617725458, PagerDutyRotations.MartechOncall);
PagerDutyRotationRegistry.register(1466499660, PagerDutyRotations.MobileAndroidHelp);
PagerDutyRotationRegistry.register(1609249609, PagerDutyRotations.MobileAndroidReleaseRotation);
PagerDutyRotationRegistry.register(1240990296, PagerDutyRotations.MobileBugsOncall);
PagerDutyRotationRegistry.register(1445577159, PagerDutyRotations.MobileIosHelp);
PagerDutyRotationRegistry.register(2831876183, PagerDutyRotations.MobileIosReleaseRotation);
PagerDutyRotationRegistry.register(3211555229, PagerDutyRotations.MobileServerHelp);
PagerDutyRotationRegistry.register(1194873468, PagerDutyRotations.MobileServerHelpEastern);
PagerDutyRotationRegistry.register(4238164207, PagerDutyRotations.ObjectsClonerOncall);
PagerDutyRotationRegistry.register(3359784529, PagerDutyRotations.ObservabilityOncall);
PagerDutyRotationRegistry.register(3247436337, PagerDutyRotations.ObservabilityOncallTrainee);
PagerDutyRotationRegistry.register(2306137781, PagerDutyRotations.OttoOncallPrimary);
PagerDutyRotationRegistry.register(1776020459, PagerDutyRotations.OttoOncallTrainee);
PagerDutyRotationRegistry.register(3949033951, PagerDutyRotations.PacificOncall);
PagerDutyRotationRegistry.register(2919669482, PagerDutyRotations.PacificOncallTrainee);
PagerDutyRotationRegistry.register(4201721681, PagerDutyRotations.RevenueServiceOncallPrimary);
PagerDutyRotationRegistry.register(3873622771, PagerDutyRotations.RevenueServiceOncallSecondary);
PagerDutyRotationRegistry.register(4156671973, PagerDutyRotations.RevenueServiceOncallTrainee);
PagerDutyRotationRegistry.register(1677546159, PagerDutyRotations.RevtechOncall);
PagerDutyRotationRegistry.register(3927754750, PagerDutyRotations.RndSecurityOncall);
PagerDutyRotationRegistry.register(3716382422, PagerDutyRotations.RulesOncall);
PagerDutyRotationRegistry.register(4019921779, PagerDutyRotations.SecurityArchOncall);
PagerDutyRotationRegistry.register(383113315, PagerDutyRotations.SecurityExecutiveSponsorOncall);
PagerDutyRotationRegistry.register(2215036879, PagerDutyRotations.SecurityIncidentCoordinatorOncall);
PagerDutyRotationRegistry.register(2832236251, PagerDutyRotations.SecurityRiskAndComplianceOncall);
PagerDutyRotationRegistry.register(776342542, PagerDutyRotations.ServiceBoundariesOncallUs);
PagerDutyRotationRegistry.register(365238986, PagerDutyRotations.ServiceBoundariesOncallUtc);
PagerDutyRotationRegistry.register(1802176437, PagerDutyRotations.SrsOncall);
PagerDutyRotationRegistry.register(51621656, PagerDutyRotations.StagingOncall);
PagerDutyRotationRegistry.register(3321691828, PagerDutyRotations.TopologyOncall);
PagerDutyRotationRegistry.register(2053991855, PagerDutyRotations.UtcOncallPrimary);
PagerDutyRotationRegistry.register(3789257610, PagerDutyRotations.UtcOncallSecondary);
PagerDutyRotationRegistry.register(1271130903, PagerDutyRotations.UtcOncallTrainee);
PagerDutyRotationRegistry.register(3495876098, PagerDutyRotations.WebOncall);
PagerDutyRotationRegistry.register(4205656728, PagerDutyRotations.WebOncallNyc);
PagerDutyRotationRegistry.register(4208200664, PagerDutyRotations.WebOncallSecondary);
PagerDutyRotationRegistry.register(968697968, PagerDutyRotations.WebOncallTrainee);
PagerDutyRotationRegistry.register(3761226247, PagerDutyRotations.WebOncallTrainee2);
PagerDutyRotationRegistry.register(3653872867, PagerDutyRotations.WebOncallWarsaw);
PagerDutyRotationRegistry.register(250765803, PagerDutyRotations.WebOncallWarsawTrainee);
PagerDutyRotationRegistry.register(2487189231, PagerDutyRotations.WebOncallWarsawTrainee2);
