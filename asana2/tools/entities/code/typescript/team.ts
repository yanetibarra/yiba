import type { Team, Group, PagerDutyRotation, ProductFeature, } from "tools/entities/code/typescript/entities";
import { TeamRegistry, GroupRegistry, PagerDutyRotationRegistry, ProductFeatureRegistry, } from "tools/entities/code/typescript/entities";
import type { AsanaGid } from "tools/entities/code/typescript/types";
function createTeamWithGetters(data: Omit<Team, "group" | "pagerDutyRotations" | "productFeatures">): Team {
    const instance = data as Team;
    Object.defineProperty(instance, "group", {
        get(): Group | undefined {
            if (this.groupId === undefined) {
                return undefined;
            }
            return GroupRegistry.get(this.groupId!);
        },
        enumerable: true,
        configurable: true,
    });
    Object.defineProperty(instance, "pagerDutyRotations", {
        get(): PagerDutyRotation[] {
            return PagerDutyRotationRegistry.values().filter(item => item.teamId === this.id);
        },
        enumerable: true,
        configurable: true,
    });
    Object.defineProperty(instance, "productFeatures", {
        get(): ProductFeature[] {
            return ProductFeatureRegistry.values().filter(item => item.teamId === this.id);
        },
        enumerable: true,
        configurable: true,
    });
    Object.defineProperty(instance, "toJSON", {
        value: function () {
            return {
                description: this.description,
                gid: this.gid,
                groupId: this.groupId,
                id: this.id,
                inboxGid: this.inboxGid,
                name: this.name,
                shortcode: this.shortcode,
            };
        },
        enumerable: false,
        configurable: true,
    });
    return instance;
}
export type TeamsType = {
    readonly AccountManagement: Team;
    readonly AdminEmpowerment: Team;
    readonly AdminFoundations: Team;
    readonly AgentOrchestration: Team;
    readonly AiActivation: Team;
    readonly AiChat: Team;
    readonly AiDeveloperExperience: Team;
    readonly AiPlanning: Team;
    readonly AiRetrieval: Team;
    readonly AiTeammatesExperience: Team;
    readonly AiTeammatesPlatform: Team;
    readonly Api: Team;
    readonly Authorization: Team;
    readonly BackendFrameworks: Team;
    readonly CICD: Team;
    readonly CellInfrastructure: Team;
    readonly CentralizedPermissionsAndRoles: Team;
    readonly CollaborativeActions: Team;
    readonly CommandCenterAndGoals: Team;
    readonly CommunicationsExperience: Team;
    readonly CommunicationsIntegrations: Team;
    readonly ComputeEnvironment: Team;
    readonly ContextualDataImportingAndReporting: Team;
    readonly ConversionAndRetention: Team;
    readonly Coordinate3: Team;
    readonly CoreScienceAndInsightsData: Team;
    readonly CoreStorageInfrastructure: Team;
    readonly CorporateSecurity: Team;
    readonly DataGovernance: Team;
    readonly DataInfrastructureServicesAndTooling: Team;
    readonly DataPlatformInfrastructure: Team;
    readonly DefinitionAndCycleManagement: Team;
    readonly DependenciesAndPortfolios: Team;
    readonly DesignSystems: Team;
    readonly Desktop: Team;
    readonly DetectionEngineering: Team;
    readonly DeveloperEcosystemPlusIde: Team;
    readonly DeveloperInfrastructure: Team;
    readonly DeveloperTooling: Team;
    readonly DomainDeployment: Team;
    readonly EnterpriseInfrastructure: Team;
    readonly ExecutiveDashboards: Team;
    readonly Fibers: Team;
    readonly FirstExperience: Team;
    readonly Goals: Team;
    readonly InitiativeTracking: Team;
    readonly IntegrationsPlatform: Team;
    readonly Licensing: Team;
    readonly LlmFoundations: Team;
    readonly LoggingAndExperiments: Team;
    readonly LunaDb: Team;
    readonly LunaServer: Team;
    readonly MobileBaltic: Team;
    readonly MobileFoundations: Team;
    readonly MobileTatra: Team;
    readonly NoTeamOrIndividualAor: Team;
    readonly P3Efforts: Team;
    readonly P3Services: Team;
    readonly Partners: Team;
    readonly PaymentPlatform: Team;
    readonly PerformanceAndScalability: Team;
    readonly PermissionsAndRoleControls: Team;
    readonly PlatformInsights: Team;
    readonly PlatformReliability: Team;
    readonly ProductFrameworkVelocity: Team;
    readonly ProductInfrastructure: Team;
    readonly ProjectExecution: Team;
    readonly ProjectPlanning: Team;
    readonly QuerySystemAndAccessControl: Team;
    readonly RedTeam: Team;
    readonly ReferenceAnything: Team;
    readonly ReportingConnections: Team;
    readonly ReportingFoundations: Team;
    readonly ResourceManagement: Team;
    readonly RiskAndCompliance: Team;
    readonly RulesExperience: Team;
    readonly RulesPlatform: Team;
    readonly RulesPower: Team;
    readonly SecurityArchitecture: Team;
    readonly SecurityDevelopment: Team;
    readonly ServicesIntegrations: Team;
    readonly SiteReliabilityEngineering: Team;
    readonly Src: Team;
    readonly StorageReliabilityAndScalability: Team;
    readonly ThreatResponse: Team;
    readonly TicketingAndWorkOrchestration: Team;
    readonly TimeAndMoney: Team;
    readonly TrackAnything: Team;
    readonly ValueDiscovery: Team;
    readonly WorkflowDelivery: Team;
};
export const Teams: TeamsType = {
    AccountManagement: createTeamWithGetters({
        description: "Account Management",
        gid: 1201938783115908 as AsanaGid,
        groupId: 1201441264399892,
        id: 1201938783115908,
        inboxGid: 1200250821320497 as AsanaGid,
        name: "AccountManagement",
        shortcode: "AM",
    }),
    AdminEmpowerment: createTeamWithGetters({
        description: "Admin Empowerment (AMP fka COMO)",
        gid: 1201938783112795 as AsanaGid,
        groupId: 1201441264399893,
        id: 1201938783112795,
        inboxGid: 1200936693967834 as AsanaGid,
        name: "AdminEmpowerment",
        shortcode: "AMP",
    }),
    AdminFoundations: createTeamWithGetters({
        description: "Admin Foundations",
        gid: 1201938783118137 as AsanaGid,
        groupId: 1201441264399893,
        id: 1201938783118137,
        inboxGid: 1201725122941219 as AsanaGid,
        name: "AdminFoundations",
        shortcode: "AF",
    }),
    AgentOrchestration: createTeamWithGetters({
        description: "Agent Orchestration",
        gid: 1212780187829199 as AsanaGid,
        groupId: 1209335333995487,
        id: 1212780187829199,
        name: "AgentOrchestration",
        shortcode: "AO",
    }),
    AiActivation: createTeamWithGetters({
        description: "AI Activation",
        gid: 1212618200576607 as AsanaGid,
        groupId: 1201441264399891,
        id: 1212618200576607,
        inboxGid: 1212914698198191 as AsanaGid,
        name: "AiActivation",
        shortcode: "AIA",
    }),
    AiChat: createTeamWithGetters({
        description: "AI Chat",
        gid: 1205750666010775 as AsanaGid,
        groupId: 1209335333995487,
        id: 1205750666010775,
        inboxGid: 1206649846165805 as AsanaGid,
        name: "AiChat",
        shortcode: "AICHATX",
    }),
    AiDeveloperExperience: createTeamWithGetters({
        description: "AI Dev Experience (née Developer Efficiency)",
        gid: 1205156694451323 as AsanaGid,
        groupId: 1201441264399900,
        id: 1205156694451323,
        inboxGid: 1210384161559720 as AsanaGid,
        name: "AiDeveloperExperience",
        shortcode: "AIDEVEX",
    }),
    AiPlanning: createTeamWithGetters({
        description: "AI Planning",
        gid: 1212780187829205 as AsanaGid,
        groupId: 1212639887951187,
        id: 1212780187829205,
        name: "AiPlanning",
    }),
    AiRetrieval: createTeamWithGetters({
        description: "AI Retrieval",
        gid: 1205750666010777 as AsanaGid,
        groupId: 1209335333995487,
        id: 1205750666010777,
        inboxGid: 1199512914159383 as AsanaGid,
        name: "AiRetrieval",
        shortcode: "AIR",
    }),
    AiTeammatesExperience: createTeamWithGetters({
        description: "AI Teammates - Experience",
        gid: 1212780187829198 as AsanaGid,
        groupId: 1209335333995487,
        id: 1212780187829198,
        inboxGid: 1213897246724887 as AsanaGid,
        name: "AiTeammatesExperience",
        shortcode: "AITX",
    }),
    AiTeammatesPlatform: createTeamWithGetters({
        description: "AI Teammates - Platform (née AI Teammates)",
        gid: 1209334918520521 as AsanaGid,
        groupId: 1209335333995487,
        id: 1209334918520521,
        inboxGid: 1209393383313756 as AsanaGid,
        name: "AiTeammatesPlatform",
    }),
    Api: createTeamWithGetters({
        description: "API",
        gid: 1201938783120505 as AsanaGid,
        groupId: 1201441264399893,
        id: 1201938783120505,
        inboxGid: 1199947508335167 as AsanaGid,
        name: "Api",
        shortcode: "API",
    }),
    Authorization: createTeamWithGetters({
        description: "Authorization",
        gid: 1201938783117087 as AsanaGid,
        groupId: 1207818618570122,
        id: 1201938783117087,
        inboxGid: 1192360537257563 as AsanaGid,
        name: "Authorization",
        shortcode: "AUTHZ",
    }),
    BackendFrameworks: createTeamWithGetters({
        description: "Backend Frameworks",
        gid: 1205156694451327 as AsanaGid,
        groupId: 1209335333995489,
        id: 1205156694451327,
        inboxGid: 1165868978467529 as AsanaGid,
        name: "BackendFrameworks",
        shortcode: "BEF",
    }),
    CICD: createTeamWithGetters({
        description: "CI / CD",
        gid: 1205156694451315 as AsanaGid,
        groupId: 1209335333995489,
        id: 1205156694451315,
        inboxGid: 1209369601343482 as AsanaGid,
        name: "CICD",
        shortcode: "CI",
    }),
    CellInfrastructure: createTeamWithGetters({
        description: "Cell Infrastructure",
        gid: 1205156694451313 as AsanaGid,
        groupId: 1209335333995492,
        id: 1205156694451313,
        inboxGid: 1185838767996937 as AsanaGid,
        name: "CellInfrastructure",
        shortcode: "CELLINFRA",
    }),
    CentralizedPermissionsAndRoles: createTeamWithGetters({
        description: "CPR (Centralized Permissions & Roles) - née Team Sharing ",
        gid: 1201938783117100 as AsanaGid,
        groupId: 1207818618570122,
        id: 1201938783117100,
        inboxGid: 1200257246455424 as AsanaGid,
        name: "CentralizedPermissionsAndRoles",
    }),
    CollaborativeActions: createTeamWithGetters({
        description: "CAT (Collaborative Actions) ",
        gid: 1201938783110766 as AsanaGid,
        groupId: 1207818618570122,
        id: 1201938783110766,
        inboxGid: 1200229425721807 as AsanaGid,
        name: "CollaborativeActions",
        shortcode: "CAT",
    }),
    CommandCenterAndGoals: createTeamWithGetters({
        description: "Command Center & Goals",
        gid: 1212686628515550 as AsanaGid,
        groupId: 1201441264399887,
        id: 1212686628515550,
        name: "CommandCenterAndGoals",
        shortcode: "GOALS",
    }),
    CommunicationsExperience: createTeamWithGetters({
        description: "Comms XP",
        gid: 1201938783123707 as AsanaGid,
        groupId: 1201441264399890,
        id: 1201938783123707,
        inboxGid: 1200166271605632 as AsanaGid,
        name: "CommunicationsExperience",
        shortcode: "COMMSP",
    }),
    CommunicationsIntegrations: createTeamWithGetters({
        description: "Communications Integration",
        gid: 1208683726234739 as AsanaGid,
        groupId: 1201441264399890,
        id: 1208683726234739,
        inboxGid: 1210129447825648 as AsanaGid,
        name: "CommunicationsIntegrations",
        shortcode: "COMMSI",
    }),
    ComputeEnvironment: createTeamWithGetters({
        description: "Compute Environment",
        gid: 1205156694451314 as AsanaGid,
        groupId: 1209335333995492,
        id: 1205156694451314,
        inboxGid: 1204258130328877 as AsanaGid,
        name: "ComputeEnvironment",
        shortcode: "CE",
    }),
    ContextualDataImportingAndReporting: createTeamWithGetters({
        description: "Contextual Data Importing & Reporting",
        gid: 1212780187829207 as AsanaGid,
        groupId: 1212663444073773,
        id: 1212780187829207,
        name: "ContextualDataImportingAndReporting",
    }),
    ConversionAndRetention: createTeamWithGetters({
        description: "Co:Re (Conversion & Retention)",
        gid: 1201938783116012 as AsanaGid,
        groupId: 1201441264399892,
        id: 1201938783116012,
        inboxGid: 1200251627857683 as AsanaGid,
        name: "ConversionAndRetention",
        shortcode: "CO-RE",
    }),
    Coordinate3: createTeamWithGetters({
        description: "Coordinate 3",
        gid: 1212780187829200 as AsanaGid,
        groupId: 1201441264399888,
        id: 1212780187829200,
        name: "Coordinate3",
    }),
    CoreScienceAndInsightsData: createTeamWithGetters({
        description: "Core Science & Insights - Data ",
        gid: 1207662372576376 as AsanaGid,
        groupId: 1209335543120610,
        id: 1207662372576376,
        inboxGid: 1207910387849185 as AsanaGid,
        name: "CoreScienceAndInsightsData",
    }),
    CoreStorageInfrastructure: createTeamWithGetters({
        description: "Core Storage Infrastructure",
        gid: 1205156694451318 as AsanaGid,
        groupId: 1209335333995489,
        id: 1205156694451318,
        inboxGid: 1200415222351955 as AsanaGid,
        name: "CoreStorageInfrastructure",
        shortcode: "CSI",
    }),
    CorporateSecurity: createTeamWithGetters({
        description: "Corporate Security",
        gid: 1205156694451319 as AsanaGid,
        groupId: 1201441264399901,
        id: 1205156694451319,
        inboxGid: 1200892354962215 as AsanaGid,
        name: "CorporateSecurity",
        shortcode: "DIR",
    }),
    DataGovernance: createTeamWithGetters({
        description: "Data Governance",
        gid: 1206489634609658 as AsanaGid,
        groupId: 1201441264399893,
        id: 1206489634609658,
        inboxGid: 1206525379517193 as AsanaGid,
        name: "DataGovernance",
        shortcode: "DG",
    }),
    DataInfrastructureServicesAndTooling: createTeamWithGetters({
        description: "Data Infra Services & Tooling (fka Core Data Infra)",
        gid: 1205156694451316 as AsanaGid,
        groupId: 1201441264399897,
        id: 1205156694451316,
        inboxGid: 1203326662624320 as AsanaGid,
        name: "DataInfrastructureServicesAndTooling",
        shortcode: "DIST",
    }),
    DataPlatformInfrastructure: createTeamWithGetters({
        description: "Data Platform Infra (fka Data Infra - Warsaw)",
        gid: 1209346087003708 as AsanaGid,
        groupId: 1201441264399897,
        id: 1209346087003708,
        inboxGid: 1212971782639589 as AsanaGid,
        name: "DataPlatformInfrastructure",
        shortcode: "DPI",
    }),
    DefinitionAndCycleManagement: createTeamWithGetters({
        description: "P3 Dev Pulse",
        gid: 1212639887951216 as AsanaGid,
        groupId: 1212639887951187,
        id: 1212639887951216,
        inboxGid: 1212915486538749 as AsanaGid,
        name: "DefinitionAndCycleManagement",
        shortcode: "PULSE",
    }),
    DependenciesAndPortfolios: createTeamWithGetters({
        description: "Dependencies & Portfolios ",
        gid: 1201938783125163 as AsanaGid,
        groupId: 1201441264399887,
        id: 1201938783125163,
        inboxGid: 1202133449300268 as AsanaGid,
        name: "DependenciesAndPortfolios",
    }),
    DesignSystems: createTeamWithGetters({
        description: "Design Systems",
        gid: 1205156694451322 as AsanaGid,
        groupId: 1201441264399900,
        id: 1205156694451322,
        inboxGid: 1173133012646957 as AsanaGid,
        name: "DesignSystems",
        shortcode: "DESIGNSYS",
    }),
    Desktop: createTeamWithGetters({
        description: "Desktop",
        gid: 1209334918520524 as AsanaGid,
        groupId: 1210007110490829,
        id: 1209334918520524,
        inboxGid: 1208679232278658 as AsanaGid,
        name: "Desktop",
        shortcode: "DESKTOP",
    }),
    DetectionEngineering: createTeamWithGetters({
        description: "Detection Engineering",
        gid: 1211712201462113 as AsanaGid,
        groupId: 1212663444073775,
        id: 1211712201462113,
        name: "DetectionEngineering",
    }),
    DeveloperEcosystemPlusIde: createTeamWithGetters({
        description: "P3 Dev Code",
        gid: 1212639887951215 as AsanaGid,
        groupId: 1212639887951187,
        id: 1212639887951215,
        inboxGid: 1212915465174427 as AsanaGid,
        name: "DeveloperEcosystemPlusIde",
    }),
    DeveloperInfrastructure: createTeamWithGetters({
        description: "Dev Infra",
        gid: 1209334918520526 as AsanaGid,
        groupId: 1201441264399900,
        id: 1209334918520526,
        inboxGid: 1210474383101761 as AsanaGid,
        name: "DeveloperInfrastructure",
        shortcode: "DEVINFRA",
    }),
    DeveloperTooling: createTeamWithGetters({
        description: "Dev Tooling (née Quality Management)",
        gid: 1209334918520530 as AsanaGid,
        groupId: 1201441264399900,
        id: 1209334918520530,
        inboxGid: 1213091563561011 as AsanaGid,
        name: "DeveloperTooling",
        shortcode: "DEVEFF",
    }),
    DomainDeployment: createTeamWithGetters({
        description: "Domain Deployment",
        gid: 1201938783120200 as AsanaGid,
        groupId: 1201441264399893,
        id: 1201938783120200,
        inboxGid: 1200592196445252 as AsanaGid,
        name: "DomainDeployment",
        shortcode: "DODE",
    }),
    EnterpriseInfrastructure: createTeamWithGetters({
        description: "Enterprise Infrastructure",
        gid: 1205156694451324 as AsanaGid,
        groupId: 1209335333995490,
        id: 1205156694451324,
        inboxGid: 1199918067913635 as AsanaGid,
        name: "EnterpriseInfrastructure",
        shortcode: "EI",
    }),
    ExecutiveDashboards: createTeamWithGetters({
        description: "Executive Dashboards",
        gid: 1212620786456030 as AsanaGid,
        groupId: 1201441264399887,
        id: 1212620786456030,
        name: "ExecutiveDashboards",
    }),
    Fibers: createTeamWithGetters({
        description: "Fibers",
        gid: 1207227822527493 as AsanaGid,
        groupId: 1209335333995489,
        id: 1207227822527493,
        inboxGid: 1209469334669160 as AsanaGid,
        name: "Fibers",
        shortcode: "FE",
    }),
    FirstExperience: createTeamWithGetters({
        description: "FX (First Experience)",
        gid: 1201938783110611 as AsanaGid,
        groupId: 1201441264399891,
        id: 1201938783110611,
        inboxGid: 1134360321202815 as AsanaGid,
        name: "FirstExperience",
        shortcode: "FX",
    }),
    Goals: createTeamWithGetters({
        description: "Goals",
        gid: 1201938783125006 as AsanaGid,
        id: 1201938783125006,
        inboxGid: 1200221619322344 as AsanaGid,
        name: "Goals",
    }),
    InitiativeTracking: createTeamWithGetters({
        description: "Initiative Tracking",
        gid: 1212639887951217 as AsanaGid,
        groupId: 1212639887951187,
        id: 1212639887951217,
        name: "InitiativeTracking",
    }),
    IntegrationsPlatform: createTeamWithGetters({
        description: "Integrations Platform (née AI Integrations)",
        gid: 1209334918520520 as AsanaGid,
        groupId: 1209335333995487,
        id: 1209334918520520,
        inboxGid: 1209393612303006 as AsanaGid,
        name: "IntegrationsPlatform",
        shortcode: "AII",
    }),
    Licensing: createTeamWithGetters({
        description: "Licensing",
        gid: 1201938783115993 as AsanaGid,
        groupId: 1201441264399892,
        id: 1201938783115993,
        inboxGid: 1210702152872479 as AsanaGid,
        name: "Licensing",
    }),
    LlmFoundations: createTeamWithGetters({
        description: "LLM Foundations",
        gid: 1206367527165562 as AsanaGid,
        groupId: 1209335333995487,
        id: 1206367527165562,
        inboxGid: 1205634636932943 as AsanaGid,
        name: "LlmFoundations",
        shortcode: "AICHATX",
    }),
    LoggingAndExperiments: createTeamWithGetters({
        description: "Logging & Experiments",
        gid: 1205156694451320 as AsanaGid,
        groupId: 1201441264399897,
        id: 1205156694451320,
        inboxGid: 1190628621962618 as AsanaGid,
        name: "LoggingAndExperiments",
        shortcode: "DATAEMP",
    }),
    LunaDb: createTeamWithGetters({
        description: "LunaDb",
        gid: 1205156694451328 as AsanaGid,
        groupId: 1209335333995489,
        id: 1205156694451328,
        inboxGid: 1204073877509426 as AsanaGid,
        name: "LunaDb",
        shortcode: "LDBINFRA",
    }),
    LunaServer: createTeamWithGetters({
        description: "LunaServer",
        gid: 1205156694451312 as AsanaGid,
        groupId: 1209335333995489,
        id: 1205156694451312,
        inboxGid: 7397721627616 as AsanaGid,
        name: "LunaServer",
        shortcode: "LS",
    }),
    MobileBaltic: createTeamWithGetters({
        description: "Mobile Baltic",
        gid: 1209334918520522 as AsanaGid,
        groupId: 1210007110490829,
        id: 1209334918520522,
        inboxGid: 1200132690837586 as AsanaGid,
        name: "MobileBaltic",
    }),
    MobileFoundations: createTeamWithGetters({
        description: "MF (Mobile Foundations)",
        gid: 1201938783121557 as AsanaGid,
        groupId: 1210007110490829,
        id: 1201938783121557,
        inboxGid: 1200132690837613 as AsanaGid,
        name: "MobileFoundations",
        shortcode: "MF",
    }),
    MobileTatra: createTeamWithGetters({
        description: "Mobile Tatra",
        gid: 1209334918520523 as AsanaGid,
        groupId: 1210007110490829,
        id: 1209334918520523,
        name: "MobileTatra",
    }),
    NoTeamOrIndividualAor: createTeamWithGetters({
        description: "No Team - Individual AoR ",
        gid: 1209111568205366 as AsanaGid,
        id: 1209111568205366,
        inboxGid: 1201282813473720 as AsanaGid,
        name: "NoTeamOrIndividualAor",
    }),
    P3Efforts: createTeamWithGetters({
        description: "P3 Efforts",
        gid: 1211723727646122 as AsanaGid,
        id: 1211723727646122,
        inboxGid: 1211967580373194 as AsanaGid,
        name: "P3Efforts",
    }),
    P3Services: createTeamWithGetters({
        description: "P3 Services",
        gid: 1213646054301301 as AsanaGid,
        id: 1213646054301301,
        inboxGid: 1212047210886857 as AsanaGid,
        name: "P3Services",
    }),
    Partners: createTeamWithGetters({
        description: "Partners ",
        gid: 1201938783116027 as AsanaGid,
        id: 1201938783116027,
        inboxGid: 1200250940333363 as AsanaGid,
        name: "Partners",
    }),
    PaymentPlatform: createTeamWithGetters({
        description: "PayPlat (Payment Platform)",
        gid: 1201938783115984 as AsanaGid,
        groupId: 1201441264399892,
        id: 1201938783115984,
        inboxGid: 1199615018781071 as AsanaGid,
        name: "PaymentPlatform",
    }),
    PerformanceAndScalability: createTeamWithGetters({
        description: "Performance & Scalability",
        gid: 1205156694451317 as AsanaGid,
        groupId: 1209335333995489,
        id: 1205156694451317,
        inboxGid: 1198972465843253 as AsanaGid,
        name: "PerformanceAndScalability",
        shortcode: "PERF-SCALE",
    }),
    PermissionsAndRoleControls: createTeamWithGetters({
        description: "PARC (Permissions & Role Controls)",
        gid: 1209334918520525 as AsanaGid,
        groupId: 1207818618570122,
        id: 1209334918520525,
        inboxGid: 1210605503417231 as AsanaGid,
        name: "PermissionsAndRoleControls",
        shortcode: "PARC",
    }),
    PlatformInsights: createTeamWithGetters({
        description: "Platform Insights",
        gid: 1207233889608592 as AsanaGid,
        groupId: 1209335333995492,
        id: 1207233889608592,
        inboxGid: 1207245280691140 as AsanaGid,
        name: "PlatformInsights",
        shortcode: "PLAIN",
    }),
    PlatformReliability: createTeamWithGetters({
        description: "Platform Reliability",
        gid: 1212780187829204 as AsanaGid,
        groupId: 1209335333995492,
        id: 1212780187829204,
        name: "PlatformReliability",
    }),
    ProductFrameworkVelocity: createTeamWithGetters({
        description: "Product Framework Velocity",
        gid: 1205156694451334 as AsanaGid,
        groupId: 1201441264399900,
        id: 1205156694451334,
        inboxGid: 1200479858784656 as AsanaGid,
        name: "ProductFrameworkVelocity",
        shortcode: "PROFV",
    }),
    ProductInfrastructure: createTeamWithGetters({
        description: "Product Infrastructure",
        gid: 1213970367453979 as AsanaGid,
        groupId: 1209335333995489,
        id: 1213970367453979,
        name: "ProductInfrastructure",
    }),
    ProjectExecution: createTeamWithGetters({
        description: "Project Execution (PEX)",
        gid: 1209335449303424 as AsanaGid,
        groupId: 1201441264399888,
        id: 1209335449303424,
        inboxGid: 1211521908385576 as AsanaGid,
        name: "ProjectExecution",
        shortcode: "PEX",
    }),
    ProjectPlanning: createTeamWithGetters({
        description: "Project Planning (PJP)",
        gid: 1208094334359485 as AsanaGid,
        groupId: 1201441264399888,
        id: 1208094334359485,
        inboxGid: 1199241637683009 as AsanaGid,
        name: "ProjectPlanning",
        shortcode: "PJP",
    }),
    QuerySystemAndAccessControl: createTeamWithGetters({
        description: "Query System & Access Control",
        gid: 1208813380039900 as AsanaGid,
        groupId: 1209335333995489,
        id: 1208813380039900,
        inboxGid: 1208810469805130 as AsanaGid,
        name: "QuerySystemAndAccessControl",
        shortcode: "QUAC",
    }),
    RedTeam: createTeamWithGetters({
        description: "Red Team",
        gid: 1211712201462115 as AsanaGid,
        groupId: 1212663444073775,
        id: 1211712201462115,
        name: "RedTeam",
    }),
    ReferenceAnything: createTeamWithGetters({
        description: "Reference Anything",
        gid: 1212698447685235 as AsanaGid,
        groupId: 1209668418257142,
        id: 1212698447685235,
        inboxGid: 1212915981347314 as AsanaGid,
        name: "ReferenceAnything",
        shortcode: "TA",
    }),
    ReportingConnections: createTeamWithGetters({
        description: "Reporting Connections",
        gid: 1207891918931448 as AsanaGid,
        groupId: 1201441264399887,
        id: 1207891918931448,
        inboxGid: 1208376078940941 as AsanaGid,
        name: "ReportingConnections",
    }),
    ReportingFoundations: createTeamWithGetters({
        description: "Reporting Foundations",
        gid: 1212686628515551 as AsanaGid,
        groupId: 1201441264399887,
        id: 1212686628515551,
        name: "ReportingFoundations",
    }),
    ResourceManagement: createTeamWithGetters({
        description: "Resource Management",
        gid: 1201938783125053 as AsanaGid,
        groupId: 1201441264399887,
        id: 1201938783125053,
        inboxGid: 1205650711178113 as AsanaGid,
        name: "ResourceManagement",
        shortcode: "RM",
    }),
    RiskAndCompliance: createTeamWithGetters({
        description: "Risk & Compliance",
        gid: 1205156694451333 as AsanaGid,
        groupId: 1209335333995488,
        id: 1205156694451333,
        name: "RiskAndCompliance",
        shortcode: "SECRISK",
    }),
    RulesExperience: createTeamWithGetters({
        description: "Rules Experience (née AI Workflows)",
        gid: 1207499851450256 as AsanaGid,
        groupId: 1209335333995487,
        id: 1207499851450256,
        inboxGid: 1211039474156700 as AsanaGid,
        name: "RulesExperience",
        shortcode: "RX",
    }),
    RulesPlatform: createTeamWithGetters({
        description: "Rules Platform (née Automation)",
        gid: 1208094334359484 as AsanaGid,
        groupId: 1209335333995487,
        id: 1208094334359484,
        inboxGid: 1199983080485754 as AsanaGid,
        name: "RulesPlatform",
    }),
    RulesPower: createTeamWithGetters({
        description: "Rules Power",
        gid: 1211028188011209 as AsanaGid,
        groupId: 1209335333995487,
        id: 1211028188011209,
        inboxGid: 1211039694278892 as AsanaGid,
        name: "RulesPower",
    }),
    SecurityArchitecture: createTeamWithGetters({
        description: "Security Architecture",
        gid: 1212780187829202 as AsanaGid,
        groupId: 1201441264399901,
        id: 1212780187829202,
        inboxGid: 1211569373632041 as AsanaGid,
        name: "SecurityArchitecture",
    }),
    SecurityDevelopment: createTeamWithGetters({
        description: "Security Development",
        gid: 1212780187829203 as AsanaGid,
        groupId: 1201441264399901,
        id: 1212780187829203,
        name: "SecurityDevelopment",
    }),
    ServicesIntegrations: createTeamWithGetters({
        description: "Services Integrations",
        gid: 1212780187829206 as AsanaGid,
        groupId: 1212663444073773,
        id: 1212780187829206,
        name: "ServicesIntegrations",
    }),
    SiteReliabilityEngineering: createTeamWithGetters({
        description: "Site Reliability Engineering",
        gid: 1209346461345181 as AsanaGid,
        groupId: 1209335333995490,
        id: 1209346461345181,
        inboxGid: 1209236677041425 as AsanaGid,
        name: "SiteReliabilityEngineering",
        shortcode: "SRE",
    }),
    Src: createTeamWithGetters({
        description: "SRC",
        gid: 1212780187829201 as AsanaGid,
        groupId: 1201441264399901,
        id: 1212780187829201,
        name: "Src",
    }),
    StorageReliabilityAndScalability: createTeamWithGetters({
        description: "Storage Reliability & Scalability",
        gid: 1209334918520528 as AsanaGid,
        groupId: 1209335333995489,
        id: 1209334918520528,
        inboxGid: 1210810720745912 as AsanaGid,
        name: "StorageReliabilityAndScalability",
        shortcode: "SRS",
    }),
    ThreatResponse: createTeamWithGetters({
        description: "Threat Response",
        gid: 1211712201462114 as AsanaGid,
        groupId: 1212663444073775,
        id: 1211712201462114,
        name: "ThreatResponse",
    }),
    TicketingAndWorkOrchestration: createTeamWithGetters({
        description: "Ticketing & Work Orchestration",
        gid: 1212780187829208 as AsanaGid,
        groupId: 1212663444073773,
        id: 1212780187829208,
        name: "TicketingAndWorkOrchestration",
    }),
    TimeAndMoney: createTeamWithGetters({
        description: "Time and Money",
        gid: 1205800366225427 as AsanaGid,
        groupId: 1201441264399887,
        id: 1205800366225427,
        inboxGid: 1209510619437839 as AsanaGid,
        name: "TimeAndMoney",
        shortcode: "TNM",
    }),
    TrackAnything: createTeamWithGetters({
        description: "TA (Track Anything)",
        gid: 1201938783126236 as AsanaGid,
        groupId: 1209668418257142,
        id: 1201938783126236,
        inboxGid: 1111836280172267 as AsanaGid,
        name: "TrackAnything",
        shortcode: "TA",
    }),
    ValueDiscovery: createTeamWithGetters({
        description: "Value Discovery",
        gid: 1201938783114873 as AsanaGid,
        groupId: 1201441264399891,
        id: 1201938783114873,
        inboxGid: 1201689512956218 as AsanaGid,
        name: "ValueDiscovery",
        shortcode: "VDISCO",
    }),
    WorkflowDelivery: createTeamWithGetters({
        description: "Workflow Delivery",
        gid: 1208094334359486 as AsanaGid,
        groupId: 1209668418257142,
        id: 1208094334359486,
        inboxGid: 1202717600433276 as AsanaGid,
        name: "WorkflowDelivery",
    }),
} as const;
TeamRegistry.register(1201938783115908, Teams.AccountManagement);
TeamRegistry.register(1201938783112795, Teams.AdminEmpowerment);
TeamRegistry.register(1201938783118137, Teams.AdminFoundations);
TeamRegistry.register(1212780187829199, Teams.AgentOrchestration);
TeamRegistry.register(1212618200576607, Teams.AiActivation);
TeamRegistry.register(1205750666010775, Teams.AiChat);
TeamRegistry.register(1205156694451323, Teams.AiDeveloperExperience);
TeamRegistry.register(1212780187829205, Teams.AiPlanning);
TeamRegistry.register(1205750666010777, Teams.AiRetrieval);
TeamRegistry.register(1212780187829198, Teams.AiTeammatesExperience);
TeamRegistry.register(1209334918520521, Teams.AiTeammatesPlatform);
TeamRegistry.register(1201938783120505, Teams.Api);
TeamRegistry.register(1201938783117087, Teams.Authorization);
TeamRegistry.register(1205156694451327, Teams.BackendFrameworks);
TeamRegistry.register(1205156694451315, Teams.CICD);
TeamRegistry.register(1205156694451313, Teams.CellInfrastructure);
TeamRegistry.register(1201938783117100, Teams.CentralizedPermissionsAndRoles);
TeamRegistry.register(1201938783110766, Teams.CollaborativeActions);
TeamRegistry.register(1212686628515550, Teams.CommandCenterAndGoals);
TeamRegistry.register(1201938783123707, Teams.CommunicationsExperience);
TeamRegistry.register(1208683726234739, Teams.CommunicationsIntegrations);
TeamRegistry.register(1205156694451314, Teams.ComputeEnvironment);
TeamRegistry.register(1212780187829207, Teams.ContextualDataImportingAndReporting);
TeamRegistry.register(1201938783116012, Teams.ConversionAndRetention);
TeamRegistry.register(1212780187829200, Teams.Coordinate3);
TeamRegistry.register(1207662372576376, Teams.CoreScienceAndInsightsData);
TeamRegistry.register(1205156694451318, Teams.CoreStorageInfrastructure);
TeamRegistry.register(1205156694451319, Teams.CorporateSecurity);
TeamRegistry.register(1206489634609658, Teams.DataGovernance);
TeamRegistry.register(1205156694451316, Teams.DataInfrastructureServicesAndTooling);
TeamRegistry.register(1209346087003708, Teams.DataPlatformInfrastructure);
TeamRegistry.register(1212639887951216, Teams.DefinitionAndCycleManagement);
TeamRegistry.register(1201938783125163, Teams.DependenciesAndPortfolios);
TeamRegistry.register(1205156694451322, Teams.DesignSystems);
TeamRegistry.register(1209334918520524, Teams.Desktop);
TeamRegistry.register(1211712201462113, Teams.DetectionEngineering);
TeamRegistry.register(1212639887951215, Teams.DeveloperEcosystemPlusIde);
TeamRegistry.register(1209334918520526, Teams.DeveloperInfrastructure);
TeamRegistry.register(1209334918520530, Teams.DeveloperTooling);
TeamRegistry.register(1201938783120200, Teams.DomainDeployment);
TeamRegistry.register(1205156694451324, Teams.EnterpriseInfrastructure);
TeamRegistry.register(1212620786456030, Teams.ExecutiveDashboards);
TeamRegistry.register(1207227822527493, Teams.Fibers);
TeamRegistry.register(1201938783110611, Teams.FirstExperience);
TeamRegistry.register(1201938783125006, Teams.Goals);
TeamRegistry.register(1212639887951217, Teams.InitiativeTracking);
TeamRegistry.register(1209334918520520, Teams.IntegrationsPlatform);
TeamRegistry.register(1201938783115993, Teams.Licensing);
TeamRegistry.register(1206367527165562, Teams.LlmFoundations);
TeamRegistry.register(1205156694451320, Teams.LoggingAndExperiments);
TeamRegistry.register(1205156694451328, Teams.LunaDb);
TeamRegistry.register(1205156694451312, Teams.LunaServer);
TeamRegistry.register(1209334918520522, Teams.MobileBaltic);
TeamRegistry.register(1201938783121557, Teams.MobileFoundations);
TeamRegistry.register(1209334918520523, Teams.MobileTatra);
TeamRegistry.register(1209111568205366, Teams.NoTeamOrIndividualAor);
TeamRegistry.register(1211723727646122, Teams.P3Efforts);
TeamRegistry.register(1213646054301301, Teams.P3Services);
TeamRegistry.register(1201938783116027, Teams.Partners);
TeamRegistry.register(1201938783115984, Teams.PaymentPlatform);
TeamRegistry.register(1205156694451317, Teams.PerformanceAndScalability);
TeamRegistry.register(1209334918520525, Teams.PermissionsAndRoleControls);
TeamRegistry.register(1207233889608592, Teams.PlatformInsights);
TeamRegistry.register(1212780187829204, Teams.PlatformReliability);
TeamRegistry.register(1205156694451334, Teams.ProductFrameworkVelocity);
TeamRegistry.register(1213970367453979, Teams.ProductInfrastructure);
TeamRegistry.register(1209335449303424, Teams.ProjectExecution);
TeamRegistry.register(1208094334359485, Teams.ProjectPlanning);
TeamRegistry.register(1208813380039900, Teams.QuerySystemAndAccessControl);
TeamRegistry.register(1211712201462115, Teams.RedTeam);
TeamRegistry.register(1212698447685235, Teams.ReferenceAnything);
TeamRegistry.register(1207891918931448, Teams.ReportingConnections);
TeamRegistry.register(1212686628515551, Teams.ReportingFoundations);
TeamRegistry.register(1201938783125053, Teams.ResourceManagement);
TeamRegistry.register(1205156694451333, Teams.RiskAndCompliance);
TeamRegistry.register(1207499851450256, Teams.RulesExperience);
TeamRegistry.register(1208094334359484, Teams.RulesPlatform);
TeamRegistry.register(1211028188011209, Teams.RulesPower);
TeamRegistry.register(1212780187829202, Teams.SecurityArchitecture);
TeamRegistry.register(1212780187829203, Teams.SecurityDevelopment);
TeamRegistry.register(1212780187829206, Teams.ServicesIntegrations);
TeamRegistry.register(1209346461345181, Teams.SiteReliabilityEngineering);
TeamRegistry.register(1212780187829201, Teams.Src);
TeamRegistry.register(1209334918520528, Teams.StorageReliabilityAndScalability);
TeamRegistry.register(1211712201462114, Teams.ThreatResponse);
TeamRegistry.register(1212780187829208, Teams.TicketingAndWorkOrchestration);
TeamRegistry.register(1205800366225427, Teams.TimeAndMoney);
TeamRegistry.register(1201938783126236, Teams.TrackAnything);
TeamRegistry.register(1201938783114873, Teams.ValueDiscovery);
TeamRegistry.register(1208094334359486, Teams.WorkflowDelivery);
