import type { ProductFeature, Team } from "tools/entities/code/typescript/entities";
import { ProductFeatureRegistry, TeamRegistry } from "tools/entities/code/typescript/entities";
import type { AsanaGid } from "tools/entities/code/typescript/types";
function createProductFeatureWithGetters(data: Omit<ProductFeature, "team">): ProductFeature {
    const instance = data as ProductFeature;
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
                gid: this.gid,
                id: this.id,
                isPlaceholder: this.isPlaceholder,
                name: this.name,
                teamId: this.teamId,
            };
        },
        enumerable: false,
        configurable: true,
    });
    return instance;
}
export type ProductFeaturesType = {
    readonly AccessRequests: ProductFeature;
    readonly Accessibility: ProductFeature;
    readonly AccountSettingsDialog: ProductFeature;
    readonly AdminAnnouncements: ProductFeature;
    readonly AdminAppManagement: ProductFeature;
    readonly AdminConsoleAppsSlashAam: ProductFeature;
    readonly AdminConsoleBilling: ProductFeature;
    readonly AdminConsoleCompanyProfile: ProductFeature;
    readonly AdminConsoleComplianceControls: ProductFeature;
    readonly AdminConsoleDivisionUserControls: ProductFeature;
    readonly AdminConsoleInsights: ProductFeature;
    readonly AdminConsoleMemberInviteControlsSlashPermissions: ProductFeature;
    readonly AdminConsoleMembers: ProductFeature;
    readonly AdminConsoleProjectSettings: ProductFeature;
    readonly AdminConsoleSecurity: ProductFeature;
    readonly AdminConsoleSettings: ProductFeature;
    readonly AdminConsoleSharingAndPermissionsSettings: ProductFeature;
    readonly AdminConsoleSlashItOther: ProductFeature;
    readonly AdminConsoleTeams: ProductFeature;
    readonly AdminsAndSuperAdmins: ProductFeature;
    readonly AiTeammates: ProductFeature;
    readonly AiWorkflows: ProductFeature;
    readonly AmbassadorProgram: ProductFeature;
    readonly ApiProxy: ProductFeature;
    readonly AppComponents: ProductFeature;
    readonly AppGallery: ProductFeature;
    readonly AppPublishing: ProductFeature;
    readonly AppreciationsAppreciationsStickers: ProductFeature;
    readonly Approvals: ProductFeature;
    readonly ApprovedWorkspaces: ProductFeature;
    readonly Archiving: ProductFeature;
    readonly AsanaDotComHelpCenter: ProductFeature;
    readonly AsanaDotComWebsiteDashIssues: ProductFeature;
    readonly AsanaDotComWebsiteDashSignDashUpIssues: ProductFeature;
    readonly AttachmentExport: ProductFeature;
    readonly Attachments: ProductFeature;
    readonly AttachmentsAntivirus: ProductFeature;
    readonly AuditLogs: ProductFeature;
    readonly AuthenticatedMembers: ProductFeature;
    readonly Authentication: ProductFeature;
    readonly AuthenticationAdminControls: ProductFeature;
    readonly Autojoin: ProductFeature;
    readonly AutojoinControlsAutomaticallyJoiningUsers: ProductFeature;
    readonly AutomationPermissionUnification: ProductFeature;
    readonly AutomationSlashRules: ProductFeature;
    readonly AutomationsSlashRulesCreateAndEditUi: ProductFeature;
    readonly Backlinks: ProductFeature;
    readonly BillingEmails: ProductFeature;
    readonly BillingSlashLicensing: ProductFeature;
    readonly BillingStateValidator: ProductFeature;
    readonly Billingoverage: ProductFeature;
    readonly Boards: ProductFeature;
    readonly Brief: ProductFeature;
    readonly BulkActions: ProductFeature;
    readonly C2FaSlashMfa: ProductFeature;
    readonly C3PAttachments: ProductFeature;
    readonly Calendar: ProductFeature;
    readonly CelebrationsAndDelight: ProductFeature;
    readonly CollectiveJobsSlashDataModelMigrationsFramework: ProductFeature;
    readonly ColumnFunctions: ProductFeature;
    readonly CommentDraft: ProductFeature;
    readonly Comments: ProductFeature;
    readonly CommercialToGovMigration: ProductFeature;
    readonly CostCenter: ProductFeature;
    readonly CrossRegionShardMigration: ProductFeature;
    readonly CsvExporter: ProductFeature;
    readonly CsvProjectImporter: ProductFeature;
    readonly CsvUserImporter: ProductFeature;
    readonly CustomBranding: ProductFeature;
    readonly CustomFieldsDashCreateNewSlashEdit: ProductFeature;
    readonly CustomFieldsDashListViewSlashTaskPane: ProductFeature;
    readonly CustomFieldsDashPermissions: ProductFeature;
    readonly CustomFieldsDashReferenceField: ProductFeature;
    readonly CustomFieldsDashTimer: ProductFeature;
    readonly CustomFieldsOnUsers: ProductFeature;
    readonly CustomIdShortcuts: ProductFeature;
    readonly CustomOnboarding: ProductFeature;
    readonly CustomTypes: ProductFeature;
    readonly CustomerSandboxes: ProductFeature;
    readonly CustomizeMenu: ProductFeature;
    readonly Dashboards: ProductFeature;
    readonly DataResidency: ProductFeature;
    readonly DataRetentionPolicy: ProductFeature;
    readonly Databases: ProductFeature;
    readonly DatePicker: ProductFeature;
    readonly Deletions: ProductFeature;
    readonly DepartmentCreditAllocations: ProductFeature;
    readonly Dependencies: ProductFeature;
    readonly Desktop: ProductFeature;
    readonly DeveloperConsoleApps: ProductFeature;
    readonly DeveloperConsolePats: ProductFeature;
    readonly DeveloperConsoleRoot: ProductFeature;
    readonly DeveloperDocumentation: ProductFeature;
    readonly DisplaySettings: ProductFeature;
    readonly DivisionsAndDivisionAdmins: ProductFeature;
    readonly DivisionsInPaidOrg: ProductFeature;
    readonly DomainDeletion: ProductFeature;
    readonly DomainExport: ProductFeature;
    readonly DomainState: ProductFeature;
    readonly DomainUserControls: ProductFeature;
    readonly DomainUserState: ProductFeature;
    readonly DomainuserLastActivityTime: ProductFeature;
    readonly Duplication: ProductFeature;
    readonly EmailDomainsAndCompatibility: ProductFeature;
    readonly Emails: ProductFeature;
    readonly ErrorPages429451500503: ProductFeature;
    readonly ExamplesViewer: ProductFeature;
    readonly ExportApi: ProductFeature;
    readonly ExportDomainUsersToCsv: ProductFeature;
    readonly ExportTeamToCsv: ProductFeature;
    readonly FIXME_FeatureOwnedBy_AccountManagement: ProductFeature;
    readonly FIXME_FeatureOwnedBy_AdminEmpowerment: ProductFeature;
    readonly FIXME_FeatureOwnedBy_AdminFoundations: ProductFeature;
    readonly FIXME_FeatureOwnedBy_AgentOrchestration: ProductFeature;
    readonly FIXME_FeatureOwnedBy_AiActivation: ProductFeature;
    readonly FIXME_FeatureOwnedBy_AiChat: ProductFeature;
    readonly FIXME_FeatureOwnedBy_AiDeveloperExperience: ProductFeature;
    readonly FIXME_FeatureOwnedBy_AiPlanning: ProductFeature;
    readonly FIXME_FeatureOwnedBy_AiRetrieval: ProductFeature;
    readonly FIXME_FeatureOwnedBy_AiTeammatesExperience: ProductFeature;
    readonly FIXME_FeatureOwnedBy_AiTeammatesPlatform: ProductFeature;
    readonly FIXME_FeatureOwnedBy_Api: ProductFeature;
    readonly FIXME_FeatureOwnedBy_Authorization: ProductFeature;
    readonly FIXME_FeatureOwnedBy_BackendFrameworks: ProductFeature;
    readonly FIXME_FeatureOwnedBy_CICD: ProductFeature;
    readonly FIXME_FeatureOwnedBy_CellInfrastructure: ProductFeature;
    readonly FIXME_FeatureOwnedBy_CentralizedPermissionsAndRoles: ProductFeature;
    readonly FIXME_FeatureOwnedBy_CollaborativeActions: ProductFeature;
    readonly FIXME_FeatureOwnedBy_CommandCenterAndGoals: ProductFeature;
    readonly FIXME_FeatureOwnedBy_CommunicationsExperience: ProductFeature;
    readonly FIXME_FeatureOwnedBy_CommunicationsIntegrations: ProductFeature;
    readonly FIXME_FeatureOwnedBy_ComputeEnvironment: ProductFeature;
    readonly FIXME_FeatureOwnedBy_ContextualDataImportingAndReporting: ProductFeature;
    readonly FIXME_FeatureOwnedBy_ConversionAndRetention: ProductFeature;
    readonly FIXME_FeatureOwnedBy_Coordinate3: ProductFeature;
    readonly FIXME_FeatureOwnedBy_CoreScienceAndInsightsData: ProductFeature;
    readonly FIXME_FeatureOwnedBy_CoreStorageInfrastructure: ProductFeature;
    readonly FIXME_FeatureOwnedBy_CorporateSecurity: ProductFeature;
    readonly FIXME_FeatureOwnedBy_DataGovernance: ProductFeature;
    readonly FIXME_FeatureOwnedBy_DataInfrastructureServicesAndTooling: ProductFeature;
    readonly FIXME_FeatureOwnedBy_DataPlatformInfrastructure: ProductFeature;
    readonly FIXME_FeatureOwnedBy_DefinitionAndCycleManagement: ProductFeature;
    readonly FIXME_FeatureOwnedBy_DependenciesAndPortfolios: ProductFeature;
    readonly FIXME_FeatureOwnedBy_DesignSystems: ProductFeature;
    readonly FIXME_FeatureOwnedBy_Desktop: ProductFeature;
    readonly FIXME_FeatureOwnedBy_DetectionEngineering: ProductFeature;
    readonly FIXME_FeatureOwnedBy_DeveloperEcosystemPlusIde: ProductFeature;
    readonly FIXME_FeatureOwnedBy_DeveloperInfrastructure: ProductFeature;
    readonly FIXME_FeatureOwnedBy_DeveloperTooling: ProductFeature;
    readonly FIXME_FeatureOwnedBy_DomainDeployment: ProductFeature;
    readonly FIXME_FeatureOwnedBy_EnterpriseInfrastructure: ProductFeature;
    readonly FIXME_FeatureOwnedBy_ExecutiveDashboards: ProductFeature;
    readonly FIXME_FeatureOwnedBy_Fibers: ProductFeature;
    readonly FIXME_FeatureOwnedBy_FirstExperience: ProductFeature;
    readonly FIXME_FeatureOwnedBy_Goals: ProductFeature;
    readonly FIXME_FeatureOwnedBy_InitiativeTracking: ProductFeature;
    readonly FIXME_FeatureOwnedBy_IntegrationsPlatform: ProductFeature;
    readonly FIXME_FeatureOwnedBy_Licensing: ProductFeature;
    readonly FIXME_FeatureOwnedBy_LlmFoundations: ProductFeature;
    readonly FIXME_FeatureOwnedBy_LoggingAndExperiments: ProductFeature;
    readonly FIXME_FeatureOwnedBy_LunaDb: ProductFeature;
    readonly FIXME_FeatureOwnedBy_LunaServer: ProductFeature;
    readonly FIXME_FeatureOwnedBy_MobileBaltic: ProductFeature;
    readonly FIXME_FeatureOwnedBy_MobileFoundations: ProductFeature;
    readonly FIXME_FeatureOwnedBy_MobileTatra: ProductFeature;
    readonly FIXME_FeatureOwnedBy_NoTeamOrIndividualAor: ProductFeature;
    readonly FIXME_FeatureOwnedBy_P3Efforts: ProductFeature;
    readonly FIXME_FeatureOwnedBy_P3Services: ProductFeature;
    readonly FIXME_FeatureOwnedBy_Partners: ProductFeature;
    readonly FIXME_FeatureOwnedBy_PaymentPlatform: ProductFeature;
    readonly FIXME_FeatureOwnedBy_PerformanceAndScalability: ProductFeature;
    readonly FIXME_FeatureOwnedBy_PermissionsAndRoleControls: ProductFeature;
    readonly FIXME_FeatureOwnedBy_PlatformInsights: ProductFeature;
    readonly FIXME_FeatureOwnedBy_PlatformReliability: ProductFeature;
    readonly FIXME_FeatureOwnedBy_ProductFrameworkVelocity: ProductFeature;
    readonly FIXME_FeatureOwnedBy_ProductInfrastructure: ProductFeature;
    readonly FIXME_FeatureOwnedBy_ProjectExecution: ProductFeature;
    readonly FIXME_FeatureOwnedBy_ProjectPlanning: ProductFeature;
    readonly FIXME_FeatureOwnedBy_QuerySystemAndAccessControl: ProductFeature;
    readonly FIXME_FeatureOwnedBy_RedTeam: ProductFeature;
    readonly FIXME_FeatureOwnedBy_ReferenceAnything: ProductFeature;
    readonly FIXME_FeatureOwnedBy_ReportingConnections: ProductFeature;
    readonly FIXME_FeatureOwnedBy_ReportingFoundations: ProductFeature;
    readonly FIXME_FeatureOwnedBy_ResourceManagement: ProductFeature;
    readonly FIXME_FeatureOwnedBy_RiskAndCompliance: ProductFeature;
    readonly FIXME_FeatureOwnedBy_RulesExperience: ProductFeature;
    readonly FIXME_FeatureOwnedBy_RulesPlatform: ProductFeature;
    readonly FIXME_FeatureOwnedBy_RulesPower: ProductFeature;
    readonly FIXME_FeatureOwnedBy_SecurityArchitecture: ProductFeature;
    readonly FIXME_FeatureOwnedBy_SecurityDevelopment: ProductFeature;
    readonly FIXME_FeatureOwnedBy_ServicesIntegrations: ProductFeature;
    readonly FIXME_FeatureOwnedBy_SiteReliabilityEngineering: ProductFeature;
    readonly FIXME_FeatureOwnedBy_Src: ProductFeature;
    readonly FIXME_FeatureOwnedBy_StorageReliabilityAndScalability: ProductFeature;
    readonly FIXME_FeatureOwnedBy_ThreatResponse: ProductFeature;
    readonly FIXME_FeatureOwnedBy_TicketingAndWorkOrchestration: ProductFeature;
    readonly FIXME_FeatureOwnedBy_TimeAndMoney: ProductFeature;
    readonly FIXME_FeatureOwnedBy_TrackAnything: ProductFeature;
    readonly FIXME_FeatureOwnedBy_ValueDiscovery: ProductFeature;
    readonly FIXME_FeatureOwnedBy_WorkflowDelivery: ProductFeature;
    readonly FIXME_NoFeature: ProductFeature;
    readonly FeatureFlags: ProductFeature;
    readonly FormsCreationSlashEdit: ProductFeature;
    readonly FormsSubmission: ProductFeature;
    readonly Gantt: ProductFeature;
    readonly GoalsAi: ProductFeature;
    readonly GoalsCompanyListView: ProductFeature;
    readonly GoalsCreation: ProductFeature;
    readonly GoalsEditing: ProductFeature;
    readonly GoalsGrid: ProductFeature;
    readonly GoalsHeader: ProductFeature;
    readonly GoalsMapSlashVisualization: ProductFeature;
    readonly GoalsTeamAndPersonalListView: ProductFeature;
    readonly GoalsViewing: ProductFeature;
    readonly GoogleSso: ProductFeature;
    readonly GrantPortfolioMembersProjectAccess: ProductFeature;
    readonly Guests: ProductFeature;
    readonly Hipaa: ProductFeature;
    readonly HipaaEng: ProductFeature;
    readonly Home: ProductFeature;
    readonly Hovercard: ProductFeature;
    readonly InboxSlashNotifications: ProductFeature;
    readonly IntegrationAdobeCreativeCloud: ProductFeature;
    readonly IntegrationBoxRules: ProductFeature;
    readonly IntegrationBynder: ProductFeature;
    readonly IntegrationChatgpt: ProductFeature;
    readonly IntegrationChromeExtension: ProductFeature;
    readonly IntegrationClaude: ProductFeature;
    readonly IntegrationConfluence: ProductFeature;
    readonly IntegrationDocusign: ProductFeature;
    readonly IntegrationDropboxRules: ProductFeature;
    readonly IntegrationFbWorkplace: ProductFeature;
    readonly IntegrationFigma: ProductFeature;
    readonly IntegrationFreshdesk: ProductFeature;
    readonly IntegrationGithubRulesPlusAppComponent: ProductFeature;
    readonly IntegrationGmailRules: ProductFeature;
    readonly IntegrationGmailSyncAndWorkspaceAddOn: ProductFeature;
    readonly IntegrationGoogleCalendarRulesPlusAppComponent: ProductFeature;
    readonly IntegrationGoogleChat: ProductFeature;
    readonly IntegrationGoogleDrive: ProductFeature;
    readonly IntegrationGoogleSheetsSlashMicrosoftExcelSync: ProductFeature;
    readonly IntegrationHubspotRules: ProductFeature;
    readonly IntegrationIntercom: ProductFeature;
    readonly IntegrationJiraCloudRulesPlusSync: ProductFeature;
    readonly IntegrationJiraDataCenterRulesPlusAppComponent: ProductFeature;
    readonly IntegrationMailchimp: ProductFeature;
    readonly IntegrationMicrosoftEntra: ProductFeature;
    readonly IntegrationMicrosoftIntune: ProductFeature;
    readonly IntegrationMicrosoftTeams: ProductFeature;
    readonly IntegrationNotion: ProductFeature;
    readonly IntegrationOnedriveAttachments: ProductFeature;
    readonly IntegrationOnedriveRules: ProductFeature;
    readonly IntegrationOutlookAddDashIn: ProductFeature;
    readonly IntegrationOutlookCalendarRulesPlusSync: ProductFeature;
    readonly IntegrationOutlookEmailRules: ProductFeature;
    readonly IntegrationPagerduty: ProductFeature;
    readonly IntegrationPowerBiDataConnector: ProductFeature;
    readonly IntegrationProjectNotifications: ProductFeature;
    readonly IntegrationReportingApi: ProductFeature;
    readonly IntegrationSalesforceConnectorPlusSalesforceForGoals: ProductFeature;
    readonly IntegrationSalesforceRulesPlusSync: ProductFeature;
    readonly IntegrationServicenow: ProductFeature;
    readonly IntegrationSlack: ProductFeature;
    readonly IntegrationSplunk: ProductFeature;
    readonly IntegrationTableauWebDataConnector: ProductFeature;
    readonly IntegrationTwilio: ProductFeature;
    readonly IntegrationVimeo: ProductFeature;
    readonly IntegrationZendeskRulesPlusExtension: ProductFeature;
    readonly IntegrationZoomExtensionPlusRules: ProductFeature;
    readonly InternationalizationI18N: ProductFeature;
    readonly InvitationsSlashInvites: ProductFeature;
    readonly IpAllowlisting: ProductFeature;
    readonly JoinTeamRequestEmails: ProductFeature;
    readonly LearningHub: ProductFeature;
    readonly LicenseAssignment: ProductFeature;
    readonly LicenseManagement: ProductFeature;
    readonly LicenseRequest: ProductFeature;
    readonly LimitedAccessMembers: ProductFeature;
    readonly LlmSlashAiFeaturesVocSlashProdoppOnly: ProductFeature;
    readonly Login: ProductFeature;
    readonly Lunadb: ProductFeature;
    readonly LunadbScvTesting: ProductFeature;
    readonly MachineLearningAdminControls: ProductFeature;
    readonly McpServer: ProductFeature;
    readonly MemberCountDenormalizations: ProductFeature;
    readonly MessagingSlashMessages: ProductFeature;
    readonly Milestones: ProductFeature;
    readonly MobileAndroid: ProductFeature;
    readonly MobileDashAccountAndOtherBugs: ProductFeature;
    readonly MobileGoalsMyTasksPortfolioTaskDetailsProjects: ProductFeature;
    readonly MobileInbox: ProductFeature;
    readonly MobileIos: ProductFeature;
    readonly MobileNux: ProductFeature;
    readonly MultiDashOrgDeploymentMod: ProductFeature;
    readonly MultiDashSelectTaskToolbar: ProductFeature;
    readonly MultiFactorAuthentication: ProductFeature;
    readonly MultihomingPermission: ProductFeature;
    readonly MyTasks: ProductFeature;
    readonly MyTasksDashSubtasks: ProductFeature;
    readonly NeedsYourAttentionHomeWidget: ProductFeature;
    readonly NewUserDashboard: ProductFeature;
    readonly Notes: ProductFeature;
    readonly Notifications: ProductFeature;
    readonly NuxSlashNewUserExperienceSlashOnboardingFlow: ProductFeature;
    readonly ObjectsCloner: ProductFeature;
    readonly Okta: ProductFeature;
    readonly OtherVocOnly: ProductFeature;
    readonly Otto: ProductFeature;
    readonly OutOfOfficeSlashOoo: ProductFeature;
    readonly P3Agencies: ProductFeature;
    readonly P3Dev: ProductFeature;
    readonly P3It: ProductFeature;
    readonly PageLoad: ProductFeature;
    readonly PartyLicenseDenormalizations: ProductFeature;
    readonly PartyLicenseSync: ProductFeature;
    readonly PauseMember: ProductFeature;
    readonly PdfExport: ProductFeature;
    readonly Performance: ProductFeature;
    readonly Phoenix: ProductFeature;
    readonly PlatformSlashApi: ProductFeature;
    readonly PortfolioIndexPage: ProductFeature;
    readonly PortfolioListTab: ProductFeature;
    readonly PortfolioNotifications: ProductFeature;
    readonly PortfolioProgressTab: ProductFeature;
    readonly PortfolioRightPane: ProductFeature;
    readonly PortfolioRules: ProductFeature;
    readonly PortfolioSals: ProductFeature;
    readonly PortfolioStartStates: ProductFeature;
    readonly PortfolioTimelineTab: ProductFeature;
    readonly PremiumFeatureFramework: ProductFeature;
    readonly PriceUp: ProductFeature;
    readonly PrintAndShare: ProductFeature;
    readonly ProductLimits: ProductFeature;
    readonly ProfilePhotos: ProductFeature;
    readonly ProjectBrief: ProductFeature;
    readonly ProjectBudgets: ProductFeature;
    readonly ProjectCreationDialog: ProductFeature;
    readonly ProjectDirectory: ProductFeature;
    readonly ProjectHeader: ProductFeature;
    readonly ProjectListView: ProductFeature;
    readonly ProjectMembership: ProductFeature;
    readonly ProjectOverview: ProductFeature;
    readonly ProjectPermissions: ProductFeature;
    readonly ProjectPortfolioInheritance: ProductFeature;
    readonly ProjectTemplates: ProductFeature;
    readonly ProjectsDashOtherFeatures: ProductFeature;
    readonly ProminentJoinBanner: ProductFeature;
    readonly PromptToProject: ProductFeature;
    readonly Proofing: ProductFeature;
    readonly PushSender: ProductFeature;
    readonly QuickAddSlashPopoutDashMessagesInclPublished: ProductFeature;
    readonly QuickAddSlashPopoutDashOuterLayout: ProductFeature;
    readonly QuickAddSlashPopoutDashTaskDrafts: ProductFeature;
    readonly RagPlatform: ProductFeature;
    readonly Rbac: ProductFeature;
    readonly ReadDashOnlyLinksSlashLoggedOutViews: ProductFeature;
    readonly RecommendedEdits: ProductFeature;
    readonly RecordsAndDatabases: ProductFeature;
    readonly RemoteJobFramework: ProductFeature;
    readonly RemoteJobInfra: ProductFeature;
    readonly Reporting: ProductFeature;
    readonly RolesAndPermissionsAuthorization: ProductFeature;
    readonly Saml: ProductFeature;
    readonly SavedViews: ProductFeature;
    readonly Scheduling: ProductFeature;
    readonly ScimUserProvisioning: ProductFeature;
    readonly ScriptActions: ProductFeature;
    readonly Scvtesting: ProductFeature;
    readonly SdksClientLibraries: ProductFeature;
    readonly Search: ProductFeature;
    readonly SearchNavUi: ProductFeature;
    readonly Sections: ProductFeature;
    readonly SecuritySlashPrivacy: ProductFeature;
    readonly SelfDashServeTrials: ProductFeature;
    readonly ServiceBoundariesOncallRotation: ProductFeature;
    readonly ShareModal: ProductFeature;
    readonly SharedWithOrg: ProductFeature;
    readonly SidebarSlashTopbar: ProductFeature;
    readonly SignupAndRegistration: ProductFeature;
    readonly SmartCharts: ProductFeature;
    readonly SmartChat: ProductFeature;
    readonly SmartDigests: ProductFeature;
    readonly SmartEditor: ProductFeature;
    readonly SmartFields: ProductFeature;
    readonly SmartImport: ProductFeature;
    readonly SmartStatus: ProductFeature;
    readonly SmartSummary: ProductFeature;
    readonly SolDesignSystemComponents: ProductFeature;
    readonly SortsAndFilters: ProductFeature;
    readonly Sspm: ProductFeature;
    readonly StarredSlashFavorites: ProductFeature;
    readonly StatusUpdateTemplates: ProductFeature;
    readonly StatusUpdates: ProductFeature;
    readonly StoryFeed: ProductFeature;
    readonly SyncBillingDataRemoteJob: ProductFeature;
    readonly Tags: ProductFeature;
    readonly TaskLoadingInPots: ProductFeature;
    readonly TaskPaneDashAssigneeProjects: ProductFeature;
    readonly TaskPaneDashAttachments: ProductFeature;
    readonly TaskPaneDashComments: ProductFeature;
    readonly TaskPaneDashCustomFields: ProductFeature;
    readonly TaskPaneDashDueDate: ProductFeature;
    readonly TaskPaneDashOtherComponents: ProductFeature;
    readonly TaskPaneDashStoryFeed: ProductFeature;
    readonly TaskPaneDashSubtasks: ProductFeature;
    readonly TaskPaneDashTaskTemplates: ProductFeature;
    readonly TaskPaneDashTextEditor: ProductFeature;
    readonly TaskTemplates: ProductFeature;
    readonly TeamAdmins: ProductFeature;
    readonly TeamBrowser: ProductFeature;
    readonly TeamKnowledgeTabAndHovercards: ProductFeature;
    readonly TeamMembersGrid: ProductFeature;
    readonly TeamMembership: ProductFeature;
    readonly TeamPage: ProductFeature;
    readonly TeamSettingsAndTeamCreation: ProductFeature;
    readonly TeamSharing: ProductFeature;
    readonly TeamlessProjects: ProductFeature;
    readonly Templates: ProductFeature;
    readonly TextEditor: ProductFeature;
    readonly TextEditorToolbar: ProductFeature;
    readonly TimeTracking: ProductFeature;
    readonly Timeline: ProductFeature;
    readonly Timesheets: ProductFeature;
    readonly TimesheetsAndBudgetsSelfDashServe: ProductFeature;
    readonly Toasts: ProductFeature;
    readonly Trashing: ProductFeature;
    readonly TrialUp: ProductFeature;
    readonly UsageFramework: ProductFeature;
    readonly UserAndDomainSwitcher: ProductFeature;
    readonly UserDeDashIdentification: ProductFeature;
    readonly UserDeactivation: ProductFeature;
    readonly UserMerging: ProductFeature;
    readonly UserOrDomainSwitcher: ProductFeature;
    readonly UserPasswords: ProductFeature;
    readonly UserProfile: ProductFeature;
    readonly UserProfileColorblindMode: ProductFeature;
    readonly UserReactivation: ProductFeature;
    readonly VerifiedEmails: ProductFeature;
    readonly ViewOnly: ProductFeature;
    readonly WelcomeEmails: ProductFeature;
    readonly WorkAccessMode: ProductFeature;
    readonly WorkflowBuilder: ProductFeature;
    readonly WorkflowBundles: ProductFeature;
    readonly WorkloadSlashCapacityPlanningSlashResourceManagement: ProductFeature;
    readonly YearInReview: ProductFeature;
};
export const ProductFeatures: ProductFeaturesType = {
    AccessRequests: createProductFeatureWithGetters({
        description: "Access Requests",
        gid: 1203777250836750 as AsanaGid,
        id: 1203777250836750,
        isPlaceholder: false,
        name: "AccessRequests",
        teamId: 1201938783110766,
    }),
    Accessibility: createProductFeatureWithGetters({
        description: "Accessibility",
        gid: 1200545794674905 as AsanaGid,
        id: 1200545794674905,
        isPlaceholder: false,
        name: "Accessibility",
        teamId: 1205156694451322,
    }),
    AccountSettingsDialog: createProductFeatureWithGetters({
        description: "Account Settings Dialog",
        gid: 1200545794674948 as AsanaGid,
        id: 1200545794674948,
        isPlaceholder: false,
        name: "AccountSettingsDialog",
        teamId: 1201938783118137,
    }),
    AdminAnnouncements: createProductFeatureWithGetters({
        description: "Admin Announcements",
        gid: 1200962509757741 as AsanaGid,
        id: 1200962509757741,
        isPlaceholder: false,
        name: "AdminAnnouncements",
        teamId: 1201938783112795,
    }),
    AdminAppManagement: createProductFeatureWithGetters({
        description: "Admin App Management",
        gid: 1211809837567817 as AsanaGid,
        id: 1211809837567817,
        isPlaceholder: false,
        name: "AdminAppManagement",
        teamId: 1201938783120505,
    }),
    AdminConsoleAppsSlashAam: createProductFeatureWithGetters({
        description: "Admin console > Apps / AAM",
        gid: 1203273413927030 as AsanaGid,
        id: 1203273413927030,
        isPlaceholder: false,
        name: "AdminConsoleAppsSlashAam",
        teamId: 1201938783120505,
    }),
    AdminConsoleBilling: createProductFeatureWithGetters({
        description: "Admin console > Billing",
        gid: 1207338998745358 as AsanaGid,
        id: 1207338998745358,
        isPlaceholder: false,
        name: "AdminConsoleBilling",
        teamId: 1201938783115908,
    }),
    AdminConsoleCompanyProfile: createProductFeatureWithGetters({
        description: "Admin console > Company profile",
        gid: 1204276032079798 as AsanaGid,
        id: 1204276032079798,
        isPlaceholder: false,
        name: "AdminConsoleCompanyProfile",
        teamId: 1201938783112795,
    }),
    AdminConsoleComplianceControls: createProductFeatureWithGetters({
        description: "Admin console > Compliance Controls",
        gid: 1201987965640122 as AsanaGid,
        id: 1201987965640122,
        isPlaceholder: false,
        name: "AdminConsoleComplianceControls",
        teamId: 1206489634609658,
    }),
    AdminConsoleDivisionUserControls: createProductFeatureWithGetters({
        description: "Admin Console Division User Controls",
        gid: 1213706565127713 as AsanaGid,
        id: 1213706565127713,
        isPlaceholder: false,
        name: "AdminConsoleDivisionUserControls",
        teamId: 1201938783118137,
    }),
    AdminConsoleInsights: createProductFeatureWithGetters({
        description: "Admin console > Insights",
        gid: 1200545794674907 as AsanaGid,
        id: 1200545794674907,
        isPlaceholder: false,
        name: "AdminConsoleInsights",
        teamId: 1201938783116012,
    }),
    AdminConsoleMemberInviteControlsSlashPermissions: createProductFeatureWithGetters({
        description: "Admin console member invite controls / permissions ",
        gid: 1211800198541870 as AsanaGid,
        id: 1211800198541870,
        isPlaceholder: false,
        name: "AdminConsoleMemberInviteControlsSlashPermissions",
        teamId: 1209334918520525,
    }),
    AdminConsoleMembers: createProductFeatureWithGetters({
        description: "Admin console > Members",
        gid: 1200545794674908 as AsanaGid,
        id: 1200545794674908,
        isPlaceholder: false,
        name: "AdminConsoleMembers",
        teamId: 1201938783118137,
    }),
    AdminConsoleProjectSettings: createProductFeatureWithGetters({
        description: "Admin console > Project Settings",
        gid: 1207349559141229 as AsanaGid,
        id: 1207349559141229,
        isPlaceholder: false,
        name: "AdminConsoleProjectSettings",
        teamId: 1201938783110766,
    }),
    AdminConsoleSecurity: createProductFeatureWithGetters({
        description: "Admin console > Security",
        gid: 1209931849396858 as AsanaGid,
        id: 1209931849396858,
        isPlaceholder: false,
        name: "AdminConsoleSecurity",
        teamId: 1201938783118137,
    }),
    AdminConsoleSettings: createProductFeatureWithGetters({
        description: "Admin Console Settings",
        gid: 1213705592186660 as AsanaGid,
        id: 1213705592186660,
        isPlaceholder: false,
        name: "AdminConsoleSettings",
        teamId: 1201938783118137,
    }),
    AdminConsoleSharingAndPermissionsSettings: createProductFeatureWithGetters({
        description: "Admin console sharing and permissions settings",
        gid: 1211800054228695 as AsanaGid,
        id: 1211800054228695,
        isPlaceholder: false,
        name: "AdminConsoleSharingAndPermissionsSettings",
        teamId: 1209334918520525,
    }),
    AdminConsoleSlashItOther: createProductFeatureWithGetters({
        description: "Admin console / IT > Other",
        gid: 1200545794674909 as AsanaGid,
        id: 1200545794674909,
        isPlaceholder: false,
        name: "AdminConsoleSlashItOther",
        teamId: 1201938783118137,
    }),
    AdminConsoleTeams: createProductFeatureWithGetters({
        description: "Admin console > Teams",
        gid: 1201822361891578 as AsanaGid,
        id: 1201822361891578,
        isPlaceholder: false,
        name: "AdminConsoleTeams",
        teamId: 1201938783118137,
    }),
    AdminsAndSuperAdmins: createProductFeatureWithGetters({
        description: "Admins and Super Admins",
        gid: 1210337256260943 as AsanaGid,
        id: 1210337256260943,
        isPlaceholder: false,
        name: "AdminsAndSuperAdmins",
        teamId: 1201938783118137,
    }),
    AiTeammates: createProductFeatureWithGetters({
        description: "AI Teammates",
        gid: 1210712960482097 as AsanaGid,
        id: 1210712960482097,
        isPlaceholder: false,
        name: "AiTeammates",
        teamId: 1209334918520521,
    }),
    AiWorkflows: createProductFeatureWithGetters({
        description: "AI Workflows",
        gid: 1207499851450252 as AsanaGid,
        id: 1207499851450252,
        isPlaceholder: false,
        name: "AiWorkflows",
        teamId: 1207499851450256,
    }),
    AmbassadorProgram: createProductFeatureWithGetters({
        description: "Ambassador program",
        gid: 1209448951071474 as AsanaGid,
        id: 1209448951071474,
        isPlaceholder: false,
        name: "AmbassadorProgram",
        teamId: 1201938783116012,
    }),
    ApiProxy: createProductFeatureWithGetters({
        description: "API Proxy",
        gid: 1211809837567819 as AsanaGid,
        id: 1211809837567819,
        isPlaceholder: false,
        name: "ApiProxy",
        teamId: 1208683726234739,
    }),
    AppComponents: createProductFeatureWithGetters({
        description: "App Components",
        gid: 1207992118260815 as AsanaGid,
        id: 1207992118260815,
        isPlaceholder: false,
        name: "AppComponents",
        teamId: 1209334918520520,
    }),
    AppGallery: createProductFeatureWithGetters({
        description: "App Gallery",
        gid: 1211809837567821 as AsanaGid,
        id: 1211809837567821,
        isPlaceholder: false,
        name: "AppGallery",
        teamId: 1209334918520520,
    }),
    AppPublishing: createProductFeatureWithGetters({
        description: "App Publishing",
        gid: 1211809837567815 as AsanaGid,
        id: 1211809837567815,
        isPlaceholder: false,
        name: "AppPublishing",
        teamId: 1201938783120505,
    }),
    AppreciationsAppreciationsStickers: createProductFeatureWithGetters({
        description: "Appreciations (Appreciations Stickers)",
        gid: 1208345639382019 as AsanaGid,
        id: 1208345639382019,
        isPlaceholder: false,
        name: "AppreciationsAppreciationsStickers",
        teamId: 1201938783123707,
    }),
    Approvals: createProductFeatureWithGetters({
        description: "Approvals",
        gid: 1201230520339890 as AsanaGid,
        id: 1201230520339890,
        isPlaceholder: false,
        name: "Approvals",
        teamId: 1209335449303424,
    }),
    ApprovedWorkspaces: createProductFeatureWithGetters({
        description: "Approved Workspaces",
        gid: 1211307247979418 as AsanaGid,
        id: 1211307247979418,
        isPlaceholder: false,
        name: "ApprovedWorkspaces",
        teamId: 1201938783120200,
    }),
    Archiving: createProductFeatureWithGetters({
        description: "Archiving",
        gid: 1206491010879590 as AsanaGid,
        id: 1206491010879590,
        isPlaceholder: false,
        name: "Archiving",
        teamId: 1206489634609658,
    }),
    AsanaDotComHelpCenter: createProductFeatureWithGetters({
        description: "Asana.com Help Center",
        gid: 1208554985679632 as AsanaGid,
        id: 1208554985679632,
        isPlaceholder: false,
        name: "AsanaDotComHelpCenter",
    }),
    AsanaDotComWebsiteDashIssues: createProductFeatureWithGetters({
        description: "Asana.com Website - Issues",
        gid: 1200545794674910 as AsanaGid,
        id: 1200545794674910,
        isPlaceholder: false,
        name: "AsanaDotComWebsiteDashIssues",
    }),
    AsanaDotComWebsiteDashSignDashUpIssues: createProductFeatureWithGetters({
        description: "Asana.com Website - Sign-up issues",
        gid: 1200545794674911 as AsanaGid,
        id: 1200545794674911,
        isPlaceholder: false,
        name: "AsanaDotComWebsiteDashSignDashUpIssues",
    }),
    AttachmentExport: createProductFeatureWithGetters({
        description: "Attachment Export",
        gid: 1202844626108796 as AsanaGid,
        id: 1202844626108796,
        isPlaceholder: false,
        name: "AttachmentExport",
        teamId: 1209334918520520,
    }),
    Attachments: createProductFeatureWithGetters({
        description: "Attachments",
        gid: 1200545794674912 as AsanaGid,
        id: 1200545794674912,
        isPlaceholder: false,
        name: "Attachments",
        teamId: 1209334918520520,
    }),
    AttachmentsAntivirus: createProductFeatureWithGetters({
        description: "Attachments Antivirus",
        gid: 1211809837567823 as AsanaGid,
        id: 1211809837567823,
        isPlaceholder: false,
        name: "AttachmentsAntivirus",
        teamId: 1201938783112795,
    }),
    AuditLogs: createProductFeatureWithGetters({
        description: "Audit logs",
        gid: 1200545794674906 as AsanaGid,
        id: 1200545794674906,
        isPlaceholder: false,
        name: "AuditLogs",
        teamId: 1206489634609658,
    }),
    AuthenticatedMembers: createProductFeatureWithGetters({
        description: "Authenticated Members",
        gid: 1211307247979420 as AsanaGid,
        id: 1211307247979420,
        isPlaceholder: false,
        name: "AuthenticatedMembers",
    }),
    Authentication: createProductFeatureWithGetters({
        description: "Authentication",
        gid: 1211307262214317 as AsanaGid,
        id: 1211307262214317,
        isPlaceholder: false,
        name: "Authentication",
    }),
    AuthenticationAdminControls: createProductFeatureWithGetters({
        description: "Authentication Admin Controls",
        gid: 1211307247979417 as AsanaGid,
        id: 1211307247979417,
        isPlaceholder: false,
        name: "AuthenticationAdminControls",
    }),
    Autojoin: createProductFeatureWithGetters({
        description: "Autojoin",
        gid: 1213840804691058 as AsanaGid,
        id: 1213840804691058,
        isPlaceholder: false,
        name: "Autojoin",
        teamId: 1201938783120200,
    }),
    AutojoinControlsAutomaticallyJoiningUsers: createProductFeatureWithGetters({
        description: "Autojoin controls (Automatically joining users)",
        gid: 1211800094781457 as AsanaGid,
        id: 1211800094781457,
        isPlaceholder: false,
        name: "AutojoinControlsAutomaticallyJoiningUsers",
        teamId: 1209334918520525,
    }),
    AutomationPermissionUnification: createProductFeatureWithGetters({
        description: "Automation Permission Unification",
        gid: 1213730673042629 as AsanaGid,
        id: 1213730673042629,
        isPlaceholder: false,
        name: "AutomationPermissionUnification",
        teamId: 1201938783117087,
    }),
    AutomationSlashRules: createProductFeatureWithGetters({
        description: "Automation / Rules",
        gid: 1200545794674913 as AsanaGid,
        id: 1200545794674913,
        isPlaceholder: false,
        name: "AutomationSlashRules",
        teamId: 1211028188011209,
    }),
    AutomationsSlashRulesCreateAndEditUi: createProductFeatureWithGetters({
        description: "Automations / Rules (create & edit UI)",
        gid: 1213796602733963 as AsanaGid,
        id: 1213796602733963,
        isPlaceholder: false,
        name: "AutomationsSlashRulesCreateAndEditUi",
        teamId: 1207499851450256,
    }),
    Backlinks: createProductFeatureWithGetters({
        description: "Backlinks",
        gid: 1202983712617478 as AsanaGid,
        id: 1202983712617478,
        isPlaceholder: false,
        name: "Backlinks",
        teamId: 1201938783123707,
    }),
    BillingEmails: createProductFeatureWithGetters({
        description: "Billing Emails",
        gid: 1213706699946008 as AsanaGid,
        id: 1213706699946008,
        isPlaceholder: false,
        name: "BillingEmails",
        teamId: 1201938783116012,
    }),
    BillingSlashLicensing: createProductFeatureWithGetters({
        description: "Billing / Licensing",
        gid: 1200545794674939 as AsanaGid,
        id: 1200545794674939,
        isPlaceholder: false,
        name: "BillingSlashLicensing",
        teamId: 1201938783115984,
    }),
    BillingStateValidator: createProductFeatureWithGetters({
        description: "Billing State Validator",
        gid: 1213747321962014 as AsanaGid,
        id: 1213747321962014,
        isPlaceholder: false,
        name: "BillingStateValidator",
        teamId: 1201938783115908,
    }),
    Billingoverage: createProductFeatureWithGetters({
        description: "BillingOverage",
        gid: 1213729960162619 as AsanaGid,
        id: 1213729960162619,
        isPlaceholder: false,
        name: "Billingoverage",
        teamId: 1201938783115908,
    }),
    Boards: createProductFeatureWithGetters({
        description: "Boards",
        gid: 1200545794674914 as AsanaGid,
        id: 1200545794674914,
        isPlaceholder: false,
        name: "Boards",
        teamId: 1209335449303424,
    }),
    Brief: createProductFeatureWithGetters({
        description: "Brief",
        gid: 1200545794674915 as AsanaGid,
        id: 1200545794674915,
        isPlaceholder: false,
        name: "Brief",
        teamId: 1208094334359485,
    }),
    BulkActions: createProductFeatureWithGetters({
        description: "Bulk Actions",
        gid: 1206602256130144 as AsanaGid,
        id: 1206602256130144,
        isPlaceholder: false,
        name: "BulkActions",
        teamId: 1208094334359485,
    }),
    C2FaSlashMfa: createProductFeatureWithGetters({
        description: "2FA/MFA",
        gid: 1211307247979416 as AsanaGid,
        id: 1211307247979416,
        isPlaceholder: false,
        name: "C2FaSlashMfa",
        teamId: 1201938783120200,
    }),
    C3PAttachments: createProductFeatureWithGetters({
        description: "3P Attachments",
        gid: 1211809851192162 as AsanaGid,
        id: 1211809851192162,
        isPlaceholder: false,
        name: "C3PAttachments",
        teamId: 1209334918520520,
    }),
    Calendar: createProductFeatureWithGetters({
        description: "Calendar",
        gid: 1200545794674916 as AsanaGid,
        id: 1200545794674916,
        isPlaceholder: false,
        name: "Calendar",
        teamId: 1201938783125163,
    }),
    CelebrationsAndDelight: createProductFeatureWithGetters({
        description: "Celebrations and Delight",
        gid: 1205808344350737 as AsanaGid,
        id: 1205808344350737,
        isPlaceholder: false,
        name: "CelebrationsAndDelight",
        teamId: 1201938783112795,
    }),
    CollectiveJobsSlashDataModelMigrationsFramework: createProductFeatureWithGetters({
        description: "Collective Jobs / Data Model Migrations Framework",
        gid: 1213649872452466 as AsanaGid,
        id: 1213649872452466,
        isPlaceholder: false,
        name: "CollectiveJobsSlashDataModelMigrationsFramework",
        teamId: 1205156694451327,
    }),
    ColumnFunctions: createProductFeatureWithGetters({
        description: "Column Functions",
        gid: 1207791236350285 as AsanaGid,
        id: 1207791236350285,
        isPlaceholder: false,
        name: "ColumnFunctions",
        teamId: 1201938783126236,
    }),
    CommentDraft: createProductFeatureWithGetters({
        description: "Comment Draft",
        gid: 1203169905349086 as AsanaGid,
        id: 1203169905349086,
        isPlaceholder: false,
        name: "CommentDraft",
        teamId: 1208094334359485,
    }),
    Comments: createProductFeatureWithGetters({
        description: "Comments",
        gid: 1201632682683852 as AsanaGid,
        id: 1201632682683852,
        isPlaceholder: false,
        name: "Comments",
        teamId: 1201938783123707,
    }),
    CommercialToGovMigration: createProductFeatureWithGetters({
        description: "Commercial To Gov Migration",
        gid: 1213223576552564 as AsanaGid,
        id: 1213223576552564,
        isPlaceholder: false,
        name: "CommercialToGovMigration",
        teamId: 1201938783120200,
    }),
    CostCenter: createProductFeatureWithGetters({
        description: "Cost Center",
        gid: 1213749676096493 as AsanaGid,
        id: 1213749676096493,
        isPlaceholder: false,
        name: "CostCenter",
        teamId: 1201938783115908,
    }),
    CrossRegionShardMigration: createProductFeatureWithGetters({
        description: "Cross Region Shard Migration",
        gid: 1205155316846983 as AsanaGid,
        id: 1205155316846983,
        isPlaceholder: false,
        name: "CrossRegionShardMigration",
    }),
    CsvExporter: createProductFeatureWithGetters({
        description: "CSV Exporter",
        gid: 1200545794674918 as AsanaGid,
        id: 1200545794674918,
        isPlaceholder: false,
        name: "CsvExporter",
        teamId: 1207891918931448,
    }),
    CsvProjectImporter: createProductFeatureWithGetters({
        description: "CSV Project Importer",
        gid: 1200545794674917 as AsanaGid,
        id: 1200545794674917,
        isPlaceholder: false,
        name: "CsvProjectImporter",
        teamId: 1201938783112795,
    }),
    CsvUserImporter: createProductFeatureWithGetters({
        description: "CSV User importer",
        gid: 1208381542853239 as AsanaGid,
        id: 1208381542853239,
        isPlaceholder: false,
        name: "CsvUserImporter",
        teamId: 1201938783118137,
    }),
    CustomBranding: createProductFeatureWithGetters({
        description: "Custom Branding",
        gid: 1210210531188084 as AsanaGid,
        id: 1210210531188084,
        isPlaceholder: false,
        name: "CustomBranding",
        teamId: 1201938783112795,
    }),
    CustomFieldsDashCreateNewSlashEdit: createProductFeatureWithGetters({
        description: "Custom Fields - Create New/Edit ",
        gid: 1206314051150271 as AsanaGid,
        id: 1206314051150271,
        isPlaceholder: false,
        name: "CustomFieldsDashCreateNewSlashEdit",
        teamId: 1201938783126236,
    }),
    CustomFieldsDashListViewSlashTaskPane: createProductFeatureWithGetters({
        description: "Custom Fields - List View/Task Pane ",
        gid: 1200545794674919 as AsanaGid,
        id: 1200545794674919,
        isPlaceholder: false,
        name: "CustomFieldsDashListViewSlashTaskPane",
        teamId: 1201938783126236,
    }),
    CustomFieldsDashPermissions: createProductFeatureWithGetters({
        description: "Custom Fields - Permissions",
        gid: 1206888854584004 as AsanaGid,
        id: 1206888854584004,
        isPlaceholder: false,
        name: "CustomFieldsDashPermissions",
        teamId: 1201938783117087,
    }),
    CustomFieldsDashReferenceField: createProductFeatureWithGetters({
        description: "Custom Fields - Reference Field",
        gid: 1213561063886156 as AsanaGid,
        id: 1213561063886156,
        isPlaceholder: false,
        name: "CustomFieldsDashReferenceField",
        teamId: 1212698447685235,
    }),
    CustomFieldsDashTimer: createProductFeatureWithGetters({
        description: "Custom Fields - Timer",
        gid: 1208951148852859 as AsanaGid,
        id: 1208951148852859,
        isPlaceholder: false,
        name: "CustomFieldsDashTimer",
        teamId: 1201938783126236,
    }),
    CustomFieldsOnUsers: createProductFeatureWithGetters({
        description: "Custom Fields on Users",
        gid: 1213003209026048 as AsanaGid,
        id: 1213003209026048,
        isPlaceholder: false,
        name: "CustomFieldsOnUsers",
        teamId: 1201938783125053,
    }),
    CustomIdShortcuts: createProductFeatureWithGetters({
        description: "Custom ID Shortcuts",
        gid: 1207161334397479 as AsanaGid,
        id: 1207161334397479,
        isPlaceholder: false,
        name: "CustomIdShortcuts",
        teamId: 1201938783126236,
    }),
    CustomOnboarding: createProductFeatureWithGetters({
        description: "Custom Onboarding",
        gid: 1206395906850275 as AsanaGid,
        id: 1206395906850275,
        isPlaceholder: false,
        name: "CustomOnboarding",
        teamId: 1201938783112795,
    }),
    CustomTypes: createProductFeatureWithGetters({
        description: "Custom Types",
        gid: 1209732821585198 as AsanaGid,
        id: 1209732821585198,
        isPlaceholder: false,
        name: "CustomTypes",
        teamId: 1201938783126236,
    }),
    CustomerSandboxes: createProductFeatureWithGetters({
        description: "Customer Sandboxes",
        gid: 1211307262214319 as AsanaGid,
        id: 1211307262214319,
        isPlaceholder: false,
        name: "CustomerSandboxes",
        teamId: 1201938783120200,
    }),
    CustomizeMenu: createProductFeatureWithGetters({
        description: "Customize Menu",
        gid: 1202723255651052 as AsanaGid,
        id: 1202723255651052,
        isPlaceholder: false,
        name: "CustomizeMenu",
        teamId: 1207499851450256,
    }),
    Dashboards: createProductFeatureWithGetters({
        description: "Dashboards",
        gid: 1200545794674920 as AsanaGid,
        id: 1200545794674920,
        isPlaceholder: false,
        name: "Dashboards",
        teamId: 1212686628515551,
    }),
    DataResidency: createProductFeatureWithGetters({
        description: "Data Residency",
        gid: 1206154016511580 as AsanaGid,
        id: 1206154016511580,
        isPlaceholder: false,
        name: "DataResidency",
        teamId: 1205156694451324,
    }),
    DataRetentionPolicy: createProductFeatureWithGetters({
        description: "Data Retention Policy",
        gid: 1213803241805264 as AsanaGid,
        id: 1213803241805264,
        isPlaceholder: false,
        name: "DataRetentionPolicy",
        teamId: 1206489634609658,
    }),
    Databases: createProductFeatureWithGetters({
        description: "Databases",
        gid: 1213020000297415 as AsanaGid,
        id: 1213020000297415,
        isPlaceholder: false,
        name: "Databases",
    }),
    DatePicker: createProductFeatureWithGetters({
        description: "Date Picker",
        gid: 1200545794674921 as AsanaGid,
        id: 1200545794674921,
        isPlaceholder: false,
        name: "DatePicker",
        teamId: 1205156694451322,
    }),
    Deletions: createProductFeatureWithGetters({
        description: "Deletions",
        gid: 1200545794674922 as AsanaGid,
        id: 1200545794674922,
        isPlaceholder: false,
        name: "Deletions",
        teamId: 1206489634609658,
    }),
    DepartmentCreditAllocations: createProductFeatureWithGetters({
        description: "Department Credit Allocations",
        gid: 1214021417664312 as AsanaGid,
        id: 1214021417664312,
        isPlaceholder: false,
        name: "DepartmentCreditAllocations",
        teamId: 1201938783115993,
    }),
    Dependencies: createProductFeatureWithGetters({
        description: "Dependencies",
        gid: 1200545794674923 as AsanaGid,
        id: 1200545794674923,
        isPlaceholder: false,
        name: "Dependencies",
        teamId: 1201938783125163,
    }),
    Desktop: createProductFeatureWithGetters({
        description: "Desktop",
        gid: 1200545794674924 as AsanaGid,
        id: 1200545794674924,
        isPlaceholder: false,
        name: "Desktop",
        teamId: 1209334918520524,
    }),
    DeveloperConsoleApps: createProductFeatureWithGetters({
        description: "Developer Console > Apps",
        gid: 1205370503199108 as AsanaGid,
        id: 1205370503199108,
        isPlaceholder: false,
        name: "DeveloperConsoleApps",
        teamId: 1201938783120505,
    }),
    DeveloperConsolePats: createProductFeatureWithGetters({
        description: "Developer Console > PATs",
        gid: 1205380596308329 as AsanaGid,
        id: 1205380596308329,
        isPlaceholder: false,
        name: "DeveloperConsolePats",
        teamId: 1201938783120505,
    }),
    DeveloperConsoleRoot: createProductFeatureWithGetters({
        description: "Developer Console > Root",
        gid: 1211309663377255 as AsanaGid,
        id: 1211309663377255,
        isPlaceholder: false,
        name: "DeveloperConsoleRoot",
    }),
    DeveloperDocumentation: createProductFeatureWithGetters({
        description: "Developer documentation",
        gid: 1205370525436945 as AsanaGid,
        id: 1205370525436945,
        isPlaceholder: false,
        name: "DeveloperDocumentation",
        teamId: 1201938783120505,
    }),
    DisplaySettings: createProductFeatureWithGetters({
        description: "Display settings",
        gid: 1209732790521107 as AsanaGid,
        id: 1209732790521107,
        isPlaceholder: false,
        name: "DisplaySettings",
        teamId: 1205156694451322,
    }),
    DivisionsAndDivisionAdmins: createProductFeatureWithGetters({
        description: "Divisions and Division Admins",
        gid: 1211568339775736 as AsanaGid,
        id: 1211568339775736,
        isPlaceholder: false,
        name: "DivisionsAndDivisionAdmins",
        teamId: 1201938783115908,
    }),
    DivisionsInPaidOrg: createProductFeatureWithGetters({
        description: "Divisions in Paid Org",
        gid: 1213318522556597 as AsanaGid,
        id: 1213318522556597,
        isPlaceholder: false,
        name: "DivisionsInPaidOrg",
        teamId: 1201938783115908,
    }),
    DomainDeletion: createProductFeatureWithGetters({
        description: "Domain Deletion",
        gid: 1213793583625120 as AsanaGid,
        id: 1213793583625120,
        isPlaceholder: false,
        name: "DomainDeletion",
        teamId: 1206489634609658,
    }),
    DomainExport: createProductFeatureWithGetters({
        description: "Domain Export",
        gid: 1207184712839793 as AsanaGid,
        id: 1207184712839793,
        isPlaceholder: false,
        name: "DomainExport",
        teamId: 1206489634609658,
    }),
    DomainState: createProductFeatureWithGetters({
        description: "Domain State",
        gid: 1213827675885380 as AsanaGid,
        id: 1213827675885380,
        isPlaceholder: false,
        name: "DomainState",
        teamId: 1201938783120200,
    }),
    DomainUserControls: createProductFeatureWithGetters({
        description: "Domain User Controls",
        gid: 1213828057763393 as AsanaGid,
        id: 1213828057763393,
        isPlaceholder: false,
        name: "DomainUserControls",
        teamId: 1201938783118137,
    }),
    DomainUserState: createProductFeatureWithGetters({
        description: "Domain User State",
        gid: 1213825587194770 as AsanaGid,
        id: 1213825587194770,
        isPlaceholder: false,
        name: "DomainUserState",
        teamId: 1201938783120200,
    }),
    DomainuserLastActivityTime: createProductFeatureWithGetters({
        description: "DomainUser Last Activity Time",
        gid: 1205154589322409 as AsanaGid,
        id: 1205154589322409,
        isPlaceholder: false,
        name: "DomainuserLastActivityTime",
        teamId: 1201938783115908,
    }),
    Duplication: createProductFeatureWithGetters({
        description: "Duplication",
        gid: 1200545794674951 as AsanaGid,
        id: 1200545794674951,
        isPlaceholder: false,
        name: "Duplication",
        teamId: 1207499851450256,
    }),
    EmailDomainsAndCompatibility: createProductFeatureWithGetters({
        description: "Email Domains And Compatibility",
        gid: 1213826708542879 as AsanaGid,
        id: 1213826708542879,
        isPlaceholder: false,
        name: "EmailDomainsAndCompatibility",
        teamId: 1201938783120200,
    }),
    Emails: createProductFeatureWithGetters({
        description: "Emails",
        gid: 1200545794674925 as AsanaGid,
        id: 1200545794674925,
        isPlaceholder: false,
        name: "Emails",
        teamId: 1201938783123707,
    }),
    ErrorPages429451500503: createProductFeatureWithGetters({
        description: "Error pages (429, 451, 500, 503)",
        gid: 1211516875770261 as AsanaGid,
        id: 1211516875770261,
        isPlaceholder: false,
        name: "ErrorPages429451500503",
        teamId: 1205156694451322,
    }),
    ExamplesViewer: createProductFeatureWithGetters({
        description: "Examples Viewer",
        gid: 1208615441684072 as AsanaGid,
        id: 1208615441684072,
        isPlaceholder: false,
        name: "ExamplesViewer",
        teamId: 1209334918520530,
    }),
    ExportApi: createProductFeatureWithGetters({
        description: "Export API",
        gid: 1204509700530509 as AsanaGid,
        id: 1204509700530509,
        isPlaceholder: false,
        name: "ExportApi",
        teamId: 1206489634609658,
    }),
    ExportDomainUsersToCsv: createProductFeatureWithGetters({
        description: "Export Domain Users To CSV",
        gid: 1203280120666479 as AsanaGid,
        id: 1203280120666479,
        isPlaceholder: false,
        name: "ExportDomainUsersToCsv",
        teamId: 1201938783118137,
    }),
    ExportTeamToCsv: createProductFeatureWithGetters({
        description: "Export Team To CSV",
        gid: 1203280120666532 as AsanaGid,
        id: 1203280120666532,
        isPlaceholder: false,
        name: "ExportTeamToCsv",
        teamId: 1201938783118137,
    }),
    FIXME_FeatureOwnedBy_AccountManagement: createProductFeatureWithGetters({
        description: "Placeholder feature for AccountManagement",
        gid: 1201938783115908 as AsanaGid,
        id: 1201938783115908,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_AccountManagement",
        teamId: 1201938783115908,
    }),
    FIXME_FeatureOwnedBy_AdminEmpowerment: createProductFeatureWithGetters({
        description: "Placeholder feature for AdminEmpowerment",
        gid: 1201938783112795 as AsanaGid,
        id: 1201938783112795,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_AdminEmpowerment",
        teamId: 1201938783112795,
    }),
    FIXME_FeatureOwnedBy_AdminFoundations: createProductFeatureWithGetters({
        description: "Placeholder feature for AdminFoundations",
        gid: 1201938783118137 as AsanaGid,
        id: 1201938783118137,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_AdminFoundations",
        teamId: 1201938783118137,
    }),
    FIXME_FeatureOwnedBy_AgentOrchestration: createProductFeatureWithGetters({
        description: "Placeholder feature for AgentOrchestration",
        gid: 1212780187829199 as AsanaGid,
        id: 1212780187829199,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_AgentOrchestration",
        teamId: 1212780187829199,
    }),
    FIXME_FeatureOwnedBy_AiActivation: createProductFeatureWithGetters({
        description: "Placeholder feature for AiActivation",
        gid: 1212618200576607 as AsanaGid,
        id: 1212618200576607,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_AiActivation",
        teamId: 1212618200576607,
    }),
    FIXME_FeatureOwnedBy_AiChat: createProductFeatureWithGetters({
        description: "Placeholder feature for AiChat",
        gid: 1205750666010775 as AsanaGid,
        id: 1205750666010775,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_AiChat",
        teamId: 1205750666010775,
    }),
    FIXME_FeatureOwnedBy_AiDeveloperExperience: createProductFeatureWithGetters({
        description: "Placeholder feature for AiDeveloperExperience",
        gid: 1205156694451323 as AsanaGid,
        id: 1205156694451323,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_AiDeveloperExperience",
        teamId: 1205156694451323,
    }),
    FIXME_FeatureOwnedBy_AiPlanning: createProductFeatureWithGetters({
        description: "Placeholder feature for AiPlanning",
        gid: 1212780187829205 as AsanaGid,
        id: 1212780187829205,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_AiPlanning",
        teamId: 1212780187829205,
    }),
    FIXME_FeatureOwnedBy_AiRetrieval: createProductFeatureWithGetters({
        description: "Placeholder feature for AiRetrieval",
        gid: 1205750666010777 as AsanaGid,
        id: 1205750666010777,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_AiRetrieval",
        teamId: 1205750666010777,
    }),
    FIXME_FeatureOwnedBy_AiTeammatesExperience: createProductFeatureWithGetters({
        description: "Placeholder feature for AiTeammatesExperience",
        gid: 1212780187829198 as AsanaGid,
        id: 1212780187829198,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_AiTeammatesExperience",
        teamId: 1212780187829198,
    }),
    FIXME_FeatureOwnedBy_AiTeammatesPlatform: createProductFeatureWithGetters({
        description: "Placeholder feature for AiTeammatesPlatform",
        gid: 1209334918520521 as AsanaGid,
        id: 1209334918520521,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_AiTeammatesPlatform",
        teamId: 1209334918520521,
    }),
    FIXME_FeatureOwnedBy_Api: createProductFeatureWithGetters({
        description: "Placeholder feature for Api",
        gid: 1201938783120505 as AsanaGid,
        id: 1201938783120505,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_Api",
        teamId: 1201938783120505,
    }),
    FIXME_FeatureOwnedBy_Authorization: createProductFeatureWithGetters({
        description: "Placeholder feature for Authorization",
        gid: 1201938783117087 as AsanaGid,
        id: 1201938783117087,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_Authorization",
        teamId: 1201938783117087,
    }),
    FIXME_FeatureOwnedBy_BackendFrameworks: createProductFeatureWithGetters({
        description: "Placeholder feature for BackendFrameworks",
        gid: 1205156694451327 as AsanaGid,
        id: 1205156694451327,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_BackendFrameworks",
        teamId: 1205156694451327,
    }),
    FIXME_FeatureOwnedBy_CICD: createProductFeatureWithGetters({
        description: "Placeholder feature for CICD",
        gid: 1205156694451315 as AsanaGid,
        id: 1205156694451315,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_CICD",
        teamId: 1205156694451315,
    }),
    FIXME_FeatureOwnedBy_CellInfrastructure: createProductFeatureWithGetters({
        description: "Placeholder feature for CellInfrastructure",
        gid: 1205156694451313 as AsanaGid,
        id: 1205156694451313,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_CellInfrastructure",
        teamId: 1205156694451313,
    }),
    FIXME_FeatureOwnedBy_CentralizedPermissionsAndRoles: createProductFeatureWithGetters({
        description: "Placeholder feature for CentralizedPermissionsAndRoles",
        gid: 1201938783117100 as AsanaGid,
        id: 1201938783117100,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_CentralizedPermissionsAndRoles",
        teamId: 1201938783117100,
    }),
    FIXME_FeatureOwnedBy_CollaborativeActions: createProductFeatureWithGetters({
        description: "Placeholder feature for CollaborativeActions",
        gid: 1201938783110766 as AsanaGid,
        id: 1201938783110766,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_CollaborativeActions",
        teamId: 1201938783110766,
    }),
    FIXME_FeatureOwnedBy_CommandCenterAndGoals: createProductFeatureWithGetters({
        description: "Placeholder feature for CommandCenterAndGoals",
        gid: 1212686628515550 as AsanaGid,
        id: 1212686628515550,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_CommandCenterAndGoals",
        teamId: 1212686628515550,
    }),
    FIXME_FeatureOwnedBy_CommunicationsExperience: createProductFeatureWithGetters({
        description: "Placeholder feature for CommunicationsExperience",
        gid: 1201938783123707 as AsanaGid,
        id: 1201938783123707,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_CommunicationsExperience",
        teamId: 1201938783123707,
    }),
    FIXME_FeatureOwnedBy_CommunicationsIntegrations: createProductFeatureWithGetters({
        description: "Placeholder feature for CommunicationsIntegrations",
        gid: 1208683726234739 as AsanaGid,
        id: 1208683726234739,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_CommunicationsIntegrations",
        teamId: 1208683726234739,
    }),
    FIXME_FeatureOwnedBy_ComputeEnvironment: createProductFeatureWithGetters({
        description: "Placeholder feature for ComputeEnvironment",
        gid: 1205156694451314 as AsanaGid,
        id: 1205156694451314,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_ComputeEnvironment",
        teamId: 1205156694451314,
    }),
    FIXME_FeatureOwnedBy_ContextualDataImportingAndReporting: createProductFeatureWithGetters({
        description: "Placeholder feature for ContextualDataImportingAndReporting",
        gid: 1212780187829207 as AsanaGid,
        id: 1212780187829207,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_ContextualDataImportingAndReporting",
        teamId: 1212780187829207,
    }),
    FIXME_FeatureOwnedBy_ConversionAndRetention: createProductFeatureWithGetters({
        description: "Placeholder feature for ConversionAndRetention",
        gid: 1201938783116012 as AsanaGid,
        id: 1201938783116012,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_ConversionAndRetention",
        teamId: 1201938783116012,
    }),
    FIXME_FeatureOwnedBy_Coordinate3: createProductFeatureWithGetters({
        description: "Placeholder feature for Coordinate3",
        gid: 1212780187829200 as AsanaGid,
        id: 1212780187829200,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_Coordinate3",
        teamId: 1212780187829200,
    }),
    FIXME_FeatureOwnedBy_CoreScienceAndInsightsData: createProductFeatureWithGetters({
        description: "Placeholder feature for CoreScienceAndInsightsData",
        gid: 1207662372576376 as AsanaGid,
        id: 1207662372576376,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_CoreScienceAndInsightsData",
        teamId: 1207662372576376,
    }),
    FIXME_FeatureOwnedBy_CoreStorageInfrastructure: createProductFeatureWithGetters({
        description: "Placeholder feature for CoreStorageInfrastructure",
        gid: 1205156694451318 as AsanaGid,
        id: 1205156694451318,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_CoreStorageInfrastructure",
        teamId: 1205156694451318,
    }),
    FIXME_FeatureOwnedBy_CorporateSecurity: createProductFeatureWithGetters({
        description: "Placeholder feature for CorporateSecurity",
        gid: 1205156694451319 as AsanaGid,
        id: 1205156694451319,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_CorporateSecurity",
        teamId: 1205156694451319,
    }),
    FIXME_FeatureOwnedBy_DataGovernance: createProductFeatureWithGetters({
        description: "Placeholder feature for DataGovernance",
        gid: 1206489634609658 as AsanaGid,
        id: 1206489634609658,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_DataGovernance",
        teamId: 1206489634609658,
    }),
    FIXME_FeatureOwnedBy_DataInfrastructureServicesAndTooling: createProductFeatureWithGetters({
        description: "Placeholder feature for DataInfrastructureServicesAndTooling",
        gid: 1205156694451316 as AsanaGid,
        id: 1205156694451316,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_DataInfrastructureServicesAndTooling",
        teamId: 1205156694451316,
    }),
    FIXME_FeatureOwnedBy_DataPlatformInfrastructure: createProductFeatureWithGetters({
        description: "Placeholder feature for DataPlatformInfrastructure",
        gid: 1209346087003708 as AsanaGid,
        id: 1209346087003708,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_DataPlatformInfrastructure",
        teamId: 1209346087003708,
    }),
    FIXME_FeatureOwnedBy_DefinitionAndCycleManagement: createProductFeatureWithGetters({
        description: "Placeholder feature for DefinitionAndCycleManagement",
        gid: 1212639887951216 as AsanaGid,
        id: 1212639887951216,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_DefinitionAndCycleManagement",
        teamId: 1212639887951216,
    }),
    FIXME_FeatureOwnedBy_DependenciesAndPortfolios: createProductFeatureWithGetters({
        description: "Placeholder feature for DependenciesAndPortfolios",
        gid: 1201938783125163 as AsanaGid,
        id: 1201938783125163,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_DependenciesAndPortfolios",
        teamId: 1201938783125163,
    }),
    FIXME_FeatureOwnedBy_DesignSystems: createProductFeatureWithGetters({
        description: "Placeholder feature for DesignSystems",
        gid: 1205156694451322 as AsanaGid,
        id: 1205156694451322,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_DesignSystems",
        teamId: 1205156694451322,
    }),
    FIXME_FeatureOwnedBy_Desktop: createProductFeatureWithGetters({
        description: "Placeholder feature for Desktop",
        gid: 1209334918520524 as AsanaGid,
        id: 1209334918520524,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_Desktop",
        teamId: 1209334918520524,
    }),
    FIXME_FeatureOwnedBy_DetectionEngineering: createProductFeatureWithGetters({
        description: "Placeholder feature for DetectionEngineering",
        gid: 1211712201462113 as AsanaGid,
        id: 1211712201462113,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_DetectionEngineering",
        teamId: 1211712201462113,
    }),
    FIXME_FeatureOwnedBy_DeveloperEcosystemPlusIde: createProductFeatureWithGetters({
        description: "Placeholder feature for DeveloperEcosystemPlusIde",
        gid: 1212639887951215 as AsanaGid,
        id: 1212639887951215,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_DeveloperEcosystemPlusIde",
        teamId: 1212639887951215,
    }),
    FIXME_FeatureOwnedBy_DeveloperInfrastructure: createProductFeatureWithGetters({
        description: "Placeholder feature for DeveloperInfrastructure",
        gid: 1209334918520526 as AsanaGid,
        id: 1209334918520526,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_DeveloperInfrastructure",
        teamId: 1209334918520526,
    }),
    FIXME_FeatureOwnedBy_DeveloperTooling: createProductFeatureWithGetters({
        description: "Placeholder feature for DeveloperTooling",
        gid: 1209334918520530 as AsanaGid,
        id: 1209334918520530,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_DeveloperTooling",
        teamId: 1209334918520530,
    }),
    FIXME_FeatureOwnedBy_DomainDeployment: createProductFeatureWithGetters({
        description: "Placeholder feature for DomainDeployment",
        gid: 1201938783120200 as AsanaGid,
        id: 1201938783120200,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_DomainDeployment",
        teamId: 1201938783120200,
    }),
    FIXME_FeatureOwnedBy_EnterpriseInfrastructure: createProductFeatureWithGetters({
        description: "Placeholder feature for EnterpriseInfrastructure",
        gid: 1205156694451324 as AsanaGid,
        id: 1205156694451324,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_EnterpriseInfrastructure",
        teamId: 1205156694451324,
    }),
    FIXME_FeatureOwnedBy_ExecutiveDashboards: createProductFeatureWithGetters({
        description: "Placeholder feature for ExecutiveDashboards",
        gid: 1212620786456030 as AsanaGid,
        id: 1212620786456030,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_ExecutiveDashboards",
        teamId: 1212620786456030,
    }),
    FIXME_FeatureOwnedBy_Fibers: createProductFeatureWithGetters({
        description: "Placeholder feature for Fibers",
        gid: 1207227822527493 as AsanaGid,
        id: 1207227822527493,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_Fibers",
        teamId: 1207227822527493,
    }),
    FIXME_FeatureOwnedBy_FirstExperience: createProductFeatureWithGetters({
        description: "Placeholder feature for FirstExperience",
        gid: 1201938783110611 as AsanaGid,
        id: 1201938783110611,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_FirstExperience",
        teamId: 1201938783110611,
    }),
    FIXME_FeatureOwnedBy_Goals: createProductFeatureWithGetters({
        description: "Placeholder feature for Goals",
        gid: 1201938783125006 as AsanaGid,
        id: 1201938783125006,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_Goals",
        teamId: 1201938783125006,
    }),
    FIXME_FeatureOwnedBy_InitiativeTracking: createProductFeatureWithGetters({
        description: "Placeholder feature for InitiativeTracking",
        gid: 1212639887951217 as AsanaGid,
        id: 1212639887951217,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_InitiativeTracking",
        teamId: 1212639887951217,
    }),
    FIXME_FeatureOwnedBy_IntegrationsPlatform: createProductFeatureWithGetters({
        description: "Placeholder feature for IntegrationsPlatform",
        gid: 1209334918520520 as AsanaGid,
        id: 1209334918520520,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_IntegrationsPlatform",
        teamId: 1209334918520520,
    }),
    FIXME_FeatureOwnedBy_Licensing: createProductFeatureWithGetters({
        description: "Placeholder feature for Licensing",
        gid: 1201938783115993 as AsanaGid,
        id: 1201938783115993,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_Licensing",
        teamId: 1201938783115993,
    }),
    FIXME_FeatureOwnedBy_LlmFoundations: createProductFeatureWithGetters({
        description: "Placeholder feature for LlmFoundations",
        gid: 1206367527165562 as AsanaGid,
        id: 1206367527165562,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_LlmFoundations",
        teamId: 1206367527165562,
    }),
    FIXME_FeatureOwnedBy_LoggingAndExperiments: createProductFeatureWithGetters({
        description: "Placeholder feature for LoggingAndExperiments",
        gid: 1205156694451320 as AsanaGid,
        id: 1205156694451320,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_LoggingAndExperiments",
        teamId: 1205156694451320,
    }),
    FIXME_FeatureOwnedBy_LunaDb: createProductFeatureWithGetters({
        description: "Placeholder feature for LunaDb",
        gid: 1205156694451328 as AsanaGid,
        id: 1205156694451328,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_LunaDb",
        teamId: 1205156694451328,
    }),
    FIXME_FeatureOwnedBy_LunaServer: createProductFeatureWithGetters({
        description: "Placeholder feature for LunaServer",
        gid: 1205156694451312 as AsanaGid,
        id: 1205156694451312,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_LunaServer",
        teamId: 1205156694451312,
    }),
    FIXME_FeatureOwnedBy_MobileBaltic: createProductFeatureWithGetters({
        description: "Placeholder feature for MobileBaltic",
        gid: 1209334918520522 as AsanaGid,
        id: 1209334918520522,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_MobileBaltic",
        teamId: 1209334918520522,
    }),
    FIXME_FeatureOwnedBy_MobileFoundations: createProductFeatureWithGetters({
        description: "Placeholder feature for MobileFoundations",
        gid: 1201938783121557 as AsanaGid,
        id: 1201938783121557,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_MobileFoundations",
        teamId: 1201938783121557,
    }),
    FIXME_FeatureOwnedBy_MobileTatra: createProductFeatureWithGetters({
        description: "Placeholder feature for MobileTatra",
        gid: 1209334918520523 as AsanaGid,
        id: 1209334918520523,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_MobileTatra",
        teamId: 1209334918520523,
    }),
    FIXME_FeatureOwnedBy_NoTeamOrIndividualAor: createProductFeatureWithGetters({
        description: "Placeholder feature for NoTeamOrIndividualAor",
        gid: 1209111568205366 as AsanaGid,
        id: 1209111568205366,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_NoTeamOrIndividualAor",
        teamId: 1209111568205366,
    }),
    FIXME_FeatureOwnedBy_P3Efforts: createProductFeatureWithGetters({
        description: "Placeholder feature for P3Efforts",
        gid: 1211723727646122 as AsanaGid,
        id: 1211723727646122,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_P3Efforts",
        teamId: 1211723727646122,
    }),
    FIXME_FeatureOwnedBy_P3Services: createProductFeatureWithGetters({
        description: "Placeholder feature for P3Services",
        gid: 1213646054301301 as AsanaGid,
        id: 1213646054301301,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_P3Services",
        teamId: 1213646054301301,
    }),
    FIXME_FeatureOwnedBy_Partners: createProductFeatureWithGetters({
        description: "Placeholder feature for Partners",
        gid: 1201938783116027 as AsanaGid,
        id: 1201938783116027,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_Partners",
        teamId: 1201938783116027,
    }),
    FIXME_FeatureOwnedBy_PaymentPlatform: createProductFeatureWithGetters({
        description: "Placeholder feature for PaymentPlatform",
        gid: 1201938783115984 as AsanaGid,
        id: 1201938783115984,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_PaymentPlatform",
        teamId: 1201938783115984,
    }),
    FIXME_FeatureOwnedBy_PerformanceAndScalability: createProductFeatureWithGetters({
        description: "Placeholder feature for PerformanceAndScalability",
        gid: 1205156694451317 as AsanaGid,
        id: 1205156694451317,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_PerformanceAndScalability",
        teamId: 1205156694451317,
    }),
    FIXME_FeatureOwnedBy_PermissionsAndRoleControls: createProductFeatureWithGetters({
        description: "Placeholder feature for PermissionsAndRoleControls",
        gid: 1209334918520525 as AsanaGid,
        id: 1209334918520525,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_PermissionsAndRoleControls",
        teamId: 1209334918520525,
    }),
    FIXME_FeatureOwnedBy_PlatformInsights: createProductFeatureWithGetters({
        description: "Placeholder feature for PlatformInsights",
        gid: 1207233889608592 as AsanaGid,
        id: 1207233889608592,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_PlatformInsights",
        teamId: 1207233889608592,
    }),
    FIXME_FeatureOwnedBy_PlatformReliability: createProductFeatureWithGetters({
        description: "Placeholder feature for PlatformReliability",
        gid: 1212780187829204 as AsanaGid,
        id: 1212780187829204,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_PlatformReliability",
        teamId: 1212780187829204,
    }),
    FIXME_FeatureOwnedBy_ProductFrameworkVelocity: createProductFeatureWithGetters({
        description: "Placeholder feature for ProductFrameworkVelocity",
        gid: 1205156694451334 as AsanaGid,
        id: 1205156694451334,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_ProductFrameworkVelocity",
        teamId: 1205156694451334,
    }),
    FIXME_FeatureOwnedBy_ProductInfrastructure: createProductFeatureWithGetters({
        description: "Placeholder feature for ProductInfrastructure",
        gid: 1213970367453979 as AsanaGid,
        id: 1213970367453979,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_ProductInfrastructure",
        teamId: 1213970367453979,
    }),
    FIXME_FeatureOwnedBy_ProjectExecution: createProductFeatureWithGetters({
        description: "Placeholder feature for ProjectExecution",
        gid: 1209335449303424 as AsanaGid,
        id: 1209335449303424,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_ProjectExecution",
        teamId: 1209335449303424,
    }),
    FIXME_FeatureOwnedBy_ProjectPlanning: createProductFeatureWithGetters({
        description: "Placeholder feature for ProjectPlanning",
        gid: 1208094334359485 as AsanaGid,
        id: 1208094334359485,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_ProjectPlanning",
        teamId: 1208094334359485,
    }),
    FIXME_FeatureOwnedBy_QuerySystemAndAccessControl: createProductFeatureWithGetters({
        description: "Placeholder feature for QuerySystemAndAccessControl",
        gid: 1208813380039900 as AsanaGid,
        id: 1208813380039900,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_QuerySystemAndAccessControl",
        teamId: 1208813380039900,
    }),
    FIXME_FeatureOwnedBy_RedTeam: createProductFeatureWithGetters({
        description: "Placeholder feature for RedTeam",
        gid: 1211712201462115 as AsanaGid,
        id: 1211712201462115,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_RedTeam",
        teamId: 1211712201462115,
    }),
    FIXME_FeatureOwnedBy_ReferenceAnything: createProductFeatureWithGetters({
        description: "Placeholder feature for ReferenceAnything",
        gid: 1212698447685235 as AsanaGid,
        id: 1212698447685235,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_ReferenceAnything",
        teamId: 1212698447685235,
    }),
    FIXME_FeatureOwnedBy_ReportingConnections: createProductFeatureWithGetters({
        description: "Placeholder feature for ReportingConnections",
        gid: 1207891918931448 as AsanaGid,
        id: 1207891918931448,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_ReportingConnections",
        teamId: 1207891918931448,
    }),
    FIXME_FeatureOwnedBy_ReportingFoundations: createProductFeatureWithGetters({
        description: "Placeholder feature for ReportingFoundations",
        gid: 1212686628515551 as AsanaGid,
        id: 1212686628515551,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_ReportingFoundations",
        teamId: 1212686628515551,
    }),
    FIXME_FeatureOwnedBy_ResourceManagement: createProductFeatureWithGetters({
        description: "Placeholder feature for ResourceManagement",
        gid: 1201938783125053 as AsanaGid,
        id: 1201938783125053,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_ResourceManagement",
        teamId: 1201938783125053,
    }),
    FIXME_FeatureOwnedBy_RiskAndCompliance: createProductFeatureWithGetters({
        description: "Placeholder feature for RiskAndCompliance",
        gid: 1205156694451333 as AsanaGid,
        id: 1205156694451333,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_RiskAndCompliance",
        teamId: 1205156694451333,
    }),
    FIXME_FeatureOwnedBy_RulesExperience: createProductFeatureWithGetters({
        description: "Placeholder feature for RulesExperience",
        gid: 1207499851450256 as AsanaGid,
        id: 1207499851450256,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_RulesExperience",
        teamId: 1207499851450256,
    }),
    FIXME_FeatureOwnedBy_RulesPlatform: createProductFeatureWithGetters({
        description: "Placeholder feature for RulesPlatform",
        gid: 1208094334359484 as AsanaGid,
        id: 1208094334359484,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_RulesPlatform",
        teamId: 1208094334359484,
    }),
    FIXME_FeatureOwnedBy_RulesPower: createProductFeatureWithGetters({
        description: "Placeholder feature for RulesPower",
        gid: 1211028188011209 as AsanaGid,
        id: 1211028188011209,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_RulesPower",
        teamId: 1211028188011209,
    }),
    FIXME_FeatureOwnedBy_SecurityArchitecture: createProductFeatureWithGetters({
        description: "Placeholder feature for SecurityArchitecture",
        gid: 1212780187829202 as AsanaGid,
        id: 1212780187829202,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_SecurityArchitecture",
        teamId: 1212780187829202,
    }),
    FIXME_FeatureOwnedBy_SecurityDevelopment: createProductFeatureWithGetters({
        description: "Placeholder feature for SecurityDevelopment",
        gid: 1212780187829203 as AsanaGid,
        id: 1212780187829203,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_SecurityDevelopment",
        teamId: 1212780187829203,
    }),
    FIXME_FeatureOwnedBy_ServicesIntegrations: createProductFeatureWithGetters({
        description: "Placeholder feature for ServicesIntegrations",
        gid: 1212780187829206 as AsanaGid,
        id: 1212780187829206,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_ServicesIntegrations",
        teamId: 1212780187829206,
    }),
    FIXME_FeatureOwnedBy_SiteReliabilityEngineering: createProductFeatureWithGetters({
        description: "Placeholder feature for SiteReliabilityEngineering",
        gid: 1209346461345181 as AsanaGid,
        id: 1209346461345181,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_SiteReliabilityEngineering",
        teamId: 1209346461345181,
    }),
    FIXME_FeatureOwnedBy_Src: createProductFeatureWithGetters({
        description: "Placeholder feature for Src",
        gid: 1212780187829201 as AsanaGid,
        id: 1212780187829201,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_Src",
        teamId: 1212780187829201,
    }),
    FIXME_FeatureOwnedBy_StorageReliabilityAndScalability: createProductFeatureWithGetters({
        description: "Placeholder feature for StorageReliabilityAndScalability",
        gid: 1209334918520528 as AsanaGid,
        id: 1209334918520528,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_StorageReliabilityAndScalability",
        teamId: 1209334918520528,
    }),
    FIXME_FeatureOwnedBy_ThreatResponse: createProductFeatureWithGetters({
        description: "Placeholder feature for ThreatResponse",
        gid: 1211712201462114 as AsanaGid,
        id: 1211712201462114,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_ThreatResponse",
        teamId: 1211712201462114,
    }),
    FIXME_FeatureOwnedBy_TicketingAndWorkOrchestration: createProductFeatureWithGetters({
        description: "Placeholder feature for TicketingAndWorkOrchestration",
        gid: 1212780187829208 as AsanaGid,
        id: 1212780187829208,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_TicketingAndWorkOrchestration",
        teamId: 1212780187829208,
    }),
    FIXME_FeatureOwnedBy_TimeAndMoney: createProductFeatureWithGetters({
        description: "Placeholder feature for TimeAndMoney",
        gid: 1205800366225427 as AsanaGid,
        id: 1205800366225427,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_TimeAndMoney",
        teamId: 1205800366225427,
    }),
    FIXME_FeatureOwnedBy_TrackAnything: createProductFeatureWithGetters({
        description: "Placeholder feature for TrackAnything",
        gid: 1201938783126236 as AsanaGid,
        id: 1201938783126236,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_TrackAnything",
        teamId: 1201938783126236,
    }),
    FIXME_FeatureOwnedBy_ValueDiscovery: createProductFeatureWithGetters({
        description: "Placeholder feature for ValueDiscovery",
        gid: 1201938783114873 as AsanaGid,
        id: 1201938783114873,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_ValueDiscovery",
        teamId: 1201938783114873,
    }),
    FIXME_FeatureOwnedBy_WorkflowDelivery: createProductFeatureWithGetters({
        description: "Placeholder feature for WorkflowDelivery",
        gid: 1208094334359486 as AsanaGid,
        id: 1208094334359486,
        isPlaceholder: true,
        name: "FIXME_FeatureOwnedBy_WorkflowDelivery",
        teamId: 1208094334359486,
    }),
    FIXME_NoFeature: createProductFeatureWithGetters({
        description: "A placeholder feature until ownership can be established",
        gid: undefined,
        id: -1,
        isPlaceholder: true,
        name: "FIXME_NoFeature",
        teamId: undefined,
    }),
    FeatureFlags: createProductFeatureWithGetters({
        description: "Feature Flags",
        gid: 1213705335373143 as AsanaGid,
        id: 1213705335373143,
        isPlaceholder: false,
        name: "FeatureFlags",
        teamId: 1205156694451320,
    }),
    FormsCreationSlashEdit: createProductFeatureWithGetters({
        description: "Forms creation/edit",
        gid: 1200545794674926 as AsanaGid,
        id: 1200545794674926,
        isPlaceholder: false,
        name: "FormsCreationSlashEdit",
        teamId: 1207499851450256,
    }),
    FormsSubmission: createProductFeatureWithGetters({
        description: "Forms submission",
        gid: 1206388076212207 as AsanaGid,
        id: 1206388076212207,
        isPlaceholder: false,
        name: "FormsSubmission",
        teamId: 1207499851450256,
    }),
    Gantt: createProductFeatureWithGetters({
        description: "Gantt",
        gid: 1205207622849063 as AsanaGid,
        id: 1205207622849063,
        isPlaceholder: false,
        name: "Gantt",
        teamId: 1201938783125163,
    }),
    GoalsAi: createProductFeatureWithGetters({
        description: "Goals AI",
        gid: 1208554686820355 as AsanaGid,
        id: 1208554686820355,
        isPlaceholder: false,
        name: "GoalsAi",
    }),
    GoalsCompanyListView: createProductFeatureWithGetters({
        description: "Goals Company List View",
        gid: 1200545794674927 as AsanaGid,
        id: 1200545794674927,
        isPlaceholder: false,
        name: "GoalsCompanyListView",
        teamId: 1201938783125006,
    }),
    GoalsCreation: createProductFeatureWithGetters({
        description: "Goals Creation",
        gid: 1206423323008122 as AsanaGid,
        id: 1206423323008122,
        isPlaceholder: false,
        name: "GoalsCreation",
        teamId: 1201938783125006,
    }),
    GoalsEditing: createProductFeatureWithGetters({
        description: "Goals Editing",
        gid: 1206423323008123 as AsanaGid,
        id: 1206423323008123,
        isPlaceholder: false,
        name: "GoalsEditing",
        teamId: 1201938783125006,
    }),
    GoalsGrid: createProductFeatureWithGetters({
        description: "Goals Grid",
        gid: 1211429154834182 as AsanaGid,
        id: 1211429154834182,
        isPlaceholder: false,
        name: "GoalsGrid",
    }),
    GoalsHeader: createProductFeatureWithGetters({
        description: "Goals Header",
        gid: 1206423323008124 as AsanaGid,
        id: 1206423323008124,
        isPlaceholder: false,
        name: "GoalsHeader",
        teamId: 1201938783125006,
    }),
    GoalsMapSlashVisualization: createProductFeatureWithGetters({
        description: "Goals Map / Visualization",
        gid: 1208076352477976 as AsanaGid,
        id: 1208076352477976,
        isPlaceholder: false,
        name: "GoalsMapSlashVisualization",
        teamId: 1201938783125006,
    }),
    GoalsTeamAndPersonalListView: createProductFeatureWithGetters({
        description: "Goals Team and Personal List View",
        gid: 1206423323008126 as AsanaGid,
        id: 1206423323008126,
        isPlaceholder: false,
        name: "GoalsTeamAndPersonalListView",
        teamId: 1201938783125006,
    }),
    GoalsViewing: createProductFeatureWithGetters({
        description: "Goals Viewing",
        gid: 1206423323008125 as AsanaGid,
        id: 1206423323008125,
        isPlaceholder: false,
        name: "GoalsViewing",
        teamId: 1201938783125006,
    }),
    GoogleSso: createProductFeatureWithGetters({
        description: "Google SSO",
        gid: 1211307247979415 as AsanaGid,
        id: 1211307247979415,
        isPlaceholder: false,
        name: "GoogleSso",
    }),
    GrantPortfolioMembersProjectAccess: createProductFeatureWithGetters({
        description: "Grant Portfolio Members Project Access",
        gid: 1211058158772785 as AsanaGid,
        id: 1211058158772785,
        isPlaceholder: false,
        name: "GrantPortfolioMembersProjectAccess",
        teamId: 1201938783117087,
    }),
    Guests: createProductFeatureWithGetters({
        description: "Guests",
        gid: 1201534808454756 as AsanaGid,
        id: 1201534808454756,
        isPlaceholder: false,
        name: "Guests",
        teamId: 1201938783118137,
    }),
    Hipaa: createProductFeatureWithGetters({
        description: "HIPAA",
        gid: 1209469523870384 as AsanaGid,
        id: 1209469523870384,
        isPlaceholder: false,
        name: "Hipaa",
        teamId: 1201938783120200,
    }),
    HipaaEng: createProductFeatureWithGetters({
        description: "HIPAA Eng",
        gid: 1211307262214318 as AsanaGid,
        id: 1211307262214318,
        isPlaceholder: false,
        name: "HipaaEng",
    }),
    Home: createProductFeatureWithGetters({
        description: "Home",
        gid: 1200545794674928 as AsanaGid,
        id: 1200545794674928,
        isPlaceholder: false,
        name: "Home",
        teamId: 1201938783110611,
    }),
    Hovercard: createProductFeatureWithGetters({
        description: "Hovercard",
        gid: 1202058910677392 as AsanaGid,
        id: 1202058910677392,
        isPlaceholder: false,
        name: "Hovercard",
        teamId: 1205156694451322,
    }),
    InboxSlashNotifications: createProductFeatureWithGetters({
        description: "Inbox / Notifications",
        gid: 1200545794674930 as AsanaGid,
        id: 1200545794674930,
        isPlaceholder: false,
        name: "InboxSlashNotifications",
        teamId: 1201938783123707,
    }),
    IntegrationAdobeCreativeCloud: createProductFeatureWithGetters({
        description: "Integration: Adobe Creative Cloud",
        gid: 1210279122223719 as AsanaGid,
        id: 1210279122223719,
        isPlaceholder: false,
        name: "IntegrationAdobeCreativeCloud",
    }),
    IntegrationBoxRules: createProductFeatureWithGetters({
        description: "Integration: Box (Rules)",
        gid: 1211809837567824 as AsanaGid,
        id: 1211809837567824,
        isPlaceholder: false,
        name: "IntegrationBoxRules",
        teamId: 1209334918520525,
    }),
    IntegrationBynder: createProductFeatureWithGetters({
        description: "Integration: Bynder",
        gid: 1211809837567825 as AsanaGid,
        id: 1211809837567825,
        isPlaceholder: false,
        name: "IntegrationBynder",
        teamId: 1209334918520520,
    }),
    IntegrationChatgpt: createProductFeatureWithGetters({
        description: "Integration: ChatGPT",
        gid: 1212372712832511 as AsanaGid,
        id: 1212372712832511,
        isPlaceholder: false,
        name: "IntegrationChatgpt",
        teamId: 1212618200576607,
    }),
    IntegrationChromeExtension: createProductFeatureWithGetters({
        description: "Integration: Chrome Extension",
        gid: 1204931878573492 as AsanaGid,
        id: 1204931878573492,
        isPlaceholder: false,
        name: "IntegrationChromeExtension",
        teamId: 1208683726234739,
    }),
    IntegrationClaude: createProductFeatureWithGetters({
        description: "Integration: Claude",
        gid: 1212372712832512 as AsanaGid,
        id: 1212372712832512,
        isPlaceholder: false,
        name: "IntegrationClaude",
        teamId: 1212618200576607,
    }),
    IntegrationConfluence: createProductFeatureWithGetters({
        description: "Integration: Confluence",
        gid: 1211809837567826 as AsanaGid,
        id: 1211809837567826,
        isPlaceholder: false,
        name: "IntegrationConfluence",
        teamId: 1209334918520520,
    }),
    IntegrationDocusign: createProductFeatureWithGetters({
        description: "Integration: Docusign",
        gid: 1211809837567827 as AsanaGid,
        id: 1211809837567827,
        isPlaceholder: false,
        name: "IntegrationDocusign",
        teamId: 1209334918520520,
    }),
    IntegrationDropboxRules: createProductFeatureWithGetters({
        description: "Integration: Dropbox (Rules)",
        gid: 1211809837567828 as AsanaGid,
        id: 1211809837567828,
        isPlaceholder: false,
        name: "IntegrationDropboxRules",
        teamId: 1209334918520525,
    }),
    IntegrationFbWorkplace: createProductFeatureWithGetters({
        description: "Integration: FB Workplace",
        gid: 1211789764851100 as AsanaGid,
        id: 1211789764851100,
        isPlaceholder: false,
        name: "IntegrationFbWorkplace",
    }),
    IntegrationFigma: createProductFeatureWithGetters({
        description: "Integration: Figma",
        gid: 1211809837567829 as AsanaGid,
        id: 1211809837567829,
        isPlaceholder: false,
        name: "IntegrationFigma",
        teamId: 1209334918520520,
    }),
    IntegrationFreshdesk: createProductFeatureWithGetters({
        description: "Integration: Freshdesk",
        gid: 1211809837567830 as AsanaGid,
        id: 1211809837567830,
        isPlaceholder: false,
        name: "IntegrationFreshdesk",
        teamId: 1209334918520520,
    }),
    IntegrationGithubRulesPlusAppComponent: createProductFeatureWithGetters({
        description: "Integration: GitHub (Rules + App Component)",
        gid: 1210279122223721 as AsanaGid,
        id: 1210279122223721,
        isPlaceholder: false,
        name: "IntegrationGithubRulesPlusAppComponent",
        teamId: 1212639887951215,
    }),
    IntegrationGmailRules: createProductFeatureWithGetters({
        description: "Integration: Gmail (Rules)",
        gid: 1211809837567831 as AsanaGid,
        id: 1211809837567831,
        isPlaceholder: false,
        name: "IntegrationGmailRules",
        teamId: 1208683726234739,
    }),
    IntegrationGmailSyncAndWorkspaceAddOn: createProductFeatureWithGetters({
        description: "Integration: Gmail Sync and Workspace Add On",
        gid: 1207059829460070 as AsanaGid,
        id: 1207059829460070,
        isPlaceholder: false,
        name: "IntegrationGmailSyncAndWorkspaceAddOn",
        teamId: 1208683726234739,
    }),
    IntegrationGoogleCalendarRulesPlusAppComponent: createProductFeatureWithGetters({
        description: "Integration: Google Calendar (Rules + App Component)",
        gid: 1211809837567832 as AsanaGid,
        id: 1211809837567832,
        isPlaceholder: false,
        name: "IntegrationGoogleCalendarRulesPlusAppComponent",
        teamId: 1212780187829200,
    }),
    IntegrationGoogleChat: createProductFeatureWithGetters({
        description: "Integration: Google Chat",
        gid: 1211809851192177 as AsanaGid,
        id: 1211809851192177,
        isPlaceholder: false,
        name: "IntegrationGoogleChat",
        teamId: 1208683726234739,
    }),
    IntegrationGoogleDrive: createProductFeatureWithGetters({
        description: "Integration: Google Drive",
        gid: 1211809837567833 as AsanaGid,
        id: 1211809837567833,
        isPlaceholder: false,
        name: "IntegrationGoogleDrive",
        teamId: 1209334918520525,
    }),
    IntegrationGoogleSheetsSlashMicrosoftExcelSync: createProductFeatureWithGetters({
        description: "Integration: Google Sheets / Microsoft Excel Sync",
        gid: 1204931522791106 as AsanaGid,
        id: 1204931522791106,
        isPlaceholder: false,
        name: "IntegrationGoogleSheetsSlashMicrosoftExcelSync",
        teamId: 1207891918931448,
    }),
    IntegrationHubspotRules: createProductFeatureWithGetters({
        description: "Integration: Hubspot (Rules)",
        gid: 1211809837567834 as AsanaGid,
        id: 1211809837567834,
        isPlaceholder: false,
        name: "IntegrationHubspotRules",
        teamId: 1209334918520520,
    }),
    IntegrationIntercom: createProductFeatureWithGetters({
        description: "Integration: Intercom",
        gid: 1211809837567835 as AsanaGid,
        id: 1211809837567835,
        isPlaceholder: false,
        name: "IntegrationIntercom",
        teamId: 1209334918520520,
    }),
    IntegrationJiraCloudRulesPlusSync: createProductFeatureWithGetters({
        description: "Integration: Jira Cloud (Rules + Sync)",
        gid: 1211083730843256 as AsanaGid,
        id: 1211083730843256,
        isPlaceholder: false,
        name: "IntegrationJiraCloudRulesPlusSync",
        teamId: 1209334918520525,
    }),
    IntegrationJiraDataCenterRulesPlusAppComponent: createProductFeatureWithGetters({
        description: "Integration: Jira Data Center (Rules + App Component)",
        gid: 1210279122223722 as AsanaGid,
        id: 1210279122223722,
        isPlaceholder: false,
        name: "IntegrationJiraDataCenterRulesPlusAppComponent",
        teamId: 1212780187829198,
    }),
    IntegrationMailchimp: createProductFeatureWithGetters({
        description: "Integration: Mailchimp",
        gid: 1211809837567836 as AsanaGid,
        id: 1211809837567836,
        isPlaceholder: false,
        name: "IntegrationMailchimp",
        teamId: 1209334918520520,
    }),
    IntegrationMicrosoftEntra: createProductFeatureWithGetters({
        description: "Integration: Microsoft Entra",
        gid: 1211809837567818 as AsanaGid,
        id: 1211809837567818,
        isPlaceholder: false,
        name: "IntegrationMicrosoftEntra",
        teamId: 1201938783118137,
    }),
    IntegrationMicrosoftIntune: createProductFeatureWithGetters({
        description: "Integration: Microsoft Intune",
        gid: 1211809837567812 as AsanaGid,
        id: 1211809837567812,
        isPlaceholder: false,
        name: "IntegrationMicrosoftIntune",
        teamId: 1209334918520522,
    }),
    IntegrationMicrosoftTeams: createProductFeatureWithGetters({
        description: "Integration: Microsoft Teams",
        gid: 1211809851192170 as AsanaGid,
        id: 1211809851192170,
        isPlaceholder: false,
        name: "IntegrationMicrosoftTeams",
        teamId: 1208683726234739,
    }),
    IntegrationNotion: createProductFeatureWithGetters({
        description: "Integration: Notion",
        gid: 1211809837567838 as AsanaGid,
        id: 1211809837567838,
        isPlaceholder: false,
        name: "IntegrationNotion",
        teamId: 1209334918520520,
    }),
    IntegrationOnedriveAttachments: createProductFeatureWithGetters({
        description: "Integration: OneDrive Attachments",
        gid: 1211809837567840 as AsanaGid,
        id: 1211809837567840,
        isPlaceholder: false,
        name: "IntegrationOnedriveAttachments",
        teamId: 1209334918520525,
    }),
    IntegrationOnedriveRules: createProductFeatureWithGetters({
        description: "Integration: OneDrive (Rules)",
        gid: 1211809837567839 as AsanaGid,
        id: 1211809837567839,
        isPlaceholder: false,
        name: "IntegrationOnedriveRules",
        teamId: 1209334918520525,
    }),
    IntegrationOutlookAddDashIn: createProductFeatureWithGetters({
        description: "Integration: Outlook Add-In",
        gid: 1207059829460069 as AsanaGid,
        id: 1207059829460069,
        isPlaceholder: false,
        name: "IntegrationOutlookAddDashIn",
        teamId: 1208683726234739,
    }),
    IntegrationOutlookCalendarRulesPlusSync: createProductFeatureWithGetters({
        description: "Integration: Outlook Calendar (Rules + Sync)",
        gid: 1211809837567841 as AsanaGid,
        id: 1211809837567841,
        isPlaceholder: false,
        name: "IntegrationOutlookCalendarRulesPlusSync",
        teamId: 1212780187829200,
    }),
    IntegrationOutlookEmailRules: createProductFeatureWithGetters({
        description: "Integration: Outlook Email (Rules)",
        gid: 1211809837970076 as AsanaGid,
        id: 1211809837970076,
        isPlaceholder: false,
        name: "IntegrationOutlookEmailRules",
        teamId: 1208683726234739,
    }),
    IntegrationPagerduty: createProductFeatureWithGetters({
        description: "Integration: PagerDuty",
        gid: 1211809837970077 as AsanaGid,
        id: 1211809837970077,
        isPlaceholder: false,
        name: "IntegrationPagerduty",
        teamId: 1209334918520520,
    }),
    IntegrationPowerBiDataConnector: createProductFeatureWithGetters({
        description: "Integration: Power BI Data Connector",
        gid: 1210279122223720 as AsanaGid,
        id: 1210279122223720,
        isPlaceholder: false,
        name: "IntegrationPowerBiDataConnector",
        teamId: 1207891918931448,
    }),
    IntegrationProjectNotifications: createProductFeatureWithGetters({
        description: "Integration: Project Notifications",
        gid: 1213749795059109 as AsanaGid,
        id: 1213749795059109,
        isPlaceholder: false,
        name: "IntegrationProjectNotifications",
        teamId: 1208683726234739,
    }),
    IntegrationReportingApi: createProductFeatureWithGetters({
        description: "Integration: Reporting API",
        gid: 1211789641119301 as AsanaGid,
        id: 1211789641119301,
        isPlaceholder: false,
        name: "IntegrationReportingApi",
        teamId: 1207891918931448,
    }),
    IntegrationSalesforceConnectorPlusSalesforceForGoals: createProductFeatureWithGetters({
        description: "Integration Salesforce Connector (+ Salesforce for Goals)",
        gid: 1210279150625531 as AsanaGid,
        id: 1210279150625531,
        isPlaceholder: false,
        name: "IntegrationSalesforceConnectorPlusSalesforceForGoals",
        teamId: 1207891918931448,
    }),
    IntegrationSalesforceRulesPlusSync: createProductFeatureWithGetters({
        description: "Integration: Salesforce (Rules + Sync)",
        gid: 1211809837970078 as AsanaGid,
        id: 1211809837970078,
        isPlaceholder: false,
        name: "IntegrationSalesforceRulesPlusSync",
        teamId: 1209334918520520,
    }),
    IntegrationServicenow: createProductFeatureWithGetters({
        description: "Integration: ServiceNow",
        gid: 1210279122223723 as AsanaGid,
        id: 1210279122223723,
        isPlaceholder: false,
        name: "IntegrationServicenow",
        teamId: 1205750666010775,
    }),
    IntegrationSlack: createProductFeatureWithGetters({
        description: "Integration: Slack",
        gid: 1210210475138044 as AsanaGid,
        id: 1210210475138044,
        isPlaceholder: false,
        name: "IntegrationSlack",
        teamId: 1208683726234739,
    }),
    IntegrationSplunk: createProductFeatureWithGetters({
        description: "Integration: Splunk",
        gid: 1211809837567814 as AsanaGid,
        id: 1211809837567814,
        isPlaceholder: false,
        name: "IntegrationSplunk",
        teamId: 1206489634609658,
    }),
    IntegrationTableauWebDataConnector: createProductFeatureWithGetters({
        description: "Integration: Tableau Web Data Connector",
        gid: 1204931525038404 as AsanaGid,
        id: 1204931525038404,
        isPlaceholder: false,
        name: "IntegrationTableauWebDataConnector",
        teamId: 1207891918931448,
    }),
    IntegrationTwilio: createProductFeatureWithGetters({
        description: "Integration: Twilio",
        gid: 1211809837970081 as AsanaGid,
        id: 1211809837970081,
        isPlaceholder: false,
        name: "IntegrationTwilio",
        teamId: 1209334918520520,
    }),
    IntegrationVimeo: createProductFeatureWithGetters({
        description: "Integration: Vimeo",
        gid: 1204883762450019 as AsanaGid,
        id: 1204883762450019,
        isPlaceholder: false,
        name: "IntegrationVimeo",
        teamId: 1201938783123707,
    }),
    IntegrationZendeskRulesPlusExtension: createProductFeatureWithGetters({
        description: "Integration: Zendesk (Rules + Extension)",
        gid: 1210279122223724 as AsanaGid,
        id: 1210279122223724,
        isPlaceholder: false,
        name: "IntegrationZendeskRulesPlusExtension",
        teamId: 1209334918520520,
    }),
    IntegrationZoomExtensionPlusRules: createProductFeatureWithGetters({
        description: "Integration: Zoom (Extension + rules)",
        gid: 1211809837970082 as AsanaGid,
        id: 1211809837970082,
        isPlaceholder: false,
        name: "IntegrationZoomExtensionPlusRules",
        teamId: 1209335449303424,
    }),
    InternationalizationI18N: createProductFeatureWithGetters({
        description: "Internationalization (i18n)",
        gid: 1201273950269451 as AsanaGid,
        id: 1201273950269451,
        isPlaceholder: false,
        name: "InternationalizationI18N",
    }),
    InvitationsSlashInvites: createProductFeatureWithGetters({
        description: "Invitations / Invites",
        gid: 1202831631677207 as AsanaGid,
        id: 1202831631677207,
        isPlaceholder: false,
        name: "InvitationsSlashInvites",
        teamId: 1201938783110766,
    }),
    IpAllowlisting: createProductFeatureWithGetters({
        description: "IP Allowlisting",
        gid: 1213774534124910 as AsanaGid,
        id: 1213774534124910,
        isPlaceholder: false,
        name: "IpAllowlisting",
    }),
    JoinTeamRequestEmails: createProductFeatureWithGetters({
        description: "Join Team Request Emails",
        gid: 1213875902126280 as AsanaGid,
        id: 1213875902126280,
        isPlaceholder: false,
        name: "JoinTeamRequestEmails",
        teamId: 1201938783110611,
    }),
    LearningHub: createProductFeatureWithGetters({
        description: "Learning hub",
        gid: 1211516875770262 as AsanaGid,
        id: 1211516875770262,
        isPlaceholder: false,
        name: "LearningHub",
        teamId: 1201938783110611,
    }),
    LicenseAssignment: createProductFeatureWithGetters({
        description: "License Assignment",
        gid: 1213749031085360 as AsanaGid,
        id: 1213749031085360,
        isPlaceholder: false,
        name: "LicenseAssignment",
        teamId: 1201938783115908,
    }),
    LicenseManagement: createProductFeatureWithGetters({
        description: "License Management",
        gid: 1213675809881146 as AsanaGid,
        id: 1213675809881146,
        isPlaceholder: false,
        name: "LicenseManagement",
        teamId: 1201938783115993,
    }),
    LicenseRequest: createProductFeatureWithGetters({
        description: "License Request",
        gid: 1213747817362794 as AsanaGid,
        id: 1213747817362794,
        isPlaceholder: false,
        name: "LicenseRequest",
        teamId: 1201938783115908,
    }),
    LimitedAccessMembers: createProductFeatureWithGetters({
        description: "Limited access members ",
        gid: 1211058158772787 as AsanaGid,
        id: 1211058158772787,
        isPlaceholder: false,
        name: "LimitedAccessMembers",
        teamId: 1201938783117087,
    }),
    LlmSlashAiFeaturesVocSlashProdoppOnly: createProductFeatureWithGetters({
        description: "LLM / AI Features (VOC/ProdOpp Only)",
        gid: 1205055736387420 as AsanaGid,
        id: 1205055736387420,
        isPlaceholder: false,
        name: "LlmSlashAiFeaturesVocSlashProdoppOnly",
    }),
    Login: createProductFeatureWithGetters({
        description: "Login",
        gid: 1200545794674933 as AsanaGid,
        id: 1200545794674933,
        isPlaceholder: false,
        name: "Login",
        teamId: 1201938783120200,
    }),
    Lunadb: createProductFeatureWithGetters({
        description: "LunaDb",
        gid: 1200545794674934 as AsanaGid,
        id: 1200545794674934,
        isPlaceholder: false,
        name: "Lunadb",
        teamId: 1205156694451328,
    }),
    LunadbScvTesting: createProductFeatureWithGetters({
        description: "LunaDB Scv Testing",
        gid: 1213621351527859 as AsanaGid,
        id: 1213621351527859,
        isPlaceholder: false,
        name: "LunadbScvTesting",
        teamId: 1205156694451327,
    }),
    MachineLearningAdminControls: createProductFeatureWithGetters({
        description: "Machine Learning Admin Controls",
        gid: 1204312445149094 as AsanaGid,
        id: 1204312445149094,
        isPlaceholder: false,
        name: "MachineLearningAdminControls",
        teamId: 1206367527165562,
    }),
    McpServer: createProductFeatureWithGetters({
        description: "MCP Server",
        gid: 1210757695780942 as AsanaGid,
        id: 1210757695780942,
        isPlaceholder: false,
        name: "McpServer",
        teamId: 1201938783120505,
    }),
    MemberCountDenormalizations: createProductFeatureWithGetters({
        description: "Member Count Denormalizations",
        gid: 1204737984291647 as AsanaGid,
        id: 1204737984291647,
        isPlaceholder: false,
        name: "MemberCountDenormalizations",
        teamId: 1201938783118137,
    }),
    MessagingSlashMessages: createProductFeatureWithGetters({
        description: "Messaging / Messages",
        gid: 1200545794674935 as AsanaGid,
        id: 1200545794674935,
        isPlaceholder: false,
        name: "MessagingSlashMessages",
        teamId: 1201938783123707,
    }),
    Milestones: createProductFeatureWithGetters({
        description: "Milestones",
        gid: 1200545794674936 as AsanaGid,
        id: 1200545794674936,
        isPlaceholder: false,
        name: "Milestones",
        teamId: 1209335449303424,
    }),
    MobileAndroid: createProductFeatureWithGetters({
        description: "Mobile Android",
        gid: 1200545794674937 as AsanaGid,
        id: 1200545794674937,
        isPlaceholder: false,
        name: "MobileAndroid",
        teamId: 1201938783121557,
    }),
    MobileDashAccountAndOtherBugs: createProductFeatureWithGetters({
        description: "Mobile - Account and Other Bugs",
        gid: 1211513084708410 as AsanaGid,
        id: 1211513084708410,
        isPlaceholder: false,
        name: "MobileDashAccountAndOtherBugs",
        teamId: 1201938783121557,
    }),
    MobileGoalsMyTasksPortfolioTaskDetailsProjects: createProductFeatureWithGetters({
        description: "Mobile: Goals, My Tasks, Portfolio, Task Details, Projects",
        gid: 1211513084024150 as AsanaGid,
        id: 1211513084024150,
        isPlaceholder: false,
        name: "MobileGoalsMyTasksPortfolioTaskDetailsProjects",
        teamId: 1201938783121557,
    }),
    MobileInbox: createProductFeatureWithGetters({
        description: "Mobile Inbox",
        gid: 1209733072137700 as AsanaGid,
        id: 1209733072137700,
        isPlaceholder: false,
        name: "MobileInbox",
        teamId: 1201938783121557,
    }),
    MobileIos: createProductFeatureWithGetters({
        description: "Mobile iOS",
        gid: 1200545794674938 as AsanaGid,
        id: 1200545794674938,
        isPlaceholder: false,
        name: "MobileIos",
        teamId: 1201938783121557,
    }),
    MobileNux: createProductFeatureWithGetters({
        description: "Mobile NUX",
        gid: 1211513081694658 as AsanaGid,
        id: 1211513081694658,
        isPlaceholder: false,
        name: "MobileNux",
        teamId: 1201938783121557,
    }),
    MultiDashOrgDeploymentMod: createProductFeatureWithGetters({
        description: "Multi-Org Deployment (MOD)",
        gid: 1212987088341250 as AsanaGid,
        id: 1212987088341250,
        isPlaceholder: false,
        name: "MultiDashOrgDeploymentMod",
        teamId: 1201938783120200,
    }),
    MultiDashSelectTaskToolbar: createProductFeatureWithGetters({
        description: "Multi-select task toolbar",
        gid: 1202277530313259 as AsanaGid,
        id: 1202277530313259,
        isPlaceholder: false,
        name: "MultiDashSelectTaskToolbar",
        teamId: 1208094334359485,
    }),
    MultiFactorAuthentication: createProductFeatureWithGetters({
        description: "Multi Factor Authentication",
        gid: 1213828232282382 as AsanaGid,
        id: 1213828232282382,
        isPlaceholder: false,
        name: "MultiFactorAuthentication",
        teamId: 1201938783120200,
    }),
    MultihomingPermission: createProductFeatureWithGetters({
        description: "Multihoming permission ",
        gid: 1211058158772786 as AsanaGid,
        id: 1211058158772786,
        isPlaceholder: false,
        name: "MultihomingPermission",
        teamId: 1201938783117087,
    }),
    MyTasks: createProductFeatureWithGetters({
        description: "My Tasks",
        gid: 1200545794674940 as AsanaGid,
        id: 1200545794674940,
        isPlaceholder: false,
        name: "MyTasks",
        teamId: 1208094334359485,
    }),
    MyTasksDashSubtasks: createProductFeatureWithGetters({
        description: "My Tasks - Subtasks",
        gid: 1207935936905048 as AsanaGid,
        id: 1207935936905048,
        isPlaceholder: false,
        name: "MyTasksDashSubtasks",
        teamId: 1209335449303424,
    }),
    NeedsYourAttentionHomeWidget: createProductFeatureWithGetters({
        description: "Needs your attention home widget",
        gid: 1213892387760296 as AsanaGid,
        id: 1213892387760296,
        isPlaceholder: false,
        name: "NeedsYourAttentionHomeWidget",
        teamId: 1201938783110611,
    }),
    NewUserDashboard: createProductFeatureWithGetters({
        description: "New User Dashboard",
        gid: 1213839219043106 as AsanaGid,
        id: 1213839219043106,
        isPlaceholder: false,
        name: "NewUserDashboard",
        teamId: 1201938783110611,
    }),
    Notes: createProductFeatureWithGetters({
        description: "Notes",
        gid: 1213129290214119 as AsanaGid,
        id: 1213129290214119,
        isPlaceholder: false,
        name: "Notes",
        teamId: 1208094334359485,
    }),
    Notifications: createProductFeatureWithGetters({
        description: "Notifications",
        gid: 1213751013083993 as AsanaGid,
        id: 1213751013083993,
        isPlaceholder: false,
        name: "Notifications",
        teamId: 1208683726234739,
    }),
    NuxSlashNewUserExperienceSlashOnboardingFlow: createProductFeatureWithGetters({
        description: "NUX / New User Experience / Onboarding Flow",
        gid: 1201361965819455 as AsanaGid,
        id: 1201361965819455,
        isPlaceholder: false,
        name: "NuxSlashNewUserExperienceSlashOnboardingFlow",
        teamId: 1201938783110611,
    }),
    ObjectsCloner: createProductFeatureWithGetters({
        description: "Objects cloner functionality",
        gid: undefined,
        id: 1,
        isPlaceholder: false,
        name: "ObjectsCloner",
        teamId: undefined,
    }),
    Okta: createProductFeatureWithGetters({
        description: "OKTA",
        gid: 1211809837567813 as AsanaGid,
        id: 1211809837567813,
        isPlaceholder: false,
        name: "Okta",
        teamId: 1201938783120200,
    }),
    OtherVocOnly: createProductFeatureWithGetters({
        description: "Other (VOC Only)",
        gid: 1200545794820763 as AsanaGid,
        id: 1200545794820763,
        isPlaceholder: false,
        name: "OtherVocOnly",
    }),
    Otto: createProductFeatureWithGetters({
        description: "OTTO",
        gid: 1210266096140126 as AsanaGid,
        id: 1210266096140126,
        isPlaceholder: false,
        name: "Otto",
        teamId: 1201938783112795,
    }),
    OutOfOfficeSlashOoo: createProductFeatureWithGetters({
        description: "Out of Office / OOO",
        gid: 1213898983496192 as AsanaGid,
        id: 1213898983496192,
        isPlaceholder: false,
        name: "OutOfOfficeSlashOoo",
        teamId: 1201938783125053,
    }),
    P3Agencies: createProductFeatureWithGetters({
        description: "P3: Agencies",
        gid: 1213988316599015 as AsanaGid,
        id: 1213988316599015,
        isPlaceholder: false,
        name: "P3Agencies",
    }),
    P3Dev: createProductFeatureWithGetters({
        description: "P3: Dev",
        gid: 1211855805740116 as AsanaGid,
        id: 1211855805740116,
        isPlaceholder: false,
        name: "P3Dev",
        teamId: 1212639887951216,
    }),
    P3It: createProductFeatureWithGetters({
        description: "P3: IT",
        gid: 1213091462031054 as AsanaGid,
        id: 1213091462031054,
        isPlaceholder: false,
        name: "P3It",
    }),
    PageLoad: createProductFeatureWithGetters({
        description: "Page Load",
        gid: 1200545794674943 as AsanaGid,
        id: 1200545794674943,
        isPlaceholder: false,
        name: "PageLoad",
        teamId: 1205156694451317,
    }),
    PartyLicenseDenormalizations: createProductFeatureWithGetters({
        description: "Party License Denormalizations",
        gid: 1213748065384622 as AsanaGid,
        id: 1213748065384622,
        isPlaceholder: false,
        name: "PartyLicenseDenormalizations",
        teamId: 1201938783115908,
    }),
    PartyLicenseSync: createProductFeatureWithGetters({
        description: "Party License Sync",
        gid: 1213750400659892 as AsanaGid,
        id: 1213750400659892,
        isPlaceholder: false,
        name: "PartyLicenseSync",
        teamId: 1201938783115908,
    }),
    PauseMember: createProductFeatureWithGetters({
        description: "Pause Member",
        gid: 1209346709959592 as AsanaGid,
        id: 1209346709959592,
        isPlaceholder: false,
        name: "PauseMember",
        teamId: 1201938783115908,
    }),
    PdfExport: createProductFeatureWithGetters({
        description: "PDF Export",
        gid: 1209379302973019 as AsanaGid,
        id: 1209379302973019,
        isPlaceholder: false,
        name: "PdfExport",
        teamId: 1207891918931448,
    }),
    Performance: createProductFeatureWithGetters({
        description: "Performance",
        gid: 1200545794674944 as AsanaGid,
        id: 1200545794674944,
        isPlaceholder: false,
        name: "Performance",
        teamId: 1205156694451317,
    }),
    Phoenix: createProductFeatureWithGetters({
        description: "Phoenix",
        gid: 1210266174758579 as AsanaGid,
        id: 1210266174758579,
        isPlaceholder: false,
        name: "Phoenix",
    }),
    PlatformSlashApi: createProductFeatureWithGetters({
        description: "Platform / API",
        gid: 1200545794674945 as AsanaGid,
        id: 1200545794674945,
        isPlaceholder: false,
        name: "PlatformSlashApi",
        teamId: 1201938783120505,
    }),
    PortfolioIndexPage: createProductFeatureWithGetters({
        description: "Portfolio Index Page",
        gid: 1206422825780280 as AsanaGid,
        id: 1206422825780280,
        isPlaceholder: false,
        name: "PortfolioIndexPage",
        teamId: 1201938783125163,
    }),
    PortfolioListTab: createProductFeatureWithGetters({
        description: "Portfolio List Tab",
        gid: 1200545794674946 as AsanaGid,
        id: 1200545794674946,
        isPlaceholder: false,
        name: "PortfolioListTab",
        teamId: 1201938783125163,
    }),
    PortfolioNotifications: createProductFeatureWithGetters({
        description: "Portfolio Notifications",
        gid: 1207745348373371 as AsanaGid,
        id: 1207745348373371,
        isPlaceholder: false,
        name: "PortfolioNotifications",
        teamId: 1201938783125163,
    }),
    PortfolioProgressTab: createProductFeatureWithGetters({
        description: "Portfolio Progress Tab",
        gid: 1206424787522224 as AsanaGid,
        id: 1206424787522224,
        isPlaceholder: false,
        name: "PortfolioProgressTab",
        teamId: 1201938783125163,
    }),
    PortfolioRightPane: createProductFeatureWithGetters({
        description: "Portfolio Right Pane",
        gid: 1206422825780279 as AsanaGid,
        id: 1206422825780279,
        isPlaceholder: false,
        name: "PortfolioRightPane",
        teamId: 1201938783125163,
    }),
    PortfolioRules: createProductFeatureWithGetters({
        description: "Portfolio Rules",
        gid: 1207745348373372 as AsanaGid,
        id: 1207745348373372,
        isPlaceholder: false,
        name: "PortfolioRules",
        teamId: 1211028188011209,
    }),
    PortfolioSals: createProductFeatureWithGetters({
        description: "Portfolio SALs",
        gid: 1207849702715476 as AsanaGid,
        id: 1207849702715476,
        isPlaceholder: false,
        name: "PortfolioSals",
    }),
    PortfolioStartStates: createProductFeatureWithGetters({
        description: "Portfolio Start States",
        gid: 1213836186524177 as AsanaGid,
        id: 1213836186524177,
        isPlaceholder: false,
        name: "PortfolioStartStates",
        teamId: 1201938783110611,
    }),
    PortfolioTimelineTab: createProductFeatureWithGetters({
        description: "Portfolio Timeline Tab",
        gid: 1206945894013640 as AsanaGid,
        id: 1206945894013640,
        isPlaceholder: false,
        name: "PortfolioTimelineTab",
        teamId: 1201938783125163,
    }),
    PremiumFeatureFramework: createProductFeatureWithGetters({
        description: "Premium Feature Framework",
        gid: 1213709314867046 as AsanaGid,
        id: 1213709314867046,
        isPlaceholder: false,
        name: "PremiumFeatureFramework",
        teamId: 1201938783115993,
    }),
    PriceUp: createProductFeatureWithGetters({
        description: "Price Up",
        gid: 1213747031650080 as AsanaGid,
        id: 1213747031650080,
        isPlaceholder: false,
        name: "PriceUp",
        teamId: 1201938783115908,
    }),
    PrintAndShare: createProductFeatureWithGetters({
        description: "Print and Share",
        gid: 1200545794674947 as AsanaGid,
        id: 1200545794674947,
        isPlaceholder: false,
        name: "PrintAndShare",
        teamId: 1201938783110766,
    }),
    ProductLimits: createProductFeatureWithGetters({
        description: "Product Limits",
        gid: 1213983071090539 as AsanaGid,
        id: 1213983071090539,
        isPlaceholder: false,
        name: "ProductLimits",
        teamId: 1205156694451317,
    }),
    ProfilePhotos: createProductFeatureWithGetters({
        description: "Profile Photos",
        gid: 1204385768795468 as AsanaGid,
        id: 1204385768795468,
        isPlaceholder: false,
        name: "ProfilePhotos",
        teamId: 1205156694451324,
    }),
    ProjectBrief: createProductFeatureWithGetters({
        description: "Project Brief",
        gid: 1204795074991859 as AsanaGid,
        id: 1204795074991859,
        isPlaceholder: false,
        name: "ProjectBrief",
    }),
    ProjectBudgets: createProductFeatureWithGetters({
        description: "Project Budgets",
        gid: 1211227890987939 as AsanaGid,
        id: 1211227890987939,
        isPlaceholder: false,
        name: "ProjectBudgets",
        teamId: 1205800366225427,
    }),
    ProjectCreationDialog: createProductFeatureWithGetters({
        description: "Project Creation Dialog",
        gid: 1201327238290930 as AsanaGid,
        id: 1201327238290930,
        isPlaceholder: false,
        name: "ProjectCreationDialog",
        teamId: 1208094334359485,
    }),
    ProjectDirectory: createProductFeatureWithGetters({
        description: "Project directory",
        gid: 1213891580823227 as AsanaGid,
        id: 1213891580823227,
        isPlaceholder: false,
        name: "ProjectDirectory",
        teamId: 1201938783110611,
    }),
    ProjectHeader: createProductFeatureWithGetters({
        description: "Project Header",
        gid: 1207049080938498 as AsanaGid,
        id: 1207049080938498,
        isPlaceholder: false,
        name: "ProjectHeader",
        teamId: 1208094334359485,
    }),
    ProjectListView: createProductFeatureWithGetters({
        description: "Project list view",
        gid: 1200545794674963 as AsanaGid,
        id: 1200545794674963,
        isPlaceholder: false,
        name: "ProjectListView",
        teamId: 1208094334359485,
    }),
    ProjectMembership: createProductFeatureWithGetters({
        description: "Project Membership",
        gid: 1200545794674949 as AsanaGid,
        id: 1200545794674949,
        isPlaceholder: false,
        name: "ProjectMembership",
        teamId: 1201938783117087,
    }),
    ProjectOverview: createProductFeatureWithGetters({
        description: "Project Overview",
        gid: 1200545794674942 as AsanaGid,
        id: 1200545794674942,
        isPlaceholder: false,
        name: "ProjectOverview",
        teamId: 1209335449303424,
    }),
    ProjectPermissions: createProductFeatureWithGetters({
        description: "Project Permissions",
        gid: 1209732924802678 as AsanaGid,
        id: 1209732924802678,
        isPlaceholder: false,
        name: "ProjectPermissions",
        teamId: 1201938783117087,
    }),
    ProjectPortfolioInheritance: createProductFeatureWithGetters({
        description: "Project Portfolio Inheritance",
        gid: 1211724204919218 as AsanaGid,
        id: 1211724204919218,
        isPlaceholder: false,
        name: "ProjectPortfolioInheritance",
    }),
    ProjectTemplates: createProductFeatureWithGetters({
        description: "Project Templates",
        gid: 1202724743275883 as AsanaGid,
        id: 1202724743275883,
        isPlaceholder: false,
        name: "ProjectTemplates",
        teamId: 1207499851450256,
    }),
    ProjectsDashOtherFeatures: createProductFeatureWithGetters({
        description: "Projects - Other Features",
        gid: 1203961130827584 as AsanaGid,
        id: 1203961130827584,
        isPlaceholder: false,
        name: "ProjectsDashOtherFeatures",
        teamId: 1208094334359485,
    }),
    ProminentJoinBanner: createProductFeatureWithGetters({
        description: "Prominent Join Banner",
        gid: 1202009100609507 as AsanaGid,
        id: 1202009100609507,
        isPlaceholder: false,
        name: "ProminentJoinBanner",
        teamId: 1201938783112795,
    }),
    PromptToProject: createProductFeatureWithGetters({
        description: "Prompt to Project",
        gid: 1211517259346527 as AsanaGid,
        id: 1211517259346527,
        isPlaceholder: false,
        name: "PromptToProject",
        teamId: 1212618200576607,
    }),
    Proofing: createProductFeatureWithGetters({
        description: "Proofing",
        gid: 1201190388598931 as AsanaGid,
        id: 1201190388598931,
        isPlaceholder: false,
        name: "Proofing",
        teamId: 1209334918520520,
    }),
    PushSender: createProductFeatureWithGetters({
        description: "Push Sender",
        gid: 1213559082647303 as AsanaGid,
        id: 1213559082647303,
        isPlaceholder: false,
        name: "PushSender",
    }),
    QuickAddSlashPopoutDashMessagesInclPublished: createProductFeatureWithGetters({
        description: "Quick Add / Popout - Messages (incl Published)",
        gid: 1202458998294664 as AsanaGid,
        id: 1202458998294664,
        isPlaceholder: false,
        name: "QuickAddSlashPopoutDashMessagesInclPublished",
        teamId: 1201938783123707,
    }),
    QuickAddSlashPopoutDashOuterLayout: createProductFeatureWithGetters({
        description: "Quick Add / Popout - Outer Layout",
        gid: 1202458998294665 as AsanaGid,
        id: 1202458998294665,
        isPlaceholder: false,
        name: "QuickAddSlashPopoutDashOuterLayout",
        teamId: 1205156694451322,
    }),
    QuickAddSlashPopoutDashTaskDrafts: createProductFeatureWithGetters({
        description: "Quick Add / Popout - Task drafts",
        gid: 1200545794674950 as AsanaGid,
        id: 1200545794674950,
        isPlaceholder: false,
        name: "QuickAddSlashPopoutDashTaskDrafts",
        teamId: 1209335449303424,
    }),
    RagPlatform: createProductFeatureWithGetters({
        description: "RAG Platform",
        gid: 1209404130696255 as AsanaGid,
        id: 1209404130696255,
        isPlaceholder: false,
        name: "RagPlatform",
        teamId: 1205750666010777,
    }),
    Rbac: createProductFeatureWithGetters({
        description: "RBAC",
        gid: 1209237899031807 as AsanaGid,
        id: 1209237899031807,
        isPlaceholder: false,
        name: "Rbac",
        teamId: 1201938783117100,
    }),
    ReadDashOnlyLinksSlashLoggedOutViews: createProductFeatureWithGetters({
        description: "Read-Only Links / Logged Out Views",
        gid: 1202831631677206 as AsanaGid,
        id: 1202831631677206,
        isPlaceholder: false,
        name: "ReadDashOnlyLinksSlashLoggedOutViews",
        teamId: 1201938783110766,
    }),
    RecommendedEdits: createProductFeatureWithGetters({
        description: "Recommended Edits",
        gid: 1210105678092407 as AsanaGid,
        id: 1210105678092407,
        isPlaceholder: false,
        name: "RecommendedEdits",
        teamId: 1205750666010775,
    }),
    RecordsAndDatabases: createProductFeatureWithGetters({
        description: "Records and Databases",
        gid: 1213561063886163 as AsanaGid,
        id: 1213561063886163,
        isPlaceholder: false,
        name: "RecordsAndDatabases",
        teamId: 1212698447685235,
    }),
    RemoteJobFramework: createProductFeatureWithGetters({
        description: "Remote Job Framework",
        gid: 1213648037500318 as AsanaGid,
        id: 1213648037500318,
        isPlaceholder: false,
        name: "RemoteJobFramework",
        teamId: 1205156694451327,
    }),
    RemoteJobInfra: createProductFeatureWithGetters({
        description: "Remote Job Infra",
        gid: 1213891145544615 as AsanaGid,
        id: 1213891145544615,
        isPlaceholder: false,
        name: "RemoteJobInfra",
        teamId: 1205156694451312,
    }),
    Reporting: createProductFeatureWithGetters({
        description: "Reporting",
        gid: 1200545794674952 as AsanaGid,
        id: 1200545794674952,
        isPlaceholder: false,
        name: "Reporting",
        teamId: 1212686628515551,
    }),
    RolesAndPermissionsAuthorization: createProductFeatureWithGetters({
        description: "Roles & Permissions (Authorization)",
        gid: 1200545794674953 as AsanaGid,
        id: 1200545794674953,
        isPlaceholder: false,
        name: "RolesAndPermissionsAuthorization",
        teamId: 1201938783117087,
    }),
    Saml: createProductFeatureWithGetters({
        description: "SAML ",
        gid: 1211307247979414 as AsanaGid,
        id: 1211307247979414,
        isPlaceholder: false,
        name: "Saml",
        teamId: 1201938783120200,
    }),
    SavedViews: createProductFeatureWithGetters({
        description: "Saved Views",
        gid: 1205484415234803 as AsanaGid,
        id: 1205484415234803,
        isPlaceholder: false,
        name: "SavedViews",
        teamId: 1208094334359485,
    }),
    Scheduling: createProductFeatureWithGetters({
        description: "Scheduling",
        gid: 1205401208040951 as AsanaGid,
        id: 1205401208040951,
        isPlaceholder: false,
        name: "Scheduling",
        teamId: 1201938783125163,
    }),
    ScimUserProvisioning: createProductFeatureWithGetters({
        description: "SCIM User Provisioning",
        gid: 1201832980397724 as AsanaGid,
        id: 1201832980397724,
        isPlaceholder: false,
        name: "ScimUserProvisioning",
        teamId: 1201938783118137,
    }),
    ScriptActions: createProductFeatureWithGetters({
        description: "Script Actions",
        gid: 1207992118260801 as AsanaGid,
        id: 1207992118260801,
        isPlaceholder: false,
        name: "ScriptActions",
        teamId: 1209334918520520,
    }),
    Scvtesting: createProductFeatureWithGetters({
        description: "ScvTesting",
        gid: 1213730306035576 as AsanaGid,
        id: 1213730306035576,
        isPlaceholder: false,
        name: "Scvtesting",
        teamId: 1205156694451334,
    }),
    SdksClientLibraries: createProductFeatureWithGetters({
        description: "SDKs (client libraries)",
        gid: 1205380604982438 as AsanaGid,
        id: 1205380604982438,
        isPlaceholder: false,
        name: "SdksClientLibraries",
        teamId: 1201938783120505,
    }),
    Search: createProductFeatureWithGetters({
        description: "Search",
        gid: 1200545794674954 as AsanaGid,
        id: 1200545794674954,
        isPlaceholder: false,
        name: "Search",
        teamId: 1205750666010777,
    }),
    SearchNavUi: createProductFeatureWithGetters({
        description: "Search (Nav UI)",
        gid: 1206246499268529 as AsanaGid,
        id: 1206246499268529,
        isPlaceholder: false,
        name: "SearchNavUi",
        teamId: 1205750666010777,
    }),
    Sections: createProductFeatureWithGetters({
        description: "Sections",
        gid: 1200545794674955 as AsanaGid,
        id: 1200545794674955,
        isPlaceholder: false,
        name: "Sections",
        teamId: 1209335449303424,
    }),
    SecuritySlashPrivacy: createProductFeatureWithGetters({
        description: "Security / Privacy",
        gid: 1200545794674956 as AsanaGid,
        id: 1200545794674956,
        isPlaceholder: false,
        name: "SecuritySlashPrivacy",
        teamId: 1212780187829203,
    }),
    SelfDashServeTrials: createProductFeatureWithGetters({
        description: "Self-serve Trials",
        gid: 1213722594853165 as AsanaGid,
        id: 1213722594853165,
        isPlaceholder: false,
        name: "SelfDashServeTrials",
        teamId: 1201938783116012,
    }),
    ServiceBoundariesOncallRotation: createProductFeatureWithGetters({
        description: "Service Boundaries Oncall Rotation",
        gid: 1213720400519863 as AsanaGid,
        id: 1213720400519863,
        isPlaceholder: false,
        name: "ServiceBoundariesOncallRotation",
    }),
    ShareModal: createProductFeatureWithGetters({
        description: "Share Modal",
        gid: 1205105416665109 as AsanaGid,
        id: 1205105416665109,
        isPlaceholder: false,
        name: "ShareModal",
        teamId: 1201938783110766,
    }),
    SharedWithOrg: createProductFeatureWithGetters({
        description: "Shared with Org",
        gid: 1204102189483774 as AsanaGid,
        id: 1204102189483774,
        isPlaceholder: false,
        name: "SharedWithOrg",
        teamId: 1201938783117087,
    }),
    SidebarSlashTopbar: createProductFeatureWithGetters({
        description: "Sidebar / Topbar",
        gid: 1200545794674957 as AsanaGid,
        id: 1200545794674957,
        isPlaceholder: false,
        name: "SidebarSlashTopbar",
        teamId: 1205156694451322,
    }),
    SignupAndRegistration: createProductFeatureWithGetters({
        description: "Signup & Registration",
        gid: 1200545794674958 as AsanaGid,
        id: 1200545794674958,
        isPlaceholder: false,
        name: "SignupAndRegistration",
        teamId: 1201938783120200,
    }),
    SmartCharts: createProductFeatureWithGetters({
        description: "Smart Charts",
        gid: 1207173914989796 as AsanaGid,
        id: 1207173914989796,
        isPlaceholder: false,
        name: "SmartCharts",
        teamId: 1212686628515551,
    }),
    SmartChat: createProductFeatureWithGetters({
        description: "Smart Chat",
        gid: 1206649954423694 as AsanaGid,
        id: 1206649954423694,
        isPlaceholder: false,
        name: "SmartChat",
        teamId: 1205750666010775,
    }),
    SmartDigests: createProductFeatureWithGetters({
        description: "Smart Digests",
        gid: 1206649954423693 as AsanaGid,
        id: 1206649954423693,
        isPlaceholder: false,
        name: "SmartDigests",
        teamId: 1207891918931448,
    }),
    SmartEditor: createProductFeatureWithGetters({
        description: "Smart Editor",
        gid: 1206649954423695 as AsanaGid,
        id: 1206649954423695,
        isPlaceholder: false,
        name: "SmartEditor",
        teamId: 1205750666010775,
    }),
    SmartFields: createProductFeatureWithGetters({
        description: "Smart Fields",
        gid: 1206660203543688 as AsanaGid,
        id: 1206660203543688,
        isPlaceholder: false,
        name: "SmartFields",
        teamId: 1207499851450256,
    }),
    SmartImport: createProductFeatureWithGetters({
        description: "Smart Import",
        gid: 1210871194426788 as AsanaGid,
        id: 1210871194426788,
        isPlaceholder: false,
        name: "SmartImport",
        teamId: 1201938783110611,
    }),
    SmartStatus: createProductFeatureWithGetters({
        description: "Smart Status",
        gid: 1206649954423692 as AsanaGid,
        id: 1206649954423692,
        isPlaceholder: false,
        name: "SmartStatus",
        teamId: 1207891918931448,
    }),
    SmartSummary: createProductFeatureWithGetters({
        description: "Smart Summary",
        gid: 1206660203543687 as AsanaGid,
        id: 1206660203543687,
        isPlaceholder: false,
        name: "SmartSummary",
        teamId: 1207891918931448,
    }),
    SolDesignSystemComponents: createProductFeatureWithGetters({
        description: "Sol Design System Components",
        gid: 1200545794674932 as AsanaGid,
        id: 1200545794674932,
        isPlaceholder: false,
        name: "SolDesignSystemComponents",
        teamId: 1205156694451322,
    }),
    SortsAndFilters: createProductFeatureWithGetters({
        description: "Sorts and Filters",
        gid: 1200545794674959 as AsanaGid,
        id: 1200545794674959,
        isPlaceholder: false,
        name: "SortsAndFilters",
        teamId: 1208094334359485,
    }),
    Sspm: createProductFeatureWithGetters({
        description: "SSPM",
        gid: 1207458802784979 as AsanaGid,
        id: 1207458802784979,
        isPlaceholder: false,
        name: "Sspm",
        teamId: 1201938783118137,
    }),
    StarredSlashFavorites: createProductFeatureWithGetters({
        description: "Starred/Favorites",
        gid: 1209733068631181 as AsanaGid,
        id: 1209733068631181,
        isPlaceholder: false,
        name: "StarredSlashFavorites",
        teamId: 1205156694451322,
    }),
    StatusUpdateTemplates: createProductFeatureWithGetters({
        description: "Status Update Templates",
        gid: 1213000471316769 as AsanaGid,
        id: 1213000471316769,
        isPlaceholder: false,
        name: "StatusUpdateTemplates",
        teamId: 1207891918931448,
    }),
    StatusUpdates: createProductFeatureWithGetters({
        description: "Status updates",
        gid: 1200545794674961 as AsanaGid,
        id: 1200545794674961,
        isPlaceholder: false,
        name: "StatusUpdates",
        teamId: 1207891918931448,
    }),
    StoryFeed: createProductFeatureWithGetters({
        description: "Story Feed",
        gid: 1204241581238022 as AsanaGid,
        id: 1204241581238022,
        isPlaceholder: false,
        name: "StoryFeed",
        teamId: 1201938783123707,
    }),
    SyncBillingDataRemoteJob: createProductFeatureWithGetters({
        description: "Sync Billing Data Remote Job",
        gid: 1213747894309275 as AsanaGid,
        id: 1213747894309275,
        isPlaceholder: false,
        name: "SyncBillingDataRemoteJob",
        teamId: 1201938783115908,
    }),
    Tags: createProductFeatureWithGetters({
        description: "Tags",
        gid: 1201873189578762 as AsanaGid,
        id: 1201873189578762,
        isPlaceholder: false,
        name: "Tags",
        teamId: 1201938783126236,
    }),
    TaskLoadingInPots: createProductFeatureWithGetters({
        description: "Task Loading In Pots",
        gid: 1213736673197350 as AsanaGid,
        id: 1213736673197350,
        isPlaceholder: false,
        name: "TaskLoadingInPots",
        teamId: 1209335449303424,
    }),
    TaskPaneDashAssigneeProjects: createProductFeatureWithGetters({
        description: "Task Pane - Assignee, Projects",
        gid: 1208851595522019 as AsanaGid,
        id: 1208851595522019,
        isPlaceholder: false,
        name: "TaskPaneDashAssigneeProjects",
        teamId: 1209335449303424,
    }),
    TaskPaneDashAttachments: createProductFeatureWithGetters({
        description: "Task Pane - Attachments",
        gid: 1200545794674964 as AsanaGid,
        id: 1200545794674964,
        isPlaceholder: false,
        name: "TaskPaneDashAttachments",
        teamId: 1209334918520520,
    }),
    TaskPaneDashComments: createProductFeatureWithGetters({
        description: "Task Pane - Comments",
        gid: 1202118418019966 as AsanaGid,
        id: 1202118418019966,
        isPlaceholder: false,
        name: "TaskPaneDashComments",
        teamId: 1209335449303424,
    }),
    TaskPaneDashCustomFields: createProductFeatureWithGetters({
        description: "Task Pane - Custom Fields",
        gid: 1202111482831617 as AsanaGid,
        id: 1202111482831617,
        isPlaceholder: false,
        name: "TaskPaneDashCustomFields",
        teamId: 1201938783126236,
    }),
    TaskPaneDashDueDate: createProductFeatureWithGetters({
        description: "Task pane - Due date",
        gid: 1209378915929251 as AsanaGid,
        id: 1209378915929251,
        isPlaceholder: false,
        name: "TaskPaneDashDueDate",
        teamId: 1201938783125163,
    }),
    TaskPaneDashOtherComponents: createProductFeatureWithGetters({
        description: "Task Pane - Other components",
        gid: 1202111482834767 as AsanaGid,
        id: 1202111482834767,
        isPlaceholder: false,
        name: "TaskPaneDashOtherComponents",
        teamId: 1209335449303424,
    }),
    TaskPaneDashStoryFeed: createProductFeatureWithGetters({
        description: "Task Pane - Story Feed",
        gid: 1211024606535616 as AsanaGid,
        id: 1211024606535616,
        isPlaceholder: false,
        name: "TaskPaneDashStoryFeed",
        teamId: 1201938783123707,
    }),
    TaskPaneDashSubtasks: createProductFeatureWithGetters({
        description: "Task Pane - Subtasks",
        gid: 1203831859222133 as AsanaGid,
        id: 1203831859222133,
        isPlaceholder: false,
        name: "TaskPaneDashSubtasks",
        teamId: 1209335449303424,
    }),
    TaskPaneDashTaskTemplates: createProductFeatureWithGetters({
        description: "Task Pane - Task Templates",
        gid: 1202111482834798 as AsanaGid,
        id: 1202111482834798,
        isPlaceholder: false,
        name: "TaskPaneDashTaskTemplates",
    }),
    TaskPaneDashTextEditor: createProductFeatureWithGetters({
        description: "Task Pane - Text Editor",
        gid: 1202111482836023 as AsanaGid,
        id: 1202111482836023,
        isPlaceholder: false,
        name: "TaskPaneDashTextEditor",
        teamId: 1208094334359485,
    }),
    TaskTemplates: createProductFeatureWithGetters({
        description: "Task Templates",
        gid: 1202724743276950 as AsanaGid,
        id: 1202724743276950,
        isPlaceholder: false,
        name: "TaskTemplates",
        teamId: 1207499851450256,
    }),
    TeamAdmins: createProductFeatureWithGetters({
        description: "Team Admins",
        gid: 1203295936763732 as AsanaGid,
        id: 1203295936763732,
        isPlaceholder: false,
        name: "TeamAdmins",
        teamId: 1201938783112795,
    }),
    TeamBrowser: createProductFeatureWithGetters({
        description: "Team Browser",
        gid: 1203365530169986 as AsanaGid,
        id: 1203365530169986,
        isPlaceholder: false,
        name: "TeamBrowser",
        teamId: 1201938783112795,
    }),
    TeamKnowledgeTabAndHovercards: createProductFeatureWithGetters({
        description: "Team Knowledge (Tab & Hovercards)",
        gid: 1208604525376614 as AsanaGid,
        id: 1208604525376614,
        isPlaceholder: false,
        name: "TeamKnowledgeTabAndHovercards",
        teamId: 1201938783112795,
    }),
    TeamMembersGrid: createProductFeatureWithGetters({
        description: "Team Members Grid",
        gid: 1211441318888946 as AsanaGid,
        id: 1211441318888946,
        isPlaceholder: false,
        name: "TeamMembersGrid",
        teamId: 1201938783125053,
    }),
    TeamMembership: createProductFeatureWithGetters({
        description: "Team Membership",
        gid: 1204350453253094 as AsanaGid,
        id: 1204350453253094,
        isPlaceholder: false,
        name: "TeamMembership",
        teamId: 1201938783112795,
    }),
    TeamPage: createProductFeatureWithGetters({
        description: "Team Page",
        gid: 1200545794674965 as AsanaGid,
        id: 1200545794674965,
        isPlaceholder: false,
        name: "TeamPage",
        teamId: 1201938783112795,
    }),
    TeamSettingsAndTeamCreation: createProductFeatureWithGetters({
        description: "Team Settings and Team Creation",
        gid: 1202150714133534 as AsanaGid,
        id: 1202150714133534,
        isPlaceholder: false,
        name: "TeamSettingsAndTeamCreation",
        teamId: 1201938783112795,
    }),
    TeamSharing: createProductFeatureWithGetters({
        description: "Team Sharing",
        gid: 1204311252290029 as AsanaGid,
        id: 1204311252290029,
        isPlaceholder: false,
        name: "TeamSharing",
        teamId: 1201938783110766,
    }),
    TeamlessProjects: createProductFeatureWithGetters({
        description: "Teamless Projects",
        gid: 1208719167791602 as AsanaGid,
        id: 1208719167791602,
        isPlaceholder: false,
        name: "TeamlessProjects",
        teamId: 1201938783117087,
    }),
    Templates: createProductFeatureWithGetters({
        description: "Templates",
        gid: 1200545794674966 as AsanaGid,
        id: 1200545794674966,
        isPlaceholder: false,
        name: "Templates",
        teamId: 1207499851450256,
    }),
    TextEditor: createProductFeatureWithGetters({
        description: "Text Editor",
        gid: 1200545794815611 as AsanaGid,
        id: 1200545794815611,
        isPlaceholder: false,
        name: "TextEditor",
        teamId: 1208094334359485,
    }),
    TextEditorToolbar: createProductFeatureWithGetters({
        description: "Text Editor Toolbar",
        gid: 1204574645382240 as AsanaGid,
        id: 1204574645382240,
        isPlaceholder: false,
        name: "TextEditorToolbar",
        teamId: 1208094334359485,
    }),
    TimeTracking: createProductFeatureWithGetters({
        description: "Time Tracking",
        gid: 1200545794674967 as AsanaGid,
        id: 1200545794674967,
        isPlaceholder: false,
        name: "TimeTracking",
        teamId: 1205800366225427,
    }),
    Timeline: createProductFeatureWithGetters({
        description: "Timeline",
        gid: 1200545794817633 as AsanaGid,
        id: 1200545794817633,
        isPlaceholder: false,
        name: "Timeline",
        teamId: 1201938783125163,
    }),
    Timesheets: createProductFeatureWithGetters({
        description: "Timesheets",
        gid: 1209002440627335 as AsanaGid,
        id: 1209002440627335,
        isPlaceholder: false,
        name: "Timesheets",
        teamId: 1205800366225427,
    }),
    TimesheetsAndBudgetsSelfDashServe: createProductFeatureWithGetters({
        description: "Timesheets and Budgets Self-serve",
        gid: 1213695293142362 as AsanaGid,
        id: 1213695293142362,
        isPlaceholder: false,
        name: "TimesheetsAndBudgetsSelfDashServe",
        teamId: 1201938783116012,
    }),
    Toasts: createProductFeatureWithGetters({
        description: "Toasts",
        gid: 1205733403985692 as AsanaGid,
        id: 1205733403985692,
        isPlaceholder: false,
        name: "Toasts",
        teamId: 1205156694451322,
    }),
    Trashing: createProductFeatureWithGetters({
        description: "Trashing",
        gid: 1208118273381269 as AsanaGid,
        id: 1208118273381269,
        isPlaceholder: false,
        name: "Trashing",
        teamId: 1206489634609658,
    }),
    TrialUp: createProductFeatureWithGetters({
        description: "Trial Up",
        gid: 1213720703522164 as AsanaGid,
        id: 1213720703522164,
        isPlaceholder: false,
        name: "TrialUp",
        teamId: 1201938783116012,
    }),
    UsageFramework: createProductFeatureWithGetters({
        description: "Usage Framework",
        gid: 1213689993918347 as AsanaGid,
        id: 1213689993918347,
        isPlaceholder: false,
        name: "UsageFramework",
        teamId: 1201938783115993,
    }),
    UserAndDomainSwitcher: createProductFeatureWithGetters({
        description: "User and Domain Switcher",
        gid: 1211307262214316 as AsanaGid,
        id: 1211307262214316,
        isPlaceholder: false,
        name: "UserAndDomainSwitcher",
    }),
    UserDeDashIdentification: createProductFeatureWithGetters({
        description: "User De-identification",
        gid: 1203554262556498 as AsanaGid,
        id: 1203554262556498,
        isPlaceholder: false,
        name: "UserDeDashIdentification",
        teamId: 1206489634609658,
    }),
    UserDeactivation: createProductFeatureWithGetters({
        description: "User Deactivation",
        gid: 1201534808456854 as AsanaGid,
        id: 1201534808456854,
        isPlaceholder: false,
        name: "UserDeactivation",
        teamId: 1201938783118137,
    }),
    UserMerging: createProductFeatureWithGetters({
        description: "User Merging",
        gid: 1205274075985836 as AsanaGid,
        id: 1205274075985836,
        isPlaceholder: false,
        name: "UserMerging",
        teamId: 1201938783118137,
    }),
    UserOrDomainSwitcher: createProductFeatureWithGetters({
        description: "User or Domain Switcher",
        gid: 1205741281982474 as AsanaGid,
        id: 1205741281982474,
        isPlaceholder: false,
        name: "UserOrDomainSwitcher",
        teamId: 1205156694451322,
    }),
    UserPasswords: createProductFeatureWithGetters({
        description: "User Passwords",
        gid: 1213829205618117 as AsanaGid,
        id: 1213829205618117,
        isPlaceholder: false,
        name: "UserPasswords",
        teamId: 1201938783120200,
    }),
    UserProfile: createProductFeatureWithGetters({
        description: "User Profile",
        gid: 1202955877636468 as AsanaGid,
        id: 1202955877636468,
        isPlaceholder: false,
        name: "UserProfile",
        teamId: 1201938783125053,
    }),
    UserProfileColorblindMode: createProductFeatureWithGetters({
        description: "User Profile Colorblind Mode",
        gid: 1211571419465564 as AsanaGid,
        id: 1211571419465564,
        isPlaceholder: false,
        name: "UserProfileColorblindMode",
        teamId: 1209334918520530,
    }),
    UserReactivation: createProductFeatureWithGetters({
        description: "User Reactivation",
        gid: 1205274075985835 as AsanaGid,
        id: 1205274075985835,
        isPlaceholder: false,
        name: "UserReactivation",
        teamId: 1201938783118137,
    }),
    VerifiedEmails: createProductFeatureWithGetters({
        description: "Verified Emails",
        gid: 1213825471019504 as AsanaGid,
        id: 1213825471019504,
        isPlaceholder: false,
        name: "VerifiedEmails",
        teamId: 1201938783120200,
    }),
    ViewOnly: createProductFeatureWithGetters({
        description: "View Only",
        gid: 1208532796954419 as AsanaGid,
        id: 1208532796954419,
        isPlaceholder: false,
        name: "ViewOnly",
        teamId: 1201938783115908,
    }),
    WelcomeEmails: createProductFeatureWithGetters({
        description: "Welcome Emails",
        gid: 1213747772204032 as AsanaGid,
        id: 1213747772204032,
        isPlaceholder: false,
        name: "WelcomeEmails",
        teamId: 1201938783115908,
    }),
    WorkAccessMode: createProductFeatureWithGetters({
        description: "Work Access Mode",
        gid: 1210256462011367 as AsanaGid,
        id: 1210256462011367,
        isPlaceholder: false,
        name: "WorkAccessMode",
        teamId: 1201938783118137,
    }),
    WorkflowBuilder: createProductFeatureWithGetters({
        description: "Workflow Builder",
        gid: 1201748804815165 as AsanaGid,
        id: 1201748804815165,
        isPlaceholder: false,
        name: "WorkflowBuilder",
        teamId: 1207499851450256,
    }),
    WorkflowBundles: createProductFeatureWithGetters({
        description: "Workflow Bundles",
        gid: 1203333332455199 as AsanaGid,
        id: 1203333332455199,
        isPlaceholder: false,
        name: "WorkflowBundles",
        teamId: 1207499851450256,
    }),
    WorkloadSlashCapacityPlanningSlashResourceManagement: createProductFeatureWithGetters({
        description: "Workload / Capacity Planning / Resource Management",
        gid: 1200545794819645 as AsanaGid,
        id: 1200545794819645,
        isPlaceholder: false,
        name: "WorkloadSlashCapacityPlanningSlashResourceManagement",
        teamId: 1201938783125053,
    }),
    YearInReview: createProductFeatureWithGetters({
        description: "Year In Review",
        gid: 1213720394894443 as AsanaGid,
        id: 1213720394894443,
        isPlaceholder: false,
        name: "YearInReview",
        teamId: 1201938783116012,
    }),
} as const;
ProductFeatureRegistry.register(1203777250836750, ProductFeatures.AccessRequests);
ProductFeatureRegistry.register(1200545794674905, ProductFeatures.Accessibility);
ProductFeatureRegistry.register(1200545794674948, ProductFeatures.AccountSettingsDialog);
ProductFeatureRegistry.register(1200962509757741, ProductFeatures.AdminAnnouncements);
ProductFeatureRegistry.register(1211809837567817, ProductFeatures.AdminAppManagement);
ProductFeatureRegistry.register(1203273413927030, ProductFeatures.AdminConsoleAppsSlashAam);
ProductFeatureRegistry.register(1207338998745358, ProductFeatures.AdminConsoleBilling);
ProductFeatureRegistry.register(1204276032079798, ProductFeatures.AdminConsoleCompanyProfile);
ProductFeatureRegistry.register(1201987965640122, ProductFeatures.AdminConsoleComplianceControls);
ProductFeatureRegistry.register(1213706565127713, ProductFeatures.AdminConsoleDivisionUserControls);
ProductFeatureRegistry.register(1200545794674907, ProductFeatures.AdminConsoleInsights);
ProductFeatureRegistry.register(1211800198541870, ProductFeatures.AdminConsoleMemberInviteControlsSlashPermissions);
ProductFeatureRegistry.register(1200545794674908, ProductFeatures.AdminConsoleMembers);
ProductFeatureRegistry.register(1207349559141229, ProductFeatures.AdminConsoleProjectSettings);
ProductFeatureRegistry.register(1209931849396858, ProductFeatures.AdminConsoleSecurity);
ProductFeatureRegistry.register(1213705592186660, ProductFeatures.AdminConsoleSettings);
ProductFeatureRegistry.register(1211800054228695, ProductFeatures.AdminConsoleSharingAndPermissionsSettings);
ProductFeatureRegistry.register(1200545794674909, ProductFeatures.AdminConsoleSlashItOther);
ProductFeatureRegistry.register(1201822361891578, ProductFeatures.AdminConsoleTeams);
ProductFeatureRegistry.register(1210337256260943, ProductFeatures.AdminsAndSuperAdmins);
ProductFeatureRegistry.register(1210712960482097, ProductFeatures.AiTeammates);
ProductFeatureRegistry.register(1207499851450252, ProductFeatures.AiWorkflows);
ProductFeatureRegistry.register(1209448951071474, ProductFeatures.AmbassadorProgram);
ProductFeatureRegistry.register(1211809837567819, ProductFeatures.ApiProxy);
ProductFeatureRegistry.register(1207992118260815, ProductFeatures.AppComponents);
ProductFeatureRegistry.register(1211809837567821, ProductFeatures.AppGallery);
ProductFeatureRegistry.register(1211809837567815, ProductFeatures.AppPublishing);
ProductFeatureRegistry.register(1208345639382019, ProductFeatures.AppreciationsAppreciationsStickers);
ProductFeatureRegistry.register(1201230520339890, ProductFeatures.Approvals);
ProductFeatureRegistry.register(1211307247979418, ProductFeatures.ApprovedWorkspaces);
ProductFeatureRegistry.register(1206491010879590, ProductFeatures.Archiving);
ProductFeatureRegistry.register(1208554985679632, ProductFeatures.AsanaDotComHelpCenter);
ProductFeatureRegistry.register(1200545794674910, ProductFeatures.AsanaDotComWebsiteDashIssues);
ProductFeatureRegistry.register(1200545794674911, ProductFeatures.AsanaDotComWebsiteDashSignDashUpIssues);
ProductFeatureRegistry.register(1202844626108796, ProductFeatures.AttachmentExport);
ProductFeatureRegistry.register(1200545794674912, ProductFeatures.Attachments);
ProductFeatureRegistry.register(1211809837567823, ProductFeatures.AttachmentsAntivirus);
ProductFeatureRegistry.register(1200545794674906, ProductFeatures.AuditLogs);
ProductFeatureRegistry.register(1211307247979420, ProductFeatures.AuthenticatedMembers);
ProductFeatureRegistry.register(1211307262214317, ProductFeatures.Authentication);
ProductFeatureRegistry.register(1211307247979417, ProductFeatures.AuthenticationAdminControls);
ProductFeatureRegistry.register(1213840804691058, ProductFeatures.Autojoin);
ProductFeatureRegistry.register(1211800094781457, ProductFeatures.AutojoinControlsAutomaticallyJoiningUsers);
ProductFeatureRegistry.register(1213730673042629, ProductFeatures.AutomationPermissionUnification);
ProductFeatureRegistry.register(1200545794674913, ProductFeatures.AutomationSlashRules);
ProductFeatureRegistry.register(1213796602733963, ProductFeatures.AutomationsSlashRulesCreateAndEditUi);
ProductFeatureRegistry.register(1202983712617478, ProductFeatures.Backlinks);
ProductFeatureRegistry.register(1213706699946008, ProductFeatures.BillingEmails);
ProductFeatureRegistry.register(1200545794674939, ProductFeatures.BillingSlashLicensing);
ProductFeatureRegistry.register(1213747321962014, ProductFeatures.BillingStateValidator);
ProductFeatureRegistry.register(1213729960162619, ProductFeatures.Billingoverage);
ProductFeatureRegistry.register(1200545794674914, ProductFeatures.Boards);
ProductFeatureRegistry.register(1200545794674915, ProductFeatures.Brief);
ProductFeatureRegistry.register(1206602256130144, ProductFeatures.BulkActions);
ProductFeatureRegistry.register(1211307247979416, ProductFeatures.C2FaSlashMfa);
ProductFeatureRegistry.register(1211809851192162, ProductFeatures.C3PAttachments);
ProductFeatureRegistry.register(1200545794674916, ProductFeatures.Calendar);
ProductFeatureRegistry.register(1205808344350737, ProductFeatures.CelebrationsAndDelight);
ProductFeatureRegistry.register(1213649872452466, ProductFeatures.CollectiveJobsSlashDataModelMigrationsFramework);
ProductFeatureRegistry.register(1207791236350285, ProductFeatures.ColumnFunctions);
ProductFeatureRegistry.register(1203169905349086, ProductFeatures.CommentDraft);
ProductFeatureRegistry.register(1201632682683852, ProductFeatures.Comments);
ProductFeatureRegistry.register(1213223576552564, ProductFeatures.CommercialToGovMigration);
ProductFeatureRegistry.register(1213749676096493, ProductFeatures.CostCenter);
ProductFeatureRegistry.register(1205155316846983, ProductFeatures.CrossRegionShardMigration);
ProductFeatureRegistry.register(1200545794674918, ProductFeatures.CsvExporter);
ProductFeatureRegistry.register(1200545794674917, ProductFeatures.CsvProjectImporter);
ProductFeatureRegistry.register(1208381542853239, ProductFeatures.CsvUserImporter);
ProductFeatureRegistry.register(1210210531188084, ProductFeatures.CustomBranding);
ProductFeatureRegistry.register(1206314051150271, ProductFeatures.CustomFieldsDashCreateNewSlashEdit);
ProductFeatureRegistry.register(1200545794674919, ProductFeatures.CustomFieldsDashListViewSlashTaskPane);
ProductFeatureRegistry.register(1206888854584004, ProductFeatures.CustomFieldsDashPermissions);
ProductFeatureRegistry.register(1213561063886156, ProductFeatures.CustomFieldsDashReferenceField);
ProductFeatureRegistry.register(1208951148852859, ProductFeatures.CustomFieldsDashTimer);
ProductFeatureRegistry.register(1213003209026048, ProductFeatures.CustomFieldsOnUsers);
ProductFeatureRegistry.register(1207161334397479, ProductFeatures.CustomIdShortcuts);
ProductFeatureRegistry.register(1206395906850275, ProductFeatures.CustomOnboarding);
ProductFeatureRegistry.register(1209732821585198, ProductFeatures.CustomTypes);
ProductFeatureRegistry.register(1211307262214319, ProductFeatures.CustomerSandboxes);
ProductFeatureRegistry.register(1202723255651052, ProductFeatures.CustomizeMenu);
ProductFeatureRegistry.register(1200545794674920, ProductFeatures.Dashboards);
ProductFeatureRegistry.register(1206154016511580, ProductFeatures.DataResidency);
ProductFeatureRegistry.register(1213803241805264, ProductFeatures.DataRetentionPolicy);
ProductFeatureRegistry.register(1213020000297415, ProductFeatures.Databases);
ProductFeatureRegistry.register(1200545794674921, ProductFeatures.DatePicker);
ProductFeatureRegistry.register(1200545794674922, ProductFeatures.Deletions);
ProductFeatureRegistry.register(1214021417664312, ProductFeatures.DepartmentCreditAllocations);
ProductFeatureRegistry.register(1200545794674923, ProductFeatures.Dependencies);
ProductFeatureRegistry.register(1200545794674924, ProductFeatures.Desktop);
ProductFeatureRegistry.register(1205370503199108, ProductFeatures.DeveloperConsoleApps);
ProductFeatureRegistry.register(1205380596308329, ProductFeatures.DeveloperConsolePats);
ProductFeatureRegistry.register(1211309663377255, ProductFeatures.DeveloperConsoleRoot);
ProductFeatureRegistry.register(1205370525436945, ProductFeatures.DeveloperDocumentation);
ProductFeatureRegistry.register(1209732790521107, ProductFeatures.DisplaySettings);
ProductFeatureRegistry.register(1211568339775736, ProductFeatures.DivisionsAndDivisionAdmins);
ProductFeatureRegistry.register(1213318522556597, ProductFeatures.DivisionsInPaidOrg);
ProductFeatureRegistry.register(1213793583625120, ProductFeatures.DomainDeletion);
ProductFeatureRegistry.register(1207184712839793, ProductFeatures.DomainExport);
ProductFeatureRegistry.register(1213827675885380, ProductFeatures.DomainState);
ProductFeatureRegistry.register(1213828057763393, ProductFeatures.DomainUserControls);
ProductFeatureRegistry.register(1213825587194770, ProductFeatures.DomainUserState);
ProductFeatureRegistry.register(1205154589322409, ProductFeatures.DomainuserLastActivityTime);
ProductFeatureRegistry.register(1200545794674951, ProductFeatures.Duplication);
ProductFeatureRegistry.register(1213826708542879, ProductFeatures.EmailDomainsAndCompatibility);
ProductFeatureRegistry.register(1200545794674925, ProductFeatures.Emails);
ProductFeatureRegistry.register(1211516875770261, ProductFeatures.ErrorPages429451500503);
ProductFeatureRegistry.register(1208615441684072, ProductFeatures.ExamplesViewer);
ProductFeatureRegistry.register(1204509700530509, ProductFeatures.ExportApi);
ProductFeatureRegistry.register(1203280120666479, ProductFeatures.ExportDomainUsersToCsv);
ProductFeatureRegistry.register(1203280120666532, ProductFeatures.ExportTeamToCsv);
ProductFeatureRegistry.register(1201938783115908, ProductFeatures.FIXME_FeatureOwnedBy_AccountManagement);
ProductFeatureRegistry.register(1201938783112795, ProductFeatures.FIXME_FeatureOwnedBy_AdminEmpowerment);
ProductFeatureRegistry.register(1201938783118137, ProductFeatures.FIXME_FeatureOwnedBy_AdminFoundations);
ProductFeatureRegistry.register(1212780187829199, ProductFeatures.FIXME_FeatureOwnedBy_AgentOrchestration);
ProductFeatureRegistry.register(1212618200576607, ProductFeatures.FIXME_FeatureOwnedBy_AiActivation);
ProductFeatureRegistry.register(1205750666010775, ProductFeatures.FIXME_FeatureOwnedBy_AiChat);
ProductFeatureRegistry.register(1205156694451323, ProductFeatures.FIXME_FeatureOwnedBy_AiDeveloperExperience);
ProductFeatureRegistry.register(1212780187829205, ProductFeatures.FIXME_FeatureOwnedBy_AiPlanning);
ProductFeatureRegistry.register(1205750666010777, ProductFeatures.FIXME_FeatureOwnedBy_AiRetrieval);
ProductFeatureRegistry.register(1212780187829198, ProductFeatures.FIXME_FeatureOwnedBy_AiTeammatesExperience);
ProductFeatureRegistry.register(1209334918520521, ProductFeatures.FIXME_FeatureOwnedBy_AiTeammatesPlatform);
ProductFeatureRegistry.register(1201938783120505, ProductFeatures.FIXME_FeatureOwnedBy_Api);
ProductFeatureRegistry.register(1201938783117087, ProductFeatures.FIXME_FeatureOwnedBy_Authorization);
ProductFeatureRegistry.register(1205156694451327, ProductFeatures.FIXME_FeatureOwnedBy_BackendFrameworks);
ProductFeatureRegistry.register(1205156694451315, ProductFeatures.FIXME_FeatureOwnedBy_CICD);
ProductFeatureRegistry.register(1205156694451313, ProductFeatures.FIXME_FeatureOwnedBy_CellInfrastructure);
ProductFeatureRegistry.register(1201938783117100, ProductFeatures.FIXME_FeatureOwnedBy_CentralizedPermissionsAndRoles);
ProductFeatureRegistry.register(1201938783110766, ProductFeatures.FIXME_FeatureOwnedBy_CollaborativeActions);
ProductFeatureRegistry.register(1212686628515550, ProductFeatures.FIXME_FeatureOwnedBy_CommandCenterAndGoals);
ProductFeatureRegistry.register(1201938783123707, ProductFeatures.FIXME_FeatureOwnedBy_CommunicationsExperience);
ProductFeatureRegistry.register(1208683726234739, ProductFeatures.FIXME_FeatureOwnedBy_CommunicationsIntegrations);
ProductFeatureRegistry.register(1205156694451314, ProductFeatures.FIXME_FeatureOwnedBy_ComputeEnvironment);
ProductFeatureRegistry.register(1212780187829207, ProductFeatures.FIXME_FeatureOwnedBy_ContextualDataImportingAndReporting);
ProductFeatureRegistry.register(1201938783116012, ProductFeatures.FIXME_FeatureOwnedBy_ConversionAndRetention);
ProductFeatureRegistry.register(1212780187829200, ProductFeatures.FIXME_FeatureOwnedBy_Coordinate3);
ProductFeatureRegistry.register(1207662372576376, ProductFeatures.FIXME_FeatureOwnedBy_CoreScienceAndInsightsData);
ProductFeatureRegistry.register(1205156694451318, ProductFeatures.FIXME_FeatureOwnedBy_CoreStorageInfrastructure);
ProductFeatureRegistry.register(1205156694451319, ProductFeatures.FIXME_FeatureOwnedBy_CorporateSecurity);
ProductFeatureRegistry.register(1206489634609658, ProductFeatures.FIXME_FeatureOwnedBy_DataGovernance);
ProductFeatureRegistry.register(1205156694451316, ProductFeatures.FIXME_FeatureOwnedBy_DataInfrastructureServicesAndTooling);
ProductFeatureRegistry.register(1209346087003708, ProductFeatures.FIXME_FeatureOwnedBy_DataPlatformInfrastructure);
ProductFeatureRegistry.register(1212639887951216, ProductFeatures.FIXME_FeatureOwnedBy_DefinitionAndCycleManagement);
ProductFeatureRegistry.register(1201938783125163, ProductFeatures.FIXME_FeatureOwnedBy_DependenciesAndPortfolios);
ProductFeatureRegistry.register(1205156694451322, ProductFeatures.FIXME_FeatureOwnedBy_DesignSystems);
ProductFeatureRegistry.register(1209334918520524, ProductFeatures.FIXME_FeatureOwnedBy_Desktop);
ProductFeatureRegistry.register(1211712201462113, ProductFeatures.FIXME_FeatureOwnedBy_DetectionEngineering);
ProductFeatureRegistry.register(1212639887951215, ProductFeatures.FIXME_FeatureOwnedBy_DeveloperEcosystemPlusIde);
ProductFeatureRegistry.register(1209334918520526, ProductFeatures.FIXME_FeatureOwnedBy_DeveloperInfrastructure);
ProductFeatureRegistry.register(1209334918520530, ProductFeatures.FIXME_FeatureOwnedBy_DeveloperTooling);
ProductFeatureRegistry.register(1201938783120200, ProductFeatures.FIXME_FeatureOwnedBy_DomainDeployment);
ProductFeatureRegistry.register(1205156694451324, ProductFeatures.FIXME_FeatureOwnedBy_EnterpriseInfrastructure);
ProductFeatureRegistry.register(1212620786456030, ProductFeatures.FIXME_FeatureOwnedBy_ExecutiveDashboards);
ProductFeatureRegistry.register(1207227822527493, ProductFeatures.FIXME_FeatureOwnedBy_Fibers);
ProductFeatureRegistry.register(1201938783110611, ProductFeatures.FIXME_FeatureOwnedBy_FirstExperience);
ProductFeatureRegistry.register(1201938783125006, ProductFeatures.FIXME_FeatureOwnedBy_Goals);
ProductFeatureRegistry.register(1212639887951217, ProductFeatures.FIXME_FeatureOwnedBy_InitiativeTracking);
ProductFeatureRegistry.register(1209334918520520, ProductFeatures.FIXME_FeatureOwnedBy_IntegrationsPlatform);
ProductFeatureRegistry.register(1201938783115993, ProductFeatures.FIXME_FeatureOwnedBy_Licensing);
ProductFeatureRegistry.register(1206367527165562, ProductFeatures.FIXME_FeatureOwnedBy_LlmFoundations);
ProductFeatureRegistry.register(1205156694451320, ProductFeatures.FIXME_FeatureOwnedBy_LoggingAndExperiments);
ProductFeatureRegistry.register(1205156694451328, ProductFeatures.FIXME_FeatureOwnedBy_LunaDb);
ProductFeatureRegistry.register(1205156694451312, ProductFeatures.FIXME_FeatureOwnedBy_LunaServer);
ProductFeatureRegistry.register(1209334918520522, ProductFeatures.FIXME_FeatureOwnedBy_MobileBaltic);
ProductFeatureRegistry.register(1201938783121557, ProductFeatures.FIXME_FeatureOwnedBy_MobileFoundations);
ProductFeatureRegistry.register(1209334918520523, ProductFeatures.FIXME_FeatureOwnedBy_MobileTatra);
ProductFeatureRegistry.register(1209111568205366, ProductFeatures.FIXME_FeatureOwnedBy_NoTeamOrIndividualAor);
ProductFeatureRegistry.register(1211723727646122, ProductFeatures.FIXME_FeatureOwnedBy_P3Efforts);
ProductFeatureRegistry.register(1213646054301301, ProductFeatures.FIXME_FeatureOwnedBy_P3Services);
ProductFeatureRegistry.register(1201938783116027, ProductFeatures.FIXME_FeatureOwnedBy_Partners);
ProductFeatureRegistry.register(1201938783115984, ProductFeatures.FIXME_FeatureOwnedBy_PaymentPlatform);
ProductFeatureRegistry.register(1205156694451317, ProductFeatures.FIXME_FeatureOwnedBy_PerformanceAndScalability);
ProductFeatureRegistry.register(1209334918520525, ProductFeatures.FIXME_FeatureOwnedBy_PermissionsAndRoleControls);
ProductFeatureRegistry.register(1207233889608592, ProductFeatures.FIXME_FeatureOwnedBy_PlatformInsights);
ProductFeatureRegistry.register(1212780187829204, ProductFeatures.FIXME_FeatureOwnedBy_PlatformReliability);
ProductFeatureRegistry.register(1205156694451334, ProductFeatures.FIXME_FeatureOwnedBy_ProductFrameworkVelocity);
ProductFeatureRegistry.register(1213970367453979, ProductFeatures.FIXME_FeatureOwnedBy_ProductInfrastructure);
ProductFeatureRegistry.register(1209335449303424, ProductFeatures.FIXME_FeatureOwnedBy_ProjectExecution);
ProductFeatureRegistry.register(1208094334359485, ProductFeatures.FIXME_FeatureOwnedBy_ProjectPlanning);
ProductFeatureRegistry.register(1208813380039900, ProductFeatures.FIXME_FeatureOwnedBy_QuerySystemAndAccessControl);
ProductFeatureRegistry.register(1211712201462115, ProductFeatures.FIXME_FeatureOwnedBy_RedTeam);
ProductFeatureRegistry.register(1212698447685235, ProductFeatures.FIXME_FeatureOwnedBy_ReferenceAnything);
ProductFeatureRegistry.register(1207891918931448, ProductFeatures.FIXME_FeatureOwnedBy_ReportingConnections);
ProductFeatureRegistry.register(1212686628515551, ProductFeatures.FIXME_FeatureOwnedBy_ReportingFoundations);
ProductFeatureRegistry.register(1201938783125053, ProductFeatures.FIXME_FeatureOwnedBy_ResourceManagement);
ProductFeatureRegistry.register(1205156694451333, ProductFeatures.FIXME_FeatureOwnedBy_RiskAndCompliance);
ProductFeatureRegistry.register(1207499851450256, ProductFeatures.FIXME_FeatureOwnedBy_RulesExperience);
ProductFeatureRegistry.register(1208094334359484, ProductFeatures.FIXME_FeatureOwnedBy_RulesPlatform);
ProductFeatureRegistry.register(1211028188011209, ProductFeatures.FIXME_FeatureOwnedBy_RulesPower);
ProductFeatureRegistry.register(1212780187829202, ProductFeatures.FIXME_FeatureOwnedBy_SecurityArchitecture);
ProductFeatureRegistry.register(1212780187829203, ProductFeatures.FIXME_FeatureOwnedBy_SecurityDevelopment);
ProductFeatureRegistry.register(1212780187829206, ProductFeatures.FIXME_FeatureOwnedBy_ServicesIntegrations);
ProductFeatureRegistry.register(1209346461345181, ProductFeatures.FIXME_FeatureOwnedBy_SiteReliabilityEngineering);
ProductFeatureRegistry.register(1212780187829201, ProductFeatures.FIXME_FeatureOwnedBy_Src);
ProductFeatureRegistry.register(1209334918520528, ProductFeatures.FIXME_FeatureOwnedBy_StorageReliabilityAndScalability);
ProductFeatureRegistry.register(1211712201462114, ProductFeatures.FIXME_FeatureOwnedBy_ThreatResponse);
ProductFeatureRegistry.register(1212780187829208, ProductFeatures.FIXME_FeatureOwnedBy_TicketingAndWorkOrchestration);
ProductFeatureRegistry.register(1205800366225427, ProductFeatures.FIXME_FeatureOwnedBy_TimeAndMoney);
ProductFeatureRegistry.register(1201938783126236, ProductFeatures.FIXME_FeatureOwnedBy_TrackAnything);
ProductFeatureRegistry.register(1201938783114873, ProductFeatures.FIXME_FeatureOwnedBy_ValueDiscovery);
ProductFeatureRegistry.register(1208094334359486, ProductFeatures.FIXME_FeatureOwnedBy_WorkflowDelivery);
ProductFeatureRegistry.register(-1, ProductFeatures.FIXME_NoFeature);
ProductFeatureRegistry.register(1213705335373143, ProductFeatures.FeatureFlags);
ProductFeatureRegistry.register(1200545794674926, ProductFeatures.FormsCreationSlashEdit);
ProductFeatureRegistry.register(1206388076212207, ProductFeatures.FormsSubmission);
ProductFeatureRegistry.register(1205207622849063, ProductFeatures.Gantt);
ProductFeatureRegistry.register(1208554686820355, ProductFeatures.GoalsAi);
ProductFeatureRegistry.register(1200545794674927, ProductFeatures.GoalsCompanyListView);
ProductFeatureRegistry.register(1206423323008122, ProductFeatures.GoalsCreation);
ProductFeatureRegistry.register(1206423323008123, ProductFeatures.GoalsEditing);
ProductFeatureRegistry.register(1211429154834182, ProductFeatures.GoalsGrid);
ProductFeatureRegistry.register(1206423323008124, ProductFeatures.GoalsHeader);
ProductFeatureRegistry.register(1208076352477976, ProductFeatures.GoalsMapSlashVisualization);
ProductFeatureRegistry.register(1206423323008126, ProductFeatures.GoalsTeamAndPersonalListView);
ProductFeatureRegistry.register(1206423323008125, ProductFeatures.GoalsViewing);
ProductFeatureRegistry.register(1211307247979415, ProductFeatures.GoogleSso);
ProductFeatureRegistry.register(1211058158772785, ProductFeatures.GrantPortfolioMembersProjectAccess);
ProductFeatureRegistry.register(1201534808454756, ProductFeatures.Guests);
ProductFeatureRegistry.register(1209469523870384, ProductFeatures.Hipaa);
ProductFeatureRegistry.register(1211307262214318, ProductFeatures.HipaaEng);
ProductFeatureRegistry.register(1200545794674928, ProductFeatures.Home);
ProductFeatureRegistry.register(1202058910677392, ProductFeatures.Hovercard);
ProductFeatureRegistry.register(1200545794674930, ProductFeatures.InboxSlashNotifications);
ProductFeatureRegistry.register(1210279122223719, ProductFeatures.IntegrationAdobeCreativeCloud);
ProductFeatureRegistry.register(1211809837567824, ProductFeatures.IntegrationBoxRules);
ProductFeatureRegistry.register(1211809837567825, ProductFeatures.IntegrationBynder);
ProductFeatureRegistry.register(1212372712832511, ProductFeatures.IntegrationChatgpt);
ProductFeatureRegistry.register(1204931878573492, ProductFeatures.IntegrationChromeExtension);
ProductFeatureRegistry.register(1212372712832512, ProductFeatures.IntegrationClaude);
ProductFeatureRegistry.register(1211809837567826, ProductFeatures.IntegrationConfluence);
ProductFeatureRegistry.register(1211809837567827, ProductFeatures.IntegrationDocusign);
ProductFeatureRegistry.register(1211809837567828, ProductFeatures.IntegrationDropboxRules);
ProductFeatureRegistry.register(1211789764851100, ProductFeatures.IntegrationFbWorkplace);
ProductFeatureRegistry.register(1211809837567829, ProductFeatures.IntegrationFigma);
ProductFeatureRegistry.register(1211809837567830, ProductFeatures.IntegrationFreshdesk);
ProductFeatureRegistry.register(1210279122223721, ProductFeatures.IntegrationGithubRulesPlusAppComponent);
ProductFeatureRegistry.register(1211809837567831, ProductFeatures.IntegrationGmailRules);
ProductFeatureRegistry.register(1207059829460070, ProductFeatures.IntegrationGmailSyncAndWorkspaceAddOn);
ProductFeatureRegistry.register(1211809837567832, ProductFeatures.IntegrationGoogleCalendarRulesPlusAppComponent);
ProductFeatureRegistry.register(1211809851192177, ProductFeatures.IntegrationGoogleChat);
ProductFeatureRegistry.register(1211809837567833, ProductFeatures.IntegrationGoogleDrive);
ProductFeatureRegistry.register(1204931522791106, ProductFeatures.IntegrationGoogleSheetsSlashMicrosoftExcelSync);
ProductFeatureRegistry.register(1211809837567834, ProductFeatures.IntegrationHubspotRules);
ProductFeatureRegistry.register(1211809837567835, ProductFeatures.IntegrationIntercom);
ProductFeatureRegistry.register(1211083730843256, ProductFeatures.IntegrationJiraCloudRulesPlusSync);
ProductFeatureRegistry.register(1210279122223722, ProductFeatures.IntegrationJiraDataCenterRulesPlusAppComponent);
ProductFeatureRegistry.register(1211809837567836, ProductFeatures.IntegrationMailchimp);
ProductFeatureRegistry.register(1211809837567818, ProductFeatures.IntegrationMicrosoftEntra);
ProductFeatureRegistry.register(1211809837567812, ProductFeatures.IntegrationMicrosoftIntune);
ProductFeatureRegistry.register(1211809851192170, ProductFeatures.IntegrationMicrosoftTeams);
ProductFeatureRegistry.register(1211809837567838, ProductFeatures.IntegrationNotion);
ProductFeatureRegistry.register(1211809837567840, ProductFeatures.IntegrationOnedriveAttachments);
ProductFeatureRegistry.register(1211809837567839, ProductFeatures.IntegrationOnedriveRules);
ProductFeatureRegistry.register(1207059829460069, ProductFeatures.IntegrationOutlookAddDashIn);
ProductFeatureRegistry.register(1211809837567841, ProductFeatures.IntegrationOutlookCalendarRulesPlusSync);
ProductFeatureRegistry.register(1211809837970076, ProductFeatures.IntegrationOutlookEmailRules);
ProductFeatureRegistry.register(1211809837970077, ProductFeatures.IntegrationPagerduty);
ProductFeatureRegistry.register(1210279122223720, ProductFeatures.IntegrationPowerBiDataConnector);
ProductFeatureRegistry.register(1213749795059109, ProductFeatures.IntegrationProjectNotifications);
ProductFeatureRegistry.register(1211789641119301, ProductFeatures.IntegrationReportingApi);
ProductFeatureRegistry.register(1210279150625531, ProductFeatures.IntegrationSalesforceConnectorPlusSalesforceForGoals);
ProductFeatureRegistry.register(1211809837970078, ProductFeatures.IntegrationSalesforceRulesPlusSync);
ProductFeatureRegistry.register(1210279122223723, ProductFeatures.IntegrationServicenow);
ProductFeatureRegistry.register(1210210475138044, ProductFeatures.IntegrationSlack);
ProductFeatureRegistry.register(1211809837567814, ProductFeatures.IntegrationSplunk);
ProductFeatureRegistry.register(1204931525038404, ProductFeatures.IntegrationTableauWebDataConnector);
ProductFeatureRegistry.register(1211809837970081, ProductFeatures.IntegrationTwilio);
ProductFeatureRegistry.register(1204883762450019, ProductFeatures.IntegrationVimeo);
ProductFeatureRegistry.register(1210279122223724, ProductFeatures.IntegrationZendeskRulesPlusExtension);
ProductFeatureRegistry.register(1211809837970082, ProductFeatures.IntegrationZoomExtensionPlusRules);
ProductFeatureRegistry.register(1201273950269451, ProductFeatures.InternationalizationI18N);
ProductFeatureRegistry.register(1202831631677207, ProductFeatures.InvitationsSlashInvites);
ProductFeatureRegistry.register(1213774534124910, ProductFeatures.IpAllowlisting);
ProductFeatureRegistry.register(1213875902126280, ProductFeatures.JoinTeamRequestEmails);
ProductFeatureRegistry.register(1211516875770262, ProductFeatures.LearningHub);
ProductFeatureRegistry.register(1213749031085360, ProductFeatures.LicenseAssignment);
ProductFeatureRegistry.register(1213675809881146, ProductFeatures.LicenseManagement);
ProductFeatureRegistry.register(1213747817362794, ProductFeatures.LicenseRequest);
ProductFeatureRegistry.register(1211058158772787, ProductFeatures.LimitedAccessMembers);
ProductFeatureRegistry.register(1205055736387420, ProductFeatures.LlmSlashAiFeaturesVocSlashProdoppOnly);
ProductFeatureRegistry.register(1200545794674933, ProductFeatures.Login);
ProductFeatureRegistry.register(1200545794674934, ProductFeatures.Lunadb);
ProductFeatureRegistry.register(1213621351527859, ProductFeatures.LunadbScvTesting);
ProductFeatureRegistry.register(1204312445149094, ProductFeatures.MachineLearningAdminControls);
ProductFeatureRegistry.register(1210757695780942, ProductFeatures.McpServer);
ProductFeatureRegistry.register(1204737984291647, ProductFeatures.MemberCountDenormalizations);
ProductFeatureRegistry.register(1200545794674935, ProductFeatures.MessagingSlashMessages);
ProductFeatureRegistry.register(1200545794674936, ProductFeatures.Milestones);
ProductFeatureRegistry.register(1200545794674937, ProductFeatures.MobileAndroid);
ProductFeatureRegistry.register(1211513084708410, ProductFeatures.MobileDashAccountAndOtherBugs);
ProductFeatureRegistry.register(1211513084024150, ProductFeatures.MobileGoalsMyTasksPortfolioTaskDetailsProjects);
ProductFeatureRegistry.register(1209733072137700, ProductFeatures.MobileInbox);
ProductFeatureRegistry.register(1200545794674938, ProductFeatures.MobileIos);
ProductFeatureRegistry.register(1211513081694658, ProductFeatures.MobileNux);
ProductFeatureRegistry.register(1212987088341250, ProductFeatures.MultiDashOrgDeploymentMod);
ProductFeatureRegistry.register(1202277530313259, ProductFeatures.MultiDashSelectTaskToolbar);
ProductFeatureRegistry.register(1213828232282382, ProductFeatures.MultiFactorAuthentication);
ProductFeatureRegistry.register(1211058158772786, ProductFeatures.MultihomingPermission);
ProductFeatureRegistry.register(1200545794674940, ProductFeatures.MyTasks);
ProductFeatureRegistry.register(1207935936905048, ProductFeatures.MyTasksDashSubtasks);
ProductFeatureRegistry.register(1213892387760296, ProductFeatures.NeedsYourAttentionHomeWidget);
ProductFeatureRegistry.register(1213839219043106, ProductFeatures.NewUserDashboard);
ProductFeatureRegistry.register(1213129290214119, ProductFeatures.Notes);
ProductFeatureRegistry.register(1213751013083993, ProductFeatures.Notifications);
ProductFeatureRegistry.register(1201361965819455, ProductFeatures.NuxSlashNewUserExperienceSlashOnboardingFlow);
ProductFeatureRegistry.register(1, ProductFeatures.ObjectsCloner);
ProductFeatureRegistry.register(1211809837567813, ProductFeatures.Okta);
ProductFeatureRegistry.register(1200545794820763, ProductFeatures.OtherVocOnly);
ProductFeatureRegistry.register(1210266096140126, ProductFeatures.Otto);
ProductFeatureRegistry.register(1213898983496192, ProductFeatures.OutOfOfficeSlashOoo);
ProductFeatureRegistry.register(1213988316599015, ProductFeatures.P3Agencies);
ProductFeatureRegistry.register(1211855805740116, ProductFeatures.P3Dev);
ProductFeatureRegistry.register(1213091462031054, ProductFeatures.P3It);
ProductFeatureRegistry.register(1200545794674943, ProductFeatures.PageLoad);
ProductFeatureRegistry.register(1213748065384622, ProductFeatures.PartyLicenseDenormalizations);
ProductFeatureRegistry.register(1213750400659892, ProductFeatures.PartyLicenseSync);
ProductFeatureRegistry.register(1209346709959592, ProductFeatures.PauseMember);
ProductFeatureRegistry.register(1209379302973019, ProductFeatures.PdfExport);
ProductFeatureRegistry.register(1200545794674944, ProductFeatures.Performance);
ProductFeatureRegistry.register(1210266174758579, ProductFeatures.Phoenix);
ProductFeatureRegistry.register(1200545794674945, ProductFeatures.PlatformSlashApi);
ProductFeatureRegistry.register(1206422825780280, ProductFeatures.PortfolioIndexPage);
ProductFeatureRegistry.register(1200545794674946, ProductFeatures.PortfolioListTab);
ProductFeatureRegistry.register(1207745348373371, ProductFeatures.PortfolioNotifications);
ProductFeatureRegistry.register(1206424787522224, ProductFeatures.PortfolioProgressTab);
ProductFeatureRegistry.register(1206422825780279, ProductFeatures.PortfolioRightPane);
ProductFeatureRegistry.register(1207745348373372, ProductFeatures.PortfolioRules);
ProductFeatureRegistry.register(1207849702715476, ProductFeatures.PortfolioSals);
ProductFeatureRegistry.register(1213836186524177, ProductFeatures.PortfolioStartStates);
ProductFeatureRegistry.register(1206945894013640, ProductFeatures.PortfolioTimelineTab);
ProductFeatureRegistry.register(1213709314867046, ProductFeatures.PremiumFeatureFramework);
ProductFeatureRegistry.register(1213747031650080, ProductFeatures.PriceUp);
ProductFeatureRegistry.register(1200545794674947, ProductFeatures.PrintAndShare);
ProductFeatureRegistry.register(1213983071090539, ProductFeatures.ProductLimits);
ProductFeatureRegistry.register(1204385768795468, ProductFeatures.ProfilePhotos);
ProductFeatureRegistry.register(1204795074991859, ProductFeatures.ProjectBrief);
ProductFeatureRegistry.register(1211227890987939, ProductFeatures.ProjectBudgets);
ProductFeatureRegistry.register(1201327238290930, ProductFeatures.ProjectCreationDialog);
ProductFeatureRegistry.register(1213891580823227, ProductFeatures.ProjectDirectory);
ProductFeatureRegistry.register(1207049080938498, ProductFeatures.ProjectHeader);
ProductFeatureRegistry.register(1200545794674963, ProductFeatures.ProjectListView);
ProductFeatureRegistry.register(1200545794674949, ProductFeatures.ProjectMembership);
ProductFeatureRegistry.register(1200545794674942, ProductFeatures.ProjectOverview);
ProductFeatureRegistry.register(1209732924802678, ProductFeatures.ProjectPermissions);
ProductFeatureRegistry.register(1211724204919218, ProductFeatures.ProjectPortfolioInheritance);
ProductFeatureRegistry.register(1202724743275883, ProductFeatures.ProjectTemplates);
ProductFeatureRegistry.register(1203961130827584, ProductFeatures.ProjectsDashOtherFeatures);
ProductFeatureRegistry.register(1202009100609507, ProductFeatures.ProminentJoinBanner);
ProductFeatureRegistry.register(1211517259346527, ProductFeatures.PromptToProject);
ProductFeatureRegistry.register(1201190388598931, ProductFeatures.Proofing);
ProductFeatureRegistry.register(1213559082647303, ProductFeatures.PushSender);
ProductFeatureRegistry.register(1202458998294664, ProductFeatures.QuickAddSlashPopoutDashMessagesInclPublished);
ProductFeatureRegistry.register(1202458998294665, ProductFeatures.QuickAddSlashPopoutDashOuterLayout);
ProductFeatureRegistry.register(1200545794674950, ProductFeatures.QuickAddSlashPopoutDashTaskDrafts);
ProductFeatureRegistry.register(1209404130696255, ProductFeatures.RagPlatform);
ProductFeatureRegistry.register(1209237899031807, ProductFeatures.Rbac);
ProductFeatureRegistry.register(1202831631677206, ProductFeatures.ReadDashOnlyLinksSlashLoggedOutViews);
ProductFeatureRegistry.register(1210105678092407, ProductFeatures.RecommendedEdits);
ProductFeatureRegistry.register(1213561063886163, ProductFeatures.RecordsAndDatabases);
ProductFeatureRegistry.register(1213648037500318, ProductFeatures.RemoteJobFramework);
ProductFeatureRegistry.register(1213891145544615, ProductFeatures.RemoteJobInfra);
ProductFeatureRegistry.register(1200545794674952, ProductFeatures.Reporting);
ProductFeatureRegistry.register(1200545794674953, ProductFeatures.RolesAndPermissionsAuthorization);
ProductFeatureRegistry.register(1211307247979414, ProductFeatures.Saml);
ProductFeatureRegistry.register(1205484415234803, ProductFeatures.SavedViews);
ProductFeatureRegistry.register(1205401208040951, ProductFeatures.Scheduling);
ProductFeatureRegistry.register(1201832980397724, ProductFeatures.ScimUserProvisioning);
ProductFeatureRegistry.register(1207992118260801, ProductFeatures.ScriptActions);
ProductFeatureRegistry.register(1213730306035576, ProductFeatures.Scvtesting);
ProductFeatureRegistry.register(1205380604982438, ProductFeatures.SdksClientLibraries);
ProductFeatureRegistry.register(1200545794674954, ProductFeatures.Search);
ProductFeatureRegistry.register(1206246499268529, ProductFeatures.SearchNavUi);
ProductFeatureRegistry.register(1200545794674955, ProductFeatures.Sections);
ProductFeatureRegistry.register(1200545794674956, ProductFeatures.SecuritySlashPrivacy);
ProductFeatureRegistry.register(1213722594853165, ProductFeatures.SelfDashServeTrials);
ProductFeatureRegistry.register(1213720400519863, ProductFeatures.ServiceBoundariesOncallRotation);
ProductFeatureRegistry.register(1205105416665109, ProductFeatures.ShareModal);
ProductFeatureRegistry.register(1204102189483774, ProductFeatures.SharedWithOrg);
ProductFeatureRegistry.register(1200545794674957, ProductFeatures.SidebarSlashTopbar);
ProductFeatureRegistry.register(1200545794674958, ProductFeatures.SignupAndRegistration);
ProductFeatureRegistry.register(1207173914989796, ProductFeatures.SmartCharts);
ProductFeatureRegistry.register(1206649954423694, ProductFeatures.SmartChat);
ProductFeatureRegistry.register(1206649954423693, ProductFeatures.SmartDigests);
ProductFeatureRegistry.register(1206649954423695, ProductFeatures.SmartEditor);
ProductFeatureRegistry.register(1206660203543688, ProductFeatures.SmartFields);
ProductFeatureRegistry.register(1210871194426788, ProductFeatures.SmartImport);
ProductFeatureRegistry.register(1206649954423692, ProductFeatures.SmartStatus);
ProductFeatureRegistry.register(1206660203543687, ProductFeatures.SmartSummary);
ProductFeatureRegistry.register(1200545794674932, ProductFeatures.SolDesignSystemComponents);
ProductFeatureRegistry.register(1200545794674959, ProductFeatures.SortsAndFilters);
ProductFeatureRegistry.register(1207458802784979, ProductFeatures.Sspm);
ProductFeatureRegistry.register(1209733068631181, ProductFeatures.StarredSlashFavorites);
ProductFeatureRegistry.register(1213000471316769, ProductFeatures.StatusUpdateTemplates);
ProductFeatureRegistry.register(1200545794674961, ProductFeatures.StatusUpdates);
ProductFeatureRegistry.register(1204241581238022, ProductFeatures.StoryFeed);
ProductFeatureRegistry.register(1213747894309275, ProductFeatures.SyncBillingDataRemoteJob);
ProductFeatureRegistry.register(1201873189578762, ProductFeatures.Tags);
ProductFeatureRegistry.register(1213736673197350, ProductFeatures.TaskLoadingInPots);
ProductFeatureRegistry.register(1208851595522019, ProductFeatures.TaskPaneDashAssigneeProjects);
ProductFeatureRegistry.register(1200545794674964, ProductFeatures.TaskPaneDashAttachments);
ProductFeatureRegistry.register(1202118418019966, ProductFeatures.TaskPaneDashComments);
ProductFeatureRegistry.register(1202111482831617, ProductFeatures.TaskPaneDashCustomFields);
ProductFeatureRegistry.register(1209378915929251, ProductFeatures.TaskPaneDashDueDate);
ProductFeatureRegistry.register(1202111482834767, ProductFeatures.TaskPaneDashOtherComponents);
ProductFeatureRegistry.register(1211024606535616, ProductFeatures.TaskPaneDashStoryFeed);
ProductFeatureRegistry.register(1203831859222133, ProductFeatures.TaskPaneDashSubtasks);
ProductFeatureRegistry.register(1202111482834798, ProductFeatures.TaskPaneDashTaskTemplates);
ProductFeatureRegistry.register(1202111482836023, ProductFeatures.TaskPaneDashTextEditor);
ProductFeatureRegistry.register(1202724743276950, ProductFeatures.TaskTemplates);
ProductFeatureRegistry.register(1203295936763732, ProductFeatures.TeamAdmins);
ProductFeatureRegistry.register(1203365530169986, ProductFeatures.TeamBrowser);
ProductFeatureRegistry.register(1208604525376614, ProductFeatures.TeamKnowledgeTabAndHovercards);
ProductFeatureRegistry.register(1211441318888946, ProductFeatures.TeamMembersGrid);
ProductFeatureRegistry.register(1204350453253094, ProductFeatures.TeamMembership);
ProductFeatureRegistry.register(1200545794674965, ProductFeatures.TeamPage);
ProductFeatureRegistry.register(1202150714133534, ProductFeatures.TeamSettingsAndTeamCreation);
ProductFeatureRegistry.register(1204311252290029, ProductFeatures.TeamSharing);
ProductFeatureRegistry.register(1208719167791602, ProductFeatures.TeamlessProjects);
ProductFeatureRegistry.register(1200545794674966, ProductFeatures.Templates);
ProductFeatureRegistry.register(1200545794815611, ProductFeatures.TextEditor);
ProductFeatureRegistry.register(1204574645382240, ProductFeatures.TextEditorToolbar);
ProductFeatureRegistry.register(1200545794674967, ProductFeatures.TimeTracking);
ProductFeatureRegistry.register(1200545794817633, ProductFeatures.Timeline);
ProductFeatureRegistry.register(1209002440627335, ProductFeatures.Timesheets);
ProductFeatureRegistry.register(1213695293142362, ProductFeatures.TimesheetsAndBudgetsSelfDashServe);
ProductFeatureRegistry.register(1205733403985692, ProductFeatures.Toasts);
ProductFeatureRegistry.register(1208118273381269, ProductFeatures.Trashing);
ProductFeatureRegistry.register(1213720703522164, ProductFeatures.TrialUp);
ProductFeatureRegistry.register(1213689993918347, ProductFeatures.UsageFramework);
ProductFeatureRegistry.register(1211307262214316, ProductFeatures.UserAndDomainSwitcher);
ProductFeatureRegistry.register(1203554262556498, ProductFeatures.UserDeDashIdentification);
ProductFeatureRegistry.register(1201534808456854, ProductFeatures.UserDeactivation);
ProductFeatureRegistry.register(1205274075985836, ProductFeatures.UserMerging);
ProductFeatureRegistry.register(1205741281982474, ProductFeatures.UserOrDomainSwitcher);
ProductFeatureRegistry.register(1213829205618117, ProductFeatures.UserPasswords);
ProductFeatureRegistry.register(1202955877636468, ProductFeatures.UserProfile);
ProductFeatureRegistry.register(1211571419465564, ProductFeatures.UserProfileColorblindMode);
ProductFeatureRegistry.register(1205274075985835, ProductFeatures.UserReactivation);
ProductFeatureRegistry.register(1213825471019504, ProductFeatures.VerifiedEmails);
ProductFeatureRegistry.register(1208532796954419, ProductFeatures.ViewOnly);
ProductFeatureRegistry.register(1213747772204032, ProductFeatures.WelcomeEmails);
ProductFeatureRegistry.register(1210256462011367, ProductFeatures.WorkAccessMode);
ProductFeatureRegistry.register(1201748804815165, ProductFeatures.WorkflowBuilder);
ProductFeatureRegistry.register(1203333332455199, ProductFeatures.WorkflowBundles);
ProductFeatureRegistry.register(1200545794819645, ProductFeatures.WorkloadSlashCapacityPlanningSlashResourceManagement);
ProductFeatureRegistry.register(1213720394894443, ProductFeatures.YearInReview);
