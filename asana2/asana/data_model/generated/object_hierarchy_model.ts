import type { ConcreteSubtypes as GenericConcreteSubtypes, Supertypes, Subtypes as GenericSubtypes, RegistryName as GenericRegistryName, } from "luna/tools/data_model_types/object_hierarchy_model";
import type * as ObjectIdGeneric from "luna/tools/data_model_types/object_id_generic";
export type ObjectHierarchyModel = {
    Types: {
        StateObject: {
            supertypes: "StateObject";
            subtypes: "StateObject" | Subtypes<"WorldObject">;
            concreteSubtypes: ConcreteSubtypes<"WorldObject">;
            registryName: "StateObject";
        };
        WorldObject: {
            supertypes: "WorldObject" | Supertypes<ObjectHierarchyModel, "StateObject">;
            subtypes: "WorldObject" | Subtypes<"DomainShardedWorldObject"> | Subtypes<"UserShardedWorldObject"> | Subtypes<"MasterShardedWorldObject"> | Subtypes<"DistributedJobRecord"> | Subtypes<"GlobalIndexRecord"> | Subtypes<"MockSelfScopedWorldObject"> | Subtypes<"ShardMigrationRecord"> | Subtypes<"ShardedClientInstance">;
            concreteSubtypes: ConcreteSubtypes<"DomainShardedWorldObject"> | ConcreteSubtypes<"UserShardedWorldObject"> | ConcreteSubtypes<"MasterShardedWorldObject"> | ConcreteSubtypes<"DistributedJobRecord"> | ConcreteSubtypes<"GlobalIndexRecord"> | ConcreteSubtypes<"MockSelfScopedWorldObject"> | ConcreteSubtypes<"ShardMigrationRecord"> | ConcreteSubtypes<"ShardedClientInstance">;
            registryName: "WorldObject";
        };
        DomainShardedWorldObject: {
            supertypes: "DomainShardedWorldObject" | Supertypes<ObjectHierarchyModel, "WorldObject">;
            subtypes: "DomainShardedWorldObject" | Subtypes<"DomainPropertyShardedWorldObject"> | Subtypes<"AbstractBroadcastSubscription"> | Subtypes<"ActionRequestable"> | Subtypes<"TScpResource"> | Subtypes<"TFavoriteable"> | Subtypes<"TStoryParent"> | Subtypes<"TCommentable"> | Subtypes<"AiStudioRateLimitedInboxThread"> | Subtypes<"TAutomationAssignable"> | Subtypes<"TBroadcastRecipient"> | Subtypes<"TAiTeammateExecutionTarget"> | Subtypes<"DirectSubscriptionBaseObject"> | Subtypes<"TAdministrativeScope"> | Subtypes<"TAdminConsoleAdminableGroup"> | Subtypes<"Party"> | Subtypes<"Domain"> | Subtypes<"TNameable"> | Subtypes<"GenericLlmResult"> | Subtypes<"TBroadcaster"> | Subtypes<"TConfigurableBroadcaster"> | Subtypes<"TDiscussionParent"> | Subtypes<"TShareableInheritance"> | Subtypes<"TEventOrReference"> | Subtypes<"PrimaryEventData"> | Subtypes<"TEventParent">;
            concreteSubtypes: ConcreteSubtypes<"DomainPropertyShardedWorldObject"> | ConcreteSubtypes<"AbstractBroadcastSubscription"> | ConcreteSubtypes<"ActionRequestable"> | ConcreteSubtypes<"TScpResource"> | ConcreteSubtypes<"TFavoriteable"> | ConcreteSubtypes<"TStoryParent"> | ConcreteSubtypes<"TCommentable"> | ConcreteSubtypes<"AiStudioRateLimitedInboxThread"> | ConcreteSubtypes<"TAutomationAssignable"> | ConcreteSubtypes<"TBroadcastRecipient"> | ConcreteSubtypes<"TAiTeammateExecutionTarget"> | ConcreteSubtypes<"DirectSubscriptionBaseObject"> | ConcreteSubtypes<"TAdministrativeScope"> | ConcreteSubtypes<"TAdminConsoleAdminableGroup"> | ConcreteSubtypes<"Party"> | ConcreteSubtypes<"Domain"> | ConcreteSubtypes<"TNameable"> | ConcreteSubtypes<"GenericLlmResult"> | ConcreteSubtypes<"TBroadcaster"> | ConcreteSubtypes<"TConfigurableBroadcaster"> | ConcreteSubtypes<"TDiscussionParent"> | ConcreteSubtypes<"TShareableInheritance"> | ConcreteSubtypes<"TEventOrReference"> | ConcreteSubtypes<"PrimaryEventData"> | ConcreteSubtypes<"TEventParent">;
            registryName: "DomainShardedWorldObject";
        };
        DomainPropertyShardedWorldObject: {
            supertypes: "DomainPropertyShardedWorldObject" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject">;
            subtypes: "DomainPropertyShardedWorldObject" | Subtypes<"TAutomationActivityHistoryItemBaseObject"> | Subtypes<"AsanaCreatable"> | Subtypes<"TS3Contentable"> | Subtypes<"AbstractAutomationActionRecord"> | Subtypes<"AbstractRecipe"> | Subtypes<"TCanHaveCustomFieldSettings"> | Subtypes<"CustomFieldCollection"> | Subtypes<"PartyLicenseContextObjectGroupable"> | Subtypes<"TPageHeaderable"> | Subtypes<"TShareableInheritanceSource"> | Subtypes<"THasNotes"> | Subtypes<"Shareable"> | Subtypes<"TAvatarCustomizable"> | Subtypes<"TIconCustomizable"> | Subtypes<"MultiViewable"> | Subtypes<"TAutomationMembershipTarget"> | Subtypes<"AbstractCustomType"> | Subtypes<"AbstractDomainQAppSettings"> | Subtypes<"AbstractDomainUserNotificationSettingValue"> | Subtypes<"AbstractDynamicValue"> | Subtypes<"AbstractExportRequest"> | Subtypes<"GenericExternalUserConnection"> | Subtypes<"AbstractFieldSetting"> | Subtypes<"AbstractFormField"> | Subtypes<"AbstractFormFieldBranch"> | Subtypes<"AbstractMembershipRole"> | Subtypes<"ShareableMembership"> | Subtypes<"AbstractPartyProjectMembership"> | Subtypes<"Dirtyable"> | Subtypes<"AbstractReportProjectSnapshot"> | Subtypes<"AbstractReportTaskSnapshot"> | Subtypes<"AbstractRollup"> | Subtypes<"AbstractSamlAttributeCondition"> | Subtypes<"AbstractSamlAttributeRule"> | Subtypes<"AbstractTargetMetric"> | Subtypes<"AccountCountDenormalizations"> | Subtypes<"AccountPartyLicenseDenormalizations"> | Subtypes<"ActionRequest"> | Subtypes<"ActionRequester"> | Subtypes<"ActionResponse"> | Subtypes<"ActionablePaymentTransaction"> | Subtypes<"AppCreatable"> | Subtypes<"THasCreator"> | Subtypes<"THasLegacyCreator"> | Subtypes<"AsanaStateObject"> | Subtypes<"TReactable"> | Subtypes<"TCustomPropertyAutomationConfigurationObject"> | Subtypes<"TTemporaryCustomPropertyAutomationObjectForProto"> | Subtypes<"AddEmailDomainRequestRecord"> | Subtypes<"TTemporaryCustomPropertyAutomationObjectForEnumProto"> | Subtypes<"AdminConsoleViewSettings"> | Subtypes<"AdministrativeGroupSettings"> | Subtypes<"SearchQuery"> | Subtypes<"AiComplianceConstraint"> | Subtypes<"AiStudioDomainUserEnablementHack"> | Subtypes<"AiStudioLicenseHack"> | Subtypes<"AiStudioTemporaryCreditLimitGrant"> | Subtypes<"TShareableMember"> | Subtypes<"TAssignee"> | Subtypes<"TUserLike"> | Subtypes<"TColorCustomizable"> | Subtypes<"AiTeammateMemoryAssociable"> | Subtypes<"AttachmentTargetable"> | Subtypes<"TAgentLike"> | Subtypes<"TTeamItem"> | Subtypes<"TCanHaveCustomFieldValues"> | Subtypes<"TAllocationResource"> | Subtypes<"TWorkloadGroupOrGroupContainer"> | Subtypes<"TCreator"> | Subtypes<"TJoinTeamRequester"> | Subtypes<"AiTeammate"> | Subtypes<"TLlmAgentThread"> | Subtypes<"TAiTeammatePersistedApprovalScope"> | Subtypes<"AiTeammateChatThread"> | Subtypes<"TAiTeammateTriggerEvent"> | Subtypes<"AiTeammateChatTriggerEvent"> | Subtypes<"TAgentExecutionRecord"> | Subtypes<"AiTeammateExecution"> | Subtypes<"AiTeammateMemory"> | Subtypes<"AiTeammateMemoryAssociation"> | Subtypes<"AiTeammateNotificationTriggerEvent"> | Subtypes<"AiTeammatePersistedApproval"> | Subtypes<"AiTeammateScheduledTriggerEvent"> | Subtypes<"TAiTeammateSaga"> | Subtypes<"TTeamItemAssociation"> | Subtypes<"AiTeammateTriggerConfigurable"> | Subtypes<"TimelineViewable"> | Subtypes<"Allocation"> | Subtypes<"Annotation"> | Subtypes<"ApiAppAuthorization"> | Subtypes<"ApiAppAuthorizationAutomationMembership"> | Subtypes<"AppActivation"> | Subtypes<"AppApprovalRequest"> | Subtypes<"AppConnection"> | Subtypes<"AppDataSyncConfiguration"> | Subtypes<"AppHandledAutomationActionDuplicationErrorRecord"> | Subtypes<"AppInstallation"> | Subtypes<"AppSettings"> | Subtypes<"AppUsageMetrics"> | Subtypes<"AppliableProcess"> | Subtypes<"TAutomationTriggerBase"> | Subtypes<"ApprovalTaskMetadata"> | Subtypes<"RemoteJobStatus"> | Subtypes<"AppsSuggestion"> | Subtypes<"ArchivedTrialInfo"> | Subtypes<"ThumbnailObject"> | Subtypes<"TCuratedContentTarget"> | Subtypes<"TAsanaAiAccessGrantable"> | Subtypes<"TResource"> | Subtypes<"AssetDuplicationRecord"> | Subtypes<"AssigneeSuggestionForObject"> | Subtypes<"AssociatedSandboxDomain"> | Subtypes<"Attachment"> | Subtypes<"AuditLogEvent"> | Subtypes<"UnguessableLink"> | Subtypes<"Authentication"> | Subtypes<"AutomatedDomainDeletionState"> | Subtypes<"AutomationActionStateChangeRecord"> | Subtypes<"AutomationConditionsAndBranchingMigrationRecord"> | Subtypes<"AutomationContainer"> | Subtypes<"AutomationExecutionScope"> | Subtypes<"AutomationHttpRequestHeader"> | Subtypes<"TGuidanceCompilationTarget"> | Subtypes<"TAutomationActionContainer"> | Subtypes<"AutomationIfBranch"> | Subtypes<"AutomationMembership"> | Subtypes<"PartyLicenseAddedByGroupable"> | Subtypes<"TAutomationStepHistoryItem"> | Subtypes<"AutomationRecord"> | Subtypes<"AutomationRelativeDateTriggerable"> | Subtypes<"TDynamicValueContainer"> | Subtypes<"TTaskCollaborator"> | Subtypes<"AutomationStep"> | Subtypes<"AutomationStepAutomaticOwnershipTransferStoryParent"> | Subtypes<"AutomationStepVersion"> | Subtypes<"AutomationSuggestion"> | Subtypes<"AutomationSuggestionUserState"> | Subtypes<"AutomationTraceRecord"> | Subtypes<"Badge"> | Subtypes<"BillingAccountBilledProcessConfiguration"> | Subtypes<"BillingInfo"> | Subtypes<"BillingOfferRedemption"> | Subtypes<"BillingPause"> | Subtypes<"BillingSnapshot"> | Subtypes<"Bot"> | Subtypes<"BotAuthorization"> | Subtypes<"BotToken"> | Subtypes<"Breadcrumbable"> | Subtypes<"BroadcastConfigurableNotificationSettings"> | Subtypes<"BroadcastUnconditionalSubscription"> | Subtypes<"BulkAutomationRecord"> | Subtypes<"Widget"> | Subtypes<"Chart"> | Subtypes<"ChartEmbed"> | Subtypes<"ChartRecipe"> | Subtypes<"TChartEmbeddable"> | Subtypes<"ChartSnapshot"> | Subtypes<"ChunkEmbedding"> | Subtypes<"ChunkyString"> | Subtypes<"ClonedObjectRecord"> | Subtypes<"CloningMigrationRecord"> | Subtypes<"Column"> | Subtypes<"ReportablePropertyChangeEvent"> | Subtypes<"ColumnJoinTaskRecipe"> | Subtypes<"ColumnMigrationRecord"> | Subtypes<"ColumnRecipeJoinTaskRecipe"> | Subtypes<"ColumnTask"> | Subtypes<"ColumnTaskDraft"> | Subtypes<"ColumnTaskExistsAutomationConditionJoinColumnLike"> | Subtypes<"RichTextable"> | Subtypes<"TDivisionAllocation"> | Subtypes<"ConsumptionAllocationTrigger"> | Subtypes<"ConsumptionAllotment"> | Subtypes<"Contact"> | Subtypes<"Recoverable"> | Subtypes<"TEmailThreadable"> | Subtypes<"ConvertedRecipeRecord"> | Subtypes<"CostCenter"> | Subtypes<"CreateTaskAndSyncMapping"> | Subtypes<"CueState"> | Subtypes<"TCuratedContentEditable"> | Subtypes<"CuratedContent"> | Subtypes<"CuratedContentSection"> | Subtypes<"CustomAnnouncement"> | Subtypes<"CustomBranding"> | Subtypes<"CustomDomainOnboardingFlow"> | Subtypes<"CustomFieldDirectObject"> | Subtypes<"CustomIcon"> | Subtypes<"CustomOnboardingFlowDefaultTeamConfig"> | Subtypes<"CustomOnboardingFlowOnboardingProjectConfig"> | Subtypes<"CustomOnboardingFlowWelcomeMessage"> | Subtypes<"CustomPropertyAbstractValue"> | Subtypes<"TCustomPropertyEnumOptionOrDynamicValue"> | Subtypes<"CustomPropertyEnumOption"> | Subtypes<"CustomPropertyProtoDuplicationRecord"> | Subtypes<"CustomPropertyProtoMembership"> | Subtypes<"CustomPropertyProtoSubmission"> | Subtypes<"CustomPropertyRecord"> | Subtypes<"CustomPropertyReferenceItem"> | Subtypes<"TWorkSchedulable"> | Subtypes<"CustomerSuccessManagerRelationship"> | Subtypes<"CwmPrototypeCalendarSyncConfig"> | Subtypes<"Dashboard"> | Subtypes<"DashboardDataForProject"> | Subtypes<"DashboardDocument"> | Subtypes<"DashboardItem"> | Subtypes<"DashboardSettingsForDomainUser"> | Subtypes<"TDataPolicy"> | Subtypes<"DataPolicyAdministrativeSettings"> | Subtypes<"DataPolicyRelationship"> | Subtypes<"DataRetentionPolicyTrashingSettings"> | Subtypes<"DedicatedCsmRelationship"> | Subtypes<"TDefaultTaskTypeable"> | Subtypes<"DenormalizedPushSubscription"> | Subtypes<"DenormalizedVerifiedEmail"> | Subtypes<"DesktopPushNotification"> | Subtypes<"DismissalState"> | Subtypes<"TSharingDataPolicyAllowListable"> | Subtypes<"Division"> | Subtypes<"DivisionCountDenormalizations"> | Subtypes<"DivisionInsights"> | Subtypes<"DivisionInsightsUserOriented"> | Subtypes<"DivisionMembersViews"> | Subtypes<"DivisionMembership"> | Subtypes<"DivisionRelationship"> | Subtypes<"DivisionTeam"> | Subtypes<"DomainActivity"> | Subtypes<"DomainChannelSettings"> | Subtypes<"DomainCountDenormalizations"> | Subtypes<"TPlanObject"> | Subtypes<"DomainDashboardMembership"> | Subtypes<"DomainDeletionState"> | Subtypes<"DomainEmailSuppression"> | Subtypes<"DomainExternalUserConfig"> | Subtypes<"DomainFlagSetting"> | Subtypes<"DomainHipaaAgreement"> | Subtypes<"DomainInsights"> | Subtypes<"DomainMigrationRecord"> | Subtypes<"DomainMission"> | Subtypes<"DomainProjectScore"> | Subtypes<"DomainSamlConfig"> | Subtypes<"DomainSettingsTreatment"> | Subtypes<"DomainState"> | Subtypes<"DomainTeamScore"> | Subtypes<"TDomainUserOrDynamicValue"> | Subtypes<"TAdministrativeSubject"> | Subtypes<"TSetupHelperTarget"> | Subtypes<"TDataPolicyAudience"> | Subtypes<"TLlmCreationRecommendationTarget"> | Subtypes<"DomainUserAbstractTemplateActivity"> | Subtypes<"DomainUserActivity"> | Subtypes<"DomainUserApiAppAllAiTeammatesAuthorization"> | Subtypes<"DomainUserAppSettings"> | Subtypes<"DomainUserAuthenticationProperties"> | Subtypes<"DomainUserDnsVerification"> | Subtypes<"DomainUserDomainDashboardActivity"> | Subtypes<"DomainUserDomainWorkloadActivity"> | Subtypes<"DomainUserFlagSetting"> | Subtypes<"DomainUserFormActivity"> | Subtypes<"TAsanaAiAccessToAttachmentsGrantable"> | Subtypes<"DomainUserGoalActivity"> | Subtypes<"DomainUserGoalsViewSettings"> | Subtypes<"DomainUserGoalsViews"> | Subtypes<"DomainUserHomeWidget"> | Subtypes<"DomainUserInviteRequestShareable"> | Subtypes<"DomainUserLifecycleProperties"> | Subtypes<"DomainUserLocation"> | Subtypes<"DomainUserMcpAppSettings"> | Subtypes<"DomainUserNotificationProperties"> | Subtypes<"DomainUserNotificationSettings"> | Subtypes<"DomainUserObjectDevViewSettings"> | Subtypes<"DomainUserPersonalizationProperties"> | Subtypes<"DomainUserPhoneNumber"> | Subtypes<"DomainUserPortfolioActivity"> | Subtypes<"DomainUserPrivateViewSettings"> | Subtypes<"DomainUserPrivilegedAccessPeriod"> | Subtypes<"DomainUserPrivilegedAccessProperties"> | Subtypes<"DomainUserProductUsageData"> | Subtypes<"DomainUserProfileInfo"> | Subtypes<"DomainUserProjectActivity"> | Subtypes<"DomainUserReferralInfo"> | Subtypes<"DomainUserRelationship"> | Subtypes<"DomainUserSecondaryProperties"> | Subtypes<"DomainUserSlackIntegrationSettings"> | Subtypes<"DomainUserTimeReviewerSetting"> | Subtypes<"DomainUserTimeTrackingEntryCategoryActivity"> | Subtypes<"DomainUserTimesheetsSettings"> | Subtypes<"DomainUserTimesheetsViews"> | Subtypes<"DomainUserTrayIoMetadata"> | Subtypes<"WorkloadScopeable"> | Subtypes<"DomainWorkload"> | Subtypes<"DomainWorkloadMembership"> | Subtypes<"DpepTaskRecommendation"> | Subtypes<"TWorkflowParameter"> | Subtypes<"TReferenceableOrDynamicValue"> | Subtypes<"EmailDomainConfiguration"> | Subtypes<"EmailDomainDnsVerification"> | Subtypes<"EmailHandle"> | Subtypes<"Embedding"> | Subtypes<"EmbeddingRequest"> | Subtypes<"EmployeeInsights"> | Subtypes<"Endorsement"> | Subtypes<"EnrollmentRecord"> | Subtypes<"Entitlement"> | Subtypes<"ExternalEmailDomain"> | Subtypes<"ExternalVimeoTeam"> | Subtypes<"FeatureGroupAggregateCount"> | Subtypes<"FeatureGroupDenormalizedThresholds"> | Subtypes<"FeatureOverride"> | Subtypes<"FocusPlanTask"> | Subtypes<"TIntakeSource"> | Subtypes<"FormConfiguration"> | Subtypes<"FormFieldEnumOption"> | Subtypes<"FormSubmission"> | Subtypes<"FormSubmitter"> | Subtypes<"FreezeState"> | Subtypes<"FrontierLlmAgent"> | Subtypes<"FrontierLlmAgentConnection"> | Subtypes<"FrontierLlmAgentMessageDraft"> | Subtypes<"FrontierLlmAgentSignal"> | Subtypes<"FrontierLlmAgentTool"> | Subtypes<"FrontierLlmAgentToolProcess"> | Subtypes<"FrontierLlmEpisode"> | Subtypes<"FrontierLlmEpisodeStep"> | Subtypes<"FrontierLlmKnowledge"> | Subtypes<"FrontierLlmKnowledgeSource"> | Subtypes<"GettingStartedCard"> | Subtypes<"GithubAppConnection"> | Subtypes<"TVcsLinkable"> | Subtypes<"VcsBranch"> | Subtypes<"GithubCommentStoryMapping"> | Subtypes<"GithubIntegrationSpaceSettings"> | Subtypes<"VcsPullRequest"> | Subtypes<"VcsRepository"> | Subtypes<"GithubUserProfile"> | Subtypes<"GlobalTimeTrackingCategory"> | Subtypes<"TReferenceable"> | Subtypes<"GoalRelationship"> | Subtypes<"GoalMembership"> | Subtypes<"GoalMetricSnapshot"> | Subtypes<"GoalTeamViewSetting"> | Subtypes<"GoalTemplateConfiguration"> | Subtypes<"GoogleChatSubscription"> | Subtypes<"Heart"> | Subtypes<"HttpRequestAutomationTriggerEndpoint"> | Subtypes<"Inbox"> | Subtypes<"IncomingEmailRecord"> | Subtypes<"IncrementalWorkOutput"> | Subtypes<"InlineDiscussion"> | Subtypes<"IntakeAppProjectMembership"> | Subtypes<"IpAddressRange"> | Subtypes<"IpAllowlistSettings"> | Subtypes<"ItPrototypeChat"> | Subtypes<"ItPrototypeDomainSettings"> | Subtypes<"ItPrototypeTicketProperties"> | Subtypes<"JoinTeamRequest"> | Subtypes<"KnowledgeEntry"> | Subtypes<"KnowledgeSource"> | Subtypes<"LicenseControl"> | Subtypes<"ListSnapshot"> | Subtypes<"ListSnapshotEntry"> | Subtypes<"LlmActivityDigest"> | Subtypes<"LlmActivityDigestOptIn"> | Subtypes<"LlmAgentExecution"> | Subtypes<"LlmAgentMessage"> | Subtypes<"LlmAgentMessageDraft"> | Subtypes<"LlmAgentMessageable"> | Subtypes<"LlmAgentThread"> | Subtypes<"LlmAgentThreadCreatedObject"> | Subtypes<"LlmAskQuestion"> | Subtypes<"LlmComposeStatusUpdateExecution"> | Subtypes<"LlmCustomPropertiesRecommendation"> | Subtypes<"LlmExecutionFeedback"> | Subtypes<"LlmExecutionRecord"> | Subtypes<"LlmFillInCustomPropertyValuesExecution"> | Subtypes<"LlmGoalRecommendation"> | Subtypes<"LlmInboxSummary"> | Subtypes<"LlmNeedsYourAttentionRecommendationCache"> | Subtypes<"LlmNeedsYourAttentionRecommendationEntry"> | Subtypes<"LlmNoteRecommendation"> | Subtypes<"LlmProjectCreationRecommendation"> | Subtypes<"LlmSubtasksRecommendation"> | Subtypes<"LlmSuggestedResponses"> | Subtypes<"LlmTeamDescription"> | Subtypes<"LlmWorkImport"> | Subtypes<"ShareLink"> | Subtypes<"MachineLearningDomainSettings"> | Subtypes<"MachineLearningProductFeature"> | Subtypes<"ManualChartBenchmark"> | Subtypes<"MsTeamsChannel"> | Subtypes<"MyTasksColumnMigrationRecord"> | Subtypes<"NoteRelationship"> | Subtypes<"NotificationThread"> | Subtypes<"NotificationThreadStar"> | Subtypes<"NumericRollup"> | Subtypes<"OauthAppExternalField"> | Subtypes<"ObjectAbstractView"> | Subtypes<"ObjectBudget"> | Subtypes<"ObjectDuplicationRecord"> | Subtypes<"ObjectImportRecord"> | Subtypes<"OneOnOneProjectMembership"> | Subtypes<"TMetric"> | Subtypes<"OrgAssociatedEmailDomain"> | Subtypes<"PaidSubscription"> | Subtypes<"PartitionClassificationRecord"> | Subtypes<"PartyLicense"> | Subtypes<"PasswordRequirements"> | Subtypes<"PaymentMethod"> | Subtypes<"PendingAdminRequest"> | Subtypes<"PeopleWidgetSavedUser"> | Subtypes<"PersistentSourceJoinSharedPublishedObject"> | Subtypes<"PlaceholderTeamSetting"> | Subtypes<"SmartSummarizable"> | Subtypes<"TAutomationTarget"> | Subtypes<"TPrivateItemCollection"> | Subtypes<"TSmartReportable"> | Subtypes<"TCustomObjectTypeable"> | Subtypes<"TStatusUpdateTemplateSettingContainer"> | Subtypes<"TDataPolicyApplicable"> | Subtypes<"PortfolioAutomationMembership"> | Subtypes<"PortfolioItemSetting"> | Subtypes<"PortfolioMembership"> | Subtypes<"TPortfolioLike"> | Subtypes<"TTemplateConfiguration"> | Subtypes<"TCustomObjectTypeContainer"> | Subtypes<"TImageCustomizable"> | Subtypes<"TAllocationWorkObject"> | Subtypes<"TBudgetable"> | Subtypes<"TLlmAgentThreadCreatable"> | Subtypes<"THasResources"> | Subtypes<"TSetupHelperContainer"> | Subtypes<"PotIsSubtractive"> | Subtypes<"PreviousCommentVersion"> | Subtypes<"PreviousConversationVersion"> | Subtypes<"ProductCatalogPlan"> | Subtypes<"ProjectAutomationMembership"> | Subtypes<"ProjectBaselineTime"> | Subtypes<"ProjectBudgetAlertSetting"> | Subtypes<"ProjectBurnupData"> | Subtypes<"ProjectEmailConfiguration"> | Subtypes<"ProjectEmailSubmission"> | Subtypes<"ProjectMembershipRecipe"> | Subtypes<"ProjectNestedTask"> | Subtypes<"ProjectRecipePortfolioSetting"> | Subtypes<"ProjectScore"> | Subtypes<"ProjectTemplate"> | Subtypes<"ProjectTemplateConfiguration"> | Subtypes<"ProjectTemplateConfigurationAutomationMembership"> | Subtypes<"ProjectTemplateConfigurationMembership"> | Subtypes<"PublicDomainInsights"> | Subtypes<"RbacRole"> | Subtypes<"RbacRoleAssignment"> | Subtypes<"RdtEtaTracker"> | Subtypes<"Reaction"> | Subtypes<"RecipeInstantiationRecord"> | Subtypes<"RecurlySubscription"> | Subtypes<"RecurringWorkScheduleSegment"> | Subtypes<"TTimeSegmentable"> | Subtypes<"RemoveEmailDomainRequestRecord"> | Subtypes<"ReportBlock"> | Subtypes<"ReportSection"> | Subtypes<"ReportTaskProjectSnapshotRelationship"> | Subtypes<"RequestAccessRecord"> | Subtypes<"TCuratedContentParent"> | Subtypes<"ResourceHub"> | Subtypes<"ResourceHubContent"> | Subtypes<"ResourceObjectRate"> | Subtypes<"ResourceProjectRateStoryParent"> | Subtypes<"RichPreview"> | Subtypes<"RoleCountDenormalizations"> | Subtypes<"SandboxProperties"> | Subtypes<"ScopedAdministrativeSettings"> | Subtypes<"ServiceAccountInfo"> | Subtypes<"SetupHelper"> | Subtypes<"SharingDataPolicySettings"> | Subtypes<"SingleDomainFeatureRollout"> | Subtypes<"SlackBotToken"> | Subtypes<"SlackChannel"> | Subtypes<"SmartReport"> | Subtypes<"SmartReportConfiguration"> | Subtypes<"SoldToContact"> | Subtypes<"StatusReportHeaderItem"> | Subtypes<"StatusUpdateRecipe"> | Subtypes<"StatusUpdateTemplateConfiguration"> | Subtypes<"StatusUpdateTemplateConfigurationMembership"> | Subtypes<"StoryBookmark"> | Subtypes<"StubAdministrativeScope"> | Subtypes<"SubscriptionMigration"> | Subtypes<"SuggestionMetric"> | Subtypes<"TAiTeammateSagaTarget"> | Subtypes<"TDomainUserStoryParent"> | Subtypes<"TFeatureOverridable"> | Subtypes<"TLlmExecutionRecordContainer"> | Subtypes<"TWorkloadAssociation"> | Subtypes<"TaskCreatedEvent"> | Subtypes<"TaskDependency"> | Subtypes<"TaskDependencyRecipe"> | Subtypes<"Undoable"> | Subtypes<"TaskDuplicationRecord"> | Subtypes<"TaskRecipeGroupAutomationActionAdapter"> | Subtypes<"TaskVcsResourceLink"> | Subtypes<"TaxIds"> | Subtypes<"Team"> | Subtypes<"TeamCountDenormalizations"> | Subtypes<"TeamDataSource"> | Subtypes<"TeamMembership"> | Subtypes<"TeamProjectPin"> | Subtypes<"TeamScore"> | Subtypes<"TemplateRole"> | Subtypes<"TemplateRoleAssignment"> | Subtypes<"TemplateTaskConfiguration"> | Subtypes<"TemplateTaskInstantiationRecord"> | Subtypes<"TermPersonalizationSetting"> | Subtypes<"TextCommit"> | Subtypes<"TextPresence"> | Subtypes<"TimePeriod"> | Subtypes<"TimeReviewerStoryParent"> | Subtypes<"TimeSubmitterStoryParent"> | Subtypes<"TimeTrackingActiveTimer"> | Subtypes<"TimelineRow"> | Subtypes<"TimelineRowTask"> | Subtypes<"TimesheetApprovalStatus"> | Subtypes<"TimesheetDayWorkSetting"> | Subtypes<"TimesheetSubmissionPeriod"> | Subtypes<"TimesheetSuggestionDismissal"> | Subtypes<"ToolProcess"> | Subtypes<"Transcript"> | Subtypes<"TrashInfo"> | Subtypes<"TrialInfo"> | Subtypes<"TrialJourney"> | Subtypes<"UnboxingInstallationCarouselState"> | Subtypes<"UpstreamWorkflowImportRecord"> | Subtypes<"UsageRecord"> | Subtypes<"UsageRecordAggregateCount"> | Subtypes<"UsageRecordDenormalizedThresholds"> | Subtypes<"UserTaskListMembership"> | Subtypes<"VcsResourceParticipant"> | Subtypes<"Webhook"> | Subtypes<"WebhookFilter"> | Subtypes<"WorkflowKitConfiguration"> | Subtypes<"WorkflowKitConfigurationMembership"> | Subtypes<"WorkflowKitInstallation"> | Subtypes<"WorkflowKitPropagationRecord"> | Subtypes<"WorkflowSuggestion"> | Subtypes<"WorkflowTag"> | Subtypes<"WorkloadCapacityWorkOwnerAssociation">;
            concreteSubtypes: ConcreteSubtypes<"TAutomationActivityHistoryItemBaseObject"> | ConcreteSubtypes<"AsanaCreatable"> | ConcreteSubtypes<"TS3Contentable"> | ConcreteSubtypes<"AbstractAutomationActionRecord"> | ConcreteSubtypes<"AbstractRecipe"> | ConcreteSubtypes<"TCanHaveCustomFieldSettings"> | ConcreteSubtypes<"CustomFieldCollection"> | ConcreteSubtypes<"PartyLicenseContextObjectGroupable"> | ConcreteSubtypes<"TPageHeaderable"> | ConcreteSubtypes<"TShareableInheritanceSource"> | ConcreteSubtypes<"THasNotes"> | ConcreteSubtypes<"Shareable"> | ConcreteSubtypes<"TAvatarCustomizable"> | ConcreteSubtypes<"TIconCustomizable"> | ConcreteSubtypes<"MultiViewable"> | ConcreteSubtypes<"TAutomationMembershipTarget"> | ConcreteSubtypes<"AbstractCustomType"> | ConcreteSubtypes<"AbstractDomainQAppSettings"> | ConcreteSubtypes<"AbstractDomainUserNotificationSettingValue"> | ConcreteSubtypes<"AbstractDynamicValue"> | ConcreteSubtypes<"AbstractExportRequest"> | ConcreteSubtypes<"GenericExternalUserConnection"> | ConcreteSubtypes<"AbstractFieldSetting"> | ConcreteSubtypes<"AbstractFormField"> | ConcreteSubtypes<"AbstractFormFieldBranch"> | ConcreteSubtypes<"AbstractMembershipRole"> | ConcreteSubtypes<"ShareableMembership"> | ConcreteSubtypes<"AbstractPartyProjectMembership"> | ConcreteSubtypes<"Dirtyable"> | ConcreteSubtypes<"AbstractReportProjectSnapshot"> | ConcreteSubtypes<"AbstractReportTaskSnapshot"> | ConcreteSubtypes<"AbstractRollup"> | ConcreteSubtypes<"AbstractSamlAttributeCondition"> | ConcreteSubtypes<"AbstractSamlAttributeRule"> | ConcreteSubtypes<"AbstractTargetMetric"> | ConcreteSubtypes<"AccountCountDenormalizations"> | ConcreteSubtypes<"AccountPartyLicenseDenormalizations"> | ConcreteSubtypes<"ActionRequest"> | ConcreteSubtypes<"ActionRequester"> | ConcreteSubtypes<"ActionResponse"> | ConcreteSubtypes<"ActionablePaymentTransaction"> | ConcreteSubtypes<"AppCreatable"> | ConcreteSubtypes<"THasCreator"> | ConcreteSubtypes<"THasLegacyCreator"> | ConcreteSubtypes<"AsanaStateObject"> | ConcreteSubtypes<"TReactable"> | ConcreteSubtypes<"TCustomPropertyAutomationConfigurationObject"> | ConcreteSubtypes<"TTemporaryCustomPropertyAutomationObjectForProto"> | ConcreteSubtypes<"AddEmailDomainRequestRecord"> | ConcreteSubtypes<"TTemporaryCustomPropertyAutomationObjectForEnumProto"> | ConcreteSubtypes<"AdminConsoleViewSettings"> | ConcreteSubtypes<"AdministrativeGroupSettings"> | ConcreteSubtypes<"SearchQuery"> | ConcreteSubtypes<"AiComplianceConstraint"> | ConcreteSubtypes<"AiStudioDomainUserEnablementHack"> | ConcreteSubtypes<"AiStudioLicenseHack"> | ConcreteSubtypes<"AiStudioTemporaryCreditLimitGrant"> | ConcreteSubtypes<"TShareableMember"> | ConcreteSubtypes<"TAssignee"> | ConcreteSubtypes<"TUserLike"> | ConcreteSubtypes<"TColorCustomizable"> | ConcreteSubtypes<"AiTeammateMemoryAssociable"> | ConcreteSubtypes<"AttachmentTargetable"> | ConcreteSubtypes<"TAgentLike"> | ConcreteSubtypes<"TTeamItem"> | ConcreteSubtypes<"TCanHaveCustomFieldValues"> | ConcreteSubtypes<"TAllocationResource"> | ConcreteSubtypes<"TWorkloadGroupOrGroupContainer"> | ConcreteSubtypes<"TCreator"> | ConcreteSubtypes<"TJoinTeamRequester"> | ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"TLlmAgentThread"> | ConcreteSubtypes<"TAiTeammatePersistedApprovalScope"> | ConcreteSubtypes<"AiTeammateChatThread"> | ConcreteSubtypes<"TAiTeammateTriggerEvent"> | ConcreteSubtypes<"AiTeammateChatTriggerEvent"> | ConcreteSubtypes<"TAgentExecutionRecord"> | ConcreteSubtypes<"AiTeammateExecution"> | ConcreteSubtypes<"AiTeammateMemory"> | ConcreteSubtypes<"AiTeammateMemoryAssociation"> | ConcreteSubtypes<"AiTeammateNotificationTriggerEvent"> | ConcreteSubtypes<"AiTeammatePersistedApproval"> | ConcreteSubtypes<"AiTeammateScheduledTriggerEvent"> | ConcreteSubtypes<"TAiTeammateSaga"> | ConcreteSubtypes<"TTeamItemAssociation"> | ConcreteSubtypes<"AiTeammateTriggerConfigurable"> | ConcreteSubtypes<"TimelineViewable"> | ConcreteSubtypes<"Allocation"> | ConcreteSubtypes<"Annotation"> | ConcreteSubtypes<"ApiAppAuthorization"> | ConcreteSubtypes<"ApiAppAuthorizationAutomationMembership"> | ConcreteSubtypes<"AppActivation"> | ConcreteSubtypes<"AppApprovalRequest"> | ConcreteSubtypes<"AppConnection"> | ConcreteSubtypes<"AppDataSyncConfiguration"> | ConcreteSubtypes<"AppHandledAutomationActionDuplicationErrorRecord"> | ConcreteSubtypes<"AppInstallation"> | ConcreteSubtypes<"AppSettings"> | ConcreteSubtypes<"AppUsageMetrics"> | ConcreteSubtypes<"AppliableProcess"> | ConcreteSubtypes<"TAutomationTriggerBase"> | ConcreteSubtypes<"ApprovalTaskMetadata"> | ConcreteSubtypes<"RemoteJobStatus"> | ConcreteSubtypes<"AppsSuggestion"> | ConcreteSubtypes<"ArchivedTrialInfo"> | ConcreteSubtypes<"ThumbnailObject"> | ConcreteSubtypes<"TCuratedContentTarget"> | ConcreteSubtypes<"TAsanaAiAccessGrantable"> | ConcreteSubtypes<"TResource"> | ConcreteSubtypes<"AssetDuplicationRecord"> | ConcreteSubtypes<"AssigneeSuggestionForObject"> | ConcreteSubtypes<"AssociatedSandboxDomain"> | ConcreteSubtypes<"Attachment"> | ConcreteSubtypes<"AuditLogEvent"> | ConcreteSubtypes<"UnguessableLink"> | ConcreteSubtypes<"Authentication"> | ConcreteSubtypes<"AutomatedDomainDeletionState"> | ConcreteSubtypes<"AutomationActionStateChangeRecord"> | ConcreteSubtypes<"AutomationConditionsAndBranchingMigrationRecord"> | ConcreteSubtypes<"AutomationContainer"> | ConcreteSubtypes<"AutomationExecutionScope"> | ConcreteSubtypes<"AutomationHttpRequestHeader"> | ConcreteSubtypes<"TGuidanceCompilationTarget"> | ConcreteSubtypes<"TAutomationActionContainer"> | ConcreteSubtypes<"AutomationIfBranch"> | ConcreteSubtypes<"AutomationMembership"> | ConcreteSubtypes<"PartyLicenseAddedByGroupable"> | ConcreteSubtypes<"TAutomationStepHistoryItem"> | ConcreteSubtypes<"AutomationRecord"> | ConcreteSubtypes<"AutomationRelativeDateTriggerable"> | ConcreteSubtypes<"TDynamicValueContainer"> | ConcreteSubtypes<"TTaskCollaborator"> | ConcreteSubtypes<"AutomationStep"> | ConcreteSubtypes<"AutomationStepAutomaticOwnershipTransferStoryParent"> | ConcreteSubtypes<"AutomationStepVersion"> | ConcreteSubtypes<"AutomationSuggestion"> | ConcreteSubtypes<"AutomationSuggestionUserState"> | ConcreteSubtypes<"AutomationTraceRecord"> | ConcreteSubtypes<"Badge"> | ConcreteSubtypes<"BillingAccountBilledProcessConfiguration"> | ConcreteSubtypes<"BillingInfo"> | ConcreteSubtypes<"BillingOfferRedemption"> | ConcreteSubtypes<"BillingPause"> | ConcreteSubtypes<"BillingSnapshot"> | ConcreteSubtypes<"Bot"> | ConcreteSubtypes<"BotAuthorization"> | ConcreteSubtypes<"BotToken"> | ConcreteSubtypes<"Breadcrumbable"> | ConcreteSubtypes<"BroadcastConfigurableNotificationSettings"> | ConcreteSubtypes<"BroadcastUnconditionalSubscription"> | ConcreteSubtypes<"BulkAutomationRecord"> | ConcreteSubtypes<"Widget"> | ConcreteSubtypes<"Chart"> | ConcreteSubtypes<"ChartEmbed"> | ConcreteSubtypes<"ChartRecipe"> | ConcreteSubtypes<"TChartEmbeddable"> | ConcreteSubtypes<"ChartSnapshot"> | ConcreteSubtypes<"ChunkEmbedding"> | ConcreteSubtypes<"ChunkyString"> | ConcreteSubtypes<"ClonedObjectRecord"> | ConcreteSubtypes<"CloningMigrationRecord"> | ConcreteSubtypes<"Column"> | ConcreteSubtypes<"ReportablePropertyChangeEvent"> | ConcreteSubtypes<"ColumnJoinTaskRecipe"> | ConcreteSubtypes<"ColumnMigrationRecord"> | ConcreteSubtypes<"ColumnRecipeJoinTaskRecipe"> | ConcreteSubtypes<"ColumnTask"> | ConcreteSubtypes<"ColumnTaskDraft"> | ConcreteSubtypes<"ColumnTaskExistsAutomationConditionJoinColumnLike"> | ConcreteSubtypes<"RichTextable"> | ConcreteSubtypes<"TDivisionAllocation"> | ConcreteSubtypes<"ConsumptionAllocationTrigger"> | ConcreteSubtypes<"ConsumptionAllotment"> | ConcreteSubtypes<"Contact"> | ConcreteSubtypes<"Recoverable"> | ConcreteSubtypes<"TEmailThreadable"> | ConcreteSubtypes<"ConvertedRecipeRecord"> | ConcreteSubtypes<"CostCenter"> | ConcreteSubtypes<"CreateTaskAndSyncMapping"> | ConcreteSubtypes<"CueState"> | ConcreteSubtypes<"TCuratedContentEditable"> | ConcreteSubtypes<"CuratedContent"> | ConcreteSubtypes<"CuratedContentSection"> | ConcreteSubtypes<"CustomAnnouncement"> | ConcreteSubtypes<"CustomBranding"> | ConcreteSubtypes<"CustomDomainOnboardingFlow"> | ConcreteSubtypes<"CustomFieldDirectObject"> | ConcreteSubtypes<"CustomIcon"> | ConcreteSubtypes<"CustomOnboardingFlowDefaultTeamConfig"> | ConcreteSubtypes<"CustomOnboardingFlowOnboardingProjectConfig"> | ConcreteSubtypes<"CustomOnboardingFlowWelcomeMessage"> | ConcreteSubtypes<"CustomPropertyAbstractValue"> | ConcreteSubtypes<"TCustomPropertyEnumOptionOrDynamicValue"> | ConcreteSubtypes<"CustomPropertyEnumOption"> | ConcreteSubtypes<"CustomPropertyProtoDuplicationRecord"> | ConcreteSubtypes<"CustomPropertyProtoMembership"> | ConcreteSubtypes<"CustomPropertyProtoSubmission"> | ConcreteSubtypes<"CustomPropertyRecord"> | ConcreteSubtypes<"CustomPropertyReferenceItem"> | ConcreteSubtypes<"TWorkSchedulable"> | ConcreteSubtypes<"CustomerSuccessManagerRelationship"> | ConcreteSubtypes<"CwmPrototypeCalendarSyncConfig"> | ConcreteSubtypes<"Dashboard"> | ConcreteSubtypes<"DashboardDataForProject"> | ConcreteSubtypes<"DashboardDocument"> | ConcreteSubtypes<"DashboardItem"> | ConcreteSubtypes<"DashboardSettingsForDomainUser"> | ConcreteSubtypes<"TDataPolicy"> | ConcreteSubtypes<"DataPolicyAdministrativeSettings"> | ConcreteSubtypes<"DataPolicyRelationship"> | ConcreteSubtypes<"DataRetentionPolicyTrashingSettings"> | ConcreteSubtypes<"DedicatedCsmRelationship"> | ConcreteSubtypes<"TDefaultTaskTypeable"> | ConcreteSubtypes<"DenormalizedPushSubscription"> | ConcreteSubtypes<"DenormalizedVerifiedEmail"> | ConcreteSubtypes<"DesktopPushNotification"> | ConcreteSubtypes<"DismissalState"> | ConcreteSubtypes<"TSharingDataPolicyAllowListable"> | ConcreteSubtypes<"Division"> | ConcreteSubtypes<"DivisionCountDenormalizations"> | ConcreteSubtypes<"DivisionInsights"> | ConcreteSubtypes<"DivisionInsightsUserOriented"> | ConcreteSubtypes<"DivisionMembersViews"> | ConcreteSubtypes<"DivisionMembership"> | ConcreteSubtypes<"DivisionRelationship"> | ConcreteSubtypes<"DivisionTeam"> | ConcreteSubtypes<"DomainActivity"> | ConcreteSubtypes<"DomainChannelSettings"> | ConcreteSubtypes<"DomainCountDenormalizations"> | ConcreteSubtypes<"TPlanObject"> | ConcreteSubtypes<"DomainDashboardMembership"> | ConcreteSubtypes<"DomainDeletionState"> | ConcreteSubtypes<"DomainEmailSuppression"> | ConcreteSubtypes<"DomainExternalUserConfig"> | ConcreteSubtypes<"DomainFlagSetting"> | ConcreteSubtypes<"DomainHipaaAgreement"> | ConcreteSubtypes<"DomainInsights"> | ConcreteSubtypes<"DomainMigrationRecord"> | ConcreteSubtypes<"DomainMission"> | ConcreteSubtypes<"DomainProjectScore"> | ConcreteSubtypes<"DomainSamlConfig"> | ConcreteSubtypes<"DomainSettingsTreatment"> | ConcreteSubtypes<"DomainState"> | ConcreteSubtypes<"DomainTeamScore"> | ConcreteSubtypes<"TDomainUserOrDynamicValue"> | ConcreteSubtypes<"TAdministrativeSubject"> | ConcreteSubtypes<"TSetupHelperTarget"> | ConcreteSubtypes<"TDataPolicyAudience"> | ConcreteSubtypes<"TLlmCreationRecommendationTarget"> | ConcreteSubtypes<"DomainUserAbstractTemplateActivity"> | ConcreteSubtypes<"DomainUserActivity"> | ConcreteSubtypes<"DomainUserApiAppAllAiTeammatesAuthorization"> | ConcreteSubtypes<"DomainUserAppSettings"> | ConcreteSubtypes<"DomainUserAuthenticationProperties"> | ConcreteSubtypes<"DomainUserDnsVerification"> | ConcreteSubtypes<"DomainUserDomainDashboardActivity"> | ConcreteSubtypes<"DomainUserDomainWorkloadActivity"> | ConcreteSubtypes<"DomainUserFlagSetting"> | ConcreteSubtypes<"DomainUserFormActivity"> | ConcreteSubtypes<"TAsanaAiAccessToAttachmentsGrantable"> | ConcreteSubtypes<"DomainUserGoalActivity"> | ConcreteSubtypes<"DomainUserGoalsViewSettings"> | ConcreteSubtypes<"DomainUserGoalsViews"> | ConcreteSubtypes<"DomainUserHomeWidget"> | ConcreteSubtypes<"DomainUserInviteRequestShareable"> | ConcreteSubtypes<"DomainUserLifecycleProperties"> | ConcreteSubtypes<"DomainUserLocation"> | ConcreteSubtypes<"DomainUserMcpAppSettings"> | ConcreteSubtypes<"DomainUserNotificationProperties"> | ConcreteSubtypes<"DomainUserNotificationSettings"> | ConcreteSubtypes<"DomainUserObjectDevViewSettings"> | ConcreteSubtypes<"DomainUserPersonalizationProperties"> | ConcreteSubtypes<"DomainUserPhoneNumber"> | ConcreteSubtypes<"DomainUserPortfolioActivity"> | ConcreteSubtypes<"DomainUserPrivateViewSettings"> | ConcreteSubtypes<"DomainUserPrivilegedAccessPeriod"> | ConcreteSubtypes<"DomainUserPrivilegedAccessProperties"> | ConcreteSubtypes<"DomainUserProductUsageData"> | ConcreteSubtypes<"DomainUserProfileInfo"> | ConcreteSubtypes<"DomainUserProjectActivity"> | ConcreteSubtypes<"DomainUserReferralInfo"> | ConcreteSubtypes<"DomainUserRelationship"> | ConcreteSubtypes<"DomainUserSecondaryProperties"> | ConcreteSubtypes<"DomainUserSlackIntegrationSettings"> | ConcreteSubtypes<"DomainUserTimeReviewerSetting"> | ConcreteSubtypes<"DomainUserTimeTrackingEntryCategoryActivity"> | ConcreteSubtypes<"DomainUserTimesheetsSettings"> | ConcreteSubtypes<"DomainUserTimesheetsViews"> | ConcreteSubtypes<"DomainUserTrayIoMetadata"> | ConcreteSubtypes<"WorkloadScopeable"> | ConcreteSubtypes<"DomainWorkload"> | ConcreteSubtypes<"DomainWorkloadMembership"> | ConcreteSubtypes<"DpepTaskRecommendation"> | ConcreteSubtypes<"TWorkflowParameter"> | ConcreteSubtypes<"TReferenceableOrDynamicValue"> | ConcreteSubtypes<"EmailDomainConfiguration"> | ConcreteSubtypes<"EmailDomainDnsVerification"> | ConcreteSubtypes<"EmailHandle"> | ConcreteSubtypes<"Embedding"> | ConcreteSubtypes<"EmbeddingRequest"> | ConcreteSubtypes<"EmployeeInsights"> | ConcreteSubtypes<"Endorsement"> | ConcreteSubtypes<"EnrollmentRecord"> | ConcreteSubtypes<"Entitlement"> | ConcreteSubtypes<"ExternalEmailDomain"> | ConcreteSubtypes<"ExternalVimeoTeam"> | ConcreteSubtypes<"FeatureGroupAggregateCount"> | ConcreteSubtypes<"FeatureGroupDenormalizedThresholds"> | ConcreteSubtypes<"FeatureOverride"> | ConcreteSubtypes<"FocusPlanTask"> | ConcreteSubtypes<"TIntakeSource"> | ConcreteSubtypes<"FormConfiguration"> | ConcreteSubtypes<"FormFieldEnumOption"> | ConcreteSubtypes<"FormSubmission"> | ConcreteSubtypes<"FormSubmitter"> | ConcreteSubtypes<"FreezeState"> | ConcreteSubtypes<"FrontierLlmAgent"> | ConcreteSubtypes<"FrontierLlmAgentConnection"> | ConcreteSubtypes<"FrontierLlmAgentMessageDraft"> | ConcreteSubtypes<"FrontierLlmAgentSignal"> | ConcreteSubtypes<"FrontierLlmAgentTool"> | ConcreteSubtypes<"FrontierLlmAgentToolProcess"> | ConcreteSubtypes<"FrontierLlmEpisode"> | ConcreteSubtypes<"FrontierLlmEpisodeStep"> | ConcreteSubtypes<"FrontierLlmKnowledge"> | ConcreteSubtypes<"FrontierLlmKnowledgeSource"> | ConcreteSubtypes<"GettingStartedCard"> | ConcreteSubtypes<"GithubAppConnection"> | ConcreteSubtypes<"TVcsLinkable"> | ConcreteSubtypes<"VcsBranch"> | ConcreteSubtypes<"GithubCommentStoryMapping"> | ConcreteSubtypes<"GithubIntegrationSpaceSettings"> | ConcreteSubtypes<"VcsPullRequest"> | ConcreteSubtypes<"VcsRepository"> | ConcreteSubtypes<"GithubUserProfile"> | ConcreteSubtypes<"GlobalTimeTrackingCategory"> | ConcreteSubtypes<"TReferenceable"> | ConcreteSubtypes<"GoalRelationship"> | ConcreteSubtypes<"GoalMembership"> | ConcreteSubtypes<"GoalMetricSnapshot"> | ConcreteSubtypes<"GoalTeamViewSetting"> | ConcreteSubtypes<"GoalTemplateConfiguration"> | ConcreteSubtypes<"GoogleChatSubscription"> | ConcreteSubtypes<"Heart"> | ConcreteSubtypes<"HttpRequestAutomationTriggerEndpoint"> | ConcreteSubtypes<"Inbox"> | ConcreteSubtypes<"IncomingEmailRecord"> | ConcreteSubtypes<"IncrementalWorkOutput"> | ConcreteSubtypes<"InlineDiscussion"> | ConcreteSubtypes<"IntakeAppProjectMembership"> | ConcreteSubtypes<"IpAddressRange"> | ConcreteSubtypes<"IpAllowlistSettings"> | ConcreteSubtypes<"ItPrototypeChat"> | ConcreteSubtypes<"ItPrototypeDomainSettings"> | ConcreteSubtypes<"ItPrototypeTicketProperties"> | ConcreteSubtypes<"JoinTeamRequest"> | ConcreteSubtypes<"KnowledgeEntry"> | ConcreteSubtypes<"KnowledgeSource"> | ConcreteSubtypes<"LicenseControl"> | ConcreteSubtypes<"ListSnapshot"> | ConcreteSubtypes<"ListSnapshotEntry"> | ConcreteSubtypes<"LlmActivityDigest"> | ConcreteSubtypes<"LlmActivityDigestOptIn"> | ConcreteSubtypes<"LlmAgentExecution"> | ConcreteSubtypes<"LlmAgentMessage"> | ConcreteSubtypes<"LlmAgentMessageDraft"> | ConcreteSubtypes<"LlmAgentMessageable"> | ConcreteSubtypes<"LlmAgentThread"> | ConcreteSubtypes<"LlmAgentThreadCreatedObject"> | ConcreteSubtypes<"LlmAskQuestion"> | ConcreteSubtypes<"LlmComposeStatusUpdateExecution"> | ConcreteSubtypes<"LlmCustomPropertiesRecommendation"> | ConcreteSubtypes<"LlmExecutionFeedback"> | ConcreteSubtypes<"LlmExecutionRecord"> | ConcreteSubtypes<"LlmFillInCustomPropertyValuesExecution"> | ConcreteSubtypes<"LlmGoalRecommendation"> | ConcreteSubtypes<"LlmInboxSummary"> | ConcreteSubtypes<"LlmNeedsYourAttentionRecommendationCache"> | ConcreteSubtypes<"LlmNeedsYourAttentionRecommendationEntry"> | ConcreteSubtypes<"LlmNoteRecommendation"> | ConcreteSubtypes<"LlmProjectCreationRecommendation"> | ConcreteSubtypes<"LlmSubtasksRecommendation"> | ConcreteSubtypes<"LlmSuggestedResponses"> | ConcreteSubtypes<"LlmTeamDescription"> | ConcreteSubtypes<"LlmWorkImport"> | ConcreteSubtypes<"ShareLink"> | ConcreteSubtypes<"MachineLearningDomainSettings"> | ConcreteSubtypes<"MachineLearningProductFeature"> | ConcreteSubtypes<"ManualChartBenchmark"> | ConcreteSubtypes<"MsTeamsChannel"> | ConcreteSubtypes<"MyTasksColumnMigrationRecord"> | ConcreteSubtypes<"NoteRelationship"> | ConcreteSubtypes<"NotificationThread"> | ConcreteSubtypes<"NotificationThreadStar"> | ConcreteSubtypes<"NumericRollup"> | ConcreteSubtypes<"OauthAppExternalField"> | ConcreteSubtypes<"ObjectAbstractView"> | ConcreteSubtypes<"ObjectBudget"> | ConcreteSubtypes<"ObjectDuplicationRecord"> | ConcreteSubtypes<"ObjectImportRecord"> | ConcreteSubtypes<"OneOnOneProjectMembership"> | ConcreteSubtypes<"TMetric"> | ConcreteSubtypes<"OrgAssociatedEmailDomain"> | ConcreteSubtypes<"PaidSubscription"> | ConcreteSubtypes<"PartitionClassificationRecord"> | ConcreteSubtypes<"PartyLicense"> | ConcreteSubtypes<"PasswordRequirements"> | ConcreteSubtypes<"PaymentMethod"> | ConcreteSubtypes<"PendingAdminRequest"> | ConcreteSubtypes<"PeopleWidgetSavedUser"> | ConcreteSubtypes<"PersistentSourceJoinSharedPublishedObject"> | ConcreteSubtypes<"PlaceholderTeamSetting"> | ConcreteSubtypes<"SmartSummarizable"> | ConcreteSubtypes<"TAutomationTarget"> | ConcreteSubtypes<"TPrivateItemCollection"> | ConcreteSubtypes<"TSmartReportable"> | ConcreteSubtypes<"TCustomObjectTypeable"> | ConcreteSubtypes<"TStatusUpdateTemplateSettingContainer"> | ConcreteSubtypes<"TDataPolicyApplicable"> | ConcreteSubtypes<"PortfolioAutomationMembership"> | ConcreteSubtypes<"PortfolioItemSetting"> | ConcreteSubtypes<"PortfolioMembership"> | ConcreteSubtypes<"TPortfolioLike"> | ConcreteSubtypes<"TTemplateConfiguration"> | ConcreteSubtypes<"TCustomObjectTypeContainer"> | ConcreteSubtypes<"TImageCustomizable"> | ConcreteSubtypes<"TAllocationWorkObject"> | ConcreteSubtypes<"TBudgetable"> | ConcreteSubtypes<"TLlmAgentThreadCreatable"> | ConcreteSubtypes<"THasResources"> | ConcreteSubtypes<"TSetupHelperContainer"> | ConcreteSubtypes<"PotIsSubtractive"> | ConcreteSubtypes<"PreviousCommentVersion"> | ConcreteSubtypes<"PreviousConversationVersion"> | ConcreteSubtypes<"ProductCatalogPlan"> | ConcreteSubtypes<"ProjectAutomationMembership"> | ConcreteSubtypes<"ProjectBaselineTime"> | ConcreteSubtypes<"ProjectBudgetAlertSetting"> | ConcreteSubtypes<"ProjectBurnupData"> | ConcreteSubtypes<"ProjectEmailConfiguration"> | ConcreteSubtypes<"ProjectEmailSubmission"> | ConcreteSubtypes<"ProjectMembershipRecipe"> | ConcreteSubtypes<"ProjectNestedTask"> | ConcreteSubtypes<"ProjectRecipePortfolioSetting"> | ConcreteSubtypes<"ProjectScore"> | ConcreteSubtypes<"ProjectTemplate"> | ConcreteSubtypes<"ProjectTemplateConfiguration"> | ConcreteSubtypes<"ProjectTemplateConfigurationAutomationMembership"> | ConcreteSubtypes<"ProjectTemplateConfigurationMembership"> | ConcreteSubtypes<"PublicDomainInsights"> | ConcreteSubtypes<"RbacRole"> | ConcreteSubtypes<"RbacRoleAssignment"> | ConcreteSubtypes<"RdtEtaTracker"> | ConcreteSubtypes<"Reaction"> | ConcreteSubtypes<"RecipeInstantiationRecord"> | ConcreteSubtypes<"RecurlySubscription"> | ConcreteSubtypes<"RecurringWorkScheduleSegment"> | ConcreteSubtypes<"TTimeSegmentable"> | ConcreteSubtypes<"RemoveEmailDomainRequestRecord"> | ConcreteSubtypes<"ReportBlock"> | ConcreteSubtypes<"ReportSection"> | ConcreteSubtypes<"ReportTaskProjectSnapshotRelationship"> | ConcreteSubtypes<"RequestAccessRecord"> | ConcreteSubtypes<"TCuratedContentParent"> | ConcreteSubtypes<"ResourceHub"> | ConcreteSubtypes<"ResourceHubContent"> | ConcreteSubtypes<"ResourceObjectRate"> | ConcreteSubtypes<"ResourceProjectRateStoryParent"> | ConcreteSubtypes<"RichPreview"> | ConcreteSubtypes<"RoleCountDenormalizations"> | ConcreteSubtypes<"SandboxProperties"> | ConcreteSubtypes<"ScopedAdministrativeSettings"> | ConcreteSubtypes<"ServiceAccountInfo"> | ConcreteSubtypes<"SetupHelper"> | ConcreteSubtypes<"SharingDataPolicySettings"> | ConcreteSubtypes<"SingleDomainFeatureRollout"> | ConcreteSubtypes<"SlackBotToken"> | ConcreteSubtypes<"SlackChannel"> | ConcreteSubtypes<"SmartReport"> | ConcreteSubtypes<"SmartReportConfiguration"> | ConcreteSubtypes<"SoldToContact"> | ConcreteSubtypes<"StatusReportHeaderItem"> | ConcreteSubtypes<"StatusUpdateRecipe"> | ConcreteSubtypes<"StatusUpdateTemplateConfiguration"> | ConcreteSubtypes<"StatusUpdateTemplateConfigurationMembership"> | ConcreteSubtypes<"StoryBookmark"> | ConcreteSubtypes<"StubAdministrativeScope"> | ConcreteSubtypes<"SubscriptionMigration"> | ConcreteSubtypes<"SuggestionMetric"> | ConcreteSubtypes<"TAiTeammateSagaTarget"> | ConcreteSubtypes<"TDomainUserStoryParent"> | ConcreteSubtypes<"TFeatureOverridable"> | ConcreteSubtypes<"TLlmExecutionRecordContainer"> | ConcreteSubtypes<"TWorkloadAssociation"> | ConcreteSubtypes<"TaskCreatedEvent"> | ConcreteSubtypes<"TaskDependency"> | ConcreteSubtypes<"TaskDependencyRecipe"> | ConcreteSubtypes<"Undoable"> | ConcreteSubtypes<"TaskDuplicationRecord"> | ConcreteSubtypes<"TaskRecipeGroupAutomationActionAdapter"> | ConcreteSubtypes<"TaskVcsResourceLink"> | ConcreteSubtypes<"TaxIds"> | ConcreteSubtypes<"Team"> | ConcreteSubtypes<"TeamCountDenormalizations"> | ConcreteSubtypes<"TeamDataSource"> | ConcreteSubtypes<"TeamMembership"> | ConcreteSubtypes<"TeamProjectPin"> | ConcreteSubtypes<"TeamScore"> | ConcreteSubtypes<"TemplateRole"> | ConcreteSubtypes<"TemplateRoleAssignment"> | ConcreteSubtypes<"TemplateTaskConfiguration"> | ConcreteSubtypes<"TemplateTaskInstantiationRecord"> | ConcreteSubtypes<"TermPersonalizationSetting"> | ConcreteSubtypes<"TextCommit"> | ConcreteSubtypes<"TextPresence"> | ConcreteSubtypes<"TimePeriod"> | ConcreteSubtypes<"TimeReviewerStoryParent"> | ConcreteSubtypes<"TimeSubmitterStoryParent"> | ConcreteSubtypes<"TimeTrackingActiveTimer"> | ConcreteSubtypes<"TimelineRow"> | ConcreteSubtypes<"TimelineRowTask"> | ConcreteSubtypes<"TimesheetApprovalStatus"> | ConcreteSubtypes<"TimesheetDayWorkSetting"> | ConcreteSubtypes<"TimesheetSubmissionPeriod"> | ConcreteSubtypes<"TimesheetSuggestionDismissal"> | ConcreteSubtypes<"ToolProcess"> | ConcreteSubtypes<"Transcript"> | ConcreteSubtypes<"TrashInfo"> | ConcreteSubtypes<"TrialInfo"> | ConcreteSubtypes<"TrialJourney"> | ConcreteSubtypes<"UnboxingInstallationCarouselState"> | ConcreteSubtypes<"UpstreamWorkflowImportRecord"> | ConcreteSubtypes<"UsageRecord"> | ConcreteSubtypes<"UsageRecordAggregateCount"> | ConcreteSubtypes<"UsageRecordDenormalizedThresholds"> | ConcreteSubtypes<"UserTaskListMembership"> | ConcreteSubtypes<"VcsResourceParticipant"> | ConcreteSubtypes<"Webhook"> | ConcreteSubtypes<"WebhookFilter"> | ConcreteSubtypes<"WorkflowKitConfiguration"> | ConcreteSubtypes<"WorkflowKitConfigurationMembership"> | ConcreteSubtypes<"WorkflowKitInstallation"> | ConcreteSubtypes<"WorkflowKitPropagationRecord"> | ConcreteSubtypes<"WorkflowSuggestion"> | ConcreteSubtypes<"WorkflowTag"> | ConcreteSubtypes<"WorkloadCapacityWorkOwnerAssociation">;
            registryName: "DomainPropertyShardedWorldObject";
        };
        TAutomationActivityHistoryItemBaseObject: {
            supertypes: "TAutomationActivityHistoryItemBaseObject" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TAutomationActivityHistoryItemBaseObject" | Subtypes<"TAutomationConfigurationObject"> | Subtypes<"AutomationStepCreditRateLimitedStory"> | Subtypes<"AutomationStepSystemRateLimitedStory"> | Subtypes<"LlmRefusalStory">;
            concreteSubtypes: ConcreteSubtypes<"TAutomationConfigurationObject"> | ConcreteSubtypes<"AutomationStepCreditRateLimitedStory"> | ConcreteSubtypes<"AutomationStepSystemRateLimitedStory"> | ConcreteSubtypes<"LlmRefusalStory">;
            registryName: "TAutomationActivityHistoryItemBaseObject";
        };
        TAutomationConfigurationObject: {
            supertypes: "TAutomationConfigurationObject" | Supertypes<ObjectHierarchyModel, "TAutomationActivityHistoryItemBaseObject">;
            subtypes: "TAutomationConfigurationObject" | Subtypes<"AbstractAutomationAction"> | Subtypes<"AbstractAutomationCondition"> | Subtypes<"AbstractAutomationTrigger">;
            concreteSubtypes: ConcreteSubtypes<"AbstractAutomationAction"> | ConcreteSubtypes<"AbstractAutomationCondition"> | ConcreteSubtypes<"AbstractAutomationTrigger">;
            registryName: "TAutomationConfigurationObject";
        };
        AsanaCreatable: {
            supertypes: "AsanaCreatable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AsanaCreatable" | Subtypes<"AbstractAutomationAction"> | Subtypes<"AbstractAutomationCondition"> | Subtypes<"AbstractAutomationTrigger"> | Subtypes<"AbstractCustomType"> | Subtypes<"AbstractDynamicValue"> | Subtypes<"AbstractFormField"> | Subtypes<"AbstractProjectFieldSettingRecipe"> | Subtypes<"AutomationIfBranch"> | Subtypes<"AutomationStep"> | Subtypes<"AutomationStepRecipe"> | Subtypes<"Chart"> | Subtypes<"ColumnRecipe"> | Subtypes<"CustomPropertyAbstractProto"> | Subtypes<"CustomPropertyEnumOption"> | Subtypes<"CustomPropertyEnumOptionRecipe"> | Subtypes<"CustomPropertyProtoRecipe"> | Subtypes<"DashboardItem"> | Subtypes<"DefaultTaskTypeRecipe"> | Subtypes<"FormConfiguration"> | Subtypes<"FormConfigurationRecipe"> | Subtypes<"ObjectAbstractView"> | Subtypes<"ProjectDashboardRecipe"> | Subtypes<"ProjectRecipe"> | Subtypes<"RecurringWorkScheduleSegment"> | Subtypes<"RecurringWorkSegment"> | Subtypes<"TemplateTaskConfigurationRecipe"> | Subtypes<"TemplateTaskRecipe"> | Subtypes<"WorkflowKitConfiguration">;
            concreteSubtypes: ConcreteSubtypes<"AbstractAutomationAction"> | ConcreteSubtypes<"AbstractAutomationCondition"> | ConcreteSubtypes<"AbstractAutomationTrigger"> | ConcreteSubtypes<"AbstractCustomType"> | ConcreteSubtypes<"AbstractDynamicValue"> | ConcreteSubtypes<"AbstractFormField"> | ConcreteSubtypes<"AbstractProjectFieldSettingRecipe"> | ConcreteSubtypes<"AutomationIfBranch"> | ConcreteSubtypes<"AutomationStep"> | ConcreteSubtypes<"AutomationStepRecipe"> | ConcreteSubtypes<"Chart"> | ConcreteSubtypes<"ColumnRecipe"> | ConcreteSubtypes<"CustomPropertyAbstractProto"> | ConcreteSubtypes<"CustomPropertyEnumOption"> | ConcreteSubtypes<"CustomPropertyEnumOptionRecipe"> | ConcreteSubtypes<"CustomPropertyProtoRecipe"> | ConcreteSubtypes<"DashboardItem"> | ConcreteSubtypes<"DefaultTaskTypeRecipe"> | ConcreteSubtypes<"FormConfiguration"> | ConcreteSubtypes<"FormConfigurationRecipe"> | ConcreteSubtypes<"ObjectAbstractView"> | ConcreteSubtypes<"ProjectDashboardRecipe"> | ConcreteSubtypes<"ProjectRecipe"> | ConcreteSubtypes<"RecurringWorkScheduleSegment"> | ConcreteSubtypes<"RecurringWorkSegment"> | ConcreteSubtypes<"TemplateTaskConfigurationRecipe"> | ConcreteSubtypes<"TemplateTaskRecipe"> | ConcreteSubtypes<"WorkflowKitConfiguration">;
            registryName: "AsanaCreatable";
        };
        AbstractAutomationAction: {
            supertypes: "AbstractAutomationAction" | Supertypes<ObjectHierarchyModel, "TAutomationConfigurationObject"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable">;
            subtypes: "AbstractAutomationAction" | Subtypes<"AddCommentStoryAutomationAction"> | Subtypes<"AddCustomPropertyTimerEventAutomationAction"> | Subtypes<"AddFollowersAutomationAction"> | Subtypes<"AddItemToPortfolioAutomationAction"> | Subtypes<"AddMembersToItemAutomationAction"> | Subtypes<"AddTaskToPotAutomationAction"> | Subtypes<"AddTemplateSubtasksAutomationAction"> | Subtypes<"AddToCustomPropertyMultiEnumAutomationAction"> | Subtypes<"AddToCustomPropertyPeopleAutomationAction"> | Subtypes<"AppHandledAutomationAction"> | Subtypes<"ArchiveItemAutomationAction"> | Subtypes<"AssignTaskAutomationAction"> | Subtypes<"ClearCustomPropertyDateAutomationAction"> | Subtypes<"ClearCustomPropertyMultiEnumAutomationAction"> | Subtypes<"ClearCustomPropertyNumberAutomationAction"> | Subtypes<"ClearCustomPropertyPeopleAutomationAction"> | Subtypes<"ClearCustomPropertyTextAutomationAction"> | Subtypes<"ClearItemOwnerAutomationAction"> | Subtypes<"CompleteItemAutomationAction"> | Subtypes<"CompleteTaskAutomationAction"> | Subtypes<"ConvertTaskToProjectAutomationAction"> | Subtypes<"ConvertTaskViaProjectTemplateAutomationAction"> | Subtypes<"CreateStatusReminderAutomationAction"> | Subtypes<"CreateTaskAndSyncAutomationAction"> | Subtypes<"CreateTaskAutomationAction"> | Subtypes<"CustomFieldReferenceAutomationAction"> | Subtypes<"DraftSmartStatusAutomationAction"> | Subtypes<"ForEachFlowControlAutomationAction"> | Subtypes<"IfElseFlowControlAutomationAction"> | Subtypes<"ItPrototypeAssigneeSlackNotificationAutomationAction"> | Subtypes<"ItPrototypeLastCommentActionAutomationAction"> | Subtypes<"ItPrototypeOnTicketStatusChangedAutomationAction"> | Subtypes<"ItPrototypeSendTicketCommentToSlackThreadAutomationAction"> | Subtypes<"ItPrototypeSlackCreateTicketAutomationAction"> | Subtypes<"ItPrototypeSlackEmojiReactionAutomationAction"> | Subtypes<"ItPrototypeSlackThreadReplyAutomationAction"> | Subtypes<"LlmGuidanceAutomationAction"> | Subtypes<"MakeHttpRequestAutomationAction"> | Subtypes<"MarkTaskAsApprovalAutomationAction"> | Subtypes<"MoveItemToPortfolioAutomationAction"> | Subtypes<"MoveTaskToColumnAutomationAction"> | Subtypes<"MoveTaskToPotAutomationAction"> | Subtypes<"RemoveFollowersAutomationAction"> | Subtypes<"RemoveItemFromPortfolioAutomationAction"> | Subtypes<"RemoveMembersFromItemAutomationAction"> | Subtypes<"RemoveTaskDatesAutomationAction"> | Subtypes<"RemoveTaskFromProjectAutomationAction"> | Subtypes<"RunCustomScriptAutomationAction"> | Subtypes<"RunLlmAgentAutomationAction"> | Subtypes<"SetCustomPropertyDateAutomationAction"> | Subtypes<"TSetCustomPropertyEnumAutomationAction"> | Subtypes<"SetCustomPropertyMultiEnumAutomationAction"> | Subtypes<"SetCustomPropertyNumberAutomationAction"> | Subtypes<"SetCustomPropertyPeopleAutomationAction"> | Subtypes<"SetCustomPropertyTextAutomationAction"> | Subtypes<"SetItemOwnerAutomationAction"> | Subtypes<"SetTaskDatesAutomationAction"> | Subtypes<"SetTaskDescriptionAutomationAction"> | Subtypes<"SetTaskTitleAutomationAction"> | Subtypes<"SetTaskTypeAutomationAction"> | Subtypes<"UnassignTaskAutomationAction"> | Subtypes<"UncompleteTaskAutomationAction">;
            concreteSubtypes: ConcreteSubtypes<"AddCommentStoryAutomationAction"> | ConcreteSubtypes<"AddCustomPropertyTimerEventAutomationAction"> | ConcreteSubtypes<"AddFollowersAutomationAction"> | ConcreteSubtypes<"AddItemToPortfolioAutomationAction"> | ConcreteSubtypes<"AddMembersToItemAutomationAction"> | ConcreteSubtypes<"AddTaskToPotAutomationAction"> | ConcreteSubtypes<"AddTemplateSubtasksAutomationAction"> | ConcreteSubtypes<"AddToCustomPropertyMultiEnumAutomationAction"> | ConcreteSubtypes<"AddToCustomPropertyPeopleAutomationAction"> | ConcreteSubtypes<"AppHandledAutomationAction"> | ConcreteSubtypes<"ArchiveItemAutomationAction"> | ConcreteSubtypes<"AssignTaskAutomationAction"> | ConcreteSubtypes<"ClearCustomPropertyDateAutomationAction"> | ConcreteSubtypes<"ClearCustomPropertyMultiEnumAutomationAction"> | ConcreteSubtypes<"ClearCustomPropertyNumberAutomationAction"> | ConcreteSubtypes<"ClearCustomPropertyPeopleAutomationAction"> | ConcreteSubtypes<"ClearCustomPropertyTextAutomationAction"> | ConcreteSubtypes<"ClearItemOwnerAutomationAction"> | ConcreteSubtypes<"CompleteItemAutomationAction"> | ConcreteSubtypes<"CompleteTaskAutomationAction"> | ConcreteSubtypes<"ConvertTaskToProjectAutomationAction"> | ConcreteSubtypes<"ConvertTaskViaProjectTemplateAutomationAction"> | ConcreteSubtypes<"CreateStatusReminderAutomationAction"> | ConcreteSubtypes<"CreateTaskAndSyncAutomationAction"> | ConcreteSubtypes<"CreateTaskAutomationAction"> | ConcreteSubtypes<"CustomFieldReferenceAutomationAction"> | ConcreteSubtypes<"DraftSmartStatusAutomationAction"> | ConcreteSubtypes<"ForEachFlowControlAutomationAction"> | ConcreteSubtypes<"IfElseFlowControlAutomationAction"> | ConcreteSubtypes<"ItPrototypeAssigneeSlackNotificationAutomationAction"> | ConcreteSubtypes<"ItPrototypeLastCommentActionAutomationAction"> | ConcreteSubtypes<"ItPrototypeOnTicketStatusChangedAutomationAction"> | ConcreteSubtypes<"ItPrototypeSendTicketCommentToSlackThreadAutomationAction"> | ConcreteSubtypes<"ItPrototypeSlackCreateTicketAutomationAction"> | ConcreteSubtypes<"ItPrototypeSlackEmojiReactionAutomationAction"> | ConcreteSubtypes<"ItPrototypeSlackThreadReplyAutomationAction"> | ConcreteSubtypes<"LlmGuidanceAutomationAction"> | ConcreteSubtypes<"MakeHttpRequestAutomationAction"> | ConcreteSubtypes<"MarkTaskAsApprovalAutomationAction"> | ConcreteSubtypes<"MoveItemToPortfolioAutomationAction"> | ConcreteSubtypes<"MoveTaskToColumnAutomationAction"> | ConcreteSubtypes<"MoveTaskToPotAutomationAction"> | ConcreteSubtypes<"RemoveFollowersAutomationAction"> | ConcreteSubtypes<"RemoveItemFromPortfolioAutomationAction"> | ConcreteSubtypes<"RemoveMembersFromItemAutomationAction"> | ConcreteSubtypes<"RemoveTaskDatesAutomationAction"> | ConcreteSubtypes<"RemoveTaskFromProjectAutomationAction"> | ConcreteSubtypes<"RunCustomScriptAutomationAction"> | ConcreteSubtypes<"RunLlmAgentAutomationAction"> | ConcreteSubtypes<"SetCustomPropertyDateAutomationAction"> | ConcreteSubtypes<"TSetCustomPropertyEnumAutomationAction"> | ConcreteSubtypes<"SetCustomPropertyMultiEnumAutomationAction"> | ConcreteSubtypes<"SetCustomPropertyNumberAutomationAction"> | ConcreteSubtypes<"SetCustomPropertyPeopleAutomationAction"> | ConcreteSubtypes<"SetCustomPropertyTextAutomationAction"> | ConcreteSubtypes<"SetItemOwnerAutomationAction"> | ConcreteSubtypes<"SetTaskDatesAutomationAction"> | ConcreteSubtypes<"SetTaskDescriptionAutomationAction"> | ConcreteSubtypes<"SetTaskTitleAutomationAction"> | ConcreteSubtypes<"SetTaskTypeAutomationAction"> | ConcreteSubtypes<"UnassignTaskAutomationAction"> | ConcreteSubtypes<"UncompleteTaskAutomationAction">;
            registryName: "AbstractAutomationAction";
        };
        TS3Contentable: {
            supertypes: "TS3Contentable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TS3Contentable" | Subtypes<"AbstractAutomationActionRecord"> | Subtypes<"AutomationActionStateChangeRecord"> | Subtypes<"LlmAgentMessage">;
            concreteSubtypes: ConcreteSubtypes<"AbstractAutomationActionRecord"> | ConcreteSubtypes<"AutomationActionStateChangeRecord"> | ConcreteSubtypes<"LlmAgentMessage">;
            registryName: "TS3Contentable";
        };
        AbstractAutomationActionRecord: {
            supertypes: "AbstractAutomationActionRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TS3Contentable">;
            subtypes: "AbstractAutomationActionRecord" | Subtypes<"AppHandledAutomationActionRecord"> | Subtypes<"AutomationActionRecord"> | Subtypes<"LlmGuidanceAutomationActionRecord"> | Subtypes<"RunCustomScriptAutomationActionRecord"> | Subtypes<"RunLlmAgentAutomationActionRecord">;
            concreteSubtypes: "AbstractAutomationActionRecord" | ConcreteSubtypes<"AppHandledAutomationActionRecord"> | ConcreteSubtypes<"AutomationActionRecord"> | ConcreteSubtypes<"LlmGuidanceAutomationActionRecord"> | ConcreteSubtypes<"RunCustomScriptAutomationActionRecord"> | ConcreteSubtypes<"RunLlmAgentAutomationActionRecord">;
            registryName: "AbstractAutomationActionRecord";
        };
        AbstractAutomationCondition: {
            supertypes: "AbstractAutomationCondition" | Supertypes<ObjectHierarchyModel, "TAutomationConfigurationObject"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable">;
            subtypes: "AbstractAutomationCondition" | Subtypes<"ApprovalStatusAutomationCondition"> | Subtypes<"ColumnTaskExistsAutomationCondition"> | Subtypes<"CombinationalAutomationCondition"> | Subtypes<"CustomFieldReferenceAutomationCondition"> | Subtypes<"CustomPropertyDateAutomationCondition"> | Subtypes<"TCustomPropertyEnumAutomationCondition"> | Subtypes<"CustomPropertyMultiEnumClearAutomationCondition"> | Subtypes<"CustomPropertyMultiEnumSetAutomationCondition"> | Subtypes<"CustomPropertyPeopleClearAutomationCondition"> | Subtypes<"CustomPropertyPeopleSetAutomationCondition"> | Subtypes<"ElsePlaceholderAutomationCondition"> | Subtypes<"FollowerAddedAutomationCondition"> | Subtypes<"GenericAutomationCondition"> | Subtypes<"HasAssetAutomationCondition"> | Subtypes<"HasCommentStoryAutomationCondition"> | Subtypes<"ItemDueDateSetAutomationCondition"> | Subtypes<"TDomainUserComparisonCondition"> | Subtypes<"ItemStatusAutomationCondition"> | Subtypes<"LlmAutomationCondition"> | Subtypes<"PrecedentTasksCompletedAutomationCondition"> | Subtypes<"TaskAssignedAutomationCondition"> | Subtypes<"TaskCompletedAutomationCondition"> | Subtypes<"TaskCompletionAutomationCondition"> | Subtypes<"TaskCreatedViaFormAutomationCondition"> | Subtypes<"TaskDateSetAutomationCondition"> | Subtypes<"TaskInProjectAutomationCondition"> | Subtypes<"TaskStartDateAutomationCondition"> | Subtypes<"TaskTypeAutomationCondition">;
            concreteSubtypes: ConcreteSubtypes<"ApprovalStatusAutomationCondition"> | ConcreteSubtypes<"ColumnTaskExistsAutomationCondition"> | ConcreteSubtypes<"CombinationalAutomationCondition"> | ConcreteSubtypes<"CustomFieldReferenceAutomationCondition"> | ConcreteSubtypes<"CustomPropertyDateAutomationCondition"> | ConcreteSubtypes<"TCustomPropertyEnumAutomationCondition"> | ConcreteSubtypes<"CustomPropertyMultiEnumClearAutomationCondition"> | ConcreteSubtypes<"CustomPropertyMultiEnumSetAutomationCondition"> | ConcreteSubtypes<"CustomPropertyPeopleClearAutomationCondition"> | ConcreteSubtypes<"CustomPropertyPeopleSetAutomationCondition"> | ConcreteSubtypes<"ElsePlaceholderAutomationCondition"> | ConcreteSubtypes<"FollowerAddedAutomationCondition"> | ConcreteSubtypes<"GenericAutomationCondition"> | ConcreteSubtypes<"HasAssetAutomationCondition"> | ConcreteSubtypes<"HasCommentStoryAutomationCondition"> | ConcreteSubtypes<"ItemDueDateSetAutomationCondition"> | ConcreteSubtypes<"TDomainUserComparisonCondition"> | ConcreteSubtypes<"ItemStatusAutomationCondition"> | ConcreteSubtypes<"LlmAutomationCondition"> | ConcreteSubtypes<"PrecedentTasksCompletedAutomationCondition"> | ConcreteSubtypes<"TaskAssignedAutomationCondition"> | ConcreteSubtypes<"TaskCompletedAutomationCondition"> | ConcreteSubtypes<"TaskCompletionAutomationCondition"> | ConcreteSubtypes<"TaskCreatedViaFormAutomationCondition"> | ConcreteSubtypes<"TaskDateSetAutomationCondition"> | ConcreteSubtypes<"TaskInProjectAutomationCondition"> | ConcreteSubtypes<"TaskStartDateAutomationCondition"> | ConcreteSubtypes<"TaskTypeAutomationCondition">;
            registryName: "AbstractAutomationCondition";
        };
        AbstractAutomationTrigger: {
            supertypes: "AbstractAutomationTrigger" | Supertypes<ObjectHierarchyModel, "TAutomationConfigurationObject"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable">;
            subtypes: "AbstractAutomationTrigger" | Subtypes<"AbstractCombinationalAutomationTrigger"> | Subtypes<"AppHandledAutomationTrigger"> | Subtypes<"ApprovalStatusSetAutomationTrigger"> | Subtypes<"AssetAddedAutomationTrigger"> | Subtypes<"ColumnTaskSetAutomationTrigger"> | Subtypes<"CommentStoryAddedAutomationTrigger"> | Subtypes<"CustomFieldReferenceAutomationTrigger"> | Subtypes<"CustomPropertyDateChangedAutomationTrigger"> | Subtypes<"TCustomPropertyEnumSetAutomationTrigger"> | Subtypes<"CustomPropertyMultiEnumClearedAutomationTrigger"> | Subtypes<"CustomPropertyMultiEnumSetAutomationTrigger"> | Subtypes<"CustomPropertyNumberChangedAutomationTrigger"> | Subtypes<"CustomPropertyPeopleClearedAutomationTrigger"> | Subtypes<"CustomPropertyPeopleSetAutomationTrigger"> | Subtypes<"CustomPropertyTextChangedAutomationTrigger"> | Subtypes<"FollowerAddedAutomationTrigger"> | Subtypes<"HttpRequestAutomationTrigger"> | Subtypes<"ItemAddedToPortfolioAutomationTrigger"> | Subtypes<"ItemArchivedAutomationTrigger"> | Subtypes<"ItemDueDateChangedAutomationTrigger"> | Subtypes<"ItemOwnerChangedAutomationTrigger"> | Subtypes<"ItemRemovedFromPortfolioAutomationTrigger"> | Subtypes<"ItemStatusAddedAutomationTrigger"> | Subtypes<"ManualAutomationTrigger"> | Subtypes<"MockRdtAutomationTrigger"> | Subtypes<"PortfolioItemRelativeDueDateAutomationTrigger"> | Subtypes<"PortfolioItemRelativeStartDateAutomationTrigger"> | Subtypes<"PrecedentTasksCompletedAutomationTrigger"> | Subtypes<"RecordItemCreatedInDatabaseAutomationTrigger"> | Subtypes<"RelativeCustomPropertyDateValueAutomationTrigger"> | Subtypes<"RelativeDueDateAutomationTrigger"> | Subtypes<"RelativeStartDateAutomationTrigger"> | Subtypes<"ScheduledAutomationTrigger"> | Subtypes<"TaskAddedToPotAutomationTrigger"> | Subtypes<"TaskAddedViaFormAutomationTrigger"> | Subtypes<"TaskAssignedAutomationTrigger"> | Subtypes<"TaskCompletedAutomationTrigger"> | Subtypes<"TaskCompletionAutomationTrigger"> | Subtypes<"TaskDateChangedAutomationTrigger"> | Subtypes<"TaskDescriptionChangedAutomationTrigger"> | Subtypes<"TaskNameChangedAutomationTrigger"> | Subtypes<"TaskStartDateChangedAutomationTrigger"> | Subtypes<"TaskTypeChangedAutomationTrigger"> | Subtypes<"WorkGraphRelativeDueDateAutomationTrigger">;
            concreteSubtypes: ConcreteSubtypes<"AbstractCombinationalAutomationTrigger"> | ConcreteSubtypes<"AppHandledAutomationTrigger"> | ConcreteSubtypes<"ApprovalStatusSetAutomationTrigger"> | ConcreteSubtypes<"AssetAddedAutomationTrigger"> | ConcreteSubtypes<"ColumnTaskSetAutomationTrigger"> | ConcreteSubtypes<"CommentStoryAddedAutomationTrigger"> | ConcreteSubtypes<"CustomFieldReferenceAutomationTrigger"> | ConcreteSubtypes<"CustomPropertyDateChangedAutomationTrigger"> | ConcreteSubtypes<"TCustomPropertyEnumSetAutomationTrigger"> | ConcreteSubtypes<"CustomPropertyMultiEnumClearedAutomationTrigger"> | ConcreteSubtypes<"CustomPropertyMultiEnumSetAutomationTrigger"> | ConcreteSubtypes<"CustomPropertyNumberChangedAutomationTrigger"> | ConcreteSubtypes<"CustomPropertyPeopleClearedAutomationTrigger"> | ConcreteSubtypes<"CustomPropertyPeopleSetAutomationTrigger"> | ConcreteSubtypes<"CustomPropertyTextChangedAutomationTrigger"> | ConcreteSubtypes<"FollowerAddedAutomationTrigger"> | ConcreteSubtypes<"HttpRequestAutomationTrigger"> | ConcreteSubtypes<"ItemAddedToPortfolioAutomationTrigger"> | ConcreteSubtypes<"ItemArchivedAutomationTrigger"> | ConcreteSubtypes<"ItemDueDateChangedAutomationTrigger"> | ConcreteSubtypes<"ItemOwnerChangedAutomationTrigger"> | ConcreteSubtypes<"ItemRemovedFromPortfolioAutomationTrigger"> | ConcreteSubtypes<"ItemStatusAddedAutomationTrigger"> | ConcreteSubtypes<"ManualAutomationTrigger"> | ConcreteSubtypes<"MockRdtAutomationTrigger"> | ConcreteSubtypes<"PortfolioItemRelativeDueDateAutomationTrigger"> | ConcreteSubtypes<"PortfolioItemRelativeStartDateAutomationTrigger"> | ConcreteSubtypes<"PrecedentTasksCompletedAutomationTrigger"> | ConcreteSubtypes<"RecordItemCreatedInDatabaseAutomationTrigger"> | ConcreteSubtypes<"RelativeCustomPropertyDateValueAutomationTrigger"> | ConcreteSubtypes<"RelativeDueDateAutomationTrigger"> | ConcreteSubtypes<"RelativeStartDateAutomationTrigger"> | ConcreteSubtypes<"ScheduledAutomationTrigger"> | ConcreteSubtypes<"TaskAddedToPotAutomationTrigger"> | ConcreteSubtypes<"TaskAddedViaFormAutomationTrigger"> | ConcreteSubtypes<"TaskAssignedAutomationTrigger"> | ConcreteSubtypes<"TaskCompletedAutomationTrigger"> | ConcreteSubtypes<"TaskCompletionAutomationTrigger"> | ConcreteSubtypes<"TaskDateChangedAutomationTrigger"> | ConcreteSubtypes<"TaskDescriptionChangedAutomationTrigger"> | ConcreteSubtypes<"TaskNameChangedAutomationTrigger"> | ConcreteSubtypes<"TaskStartDateChangedAutomationTrigger"> | ConcreteSubtypes<"TaskTypeChangedAutomationTrigger"> | ConcreteSubtypes<"WorkGraphRelativeDueDateAutomationTrigger">;
            registryName: "AbstractAutomationTrigger";
        };
        AbstractBroadcastSubscription: {
            supertypes: "AbstractBroadcastSubscription" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject">;
            subtypes: "AbstractBroadcastSubscription" | Subtypes<"BroadcastConfigurableNotificationSettings"> | Subtypes<"BroadcastUnconditionalSubscription">;
            concreteSubtypes: ConcreteSubtypes<"BroadcastConfigurableNotificationSettings"> | ConcreteSubtypes<"BroadcastUnconditionalSubscription">;
            registryName: "AbstractBroadcastSubscription";
        };
        AbstractCombinationalAutomationTrigger: {
            supertypes: "AbstractCombinationalAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "AbstractCombinationalAutomationTrigger" | Subtypes<"AllCombinationalAutomationTrigger"> | Subtypes<"AnyCombinationalAutomationTrigger">;
            concreteSubtypes: ConcreteSubtypes<"AllCombinationalAutomationTrigger"> | ConcreteSubtypes<"AnyCombinationalAutomationTrigger">;
            registryName: "AbstractCombinationalAutomationTrigger";
        };
        AbstractRecipe: {
            supertypes: "AbstractRecipe" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AbstractRecipe" | Subtypes<"AbstractCustomType"> | Subtypes<"AbstractProjectFieldSettingRecipe"> | Subtypes<"AutomationStepRecipe"> | Subtypes<"ColumnRecipe"> | Subtypes<"CustomObjectTypeContainerSetting"> | Subtypes<"CustomPropertyEnumOptionRecipe"> | Subtypes<"CustomPropertyProtoRecipe"> | Subtypes<"DefaultTaskTypeRecipe"> | Subtypes<"FormConfigurationRecipe"> | Subtypes<"GoalMembershipRecipe"> | Subtypes<"GoalRecipe"> | Subtypes<"ObjectAbstractView"> | Subtypes<"PortfolioRecipe"> | Subtypes<"RecurringWorkScheduleSegment"> | Subtypes<"StatusUpdateTemplateSetting"> | Subtypes<"TemplateTaskConfigurationRecipe">;
            concreteSubtypes: ConcreteSubtypes<"AbstractCustomType"> | ConcreteSubtypes<"AbstractProjectFieldSettingRecipe"> | ConcreteSubtypes<"AutomationStepRecipe"> | ConcreteSubtypes<"ColumnRecipe"> | ConcreteSubtypes<"CustomObjectTypeContainerSetting"> | ConcreteSubtypes<"CustomPropertyEnumOptionRecipe"> | ConcreteSubtypes<"CustomPropertyProtoRecipe"> | ConcreteSubtypes<"DefaultTaskTypeRecipe"> | ConcreteSubtypes<"FormConfigurationRecipe"> | ConcreteSubtypes<"GoalMembershipRecipe"> | ConcreteSubtypes<"GoalRecipe"> | ConcreteSubtypes<"ObjectAbstractView"> | ConcreteSubtypes<"PortfolioRecipe"> | ConcreteSubtypes<"RecurringWorkScheduleSegment"> | ConcreteSubtypes<"StatusUpdateTemplateSetting"> | ConcreteSubtypes<"TemplateTaskConfigurationRecipe">;
            registryName: "AbstractRecipe";
        };
        TCanHaveCustomFieldSettings: {
            supertypes: "TCanHaveCustomFieldSettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TCanHaveCustomFieldSettings" | Subtypes<"CustomFieldCollection"> | Subtypes<"CustomFieldDirectObject"> | Subtypes<"ObjectAbstractView">;
            concreteSubtypes: ConcreteSubtypes<"CustomFieldCollection"> | ConcreteSubtypes<"CustomFieldDirectObject"> | ConcreteSubtypes<"ObjectAbstractView">;
            registryName: "TCanHaveCustomFieldSettings";
        };
        CustomFieldCollection: {
            supertypes: "CustomFieldCollection" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TCanHaveCustomFieldSettings">;
            subtypes: "CustomFieldCollection" | Subtypes<"AbstractCustomType"> | Subtypes<"Portfolio"> | Subtypes<"Pot"> | Subtypes<"ProjectRecipe"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"AbstractCustomType"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"ProjectRecipe"> | ConcreteSubtypes<"Team">;
            registryName: "ObjectWithFieldSettings";
        };
        PartyLicenseContextObjectGroupable: {
            supertypes: "PartyLicenseContextObjectGroupable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "PartyLicenseContextObjectGroupable" | Subtypes<"Shareable"> | Subtypes<"Division"> | Subtypes<"LicenseRequest"> | Subtypes<"ProjectTemplateConfiguration"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"Shareable"> | ConcreteSubtypes<"Division"> | ConcreteSubtypes<"LicenseRequest"> | ConcreteSubtypes<"ProjectTemplateConfiguration"> | ConcreteSubtypes<"Team">;
            registryName: "PartyLicenseContextObjectGroupable";
        };
        ActionRequestable: {
            supertypes: "ActionRequestable" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject">;
            subtypes: "ActionRequestable" | Subtypes<"Shareable"> | Subtypes<"BillingInfo"> | Subtypes<"Domain"> | Subtypes<"LlmAgentMessage"> | Subtypes<"TimesheetApprovalStatus">;
            concreteSubtypes: ConcreteSubtypes<"Shareable"> | ConcreteSubtypes<"BillingInfo"> | ConcreteSubtypes<"Domain"> | ConcreteSubtypes<"LlmAgentMessage"> | ConcreteSubtypes<"TimesheetApprovalStatus">;
            registryName: "ActionRequestable";
        };
        TPageHeaderable: {
            supertypes: "TPageHeaderable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TPageHeaderable" | Subtypes<"Shareable"> | Subtypes<"TAvatarCustomizable"> | Subtypes<"MultiViewable"> | Subtypes<"TFavoriteable"> | Subtypes<"Heartable"> | Subtypes<"Breadcrumbable"> | Subtypes<"TNameable"> | Subtypes<"DomainUserGoalsViews"> | Subtypes<"Goal">;
            concreteSubtypes: ConcreteSubtypes<"Shareable"> | ConcreteSubtypes<"TAvatarCustomizable"> | ConcreteSubtypes<"MultiViewable"> | ConcreteSubtypes<"TFavoriteable"> | ConcreteSubtypes<"Heartable"> | ConcreteSubtypes<"Breadcrumbable"> | ConcreteSubtypes<"TNameable"> | ConcreteSubtypes<"DomainUserGoalsViews"> | ConcreteSubtypes<"Goal">;
            registryName: "TPageHeaderable";
        };
        TShareableInheritanceSource: {
            supertypes: "TShareableInheritanceSource" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TShareableInheritanceSource" | Subtypes<"THasNotes">;
            concreteSubtypes: ConcreteSubtypes<"THasNotes">;
            registryName: "TShareableInheritanceSource";
        };
        THasNotes: {
            supertypes: "THasNotes" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TShareableInheritanceSource">;
            subtypes: "THasNotes" | Subtypes<"Shareable"> | Subtypes<"THasResources"> | Subtypes<"ResourceHub">;
            concreteSubtypes: ConcreteSubtypes<"Shareable"> | ConcreteSubtypes<"THasResources"> | ConcreteSubtypes<"ResourceHub">;
            registryName: "THasNotes";
        };
        Shareable: {
            supertypes: "Shareable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "PartyLicenseContextObjectGroupable"> | Supertypes<ObjectHierarchyModel, "ActionRequestable"> | Supertypes<ObjectHierarchyModel, "TPageHeaderable"> | Supertypes<ObjectHierarchyModel, "THasNotes">;
            subtypes: "Shareable" | Subtypes<"AbstractCustomType"> | Subtypes<"AiTeammate"> | Subtypes<"CustomPropertyAbstractProto"> | Subtypes<"DomainDashboard"> | Subtypes<"DomainWorkload"> | Subtypes<"Goal"> | Subtypes<"Note"> | Subtypes<"Portfolio"> | Subtypes<"Pot"> | Subtypes<"ProjectRecipe"> | Subtypes<"RecordItem"> | Subtypes<"StatusUpdateTemplateConfiguration"> | Subtypes<"Task"> | Subtypes<"Team"> | Subtypes<"WorkflowKitConfiguration">;
            concreteSubtypes: ConcreteSubtypes<"AbstractCustomType"> | ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"CustomPropertyAbstractProto"> | ConcreteSubtypes<"DomainDashboard"> | ConcreteSubtypes<"DomainWorkload"> | ConcreteSubtypes<"Goal"> | ConcreteSubtypes<"Note"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"ProjectRecipe"> | ConcreteSubtypes<"RecordItem"> | ConcreteSubtypes<"StatusUpdateTemplateConfiguration"> | ConcreteSubtypes<"Task"> | ConcreteSubtypes<"Team"> | ConcreteSubtypes<"WorkflowKitConfiguration">;
            registryName: "Shareable";
        };
        TScpResource: {
            supertypes: "TScpResource" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject">;
            subtypes: "TScpResource" | Subtypes<"AbstractCustomType"> | Subtypes<"Domain"> | Subtypes<"Goal"> | Subtypes<"Note"> | Subtypes<"Portfolio"> | Subtypes<"Pot"> | Subtypes<"ProjectPortfolioSetting"> | Subtypes<"Task"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"AbstractCustomType"> | ConcreteSubtypes<"Domain"> | ConcreteSubtypes<"Goal"> | ConcreteSubtypes<"Note"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"ProjectPortfolioSetting"> | ConcreteSubtypes<"Task"> | ConcreteSubtypes<"Team">;
            registryName: "TRbacResource";
        };
        TAvatarCustomizable: {
            supertypes: "TAvatarCustomizable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TPageHeaderable">;
            subtypes: "TAvatarCustomizable" | Subtypes<"TIconCustomizable"> | Subtypes<"TColorCustomizable"> | Subtypes<"TImageCustomizable"> | Subtypes<"Pot">;
            concreteSubtypes: ConcreteSubtypes<"TIconCustomizable"> | ConcreteSubtypes<"TColorCustomizable"> | ConcreteSubtypes<"TImageCustomizable"> | ConcreteSubtypes<"Pot">;
            registryName: "TAvatarCustomizable";
        };
        TIconCustomizable: {
            supertypes: "TIconCustomizable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TAvatarCustomizable">;
            subtypes: "TIconCustomizable" | Subtypes<"AbstractCustomType"> | Subtypes<"AiTeammate"> | Subtypes<"DomainDashboard"> | Subtypes<"DomainWorkload"> | Subtypes<"Pot"> | Subtypes<"ProjectRecipe">;
            concreteSubtypes: ConcreteSubtypes<"AbstractCustomType"> | ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"DomainDashboard"> | ConcreteSubtypes<"DomainWorkload"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"ProjectRecipe">;
            registryName: "TIconCustomizable";
        };
        MultiViewable: {
            supertypes: "MultiViewable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TPageHeaderable">;
            subtypes: "MultiViewable" | Subtypes<"AbstractCustomType"> | Subtypes<"DivisionMembersViews"> | Subtypes<"DomainUserGoalsViews"> | Subtypes<"DomainUserTimesheetsViews"> | Subtypes<"DomainWorkload"> | Subtypes<"Inbox"> | Subtypes<"Portfolio"> | Subtypes<"Pot"> | Subtypes<"ProjectRecipe"> | Subtypes<"ResourceHub"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"AbstractCustomType"> | ConcreteSubtypes<"DivisionMembersViews"> | ConcreteSubtypes<"DomainUserGoalsViews"> | ConcreteSubtypes<"DomainUserTimesheetsViews"> | ConcreteSubtypes<"DomainWorkload"> | ConcreteSubtypes<"Inbox"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"ProjectRecipe"> | ConcreteSubtypes<"ResourceHub"> | ConcreteSubtypes<"Team">;
            registryName: "MultiViewable";
        };
        TFavoriteable: {
            supertypes: "TFavoriteable" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TPageHeaderable">;
            subtypes: "TFavoriteable" | Subtypes<"AbstractCustomType"> | Subtypes<"SearchQuery"> | Subtypes<"AiTeammate"> | Subtypes<"DomainDashboard"> | Subtypes<"DomainUser"> | Subtypes<"DomainWorkload"> | Subtypes<"FormConfiguration"> | Subtypes<"Goal"> | Subtypes<"Note"> | Subtypes<"Portfolio"> | Subtypes<"TTemplateConfiguration"> | Subtypes<"Pot"> | Subtypes<"ProjectTemplateConfiguration"> | Subtypes<"Team"> | Subtypes<"WorkflowKitConfiguration">;
            concreteSubtypes: ConcreteSubtypes<"AbstractCustomType"> | ConcreteSubtypes<"SearchQuery"> | ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"DomainDashboard"> | ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"DomainWorkload"> | ConcreteSubtypes<"FormConfiguration"> | ConcreteSubtypes<"Goal"> | ConcreteSubtypes<"Note"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"TTemplateConfiguration"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"ProjectTemplateConfiguration"> | ConcreteSubtypes<"Team"> | ConcreteSubtypes<"WorkflowKitConfiguration">;
            registryName: "TFavoriteable";
        };
        TAutomationMembershipTarget: {
            supertypes: "TAutomationMembershipTarget" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TAutomationMembershipTarget" | Subtypes<"AbstractCustomType"> | Subtypes<"AiTeammate"> | Subtypes<"CustomPropertyAbstractProto"> | Subtypes<"DomainWorkload"> | Subtypes<"Goal"> | Subtypes<"Note"> | Subtypes<"ObjectWorkloadView"> | Subtypes<"Portfolio"> | Subtypes<"Pot"> | Subtypes<"RecordItem"> | Subtypes<"Task"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"AbstractCustomType"> | ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"CustomPropertyAbstractProto"> | ConcreteSubtypes<"DomainWorkload"> | ConcreteSubtypes<"Goal"> | ConcreteSubtypes<"Note"> | ConcreteSubtypes<"ObjectWorkloadView"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"RecordItem"> | ConcreteSubtypes<"Task"> | ConcreteSubtypes<"Team">;
            registryName: "TAutomationMembershipTarget";
        };
        AbstractCustomType: {
            supertypes: "AbstractCustomType" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "AbstractRecipe"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable"> | Supertypes<ObjectHierarchyModel, "CustomFieldCollection"> | Supertypes<ObjectHierarchyModel, "Shareable"> | Supertypes<ObjectHierarchyModel, "TScpResource"> | Supertypes<ObjectHierarchyModel, "TIconCustomizable"> | Supertypes<ObjectHierarchyModel, "MultiViewable"> | Supertypes<ObjectHierarchyModel, "TFavoriteable"> | Supertypes<ObjectHierarchyModel, "TAutomationMembershipTarget">;
            subtypes: "AbstractCustomType" | Subtypes<"CustomObjectType"> | Subtypes<"CustomRecordType">;
            concreteSubtypes: ConcreteSubtypes<"CustomObjectType"> | ConcreteSubtypes<"CustomRecordType">;
            registryName: "AbstractCustomType";
        };
        AbstractDomainQAppSettings: {
            supertypes: "AbstractDomainQAppSettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AbstractDomainQAppSettings" | Subtypes<"DomainQAppSettings"> | Subtypes<"DomainSelfHostedQAppSettings">;
            concreteSubtypes: ConcreteSubtypes<"DomainQAppSettings"> | ConcreteSubtypes<"DomainSelfHostedQAppSettings">;
            registryName: "AbstractDomainQAppSettings";
        };
        AbstractDomainUserNotificationSettingValue: {
            supertypes: "AbstractDomainUserNotificationSettingValue" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AbstractDomainUserNotificationSettingValue" | Subtypes<"BooleanDomainUserNotificationSettingValue">;
            concreteSubtypes: ConcreteSubtypes<"BooleanDomainUserNotificationSettingValue">;
            registryName: "AbstractDomainUserNotificationSettingValue";
        };
        AbstractDynamicValue: {
            supertypes: "AbstractDynamicValue" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable">;
            subtypes: "AbstractDynamicValue" | Subtypes<"DynamicValue"> | Subtypes<"StringDynamicValue">;
            concreteSubtypes: ConcreteSubtypes<"DynamicValue"> | ConcreteSubtypes<"StringDynamicValue">;
            registryName: "AbstractDynamicValue";
        };
        UserShardedWorldObject: {
            supertypes: "UserShardedWorldObject" | Supertypes<ObjectHierarchyModel, "WorldObject">;
            subtypes: "UserShardedWorldObject" | Subtypes<"AbstractEmailVerificationWorkflow"> | Subtypes<"ApiAppUserExternalField"> | Subtypes<"Registration"> | Subtypes<"PushSubscription"> | Subtypes<"FlagSetting"> | Subtypes<"Login"> | Subtypes<"MobileNux"> | Subtypes<"MockUserScopedWorldObject"> | Subtypes<"OauthAppAuthorization"> | Subtypes<"OauthToken"> | Subtypes<"User"> | Subtypes<"UserAccountSetupProperties"> | Subtypes<"UserAuthenticationProperties"> | Subtypes<"UserEducationProperties"> | Subtypes<"UserLifecycleProperties"> | Subtypes<"UserLoginDeviceToken"> | Subtypes<"UserLoginIp"> | Subtypes<"UserPrivateProperties"> | Subtypes<"UserSmartStartProperties"> | Subtypes<"UserTotpMfaProperties"> | Subtypes<"VerifiedAddEmailDomainEmail"> | Subtypes<"VerifiedEmail">;
            concreteSubtypes: ConcreteSubtypes<"AbstractEmailVerificationWorkflow"> | ConcreteSubtypes<"ApiAppUserExternalField"> | ConcreteSubtypes<"Registration"> | ConcreteSubtypes<"PushSubscription"> | ConcreteSubtypes<"FlagSetting"> | ConcreteSubtypes<"Login"> | ConcreteSubtypes<"MobileNux"> | ConcreteSubtypes<"MockUserScopedWorldObject"> | ConcreteSubtypes<"OauthAppAuthorization"> | ConcreteSubtypes<"OauthToken"> | ConcreteSubtypes<"User"> | ConcreteSubtypes<"UserAccountSetupProperties"> | ConcreteSubtypes<"UserAuthenticationProperties"> | ConcreteSubtypes<"UserEducationProperties"> | ConcreteSubtypes<"UserLifecycleProperties"> | ConcreteSubtypes<"UserLoginDeviceToken"> | ConcreteSubtypes<"UserLoginIp"> | ConcreteSubtypes<"UserPrivateProperties"> | ConcreteSubtypes<"UserSmartStartProperties"> | ConcreteSubtypes<"UserTotpMfaProperties"> | ConcreteSubtypes<"VerifiedAddEmailDomainEmail"> | ConcreteSubtypes<"VerifiedEmail">;
            registryName: "UserShardedWorldObject";
        };
        AbstractEmailVerificationWorkflow: {
            supertypes: "AbstractEmailVerificationWorkflow" | Supertypes<ObjectHierarchyModel, "UserShardedWorldObject">;
            subtypes: "AbstractEmailVerificationWorkflow" | Subtypes<"AddEmailDomainEmailVerificationWorkflow"> | Subtypes<"AddEmailVerificationWorkflow"> | Subtypes<"MergeAccountsEmailVerificationWorkflow">;
            concreteSubtypes: "AbstractEmailVerificationWorkflow" | ConcreteSubtypes<"AddEmailDomainEmailVerificationWorkflow"> | ConcreteSubtypes<"AddEmailVerificationWorkflow"> | ConcreteSubtypes<"MergeAccountsEmailVerificationWorkflow">;
            registryName: "AbstractEmailVerificationWorkflow";
        };
        AbstractExportRequest: {
            supertypes: "AbstractExportRequest" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AbstractExportRequest" | Subtypes<"AppInsightsExportRequest"> | Subtypes<"AttachmentExportRequest"> | Subtypes<"AuditLogExportRequest"> | Subtypes<"DomainExportRequest"> | Subtypes<"ExportRequest"> | Subtypes<"GoalsExportRequest"> | Subtypes<"LlmTestDataExportRequest"> | Subtypes<"PartitionAnalysisRequest"> | Subtypes<"PortfolioExportRequest"> | Subtypes<"PotExportRequest"> | Subtypes<"ReportingExportRequest"> | Subtypes<"TimeTrackingEntryExportRequest">;
            concreteSubtypes: ConcreteSubtypes<"AppInsightsExportRequest"> | ConcreteSubtypes<"AttachmentExportRequest"> | ConcreteSubtypes<"AuditLogExportRequest"> | ConcreteSubtypes<"DomainExportRequest"> | ConcreteSubtypes<"ExportRequest"> | ConcreteSubtypes<"GoalsExportRequest"> | ConcreteSubtypes<"LlmTestDataExportRequest"> | ConcreteSubtypes<"PartitionAnalysisRequest"> | ConcreteSubtypes<"PortfolioExportRequest"> | ConcreteSubtypes<"PotExportRequest"> | ConcreteSubtypes<"ReportingExportRequest"> | ConcreteSubtypes<"TimeTrackingEntryExportRequest">;
            registryName: "AbstractExportRequest";
        };
        GenericExternalUserConnection: {
            supertypes: "GenericExternalUserConnection" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "GenericExternalUserConnection" | Subtypes<"AbstractExternalUser">;
            concreteSubtypes: "GenericExternalUserConnection" | ConcreteSubtypes<"AbstractExternalUser">;
            registryName: "GenericExternalUserConnection";
        };
        AbstractExternalUser: {
            supertypes: "AbstractExternalUser" | Supertypes<ObjectHierarchyModel, "GenericExternalUserConnection">;
            subtypes: "AbstractExternalUser" | Subtypes<"GithubUser"> | Subtypes<"TAsanaAuthorizedExternalUser"> | Subtypes<"SlackUser">;
            concreteSubtypes: ConcreteSubtypes<"GithubUser"> | ConcreteSubtypes<"TAsanaAuthorizedExternalUser"> | ConcreteSubtypes<"SlackUser">;
            registryName: "AbstractExternalUser";
        };
        AbstractFieldSetting: {
            supertypes: "AbstractFieldSetting" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AbstractFieldSetting" | Subtypes<"AbstractPortfolioFieldSetting"> | Subtypes<"AbstractProjectFieldSetting"> | Subtypes<"AbstractProjectFieldSettingRecipe"> | Subtypes<"BuiltinPropertyRollupPortfolioFieldSetting"> | Subtypes<"CustomPropertyFieldSetting"> | Subtypes<"CustomPropertyRollupPortfolioFieldSetting">;
            concreteSubtypes: ConcreteSubtypes<"AbstractPortfolioFieldSetting"> | ConcreteSubtypes<"AbstractProjectFieldSetting"> | ConcreteSubtypes<"AbstractProjectFieldSettingRecipe"> | ConcreteSubtypes<"BuiltinPropertyRollupPortfolioFieldSetting"> | ConcreteSubtypes<"CustomPropertyFieldSetting"> | ConcreteSubtypes<"CustomPropertyRollupPortfolioFieldSetting">;
            registryName: "AbstractFieldSetting";
        };
        AbstractFormField: {
            supertypes: "AbstractFormField" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable">;
            subtypes: "AbstractFormField" | Subtypes<"AsanaFormField"> | Subtypes<"CustomPropertyAbstractFormField"> | Subtypes<"FormFieldAttachmentQuestion"> | Subtypes<"FormFieldDateQuestion"> | Subtypes<"FormFieldEmailQuestion"> | Subtypes<"FormFieldEnumQuestion"> | Subtypes<"FormFieldHeading"> | Subtypes<"FormFieldLongTextQuestion"> | Subtypes<"FormFieldNameQuestion"> | Subtypes<"FormFieldNumberQuestion"> | Subtypes<"FormFieldShortTextQuestion">;
            concreteSubtypes: ConcreteSubtypes<"AsanaFormField"> | ConcreteSubtypes<"CustomPropertyAbstractFormField"> | ConcreteSubtypes<"FormFieldAttachmentQuestion"> | ConcreteSubtypes<"FormFieldDateQuestion"> | ConcreteSubtypes<"FormFieldEmailQuestion"> | ConcreteSubtypes<"FormFieldEnumQuestion"> | ConcreteSubtypes<"FormFieldHeading"> | ConcreteSubtypes<"FormFieldLongTextQuestion"> | ConcreteSubtypes<"FormFieldNameQuestion"> | ConcreteSubtypes<"FormFieldNumberQuestion"> | ConcreteSubtypes<"FormFieldShortTextQuestion">;
            registryName: "AbstractFormField";
        };
        AbstractFormFieldBranch: {
            supertypes: "AbstractFormFieldBranch" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AbstractFormFieldBranch" | Subtypes<"CustomPropertyEnumFormFieldBranch"> | Subtypes<"FormFieldEnumBranch">;
            concreteSubtypes: ConcreteSubtypes<"CustomPropertyEnumFormFieldBranch"> | ConcreteSubtypes<"FormFieldEnumBranch">;
            registryName: "AbstractFormFieldBranch";
        };
        AbstractMembershipRole: {
            supertypes: "AbstractMembershipRole" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AbstractMembershipRole" | Subtypes<"DivisionMembershipRole">;
            concreteSubtypes: ConcreteSubtypes<"DivisionMembershipRole">;
            registryName: "AbstractMembershipRole";
        };
        ShareableMembership: {
            supertypes: "ShareableMembership" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ShareableMembership" | Subtypes<"AbstractPartyProjectMembership"> | Subtypes<"AiTeammateCustomObjectTypeMembership"> | Subtypes<"AiTeammateDomainDashboardMembership"> | Subtypes<"AiTeammateNoteMembership"> | Subtypes<"AiTeammatePortfolioMembership"> | Subtypes<"AiTeammateTaskMembership"> | Subtypes<"AiTeammateTeamMembership"> | Subtypes<"CustomObjectTypeMembership"> | Subtypes<"CustomPropertyProtoMembership"> | Subtypes<"DomainDashboardMembership"> | Subtypes<"DomainUserAiTeammateMembership"> | Subtypes<"DomainWorkloadMembership"> | Subtypes<"GoalMembership"> | Subtypes<"NoteMembership"> | Subtypes<"PortfolioMembership"> | Subtypes<"ProjectMembershipRecipe"> | Subtypes<"StatusUpdateTemplateConfigurationMembership"> | Subtypes<"TaskMembership"> | Subtypes<"TeamAiTeammateMembership"> | Subtypes<"TeamCustomPropertyProtoMembership"> | Subtypes<"TeamDomainDashboardMembership"> | Subtypes<"TeamPortfolioMembership"> | Subtypes<"TeamProjectMembershipRecipe"> | Subtypes<"WorkflowKitConfigurationMembership">;
            concreteSubtypes: ConcreteSubtypes<"AbstractPartyProjectMembership"> | ConcreteSubtypes<"AiTeammateCustomObjectTypeMembership"> | ConcreteSubtypes<"AiTeammateDomainDashboardMembership"> | ConcreteSubtypes<"AiTeammateNoteMembership"> | ConcreteSubtypes<"AiTeammatePortfolioMembership"> | ConcreteSubtypes<"AiTeammateTaskMembership"> | ConcreteSubtypes<"AiTeammateTeamMembership"> | ConcreteSubtypes<"CustomObjectTypeMembership"> | ConcreteSubtypes<"CustomPropertyProtoMembership"> | ConcreteSubtypes<"DomainDashboardMembership"> | ConcreteSubtypes<"DomainUserAiTeammateMembership"> | ConcreteSubtypes<"DomainWorkloadMembership"> | ConcreteSubtypes<"GoalMembership"> | ConcreteSubtypes<"NoteMembership"> | ConcreteSubtypes<"PortfolioMembership"> | ConcreteSubtypes<"ProjectMembershipRecipe"> | ConcreteSubtypes<"StatusUpdateTemplateConfigurationMembership"> | ConcreteSubtypes<"TaskMembership"> | ConcreteSubtypes<"TeamAiTeammateMembership"> | ConcreteSubtypes<"TeamCustomPropertyProtoMembership"> | ConcreteSubtypes<"TeamDomainDashboardMembership"> | ConcreteSubtypes<"TeamPortfolioMembership"> | ConcreteSubtypes<"TeamProjectMembershipRecipe"> | ConcreteSubtypes<"WorkflowKitConfigurationMembership">;
            registryName: "ShareableMembership";
        };
        AbstractPartyProjectMembership: {
            supertypes: "AbstractPartyProjectMembership" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "AbstractPartyProjectMembership" | Subtypes<"AiTeammateProjectMembership"> | Subtypes<"ProjectMembership"> | Subtypes<"TeamProjectMembership">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammateProjectMembership"> | ConcreteSubtypes<"ProjectMembership"> | ConcreteSubtypes<"TeamProjectMembership">;
            registryName: "AbstractPartyProjectMembership";
        };
        AbstractPortfolioFieldSetting: {
            supertypes: "AbstractPortfolioFieldSetting" | Supertypes<ObjectHierarchyModel, "AbstractFieldSetting">;
            subtypes: "AbstractPortfolioFieldSetting" | Subtypes<"BuiltinPortfolioFieldSetting"> | Subtypes<"BuiltinPropertyRollupPortfolioFieldSetting"> | Subtypes<"CustomPropertyPortfolioSetting"> | Subtypes<"CustomPropertyRollupPortfolioFieldSetting">;
            concreteSubtypes: ConcreteSubtypes<"BuiltinPortfolioFieldSetting"> | ConcreteSubtypes<"BuiltinPropertyRollupPortfolioFieldSetting"> | ConcreteSubtypes<"CustomPropertyPortfolioSetting"> | ConcreteSubtypes<"CustomPropertyRollupPortfolioFieldSetting">;
            registryName: "AbstractPortfolioFieldSetting";
        };
        AbstractProjectFieldSetting: {
            supertypes: "AbstractProjectFieldSetting" | Supertypes<ObjectHierarchyModel, "AbstractFieldSetting">;
            subtypes: "AbstractProjectFieldSetting" | Subtypes<"BuiltinProjectFieldSetting"> | Subtypes<"CustomPropertyProjectSetting">;
            concreteSubtypes: ConcreteSubtypes<"BuiltinProjectFieldSetting"> | ConcreteSubtypes<"CustomPropertyProjectSetting">;
            registryName: "AbstractProjectFieldSetting";
        };
        Dirtyable: {
            supertypes: "Dirtyable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "Dirtyable" | Subtypes<"AbstractProjectFieldSettingRecipe"> | Subtypes<"AutomationStepRecipe"> | Subtypes<"ColumnRecipe"> | Subtypes<"CustomObjectTypeContainerSetting"> | Subtypes<"CustomPropertyEnumOptionRecipe"> | Subtypes<"CustomPropertyProtoRecipe"> | Subtypes<"ProjectRecipe"> | Subtypes<"StatusUpdateTemplateSetting"> | Subtypes<"TemplateTaskConfigurationRecipe">;
            concreteSubtypes: ConcreteSubtypes<"AbstractProjectFieldSettingRecipe"> | ConcreteSubtypes<"AutomationStepRecipe"> | ConcreteSubtypes<"ColumnRecipe"> | ConcreteSubtypes<"CustomObjectTypeContainerSetting"> | ConcreteSubtypes<"CustomPropertyEnumOptionRecipe"> | ConcreteSubtypes<"CustomPropertyProtoRecipe"> | ConcreteSubtypes<"ProjectRecipe"> | ConcreteSubtypes<"StatusUpdateTemplateSetting"> | ConcreteSubtypes<"TemplateTaskConfigurationRecipe">;
            registryName: "Dirtyable";
        };
        AbstractProjectFieldSettingRecipe: {
            supertypes: "AbstractProjectFieldSettingRecipe" | Supertypes<ObjectHierarchyModel, "AbstractRecipe"> | Supertypes<ObjectHierarchyModel, "Dirtyable"> | Supertypes<ObjectHierarchyModel, "AbstractFieldSetting"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable">;
            subtypes: "AbstractProjectFieldSettingRecipe" | Subtypes<"BuiltinProjectFieldSettingRecipe"> | Subtypes<"CustomPropertyProjectSettingRecipe">;
            concreteSubtypes: ConcreteSubtypes<"BuiltinProjectFieldSettingRecipe"> | ConcreteSubtypes<"CustomPropertyProjectSettingRecipe">;
            registryName: "AbstractProjectFieldSettingRecipe";
        };
        AbstractReportProjectSnapshot: {
            supertypes: "AbstractReportProjectSnapshot" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AbstractReportProjectSnapshot" | Subtypes<"ReportProjectSnapshot"> | Subtypes<"TombstoneReportProjectSnapshot">;
            concreteSubtypes: "AbstractReportProjectSnapshot" | ConcreteSubtypes<"ReportProjectSnapshot"> | ConcreteSubtypes<"TombstoneReportProjectSnapshot">;
            registryName: "AbstractReportProjectSnapshot";
        };
        AbstractReportTaskSnapshot: {
            supertypes: "AbstractReportTaskSnapshot" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AbstractReportTaskSnapshot" | Subtypes<"ReportTaskSnapshot"> | Subtypes<"TombstoneReportTaskSnapshot">;
            concreteSubtypes: ConcreteSubtypes<"ReportTaskSnapshot"> | ConcreteSubtypes<"TombstoneReportTaskSnapshot">;
            registryName: "AbstractReportTaskSnapshot";
        };
        AbstractRollup: {
            supertypes: "AbstractRollup" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AbstractRollup" | Subtypes<"BuiltinPropertyRollup"> | Subtypes<"CustomPropertyRollup">;
            concreteSubtypes: ConcreteSubtypes<"BuiltinPropertyRollup"> | ConcreteSubtypes<"CustomPropertyRollup">;
            registryName: "AbstractRollup";
        };
        AbstractSamlAttributeCondition: {
            supertypes: "AbstractSamlAttributeCondition" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AbstractSamlAttributeCondition" | Subtypes<"AbstractSamlAttributeLogicalCondition"> | Subtypes<"AbstractSamlAttributeOperatorCondition">;
            concreteSubtypes: ConcreteSubtypes<"AbstractSamlAttributeLogicalCondition"> | ConcreteSubtypes<"AbstractSamlAttributeOperatorCondition">;
            registryName: "AbstractSamlAttributeCondition";
        };
        AbstractSamlAttributeLogicalCondition: {
            supertypes: "AbstractSamlAttributeLogicalCondition" | Supertypes<ObjectHierarchyModel, "AbstractSamlAttributeCondition">;
            subtypes: "AbstractSamlAttributeLogicalCondition" | Subtypes<"SamlAttributeOrCondition">;
            concreteSubtypes: ConcreteSubtypes<"SamlAttributeOrCondition">;
            registryName: "AbstractSamlAttributeLogicalCondition";
        };
        AbstractSamlAttributeOperatorCondition: {
            supertypes: "AbstractSamlAttributeOperatorCondition" | Supertypes<ObjectHierarchyModel, "AbstractSamlAttributeCondition">;
            subtypes: "AbstractSamlAttributeOperatorCondition" | Subtypes<"SamlAttributeMatchesCondition">;
            concreteSubtypes: ConcreteSubtypes<"SamlAttributeMatchesCondition">;
            registryName: "AbstractSamlAttributeOperatorCondition";
        };
        AbstractSamlAttributeRule: {
            supertypes: "AbstractSamlAttributeRule" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AbstractSamlAttributeRule" | Subtypes<"SamlAutojoinControlRule"> | Subtypes<"SamlGroupMappingRule">;
            concreteSubtypes: ConcreteSubtypes<"SamlAutojoinControlRule"> | ConcreteSubtypes<"SamlGroupMappingRule">;
            registryName: "AbstractSamlAttributeRule";
        };
        AbstractTargetMetric: {
            supertypes: "AbstractTargetMetric" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AbstractTargetMetric" | Subtypes<"GoalMetric"> | Subtypes<"TargetMetric">;
            concreteSubtypes: ConcreteSubtypes<"GoalMetric"> | ConcreteSubtypes<"TargetMetric">;
            registryName: "AbstractGoalMetric";
        };
        AccountCountDenormalizations: {
            supertypes: "AccountCountDenormalizations" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AccountCountDenormalizations";
            concreteSubtypes: "AccountCountDenormalizations";
            registryName: "AccountCountDenormalizations";
        };
        AccountPartyLicenseDenormalizations: {
            supertypes: "AccountPartyLicenseDenormalizations" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AccountPartyLicenseDenormalizations";
            concreteSubtypes: "AccountPartyLicenseDenormalizations";
            registryName: "AccountPartyLicenseDenormalizations";
        };
        TStoryParent: {
            supertypes: "TStoryParent" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject">;
            subtypes: "TStoryParent" | Subtypes<"ActionRequest"> | Subtypes<"ActionResponse"> | Subtypes<"AsanaStateObject"> | Subtypes<"AiTeammate"> | Subtypes<"AutomationStep"> | Subtypes<"AutomationStepAutomaticOwnershipTransferStoryParent"> | Subtypes<"DomainDashboard"> | Subtypes<"DomainMission"> | Subtypes<"DomainWorkload"> | Subtypes<"InlineDiscussion"> | Subtypes<"LlmActivityDigest"> | Subtypes<"ShareLink"> | Subtypes<"ProjectBudget"> | Subtypes<"RecordItem"> | Subtypes<"ResourceProjectRateStoryParent"> | Subtypes<"SmartReport"> | Subtypes<"TDomainUserStoryParent"> | Subtypes<"Task"> | Subtypes<"Team"> | Subtypes<"TimesheetApprovalStatus">;
            concreteSubtypes: ConcreteSubtypes<"ActionRequest"> | ConcreteSubtypes<"ActionResponse"> | ConcreteSubtypes<"AsanaStateObject"> | ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"AutomationStep"> | ConcreteSubtypes<"AutomationStepAutomaticOwnershipTransferStoryParent"> | ConcreteSubtypes<"DomainDashboard"> | ConcreteSubtypes<"DomainMission"> | ConcreteSubtypes<"DomainWorkload"> | ConcreteSubtypes<"InlineDiscussion"> | ConcreteSubtypes<"LlmActivityDigest"> | ConcreteSubtypes<"ShareLink"> | ConcreteSubtypes<"ProjectBudget"> | ConcreteSubtypes<"RecordItem"> | ConcreteSubtypes<"ResourceProjectRateStoryParent"> | ConcreteSubtypes<"SmartReport"> | ConcreteSubtypes<"TDomainUserStoryParent"> | ConcreteSubtypes<"Task"> | ConcreteSubtypes<"Team"> | ConcreteSubtypes<"TimesheetApprovalStatus">;
            registryName: "TStoryParent";
        };
        ActionRequest: {
            supertypes: "ActionRequest" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TStoryParent">;
            subtypes: "ActionRequest" | Subtypes<"AgentExecutionApprovalRequest"> | Subtypes<"DomainUserAutojoinRequest"> | Subtypes<"DomainUserInviteRequest"> | Subtypes<"LicenseRequest"> | Subtypes<"RequestShareableAccess"> | Subtypes<"TimesheetApprovalStatusRequest">;
            concreteSubtypes: ConcreteSubtypes<"AgentExecutionApprovalRequest"> | ConcreteSubtypes<"DomainUserAutojoinRequest"> | ConcreteSubtypes<"DomainUserInviteRequest"> | ConcreteSubtypes<"LicenseRequest"> | ConcreteSubtypes<"RequestShareableAccess"> | ConcreteSubtypes<"TimesheetApprovalStatusRequest">;
            registryName: "ActionRequest";
        };
        ActionRequester: {
            supertypes: "ActionRequester" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ActionRequester" | Subtypes<"TUserLike"> | Subtypes<"AutojoinRequestUser">;
            concreteSubtypes: ConcreteSubtypes<"TUserLike"> | ConcreteSubtypes<"AutojoinRequestUser">;
            registryName: "ActionRequester";
        };
        ActionResponse: {
            supertypes: "ActionResponse" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TStoryParent">;
            subtypes: "ActionResponse" | Subtypes<"AgentExecutionApprovalResponse"> | Subtypes<"DomainUserAutojoinResponse"> | Subtypes<"DomainUserInviteResponse"> | Subtypes<"LicenseRequestResponse"> | Subtypes<"RequestShareableAccessResponse"> | Subtypes<"TimesheetApprovalStatusResponse">;
            concreteSubtypes: ConcreteSubtypes<"AgentExecutionApprovalResponse"> | ConcreteSubtypes<"DomainUserAutojoinResponse"> | ConcreteSubtypes<"DomainUserInviteResponse"> | ConcreteSubtypes<"LicenseRequestResponse"> | ConcreteSubtypes<"RequestShareableAccessResponse"> | ConcreteSubtypes<"TimesheetApprovalStatusResponse">;
            registryName: "ActionResponse";
        };
        ActionablePaymentTransaction: {
            supertypes: "ActionablePaymentTransaction" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ActionablePaymentTransaction";
            concreteSubtypes: "ActionablePaymentTransaction";
            registryName: "ActionablePaymentTransaction";
        };
        AppCreatable: {
            supertypes: "AppCreatable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AppCreatable" | Subtypes<"THasLegacyCreator">;
            concreteSubtypes: ConcreteSubtypes<"THasLegacyCreator">;
            registryName: "AppCreatable";
        };
        THasCreator: {
            supertypes: "THasCreator" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "THasCreator" | Subtypes<"THasLegacyCreator"> | Subtypes<"CommentEnvelope"> | Subtypes<"TaskCreatedEvent">;
            concreteSubtypes: ConcreteSubtypes<"THasLegacyCreator"> | ConcreteSubtypes<"CommentEnvelope"> | ConcreteSubtypes<"TaskCreatedEvent">;
            registryName: "THasCreator";
        };
        THasLegacyCreator: {
            supertypes: "THasLegacyCreator" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "AppCreatable"> | Supertypes<ObjectHierarchyModel, "THasCreator">;
            subtypes: "THasLegacyCreator" | Subtypes<"AsanaStateObject">;
            concreteSubtypes: ConcreteSubtypes<"AsanaStateObject">;
            registryName: "THasLegacyCreator";
        };
        TCommentable: {
            supertypes: "TCommentable" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject">;
            subtypes: "TCommentable" | Subtypes<"AsanaStateObject"> | Subtypes<"CommentEnvelope"> | Subtypes<"InlineDiscussion">;
            concreteSubtypes: ConcreteSubtypes<"AsanaStateObject"> | ConcreteSubtypes<"CommentEnvelope"> | ConcreteSubtypes<"InlineDiscussion">;
            registryName: "TCommentable";
        };
        AsanaStateObject: {
            supertypes: "AsanaStateObject" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "THasLegacyCreator"> | Supertypes<ObjectHierarchyModel, "TStoryParent"> | Supertypes<ObjectHierarchyModel, "TCommentable">;
            subtypes: "AsanaStateObject" | Subtypes<"Heartable"> | Subtypes<"Story"> | Subtypes<"GoalMetric"> | Subtypes<"AwardedBadge"> | Subtypes<"CommentDraft"> | Subtypes<"SystemTrashable"> | Subtypes<"Conversation"> | Subtypes<"ConversationDraft"> | Subtypes<"CustomPropertyTimerEvent"> | Subtypes<"Discussion"> | Subtypes<"Document"> | Subtypes<"DomainUser"> | Subtypes<"FocusPlan"> | Subtypes<"Goal"> | Subtypes<"LlmThought"> | Subtypes<"Notification"> | Subtypes<"OpenSearchMetric"> | Subtypes<"Portfolio"> | Subtypes<"TAllocationWorkObject"> | Subtypes<"TBudgetable"> | Subtypes<"Pot"> | Subtypes<"ProjectRecipe"> | Subtypes<"RecordItem"> | Subtypes<"TargetMetric"> | Subtypes<"Task"> | Subtypes<"TaskDraft"> | Subtypes<"TaskRecipeGroup"> | Subtypes<"TemplateTaskRecipe">;
            concreteSubtypes: ConcreteSubtypes<"Heartable"> | ConcreteSubtypes<"Story"> | ConcreteSubtypes<"GoalMetric"> | ConcreteSubtypes<"AwardedBadge"> | ConcreteSubtypes<"CommentDraft"> | ConcreteSubtypes<"SystemTrashable"> | ConcreteSubtypes<"Conversation"> | ConcreteSubtypes<"ConversationDraft"> | ConcreteSubtypes<"CustomPropertyTimerEvent"> | ConcreteSubtypes<"Discussion"> | ConcreteSubtypes<"Document"> | ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"FocusPlan"> | ConcreteSubtypes<"Goal"> | ConcreteSubtypes<"LlmThought"> | ConcreteSubtypes<"Notification"> | ConcreteSubtypes<"OpenSearchMetric"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"TAllocationWorkObject"> | ConcreteSubtypes<"TBudgetable"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"ProjectRecipe"> | ConcreteSubtypes<"RecordItem"> | ConcreteSubtypes<"TargetMetric"> | ConcreteSubtypes<"Task"> | ConcreteSubtypes<"TaskDraft"> | ConcreteSubtypes<"TaskRecipeGroup"> | ConcreteSubtypes<"TemplateTaskRecipe">;
            registryName: "AsanaStateObject";
        };
        Heartable: {
            supertypes: "Heartable" | Supertypes<ObjectHierarchyModel, "AsanaStateObject"> | Supertypes<ObjectHierarchyModel, "TPageHeaderable">;
            subtypes: "Heartable" | Subtypes<"Story"> | Subtypes<"Conversation"> | Subtypes<"Goal"> | Subtypes<"Task">;
            concreteSubtypes: ConcreteSubtypes<"Story"> | ConcreteSubtypes<"Conversation"> | ConcreteSubtypes<"Goal"> | ConcreteSubtypes<"Task">;
            registryName: "Heartable";
        };
        TReactable: {
            supertypes: "TReactable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TReactable" | Subtypes<"Story"> | Subtypes<"CommentData"> | Subtypes<"Conversation">;
            concreteSubtypes: ConcreteSubtypes<"Story"> | ConcreteSubtypes<"CommentData"> | ConcreteSubtypes<"Conversation">;
            registryName: "TReactable";
        };
        Story: {
            supertypes: "Story" | Supertypes<ObjectHierarchyModel, "AsanaStateObject"> | Supertypes<ObjectHierarchyModel, "Heartable"> | Supertypes<ObjectHierarchyModel, "TReactable">;
            subtypes: "Story" | Subtypes<"RenderedInFeedStory"> | Subtypes<"NonRenderedInFeedStory"> | Subtypes<"AiStudioBuilderAccessReceivedStory"> | Subtypes<"ProjectDueDateChangedStory"> | Subtypes<"ProjectOwnerRemoveStory"> | Subtypes<"ProjectOwnerSetStory">;
            concreteSubtypes: "Story" | ConcreteSubtypes<"RenderedInFeedStory"> | ConcreteSubtypes<"NonRenderedInFeedStory"> | ConcreteSubtypes<"AiStudioBuilderAccessReceivedStory"> | ConcreteSubtypes<"ProjectDueDateChangedStory"> | ConcreteSubtypes<"ProjectOwnerRemoveStory"> | ConcreteSubtypes<"ProjectOwnerSetStory">;
            registryName: "Story";
        };
        RenderedInFeedStory: {
            supertypes: "RenderedInFeedStory" | Supertypes<ObjectHierarchyModel, "Story">;
            subtypes: "RenderedInFeedStory" | Subtypes<"AddAttachmentStory"> | Subtypes<"AgentExecutionApprovalRequestApprovedStory"> | Subtypes<"AiTeammateExecutionBlockedStory"> | Subtypes<"AiTeammateMemoryCreatedStory"> | Subtypes<"AppCommentUpdateStory"> | Subtypes<"AppMessageStory"> | Subtypes<"TaskCompletedComment"> | Subtypes<"AsanaStateObjectDeletedComment"> | Subtypes<"AutomationStepAutomaticOwnershipTransferStory"> | Subtypes<"AutomationStepCreditRateLimitedStory"> | Subtypes<"AutomationStepEditedStory"> | Subtypes<"AutomationStepSystemRateLimitedStory"> | Subtypes<"BacklinkStory"> | Subtypes<"CommentStory"> | Subtypes<"ConditionEvaluatedStory"> | Subtypes<"ConvertPotComment"> | Subtypes<"CreatedAsAnnotationStory"> | Subtypes<"CustomPropertyAbstractValueChangedStory"> | Subtypes<"CustomPropertyTimerEventStory"> | Subtypes<"StringPropertyChangedStory"> | Subtypes<"DomainMissionStringPropertyChangedStory"> | Subtypes<"DuplicateMergedFromStory"> | Subtypes<"DuplicateMergedIntoStory"> | Subtypes<"DuplicateUnMergedFromStory"> | Subtypes<"DuplicateUnMergedIntoStory"> | Subtypes<"FormSubmissionCommunicationStory"> | Subtypes<"GoalDefaultViewerRoleChangedStory"> | Subtypes<"GoalStringPropertyChangedStory"> | Subtypes<"GoalDueDateChangedStory"> | Subtypes<"GoalMetricChangedStory"> | Subtypes<"GoalMetricValueChangedStory"> | Subtypes<"GoalOwnerRemovedStory"> | Subtypes<"GoalOwnerSetStory"> | Subtypes<"GoalPrivacyChangedStory"> | Subtypes<"GoalRelationshipStory"> | Subtypes<"GoalStatusChangedStory"> | Subtypes<"GoalTeamChangedStory"> | Subtypes<"GoalTimePeriodChangedStory"> | Subtypes<"GoalTimingChangedStory"> | Subtypes<"GoalTypeChangedStory"> | Subtypes<"LlmRefusalStory"> | Subtypes<"PriorityChangeComment"> | Subtypes<"ProjectBudgetAlertStory"> | Subtypes<"ProjectBudgetCreatedStory"> | Subtypes<"ProjectBudgetDeletedStory"> | Subtypes<"ProjectBudgetUpdatedStory"> | Subtypes<"ResourceProjectRateAddedStory"> | Subtypes<"ResourceProjectRateDeletedStory"> | Subtypes<"ResourceProjectRateUpdatedStory"> | Subtypes<"ShareLinkUseStory"> | Subtypes<"ShareableSharedStory"> | Subtypes<"StickerCreatedStory"> | Subtypes<"TaskListStory"> | Subtypes<"TaskAssignedComment"> | Subtypes<"TaskDependencyStory"> | Subtypes<"TaskColumnChangeStory"> | Subtypes<"TaskCreatedFromAutomationStory"> | Subtypes<"TaskCreatedFromConversationStory"> | Subtypes<"TaskCreatedFromTemplateStory"> | Subtypes<"TaskPropertyChangedStory"> | Subtypes<"TaskDueDateChangedStory"> | Subtypes<"TaskDuplicatedFromStory"> | Subtypes<"TaskPrivacyChangedStory"> | Subtypes<"TaskTriggeredAutomationStory"> | Subtypes<"TaskTypeChangedStory"> | Subtypes<"TaskUnassignedComment"> | Subtypes<"TaskUncompletedComment"> | Subtypes<"TimeTrackingAbstractStory"> | Subtypes<"ToggleTodayComment"> | Subtypes<"TrashedObjectStory"> | Subtypes<"UntrashedObjectStory"> | Subtypes<"VcsResourceLinkedStory">;
            concreteSubtypes: "RenderedInFeedStory" | ConcreteSubtypes<"AddAttachmentStory"> | ConcreteSubtypes<"AgentExecutionApprovalRequestApprovedStory"> | ConcreteSubtypes<"AiTeammateExecutionBlockedStory"> | ConcreteSubtypes<"AiTeammateMemoryCreatedStory"> | ConcreteSubtypes<"AppCommentUpdateStory"> | ConcreteSubtypes<"AppMessageStory"> | ConcreteSubtypes<"TaskCompletedComment"> | ConcreteSubtypes<"AsanaStateObjectDeletedComment"> | ConcreteSubtypes<"AutomationStepAutomaticOwnershipTransferStory"> | ConcreteSubtypes<"AutomationStepCreditRateLimitedStory"> | ConcreteSubtypes<"AutomationStepEditedStory"> | ConcreteSubtypes<"AutomationStepSystemRateLimitedStory"> | ConcreteSubtypes<"BacklinkStory"> | ConcreteSubtypes<"CommentStory"> | ConcreteSubtypes<"ConditionEvaluatedStory"> | ConcreteSubtypes<"ConvertPotComment"> | ConcreteSubtypes<"CreatedAsAnnotationStory"> | ConcreteSubtypes<"CustomPropertyAbstractValueChangedStory"> | ConcreteSubtypes<"CustomPropertyTimerEventStory"> | ConcreteSubtypes<"StringPropertyChangedStory"> | ConcreteSubtypes<"DomainMissionStringPropertyChangedStory"> | ConcreteSubtypes<"DuplicateMergedFromStory"> | ConcreteSubtypes<"DuplicateMergedIntoStory"> | ConcreteSubtypes<"DuplicateUnMergedFromStory"> | ConcreteSubtypes<"DuplicateUnMergedIntoStory"> | ConcreteSubtypes<"FormSubmissionCommunicationStory"> | ConcreteSubtypes<"GoalDefaultViewerRoleChangedStory"> | ConcreteSubtypes<"GoalStringPropertyChangedStory"> | ConcreteSubtypes<"GoalDueDateChangedStory"> | ConcreteSubtypes<"GoalMetricChangedStory"> | ConcreteSubtypes<"GoalMetricValueChangedStory"> | ConcreteSubtypes<"GoalOwnerRemovedStory"> | ConcreteSubtypes<"GoalOwnerSetStory"> | ConcreteSubtypes<"GoalPrivacyChangedStory"> | ConcreteSubtypes<"GoalRelationshipStory"> | ConcreteSubtypes<"GoalStatusChangedStory"> | ConcreteSubtypes<"GoalTeamChangedStory"> | ConcreteSubtypes<"GoalTimePeriodChangedStory"> | ConcreteSubtypes<"GoalTimingChangedStory"> | ConcreteSubtypes<"GoalTypeChangedStory"> | ConcreteSubtypes<"LlmRefusalStory"> | ConcreteSubtypes<"PriorityChangeComment"> | ConcreteSubtypes<"ProjectBudgetAlertStory"> | ConcreteSubtypes<"ProjectBudgetCreatedStory"> | ConcreteSubtypes<"ProjectBudgetDeletedStory"> | ConcreteSubtypes<"ProjectBudgetUpdatedStory"> | ConcreteSubtypes<"ResourceProjectRateAddedStory"> | ConcreteSubtypes<"ResourceProjectRateDeletedStory"> | ConcreteSubtypes<"ResourceProjectRateUpdatedStory"> | ConcreteSubtypes<"ShareLinkUseStory"> | ConcreteSubtypes<"ShareableSharedStory"> | ConcreteSubtypes<"StickerCreatedStory"> | ConcreteSubtypes<"TaskListStory"> | ConcreteSubtypes<"TaskAssignedComment"> | ConcreteSubtypes<"TaskDependencyStory"> | ConcreteSubtypes<"TaskColumnChangeStory"> | ConcreteSubtypes<"TaskCreatedFromAutomationStory"> | ConcreteSubtypes<"TaskCreatedFromConversationStory"> | ConcreteSubtypes<"TaskCreatedFromTemplateStory"> | ConcreteSubtypes<"TaskPropertyChangedStory"> | ConcreteSubtypes<"TaskDueDateChangedStory"> | ConcreteSubtypes<"TaskDuplicatedFromStory"> | ConcreteSubtypes<"TaskPrivacyChangedStory"> | ConcreteSubtypes<"TaskTriggeredAutomationStory"> | ConcreteSubtypes<"TaskTypeChangedStory"> | ConcreteSubtypes<"TaskUnassignedComment"> | ConcreteSubtypes<"TaskUncompletedComment"> | ConcreteSubtypes<"TimeTrackingAbstractStory"> | ConcreteSubtypes<"ToggleTodayComment"> | ConcreteSubtypes<"TrashedObjectStory"> | ConcreteSubtypes<"UntrashedObjectStory"> | ConcreteSubtypes<"VcsResourceLinkedStory">;
            registryName: "RenderedInFeedStory";
        };
        AddAttachmentStory: {
            supertypes: "AddAttachmentStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "AddAttachmentStory";
            concreteSubtypes: "AddAttachmentStory";
            registryName: "AddAttachmentStory";
        };
        NonRenderedInFeedStory: {
            supertypes: "NonRenderedInFeedStory" | Supertypes<ObjectHierarchyModel, "Story">;
            subtypes: "NonRenderedInFeedStory" | Subtypes<"AddCollaboratorsToProjectRecommendationStory"> | Subtypes<"AddedFollowerComment"> | Subtypes<"AddedFollowerGroupComment"> | Subtypes<"AgentExecutionApprovalRequestStory"> | Subtypes<"AiTeammateAddedToProjectStory"> | Subtypes<"AllWaitingOnTasksCompletedStory"> | Subtypes<"AsanaAcademyCourseCompletionStory"> | Subtypes<"AtMentionedStory"> | Subtypes<"StoryHeartedStory"> | Subtypes<"ConversationAddedStory"> | Subtypes<"ItemHeartedStory"> | Subtypes<"DailySummaryStory"> | Subtypes<"DomainDashboardOwnerSetStory"> | Subtypes<"DomainDashboardShareStory"> | Subtypes<"DomainInviteNotAcceptedYetStory"> | Subtypes<"DomainWorkloadShareStory"> | Subtypes<"FallReleaseRecommendationStory"> | Subtypes<"GoalMemberAddedStory"> | Subtypes<"InboxOnboardingAutomationStory"> | Subtypes<"InboxOnboardingIntegrationsStory"> | Subtypes<"InboxStartStateStory"> | Subtypes<"InviteAcceptedStory"> | Subtypes<"JoinTeamRequestStatusStory"> | Subtypes<"LlmActivityDigestGeneratedStory"> | Subtypes<"ManagerPlusPortfolioPromotionStory"> | Subtypes<"MentionedCommentReminderStory"> | Subtypes<"ReactionAddedStory"> | Subtypes<"OverdueTaskReminderForAssigneeStory"> | Subtypes<"OverdueTasksReminderStory"> | Subtypes<"PersonalCommentReminderStory"> | Subtypes<"PortfolioItemAddedToPortfolioStory"> | Subtypes<"PortfolioOwnerRemovedStory"> | Subtypes<"PortfolioOwnerSetStory"> | Subtypes<"PortfolioShareStory"> | Subtypes<"ProjectRecommendationStory"> | Subtypes<"ProjectShareStory"> | Subtypes<"RequestShareableAccessResponseStory"> | Subtypes<"RequestShareableAccessStory"> | Subtypes<"SmartReportGeneratedStory"> | Subtypes<"StatusUpdateConversationAddedStory"> | Subtypes<"TDomainUserTimeReviewerSettingStory"> | Subtypes<"TaskAssignedReminderStory"> | Subtypes<"TaskDueTimeApproachingStory"> | Subtypes<"TaskOverdueAssignerReminderStory"> | Subtypes<"TaskOverdueStory"> | Subtypes<"TaskPromotedToTodayStory"> | Subtypes<"TaskStartTimeApproachingStory"> | Subtypes<"TaskStartingTodayStory"> | Subtypes<"TeamMemberAddedStory"> | Subtypes<"TeamMemberAdminshipChangedStory"> | Subtypes<"TimesheetApprovalStatusChangedStory"> | Subtypes<"TimesheetApprovalStatusRequestStory"> | Subtypes<"TimesheetApprovalStatusResponseStory"> | Subtypes<"TimesheetSubmissionReminderStory"> | Subtypes<"UnconfirmedTrialAfterTrialUpgradeReminderStory"> | Subtypes<"UnconfirmedTrialEndedStory"> | Subtypes<"UnconfirmedTrialEndingReminderStory"> | Subtypes<"UnconfirmedTrialInTrialVisitWebStory"> | Subtypes<"UnconfirmedTrialWelcomeStory"> | Subtypes<"UserTaskListShareStory"> | Subtypes<"VcsResourceParticipantAddedStory">;
            concreteSubtypes: "NonRenderedInFeedStory" | ConcreteSubtypes<"AddCollaboratorsToProjectRecommendationStory"> | ConcreteSubtypes<"AddedFollowerComment"> | ConcreteSubtypes<"AddedFollowerGroupComment"> | ConcreteSubtypes<"AgentExecutionApprovalRequestStory"> | ConcreteSubtypes<"AiTeammateAddedToProjectStory"> | ConcreteSubtypes<"AllWaitingOnTasksCompletedStory"> | ConcreteSubtypes<"AsanaAcademyCourseCompletionStory"> | ConcreteSubtypes<"AtMentionedStory"> | ConcreteSubtypes<"StoryHeartedStory"> | ConcreteSubtypes<"ConversationAddedStory"> | ConcreteSubtypes<"ItemHeartedStory"> | ConcreteSubtypes<"DailySummaryStory"> | ConcreteSubtypes<"DomainDashboardOwnerSetStory"> | ConcreteSubtypes<"DomainDashboardShareStory"> | ConcreteSubtypes<"DomainInviteNotAcceptedYetStory"> | ConcreteSubtypes<"DomainWorkloadShareStory"> | ConcreteSubtypes<"FallReleaseRecommendationStory"> | ConcreteSubtypes<"GoalMemberAddedStory"> | ConcreteSubtypes<"InboxOnboardingAutomationStory"> | ConcreteSubtypes<"InboxOnboardingIntegrationsStory"> | ConcreteSubtypes<"InboxStartStateStory"> | ConcreteSubtypes<"InviteAcceptedStory"> | ConcreteSubtypes<"JoinTeamRequestStatusStory"> | ConcreteSubtypes<"LlmActivityDigestGeneratedStory"> | ConcreteSubtypes<"ManagerPlusPortfolioPromotionStory"> | ConcreteSubtypes<"MentionedCommentReminderStory"> | ConcreteSubtypes<"ReactionAddedStory"> | ConcreteSubtypes<"OverdueTaskReminderForAssigneeStory"> | ConcreteSubtypes<"OverdueTasksReminderStory"> | ConcreteSubtypes<"PersonalCommentReminderStory"> | ConcreteSubtypes<"PortfolioItemAddedToPortfolioStory"> | ConcreteSubtypes<"PortfolioOwnerRemovedStory"> | ConcreteSubtypes<"PortfolioOwnerSetStory"> | ConcreteSubtypes<"PortfolioShareStory"> | ConcreteSubtypes<"ProjectRecommendationStory"> | ConcreteSubtypes<"ProjectShareStory"> | ConcreteSubtypes<"RequestShareableAccessResponseStory"> | ConcreteSubtypes<"RequestShareableAccessStory"> | ConcreteSubtypes<"SmartReportGeneratedStory"> | ConcreteSubtypes<"StatusUpdateConversationAddedStory"> | ConcreteSubtypes<"TDomainUserTimeReviewerSettingStory"> | ConcreteSubtypes<"TaskAssignedReminderStory"> | ConcreteSubtypes<"TaskDueTimeApproachingStory"> | ConcreteSubtypes<"TaskOverdueAssignerReminderStory"> | ConcreteSubtypes<"TaskOverdueStory"> | ConcreteSubtypes<"TaskPromotedToTodayStory"> | ConcreteSubtypes<"TaskStartTimeApproachingStory"> | ConcreteSubtypes<"TaskStartingTodayStory"> | ConcreteSubtypes<"TeamMemberAddedStory"> | ConcreteSubtypes<"TeamMemberAdminshipChangedStory"> | ConcreteSubtypes<"TimesheetApprovalStatusChangedStory"> | ConcreteSubtypes<"TimesheetApprovalStatusRequestStory"> | ConcreteSubtypes<"TimesheetApprovalStatusResponseStory"> | ConcreteSubtypes<"TimesheetSubmissionReminderStory"> | ConcreteSubtypes<"UnconfirmedTrialAfterTrialUpgradeReminderStory"> | ConcreteSubtypes<"UnconfirmedTrialEndedStory"> | ConcreteSubtypes<"UnconfirmedTrialEndingReminderStory"> | ConcreteSubtypes<"UnconfirmedTrialInTrialVisitWebStory"> | ConcreteSubtypes<"UnconfirmedTrialWelcomeStory"> | ConcreteSubtypes<"UserTaskListShareStory"> | ConcreteSubtypes<"VcsResourceParticipantAddedStory">;
            registryName: "NonRenderedInFeedStory";
        };
        AddCollaboratorsToProjectRecommendationStory: {
            supertypes: "AddCollaboratorsToProjectRecommendationStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "AddCollaboratorsToProjectRecommendationStory";
            concreteSubtypes: "AddCollaboratorsToProjectRecommendationStory";
            registryName: "AddCollaboratorsToProjectRecommendationStory";
        };
        AddCommentStoryAutomationAction: {
            supertypes: "AddCommentStoryAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "AddCommentStoryAutomationAction";
            concreteSubtypes: "AddCommentStoryAutomationAction";
            registryName: "AddCommentStoryAutomationAction";
        };
        TCustomPropertyAutomationConfigurationObject: {
            supertypes: "TCustomPropertyAutomationConfigurationObject" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TCustomPropertyAutomationConfigurationObject" | Subtypes<"TTemporaryCustomPropertyAutomationObjectForProto"> | Subtypes<"TTemporaryCustomPropertyAutomationObjectForEnumProto">;
            concreteSubtypes: ConcreteSubtypes<"TTemporaryCustomPropertyAutomationObjectForProto"> | ConcreteSubtypes<"TTemporaryCustomPropertyAutomationObjectForEnumProto">;
            registryName: "TCustomPropertyAutomationConfigurationObject";
        };
        TTemporaryCustomPropertyAutomationObjectForProto: {
            supertypes: "TTemporaryCustomPropertyAutomationObjectForProto" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TCustomPropertyAutomationConfigurationObject">;
            subtypes: "TTemporaryCustomPropertyAutomationObjectForProto" | Subtypes<"AddCustomPropertyTimerEventAutomationAction"> | Subtypes<"AddToCustomPropertyPeopleAutomationAction"> | Subtypes<"ClearCustomPropertyDateAutomationAction"> | Subtypes<"ClearCustomPropertyNumberAutomationAction"> | Subtypes<"ClearCustomPropertyPeopleAutomationAction"> | Subtypes<"ClearCustomPropertyTextAutomationAction"> | Subtypes<"CustomFieldReferenceAutomationAction"> | Subtypes<"CustomFieldReferenceAutomationCondition"> | Subtypes<"CustomFieldReferenceAutomationTrigger"> | Subtypes<"CustomPropertyDateAutomationCondition"> | Subtypes<"CustomPropertyDateChangedAutomationTrigger"> | Subtypes<"CustomPropertyMultiEnumClearAutomationCondition"> | Subtypes<"CustomPropertyMultiEnumClearedAutomationTrigger"> | Subtypes<"CustomPropertyMultiEnumSetAutomationCondition"> | Subtypes<"CustomPropertyMultiEnumSetAutomationTrigger"> | Subtypes<"CustomPropertyNumberChangedAutomationTrigger"> | Subtypes<"CustomPropertyPeopleClearAutomationCondition"> | Subtypes<"CustomPropertyPeopleClearedAutomationTrigger"> | Subtypes<"CustomPropertyPeopleSetAutomationCondition"> | Subtypes<"CustomPropertyPeopleSetAutomationTrigger"> | Subtypes<"CustomPropertyTextChangedAutomationTrigger"> | Subtypes<"RelativeCustomPropertyDateValueAutomationTrigger"> | Subtypes<"SetCustomPropertyDateAutomationAction"> | Subtypes<"SetCustomPropertyNumberAutomationAction"> | Subtypes<"SetCustomPropertyPeopleAutomationAction"> | Subtypes<"SetCustomPropertyTextAutomationAction">;
            concreteSubtypes: ConcreteSubtypes<"AddCustomPropertyTimerEventAutomationAction"> | ConcreteSubtypes<"AddToCustomPropertyPeopleAutomationAction"> | ConcreteSubtypes<"ClearCustomPropertyDateAutomationAction"> | ConcreteSubtypes<"ClearCustomPropertyNumberAutomationAction"> | ConcreteSubtypes<"ClearCustomPropertyPeopleAutomationAction"> | ConcreteSubtypes<"ClearCustomPropertyTextAutomationAction"> | ConcreteSubtypes<"CustomFieldReferenceAutomationAction"> | ConcreteSubtypes<"CustomFieldReferenceAutomationCondition"> | ConcreteSubtypes<"CustomFieldReferenceAutomationTrigger"> | ConcreteSubtypes<"CustomPropertyDateAutomationCondition"> | ConcreteSubtypes<"CustomPropertyDateChangedAutomationTrigger"> | ConcreteSubtypes<"CustomPropertyMultiEnumClearAutomationCondition"> | ConcreteSubtypes<"CustomPropertyMultiEnumClearedAutomationTrigger"> | ConcreteSubtypes<"CustomPropertyMultiEnumSetAutomationCondition"> | ConcreteSubtypes<"CustomPropertyMultiEnumSetAutomationTrigger"> | ConcreteSubtypes<"CustomPropertyNumberChangedAutomationTrigger"> | ConcreteSubtypes<"CustomPropertyPeopleClearAutomationCondition"> | ConcreteSubtypes<"CustomPropertyPeopleClearedAutomationTrigger"> | ConcreteSubtypes<"CustomPropertyPeopleSetAutomationCondition"> | ConcreteSubtypes<"CustomPropertyPeopleSetAutomationTrigger"> | ConcreteSubtypes<"CustomPropertyTextChangedAutomationTrigger"> | ConcreteSubtypes<"RelativeCustomPropertyDateValueAutomationTrigger"> | ConcreteSubtypes<"SetCustomPropertyDateAutomationAction"> | ConcreteSubtypes<"SetCustomPropertyNumberAutomationAction"> | ConcreteSubtypes<"SetCustomPropertyPeopleAutomationAction"> | ConcreteSubtypes<"SetCustomPropertyTextAutomationAction">;
            registryName: "TTemporaryCustomPropertyAutomationObjectForProto";
        };
        AddCustomPropertyTimerEventAutomationAction: {
            supertypes: "AddCustomPropertyTimerEventAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "AddCustomPropertyTimerEventAutomationAction";
            concreteSubtypes: "AddCustomPropertyTimerEventAutomationAction";
            registryName: "AddCustomPropertyTimerEventAutomationAction";
        };
        AddEmailDomainEmailVerificationWorkflow: {
            supertypes: "AddEmailDomainEmailVerificationWorkflow" | Supertypes<ObjectHierarchyModel, "AbstractEmailVerificationWorkflow">;
            subtypes: "AddEmailDomainEmailVerificationWorkflow";
            concreteSubtypes: "AddEmailDomainEmailVerificationWorkflow";
            registryName: "AddEmailDomainEmailVerificationWorkflow";
        };
        AddEmailDomainRequestRecord: {
            supertypes: "AddEmailDomainRequestRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AddEmailDomainRequestRecord";
            concreteSubtypes: "AddEmailDomainRequestRecord";
            registryName: "AddEmailDomainRequestRecord";
        };
        AddEmailVerificationWorkflow: {
            supertypes: "AddEmailVerificationWorkflow" | Supertypes<ObjectHierarchyModel, "AbstractEmailVerificationWorkflow">;
            subtypes: "AddEmailVerificationWorkflow";
            concreteSubtypes: "AddEmailVerificationWorkflow";
            registryName: "EmailVerificationWorkflow";
        };
        AddFollowersAutomationAction: {
            supertypes: "AddFollowersAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "AddFollowersAutomationAction";
            concreteSubtypes: "AddFollowersAutomationAction";
            registryName: "AddFollowersAutomationAction";
        };
        AddItemToPortfolioAutomationAction: {
            supertypes: "AddItemToPortfolioAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "AddItemToPortfolioAutomationAction";
            concreteSubtypes: "AddItemToPortfolioAutomationAction";
            registryName: "AddItemToPortfolioAutomationAction";
        };
        AddMembersToItemAutomationAction: {
            supertypes: "AddMembersToItemAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "AddMembersToItemAutomationAction";
            concreteSubtypes: "AddMembersToItemAutomationAction";
            registryName: "AddMembersToItemAutomationAction";
        };
        AddTaskToPotAutomationAction: {
            supertypes: "AddTaskToPotAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "AddTaskToPotAutomationAction";
            concreteSubtypes: "AddTaskToPotAutomationAction";
            registryName: "AddTaskToPotAutomationAction";
        };
        AddTemplateSubtasksAutomationAction: {
            supertypes: "AddTemplateSubtasksAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "AddTemplateSubtasksAutomationAction";
            concreteSubtypes: "AddTemplateSubtasksAutomationAction";
            registryName: "AddTemplateSubtasksAutomationAction";
        };
        TTemporaryCustomPropertyAutomationObjectForEnumProto: {
            supertypes: "TTemporaryCustomPropertyAutomationObjectForEnumProto" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TCustomPropertyAutomationConfigurationObject">;
            subtypes: "TTemporaryCustomPropertyAutomationObjectForEnumProto" | Subtypes<"AddToCustomPropertyMultiEnumAutomationAction"> | Subtypes<"ClearCustomPropertyMultiEnumAutomationAction"> | Subtypes<"TCustomPropertyEnumAutomationCondition"> | Subtypes<"TCustomPropertyEnumSetAutomationTrigger"> | Subtypes<"TSetCustomPropertyEnumAutomationAction"> | Subtypes<"SetCustomPropertyMultiEnumAutomationAction">;
            concreteSubtypes: ConcreteSubtypes<"AddToCustomPropertyMultiEnumAutomationAction"> | ConcreteSubtypes<"ClearCustomPropertyMultiEnumAutomationAction"> | ConcreteSubtypes<"TCustomPropertyEnumAutomationCondition"> | ConcreteSubtypes<"TCustomPropertyEnumSetAutomationTrigger"> | ConcreteSubtypes<"TSetCustomPropertyEnumAutomationAction"> | ConcreteSubtypes<"SetCustomPropertyMultiEnumAutomationAction">;
            registryName: "TTemporaryCustomPropertyAutomationObjectForEnumProto";
        };
        AddToCustomPropertyMultiEnumAutomationAction: {
            supertypes: "AddToCustomPropertyMultiEnumAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForEnumProto">;
            subtypes: "AddToCustomPropertyMultiEnumAutomationAction";
            concreteSubtypes: "AddToCustomPropertyMultiEnumAutomationAction";
            registryName: "AddToCustomPropertyMultiEnumAutomationAction";
        };
        AddToCustomPropertyPeopleAutomationAction: {
            supertypes: "AddToCustomPropertyPeopleAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "AddToCustomPropertyPeopleAutomationAction";
            concreteSubtypes: "AddToCustomPropertyPeopleAutomationAction";
            registryName: "AddToCustomPropertyPeopleAutomationAction";
        };
        AddedFollowerComment: {
            supertypes: "AddedFollowerComment" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "AddedFollowerComment";
            concreteSubtypes: "AddedFollowerComment";
            registryName: "AddedFollowerComment";
        };
        AddedFollowerGroupComment: {
            supertypes: "AddedFollowerGroupComment" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "AddedFollowerGroupComment";
            concreteSubtypes: "AddedFollowerGroupComment";
            registryName: "AddedFollowerGroupComment";
        };
        AdminConsoleViewSettings: {
            supertypes: "AdminConsoleViewSettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AdminConsoleViewSettings";
            concreteSubtypes: "AdminConsoleViewSettings";
            registryName: "AdminConsoleViewSettings";
        };
        AdministrativeGroupSettings: {
            supertypes: "AdministrativeGroupSettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AdministrativeGroupSettings" | Subtypes<"DomainAdministrativeSettings"> | Subtypes<"TeamAdministrativeSettings">;
            concreteSubtypes: ConcreteSubtypes<"DomainAdministrativeSettings"> | ConcreteSubtypes<"TeamAdministrativeSettings">;
            registryName: "AdministrativeGroupSettings";
        };
        SearchQuery: {
            supertypes: "SearchQuery" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TFavoriteable">;
            subtypes: "SearchQuery" | Subtypes<"PredefinedSearchQuery">;
            concreteSubtypes: ConcreteSubtypes<"PredefinedSearchQuery">;
            registryName: "SearchQuery";
        };
        PredefinedSearchQuery: {
            supertypes: "PredefinedSearchQuery" | Supertypes<ObjectHierarchyModel, "SearchQuery">;
            subtypes: "PredefinedSearchQuery" | Subtypes<"AdvancedSearchQuery"> | Subtypes<"AllTasksSearchQuery"> | Subtypes<"CompletedTaskSearchQuery"> | Subtypes<"TeamConversationsSearchQuery"> | Subtypes<"TrashcanSearchQuery">;
            concreteSubtypes: ConcreteSubtypes<"AdvancedSearchQuery"> | ConcreteSubtypes<"AllTasksSearchQuery"> | ConcreteSubtypes<"CompletedTaskSearchQuery"> | ConcreteSubtypes<"TeamConversationsSearchQuery"> | ConcreteSubtypes<"TrashcanSearchQuery">;
            registryName: "PredefinedSearchQuery";
        };
        AdvancedSearchQuery: {
            supertypes: "AdvancedSearchQuery" | Supertypes<ObjectHierarchyModel, "PredefinedSearchQuery">;
            subtypes: "AdvancedSearchQuery" | Subtypes<"TaskWithAttachmentInPotQuery"> | Subtypes<"TasksForTeamSearchQuery">;
            concreteSubtypes: "AdvancedSearchQuery" | ConcreteSubtypes<"TaskWithAttachmentInPotQuery"> | ConcreteSubtypes<"TasksForTeamSearchQuery">;
            registryName: "AdvancedSearchQuery";
        };
        AgentExecutionApprovalRequest: {
            supertypes: "AgentExecutionApprovalRequest" | Supertypes<ObjectHierarchyModel, "ActionRequest">;
            subtypes: "AgentExecutionApprovalRequest";
            concreteSubtypes: "AgentExecutionApprovalRequest";
            registryName: "AgentExecutionApprovalRequest";
        };
        AgentExecutionApprovalRequestApprovedStory: {
            supertypes: "AgentExecutionApprovalRequestApprovedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "AgentExecutionApprovalRequestApprovedStory";
            concreteSubtypes: "AgentExecutionApprovalRequestApprovedStory";
            registryName: "AgentExecutionApprovalRequestApprovedStory";
        };
        AgentExecutionApprovalRequestStory: {
            supertypes: "AgentExecutionApprovalRequestStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "AgentExecutionApprovalRequestStory";
            concreteSubtypes: "AgentExecutionApprovalRequestStory";
            registryName: "AgentExecutionApprovalRequestStory";
        };
        AgentExecutionApprovalResponse: {
            supertypes: "AgentExecutionApprovalResponse" | Supertypes<ObjectHierarchyModel, "ActionResponse">;
            subtypes: "AgentExecutionApprovalResponse";
            concreteSubtypes: "AgentExecutionApprovalResponse";
            registryName: "AgentExecutionApprovalResponse";
        };
        AiComplianceConstraint: {
            supertypes: "AiComplianceConstraint" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AiComplianceConstraint";
            concreteSubtypes: "AiComplianceConstraint";
            registryName: "AiComplianceConstraint";
        };
        AiStudioBuilderAccessReceivedStory: {
            supertypes: "AiStudioBuilderAccessReceivedStory" | Supertypes<ObjectHierarchyModel, "Story">;
            subtypes: "AiStudioBuilderAccessReceivedStory";
            concreteSubtypes: "AiStudioBuilderAccessReceivedStory";
            registryName: "AiStudioBuilderAccessReceivedStory";
        };
        AiStudioDomainUserEnablementHack: {
            supertypes: "AiStudioDomainUserEnablementHack" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AiStudioDomainUserEnablementHack";
            concreteSubtypes: "AiStudioDomainUserEnablementHack";
            registryName: "AiStudioDomainUserEnablementHack";
        };
        AiStudioLicenseHack: {
            supertypes: "AiStudioLicenseHack" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AiStudioLicenseHack";
            concreteSubtypes: "AiStudioLicenseHack";
            registryName: "AiStudioLicenseHack";
        };
        AiStudioRateLimitedInboxThread: {
            supertypes: "AiStudioRateLimitedInboxThread" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject">;
            subtypes: "AiStudioRateLimitedInboxThread";
            concreteSubtypes: "AiStudioRateLimitedInboxThread";
            registryName: "AiStudioRateLimitedInboxThread";
        };
        AiStudioTemporaryCreditLimitGrant: {
            supertypes: "AiStudioTemporaryCreditLimitGrant" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AiStudioTemporaryCreditLimitGrant";
            concreteSubtypes: "AiStudioTemporaryCreditLimitGrant";
            registryName: "AiStudioTemporaryCreditLimitGrant";
        };
        TShareableMember: {
            supertypes: "TShareableMember" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TShareableMember" | Subtypes<"AiTeammate"> | Subtypes<"DomainUser"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"Team">;
            registryName: "TShareableMember";
        };
        TAssignee: {
            supertypes: "TAssignee" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TAssignee" | Subtypes<"AiTeammate"> | Subtypes<"DomainUser">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"DomainUser">;
            registryName: "TAssignee";
        };
        TUserLike: {
            supertypes: "TUserLike" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "ActionRequester">;
            subtypes: "TUserLike" | Subtypes<"AiTeammate"> | Subtypes<"DomainUser">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"DomainUser">;
            registryName: "TUserLike";
        };
        TColorCustomizable: {
            supertypes: "TColorCustomizable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TAvatarCustomizable">;
            subtypes: "TColorCustomizable" | Subtypes<"AiTeammate"> | Subtypes<"DomainDashboard"> | Subtypes<"DomainWorkload"> | Subtypes<"Portfolio"> | Subtypes<"TPortfolioLike"> | Subtypes<"Pot"> | Subtypes<"ProjectRecipe"> | Subtypes<"ResourceHub"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"DomainDashboard"> | ConcreteSubtypes<"DomainWorkload"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"TPortfolioLike"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"ProjectRecipe"> | ConcreteSubtypes<"ResourceHub"> | ConcreteSubtypes<"Team">;
            registryName: "TColorCustomizable";
        };
        TAutomationAssignable: {
            supertypes: "TAutomationAssignable" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject">;
            subtypes: "TAutomationAssignable" | Subtypes<"AiTeammate"> | Subtypes<"DomainUser"> | Subtypes<"DynamicValue">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"DynamicValue">;
            registryName: "TAutomationAssignable";
        };
        TBroadcastRecipient: {
            supertypes: "TBroadcastRecipient" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject">;
            subtypes: "TBroadcastRecipient" | Subtypes<"TBroadcastLeafRecipient"> | Subtypes<"TBroadcastSubscribingRecipient"> | Subtypes<"TBroadcaster">;
            concreteSubtypes: ConcreteSubtypes<"TBroadcastLeafRecipient"> | ConcreteSubtypes<"TBroadcastSubscribingRecipient"> | ConcreteSubtypes<"TBroadcaster">;
            registryName: "TBroadcastRecipient";
        };
        TBroadcastLeafRecipient: {
            supertypes: "TBroadcastLeafRecipient" | Supertypes<ObjectHierarchyModel, "TBroadcastRecipient">;
            subtypes: "TBroadcastLeafRecipient" | Subtypes<"AiTeammate"> | Subtypes<"DomainUser"> | Subtypes<"MsTeamsChannel"> | Subtypes<"SlackChannel">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"MsTeamsChannel"> | ConcreteSubtypes<"SlackChannel">;
            registryName: "TBroadcastLeafRecipient";
        };
        TBroadcastSubscribingRecipient: {
            supertypes: "TBroadcastSubscribingRecipient" | Supertypes<ObjectHierarchyModel, "TBroadcastRecipient">;
            subtypes: "TBroadcastSubscribingRecipient" | Subtypes<"AiTeammate"> | Subtypes<"DomainUser"> | Subtypes<"MsTeamsChannel"> | Subtypes<"SlackChannel"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"MsTeamsChannel"> | ConcreteSubtypes<"SlackChannel"> | ConcreteSubtypes<"Team">;
            registryName: "TBroadcastSubscribingRecipient";
        };
        AiTeammateMemoryAssociable: {
            supertypes: "AiTeammateMemoryAssociable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AiTeammateMemoryAssociable" | Subtypes<"AiTeammate"> | Subtypes<"AiTeammateChatThread"> | Subtypes<"Asset"> | Subtypes<"DomainUser"> | Subtypes<"Pot"> | Subtypes<"Task"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"AiTeammateChatThread"> | ConcreteSubtypes<"Asset"> | ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"Task"> | ConcreteSubtypes<"Team">;
            registryName: "AiTeammateMemoryAssociable";
        };
        AttachmentTargetable: {
            supertypes: "AttachmentTargetable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AttachmentTargetable" | Subtypes<"AiTeammate"> | Subtypes<"AiTeammateExecution"> | Subtypes<"TextEditable"> | Subtypes<"LlmAgentMessage"> | Subtypes<"LlmGuidanceAutomationAction"> | Subtypes<"LlmWorkImport"> | Subtypes<"ObjectEmbedView"> | Subtypes<"RecordItem"> | Subtypes<"TCuratedContentParent">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"AiTeammateExecution"> | ConcreteSubtypes<"TextEditable"> | ConcreteSubtypes<"LlmAgentMessage"> | ConcreteSubtypes<"LlmGuidanceAutomationAction"> | ConcreteSubtypes<"LlmWorkImport"> | ConcreteSubtypes<"ObjectEmbedView"> | ConcreteSubtypes<"RecordItem"> | ConcreteSubtypes<"TCuratedContentParent">;
            registryName: "AttachmentTargetable";
        };
        TAgentLike: {
            supertypes: "TAgentLike" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TAgentLike" | Subtypes<"AiTeammate"> | Subtypes<"AutomationStep">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"AutomationStep">;
            registryName: "TAgentLike";
        };
        TTeamItem: {
            supertypes: "TTeamItem" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TTeamItem" | Subtypes<"AiTeammate"> | Subtypes<"DomainUser"> | Subtypes<"Placeholder">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"Placeholder">;
            registryName: "TTeamItem";
        };
        TCanHaveCustomFieldValues: {
            supertypes: "TCanHaveCustomFieldValues" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TCanHaveCustomFieldValues" | Subtypes<"AiTeammate"> | Subtypes<"Allocation"> | Subtypes<"DomainUser"> | Subtypes<"Goal"> | Subtypes<"GoalRecipe"> | Subtypes<"Placeholder"> | Subtypes<"Portfolio"> | Subtypes<"Pot"> | Subtypes<"ProjectRecipe"> | Subtypes<"RecordItem"> | Subtypes<"TStatusUpdate"> | Subtypes<"StatusUpdateConversation"> | Subtypes<"Task"> | Subtypes<"TaskDraft"> | Subtypes<"TemplateTaskRecipe">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"Allocation"> | ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"Goal"> | ConcreteSubtypes<"GoalRecipe"> | ConcreteSubtypes<"Placeholder"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"ProjectRecipe"> | ConcreteSubtypes<"RecordItem"> | ConcreteSubtypes<"TStatusUpdate"> | ConcreteSubtypes<"StatusUpdateConversation"> | ConcreteSubtypes<"Task"> | ConcreteSubtypes<"TaskDraft"> | ConcreteSubtypes<"TemplateTaskRecipe">;
            registryName: "TCanHaveCustomFieldValues";
        };
        TAllocationResource: {
            supertypes: "TAllocationResource" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TAllocationResource" | Subtypes<"AiTeammate"> | Subtypes<"DomainUser"> | Subtypes<"Placeholder"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"Placeholder"> | ConcreteSubtypes<"Team">;
            registryName: "TAllocationResource";
        };
        TWorkloadGroupOrGroupContainer: {
            supertypes: "TWorkloadGroupOrGroupContainer" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TWorkloadGroupOrGroupContainer" | Subtypes<"WorkloadGroupable"> | Subtypes<"WorkloadContainerGroupable">;
            concreteSubtypes: ConcreteSubtypes<"WorkloadGroupable"> | ConcreteSubtypes<"WorkloadContainerGroupable">;
            registryName: "TWorkloadGroupOrGroupContainer";
        };
        WorkloadGroupable: {
            supertypes: "WorkloadGroupable" | Supertypes<ObjectHierarchyModel, "TWorkloadGroupOrGroupContainer">;
            subtypes: "WorkloadGroupable" | Subtypes<"AiTeammate"> | Subtypes<"CustomPropertyEnumOption"> | Subtypes<"CustomPropertyTextValue"> | Subtypes<"DomainUser"> | Subtypes<"Placeholder"> | Subtypes<"Pot"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"CustomPropertyEnumOption"> | ConcreteSubtypes<"CustomPropertyTextValue"> | ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"Placeholder"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"Team">;
            registryName: "WorkloadGroupable";
        };
        TCreator: {
            supertypes: "TCreator" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TCreator" | Subtypes<"AiTeammate"> | Subtypes<"AppInstallation"> | Subtypes<"AutomationRecord"> | Subtypes<"DomainUser"> | Subtypes<"EmailHandle"> | Subtypes<"FormSubmitter"> | Subtypes<"LlmExecutionRecord">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"AppInstallation"> | ConcreteSubtypes<"AutomationRecord"> | ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"EmailHandle"> | ConcreteSubtypes<"FormSubmitter"> | ConcreteSubtypes<"LlmExecutionRecord">;
            registryName: "TCreator";
        };
        TJoinTeamRequester: {
            supertypes: "TJoinTeamRequester" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TJoinTeamRequester" | Subtypes<"AiTeammate"> | Subtypes<"DomainUser">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"DomainUser">;
            registryName: "TJoinTeamRequester";
        };
        AiTeammate: {
            supertypes: "AiTeammate" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TStoryParent"> | Supertypes<ObjectHierarchyModel, "TShareableMember"> | Supertypes<ObjectHierarchyModel, "Shareable"> | Supertypes<ObjectHierarchyModel, "TAssignee"> | Supertypes<ObjectHierarchyModel, "TUserLike"> | Supertypes<ObjectHierarchyModel, "TFavoriteable"> | Supertypes<ObjectHierarchyModel, "TColorCustomizable"> | Supertypes<ObjectHierarchyModel, "TAutomationAssignable"> | Supertypes<ObjectHierarchyModel, "TBroadcastLeafRecipient"> | Supertypes<ObjectHierarchyModel, "TBroadcastSubscribingRecipient"> | Supertypes<ObjectHierarchyModel, "AiTeammateMemoryAssociable"> | Supertypes<ObjectHierarchyModel, "AttachmentTargetable"> | Supertypes<ObjectHierarchyModel, "TAgentLike"> | Supertypes<ObjectHierarchyModel, "TTeamItem"> | Supertypes<ObjectHierarchyModel, "TAutomationMembershipTarget"> | Supertypes<ObjectHierarchyModel, "TCanHaveCustomFieldValues"> | Supertypes<ObjectHierarchyModel, "TAllocationResource"> | Supertypes<ObjectHierarchyModel, "WorkloadGroupable"> | Supertypes<ObjectHierarchyModel, "TIconCustomizable"> | Supertypes<ObjectHierarchyModel, "TCreator"> | Supertypes<ObjectHierarchyModel, "TJoinTeamRequester">;
            subtypes: "AiTeammate";
            concreteSubtypes: "AiTeammate";
            registryName: "AiTeammate";
        };
        AiTeammateAddedToProjectStory: {
            supertypes: "AiTeammateAddedToProjectStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "AiTeammateAddedToProjectStory";
            concreteSubtypes: "AiTeammateAddedToProjectStory";
            registryName: "AiTeammateAddedToProjectStory";
        };
        TLlmAgentThread: {
            supertypes: "TLlmAgentThread" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TLlmAgentThread" | Subtypes<"AiTeammateChatThread"> | Subtypes<"LlmAgentThread">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammateChatThread"> | ConcreteSubtypes<"LlmAgentThread">;
            registryName: "TLlmAgentThread";
        };
        TAiTeammateExecutionTarget: {
            supertypes: "TAiTeammateExecutionTarget" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject">;
            subtypes: "TAiTeammateExecutionTarget" | Subtypes<"AiTeammateChatThread"> | Subtypes<"Task">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammateChatThread"> | ConcreteSubtypes<"Task">;
            registryName: "TAiTeammateExecutionTarget";
        };
        TAiTeammatePersistedApprovalScope: {
            supertypes: "TAiTeammatePersistedApprovalScope" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TAiTeammatePersistedApprovalScope" | Subtypes<"AiTeammateChatThread"> | Subtypes<"Task">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammateChatThread"> | ConcreteSubtypes<"Task">;
            registryName: "TAiTeammatePersistedApprovalScope";
        };
        AiTeammateChatThread: {
            supertypes: "AiTeammateChatThread" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TLlmAgentThread"> | Supertypes<ObjectHierarchyModel, "TAiTeammateExecutionTarget"> | Supertypes<ObjectHierarchyModel, "TAiTeammatePersistedApprovalScope"> | Supertypes<ObjectHierarchyModel, "AiTeammateMemoryAssociable">;
            subtypes: "AiTeammateChatThread";
            concreteSubtypes: "AiTeammateChatThread";
            registryName: "AiTeammateChatThread";
        };
        TAiTeammateTriggerEvent: {
            supertypes: "TAiTeammateTriggerEvent" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TAiTeammateTriggerEvent" | Subtypes<"AiTeammateChatTriggerEvent"> | Subtypes<"AiTeammateNotificationTriggerEvent"> | Subtypes<"AiTeammateScheduledTriggerEvent">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammateChatTriggerEvent"> | ConcreteSubtypes<"AiTeammateNotificationTriggerEvent"> | ConcreteSubtypes<"AiTeammateScheduledTriggerEvent">;
            registryName: "TAiTeammateTriggerEvent";
        };
        AiTeammateChatTriggerEvent: {
            supertypes: "AiTeammateChatTriggerEvent" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TAiTeammateTriggerEvent">;
            subtypes: "AiTeammateChatTriggerEvent";
            concreteSubtypes: "AiTeammateChatTriggerEvent";
            registryName: "AiTeammateChatTriggerEvent";
        };
        AiTeammateCustomObjectTypeMembership: {
            supertypes: "AiTeammateCustomObjectTypeMembership" | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "AiTeammateCustomObjectTypeMembership";
            concreteSubtypes: "AiTeammateCustomObjectTypeMembership";
            registryName: "AiTeammateCustomObjectTypeMembership";
        };
        AiTeammateDomainDashboardMembership: {
            supertypes: "AiTeammateDomainDashboardMembership" | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "AiTeammateDomainDashboardMembership";
            concreteSubtypes: "AiTeammateDomainDashboardMembership";
            registryName: "AiTeammateDomainDashboardMembership";
        };
        TAgentExecutionRecord: {
            supertypes: "TAgentExecutionRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TAgentExecutionRecord" | Subtypes<"AiTeammateExecution"> | Subtypes<"LlmAgentAutomationMemory"> | Subtypes<"LlmAgentExecution"> | Subtypes<"RunLlmAgentAutomationActionRecord">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammateExecution"> | ConcreteSubtypes<"LlmAgentAutomationMemory"> | ConcreteSubtypes<"LlmAgentExecution"> | ConcreteSubtypes<"RunLlmAgentAutomationActionRecord">;
            registryName: "TAgentExecutionRecord";
        };
        AiTeammateExecution: {
            supertypes: "AiTeammateExecution" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TAgentExecutionRecord"> | Supertypes<ObjectHierarchyModel, "AttachmentTargetable">;
            subtypes: "AiTeammateExecution";
            concreteSubtypes: "AiTeammateExecution";
            registryName: "AiTeammateExecution";
        };
        AiTeammateExecutionBlockedStory: {
            supertypes: "AiTeammateExecutionBlockedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "AiTeammateExecutionBlockedStory";
            concreteSubtypes: "AiTeammateExecutionBlockedStory";
            registryName: "AiTeammateExecutionBlockedStory";
        };
        AiTeammateMemory: {
            supertypes: "AiTeammateMemory" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AiTeammateMemory";
            concreteSubtypes: "AiTeammateMemory";
            registryName: "AiTeammateMemory";
        };
        AiTeammateMemoryAssociation: {
            supertypes: "AiTeammateMemoryAssociation" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AiTeammateMemoryAssociation";
            concreteSubtypes: "AiTeammateMemoryAssociation";
            registryName: "AiTeammateMemoryAssociation";
        };
        AiTeammateMemoryCreatedStory: {
            supertypes: "AiTeammateMemoryCreatedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "AiTeammateMemoryCreatedStory";
            concreteSubtypes: "AiTeammateMemoryCreatedStory";
            registryName: "AiTeammateMemoryCreatedStory";
        };
        AiTeammateNoteMembership: {
            supertypes: "AiTeammateNoteMembership" | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "AiTeammateNoteMembership";
            concreteSubtypes: "AiTeammateNoteMembership";
            registryName: "AiTeammateNoteMembership";
        };
        AiTeammateNotificationTriggerEvent: {
            supertypes: "AiTeammateNotificationTriggerEvent" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TAiTeammateTriggerEvent">;
            subtypes: "AiTeammateNotificationTriggerEvent";
            concreteSubtypes: "AiTeammateNotificationTriggerEvent";
            registryName: "AiTeammateNotificationTriggerEvent";
        };
        AiTeammatePersistedApproval: {
            supertypes: "AiTeammatePersistedApproval" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AiTeammatePersistedApproval";
            concreteSubtypes: "AiTeammatePersistedApproval";
            registryName: "AiTeammatePersistedApproval";
        };
        AiTeammatePortfolioMembership: {
            supertypes: "AiTeammatePortfolioMembership" | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "AiTeammatePortfolioMembership";
            concreteSubtypes: "AiTeammatePortfolioMembership";
            registryName: "AiTeammatePortfolioMembership";
        };
        AiTeammateProjectMembership: {
            supertypes: "AiTeammateProjectMembership" | Supertypes<ObjectHierarchyModel, "AbstractPartyProjectMembership">;
            subtypes: "AiTeammateProjectMembership";
            concreteSubtypes: "AiTeammateProjectMembership";
            registryName: "AiTeammateProjectMembership";
        };
        AiTeammateScheduledTriggerEvent: {
            supertypes: "AiTeammateScheduledTriggerEvent" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TAiTeammateTriggerEvent">;
            subtypes: "AiTeammateScheduledTriggerEvent";
            concreteSubtypes: "AiTeammateScheduledTriggerEvent";
            registryName: "AiTeammateScheduledTriggerEvent";
        };
        AiTeammateTaskMembership: {
            supertypes: "AiTeammateTaskMembership" | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "AiTeammateTaskMembership";
            concreteSubtypes: "AiTeammateTaskMembership";
            registryName: "AiTeammateTaskMembership";
        };
        TAiTeammateSaga: {
            supertypes: "TAiTeammateSaga" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TAiTeammateSaga" | Subtypes<"AiTeammateTaskSaga">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammateTaskSaga">;
            registryName: "TAiTeammateSaga";
        };
        AiTeammateTaskSaga: {
            supertypes: "AiTeammateTaskSaga" | Supertypes<ObjectHierarchyModel, "TAiTeammateSaga">;
            subtypes: "AiTeammateTaskSaga";
            concreteSubtypes: "AiTeammateTaskSaga";
            registryName: "AiTeammateTaskSaga";
        };
        TTeamItemAssociation: {
            supertypes: "TTeamItemAssociation" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TTeamItemAssociation" | Subtypes<"AiTeammateTeamMembership"> | Subtypes<"PlaceholderTeamSetting"> | Subtypes<"TeamMembership">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammateTeamMembership"> | ConcreteSubtypes<"PlaceholderTeamSetting"> | ConcreteSubtypes<"TeamMembership">;
            registryName: "TTeamItemAssociation";
        };
        AiTeammateTeamMembership: {
            supertypes: "AiTeammateTeamMembership" | Supertypes<ObjectHierarchyModel, "ShareableMembership"> | Supertypes<ObjectHierarchyModel, "TTeamItemAssociation">;
            subtypes: "AiTeammateTeamMembership";
            concreteSubtypes: "AiTeammateTeamMembership";
            registryName: "AiTeammateTeamMembership";
        };
        AiTeammateTriggerConfigurable: {
            supertypes: "AiTeammateTriggerConfigurable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AiTeammateTriggerConfigurable" | Subtypes<"AutomationStep"> | Subtypes<"FormConfiguration">;
            concreteSubtypes: ConcreteSubtypes<"AutomationStep"> | ConcreteSubtypes<"FormConfiguration">;
            registryName: "AiTeammateTriggerConfigurable";
        };
        AllCombinationalAutomationTrigger: {
            supertypes: "AllCombinationalAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractCombinationalAutomationTrigger">;
            subtypes: "AllCombinationalAutomationTrigger";
            concreteSubtypes: "AllCombinationalAutomationTrigger";
            registryName: "AllCombinationalAutomationTrigger";
        };
        AllTasksSearchQuery: {
            supertypes: "AllTasksSearchQuery" | Supertypes<ObjectHierarchyModel, "PredefinedSearchQuery">;
            subtypes: "AllTasksSearchQuery";
            concreteSubtypes: "AllTasksSearchQuery";
            registryName: "AllTasksSearchQuery";
        };
        AllWaitingOnTasksCompletedStory: {
            supertypes: "AllWaitingOnTasksCompletedStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "AllWaitingOnTasksCompletedStory";
            concreteSubtypes: "AllWaitingOnTasksCompletedStory";
            registryName: "AllWaitingOnTasksCompletedStory";
        };
        TimelineViewable: {
            supertypes: "TimelineViewable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TimelineViewable" | Subtypes<"Allocation"> | Subtypes<"Task">;
            concreteSubtypes: ConcreteSubtypes<"Allocation"> | ConcreteSubtypes<"Task">;
            registryName: "TimelineViewable";
        };
        Allocation: {
            supertypes: "Allocation" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TimelineViewable"> | Supertypes<ObjectHierarchyModel, "TCanHaveCustomFieldValues">;
            subtypes: "Allocation" | Subtypes<"TBillableAllocation"> | Subtypes<"OooEntry"> | Subtypes<"ProjectAllocation">;
            concreteSubtypes: ConcreteSubtypes<"TBillableAllocation"> | ConcreteSubtypes<"OooEntry"> | ConcreteSubtypes<"ProjectAllocation">;
            registryName: "Allocation";
        };
        Annotation: {
            supertypes: "Annotation" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "Annotation";
            concreteSubtypes: "Annotation";
            registryName: "Annotation";
        };
        AnyCombinationalAutomationTrigger: {
            supertypes: "AnyCombinationalAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractCombinationalAutomationTrigger">;
            subtypes: "AnyCombinationalAutomationTrigger";
            concreteSubtypes: "AnyCombinationalAutomationTrigger";
            registryName: "AnyCombinationalAutomationTrigger";
        };
        MasterShardedWorldObject: {
            supertypes: "MasterShardedWorldObject" | Supertypes<ObjectHierarchyModel, "WorldObject">;
            subtypes: "MasterShardedWorldObject" | Subtypes<"ApiApp"> | Subtypes<"AppAutomationActionConfiguration"> | Subtypes<"AppAutomationTriggerConfiguration"> | Subtypes<"AppGalleryCategory"> | Subtypes<"AppShare"> | Subtypes<"EmailDomain"> | Subtypes<"MockMasterScopedWorldObject"> | Subtypes<"ThirdPartyAuthConfig"> | Subtypes<"OauthAppSecrets"> | Subtypes<"SamlConfig">;
            concreteSubtypes: ConcreteSubtypes<"ApiApp"> | ConcreteSubtypes<"AppAutomationActionConfiguration"> | ConcreteSubtypes<"AppAutomationTriggerConfiguration"> | ConcreteSubtypes<"AppGalleryCategory"> | ConcreteSubtypes<"AppShare"> | ConcreteSubtypes<"EmailDomain"> | ConcreteSubtypes<"MockMasterScopedWorldObject"> | ConcreteSubtypes<"ThirdPartyAuthConfig"> | ConcreteSubtypes<"OauthAppSecrets"> | ConcreteSubtypes<"SamlConfig">;
            registryName: "MasterShardedWorldObject";
        };
        ApiApp: {
            supertypes: "ApiApp" | Supertypes<ObjectHierarchyModel, "MasterShardedWorldObject">;
            subtypes: "ApiApp";
            concreteSubtypes: "ApiApp";
            registryName: "OauthApp";
        };
        ApiAppAuthorization: {
            supertypes: "ApiAppAuthorization" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ApiAppAuthorization";
            concreteSubtypes: "ApiAppAuthorization";
            registryName: "ApiAppAuthorization";
        };
        ApiAppAuthorizationAutomationMembership: {
            supertypes: "ApiAppAuthorizationAutomationMembership" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ApiAppAuthorizationAutomationMembership";
            concreteSubtypes: "ApiAppAuthorizationAutomationMembership";
            registryName: "ApiAppAuthorizationAutomationMembership";
        };
        ApiAppUserExternalField: {
            supertypes: "ApiAppUserExternalField" | Supertypes<ObjectHierarchyModel, "UserShardedWorldObject">;
            subtypes: "ApiAppUserExternalField" | Subtypes<"ApiAppUserExternalBlob">;
            concreteSubtypes: "ApiAppUserExternalField" | ConcreteSubtypes<"ApiAppUserExternalBlob">;
            registryName: "ApiAppUserExternalField";
        };
        ApiAppUserExternalBlob: {
            supertypes: "ApiAppUserExternalBlob" | Supertypes<ObjectHierarchyModel, "ApiAppUserExternalField">;
            subtypes: "ApiAppUserExternalBlob";
            concreteSubtypes: "ApiAppUserExternalBlob";
            registryName: "ApiAppUserExternalBlob";
        };
        AppActivation: {
            supertypes: "AppActivation" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AppActivation" | Subtypes<"AppProjectActivation">;
            concreteSubtypes: ConcreteSubtypes<"AppProjectActivation">;
            registryName: "AppActivation";
        };
        AppApprovalRequest: {
            supertypes: "AppApprovalRequest" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AppApprovalRequest";
            concreteSubtypes: "AppApprovalRequest";
            registryName: "AppApprovalRequest";
        };
        AppAutomationActionConfiguration: {
            supertypes: "AppAutomationActionConfiguration" | Supertypes<ObjectHierarchyModel, "MasterShardedWorldObject">;
            subtypes: "AppAutomationActionConfiguration";
            concreteSubtypes: "AppAutomationActionConfiguration";
            registryName: "AppAutomationActionConfiguration";
        };
        AppAutomationTriggerConfiguration: {
            supertypes: "AppAutomationTriggerConfiguration" | Supertypes<ObjectHierarchyModel, "MasterShardedWorldObject">;
            subtypes: "AppAutomationTriggerConfiguration";
            concreteSubtypes: "AppAutomationTriggerConfiguration";
            registryName: "AppAutomationTriggerConfiguration";
        };
        AppCommentUpdateStory: {
            supertypes: "AppCommentUpdateStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "AppCommentUpdateStory";
            concreteSubtypes: "AppCommentUpdateStory";
            registryName: "AppCommentUpdateStory";
        };
        AppConnection: {
            supertypes: "AppConnection" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AppConnection" | Subtypes<"AppConnectionVertical">;
            concreteSubtypes: ConcreteSubtypes<"AppConnectionVertical">;
            registryName: "AppConnection";
        };
        AppConnectionVertical: {
            supertypes: "AppConnectionVertical" | Supertypes<ObjectHierarchyModel, "AppConnection">;
            subtypes: "AppConnectionVertical";
            concreteSubtypes: "AppConnectionVertical";
            registryName: "AppConnectionVertical";
        };
        AppDataSyncConfiguration: {
            supertypes: "AppDataSyncConfiguration" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AppDataSyncConfiguration";
            concreteSubtypes: "AppDataSyncConfiguration";
            registryName: "AppDataSyncConfiguration";
        };
        AppGalleryCategory: {
            supertypes: "AppGalleryCategory" | Supertypes<ObjectHierarchyModel, "MasterShardedWorldObject">;
            subtypes: "AppGalleryCategory";
            concreteSubtypes: "AppGalleryCategory";
            registryName: "AppGalleryCategory";
        };
        AppHandledAutomationAction: {
            supertypes: "AppHandledAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "AppHandledAutomationAction";
            concreteSubtypes: "AppHandledAutomationAction";
            registryName: "AppHandledAutomationAction";
        };
        AppHandledAutomationActionDuplicationErrorRecord: {
            supertypes: "AppHandledAutomationActionDuplicationErrorRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AppHandledAutomationActionDuplicationErrorRecord";
            concreteSubtypes: "AppHandledAutomationActionDuplicationErrorRecord";
            registryName: "AppHandledAutomationActionDuplicationErrorRecord";
        };
        AppHandledAutomationActionRecord: {
            supertypes: "AppHandledAutomationActionRecord" | Supertypes<ObjectHierarchyModel, "AbstractAutomationActionRecord">;
            subtypes: "AppHandledAutomationActionRecord";
            concreteSubtypes: "AppHandledAutomationActionRecord";
            registryName: "AppHandledAutomationActionRecord";
        };
        AppHandledAutomationTrigger: {
            supertypes: "AppHandledAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "AppHandledAutomationTrigger";
            concreteSubtypes: "AppHandledAutomationTrigger";
            registryName: "AppHandledAutomationTrigger";
        };
        AppInsightsExportRequest: {
            supertypes: "AppInsightsExportRequest" | Supertypes<ObjectHierarchyModel, "AbstractExportRequest">;
            subtypes: "AppInsightsExportRequest";
            concreteSubtypes: "AppInsightsExportRequest";
            registryName: "AppInsightsExportRequest";
        };
        AppInstallation: {
            supertypes: "AppInstallation" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TCreator">;
            subtypes: "AppInstallation";
            concreteSubtypes: "AppInstallation";
            registryName: "AppInstallation";
        };
        AppMessageStory: {
            supertypes: "AppMessageStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "AppMessageStory";
            concreteSubtypes: "AppMessageStory";
            registryName: "AppMessageStory";
        };
        AppProjectActivation: {
            supertypes: "AppProjectActivation" | Supertypes<ObjectHierarchyModel, "AppActivation">;
            subtypes: "AppProjectActivation";
            concreteSubtypes: "AppProjectActivation";
            registryName: "AppProjectActivation";
        };
        AppSettings: {
            supertypes: "AppSettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AppSettings";
            concreteSubtypes: "AppSettings";
            registryName: "AppSettings";
        };
        AppShare: {
            supertypes: "AppShare" | Supertypes<ObjectHierarchyModel, "MasterShardedWorldObject">;
            subtypes: "AppShare";
            concreteSubtypes: "AppShare";
            registryName: "AppShare";
        };
        AppUsageMetrics: {
            supertypes: "AppUsageMetrics" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AppUsageMetrics";
            concreteSubtypes: "AppUsageMetrics";
            registryName: "AppUsageMetrics";
        };
        AppliableProcess: {
            supertypes: "AppliableProcess" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AppliableProcess" | Subtypes<"CustomPropertyAbstractProto"> | Subtypes<"ProjectTemplateConfiguration"> | Subtypes<"WorkflowKitConfiguration">;
            concreteSubtypes: ConcreteSubtypes<"CustomPropertyAbstractProto"> | ConcreteSubtypes<"ProjectTemplateConfiguration"> | ConcreteSubtypes<"WorkflowKitConfiguration">;
            registryName: "AppliableProcess";
        };
        ApprovalStatusAutomationCondition: {
            supertypes: "ApprovalStatusAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition">;
            subtypes: "ApprovalStatusAutomationCondition";
            concreteSubtypes: "ApprovalStatusAutomationCondition";
            registryName: "ApprovalStatusAutomationCondition";
        };
        TaskCompletedComment: {
            supertypes: "TaskCompletedComment" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "TaskCompletedComment" | Subtypes<"ApprovalStatusChangeStory">;
            concreteSubtypes: "TaskCompletedComment" | ConcreteSubtypes<"ApprovalStatusChangeStory">;
            registryName: "TaskCompletedComment";
        };
        ApprovalStatusChangeStory: {
            supertypes: "ApprovalStatusChangeStory" | Supertypes<ObjectHierarchyModel, "TaskCompletedComment">;
            subtypes: "ApprovalStatusChangeStory";
            concreteSubtypes: "ApprovalStatusChangeStory";
            registryName: "ApprovalStatusChangeStory";
        };
        ApprovalStatusSetAutomationTrigger: {
            supertypes: "ApprovalStatusSetAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "ApprovalStatusSetAutomationTrigger";
            concreteSubtypes: "ApprovalStatusSetAutomationTrigger";
            registryName: "ApprovalStatusSetAutomationTrigger";
        };
        TAutomationTriggerBase: {
            supertypes: "TAutomationTriggerBase" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TAutomationTriggerBase" | Subtypes<"ApprovalTaskMetadata"> | Subtypes<"Asset"> | Subtypes<"AutomationRecord"> | Subtypes<"Column"> | Subtypes<"ColumnTask"> | Subtypes<"CommentStory"> | Subtypes<"Conversation"> | Subtypes<"CustomPropertyAbstractValue"> | Subtypes<"CustomPropertyReferenceItem"> | Subtypes<"FormSubmissionCommunicationStory"> | Subtypes<"Portfolio"> | Subtypes<"PortfolioPortfolioSetting"> | Subtypes<"Pot"> | Subtypes<"ProjectPortfolioSetting"> | Subtypes<"RecordItem"> | Subtypes<"Task">;
            concreteSubtypes: ConcreteSubtypes<"ApprovalTaskMetadata"> | ConcreteSubtypes<"Asset"> | ConcreteSubtypes<"AutomationRecord"> | ConcreteSubtypes<"Column"> | ConcreteSubtypes<"ColumnTask"> | ConcreteSubtypes<"CommentStory"> | ConcreteSubtypes<"Conversation"> | ConcreteSubtypes<"CustomPropertyAbstractValue"> | ConcreteSubtypes<"CustomPropertyReferenceItem"> | ConcreteSubtypes<"FormSubmissionCommunicationStory"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"PortfolioPortfolioSetting"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"ProjectPortfolioSetting"> | ConcreteSubtypes<"RecordItem"> | ConcreteSubtypes<"Task">;
            registryName: "TAutomationTriggerBase";
        };
        ApprovalTaskMetadata: {
            supertypes: "ApprovalTaskMetadata" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TAutomationTriggerBase">;
            subtypes: "ApprovalTaskMetadata";
            concreteSubtypes: "ApprovalTaskMetadata";
            registryName: "ApprovalTaskMetadata";
        };
        RemoteJobStatus: {
            supertypes: "RemoteJobStatus" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "RemoteJobStatus" | Subtypes<"ApproveAllConnectedAppsRemoteJobStatus"> | Subtypes<"BulkAddCustomPropertyToProjectsInPortfolioRemoteJobStatus"> | Subtypes<"BulkAddFollowersRemoteJobStatus"> | Subtypes<"BulkMultiActionRemoteJobStatus"> | Subtypes<"CleanupNotificationThreadRemoteJobStatus"> | Subtypes<"ConvertEnumToReferenceCustomFieldRemoteJobStatus"> | Subtypes<"ConvertPortfolioToTemplateRemoteJobStatus"> | Subtypes<"ConvertProjectToTemplateRemoteJobStatus"> | Subtypes<"ConvertTaskToProjectRemoteJobStatus"> | Subtypes<"ConvertTaskToTemplateRemoteJobStatus"> | Subtypes<"DummyRemoteJobStatus"> | Subtypes<"DuplicateAppliableProcessRemoteJobStatus"> | Subtypes<"DuplicateObjectDashboardViewRemoteJobStatus"> | Subtypes<"DuplicateObjectRemoteJobStatus"> | Subtypes<"DuplicateTemplateObjectRemoteJobStatus"> | Subtypes<"ExportRequestRemoteJobStatus"> | Subtypes<"FindReplaceRemoteJobStatus"> | Subtypes<"GenericRemoteJobStatus"> | Subtypes<"GiveAdminAccessToDeactivatedUsersTasksRemoteJobStatus"> | Subtypes<"ImportRemoteJobStatus"> | Subtypes<"InstantiatePortfolioTemplateConfigurationRemoteJobStatus"> | Subtypes<"InstantiateProjectTemplateConfigurationRemoteJobStatus"> | Subtypes<"InstantiateTemplateTaskRemoteJobStatus"> | Subtypes<"MergeAccountsRemoteJobStatus"> | Subtypes<"PublishWorkflowKitRemoteJobStatus"> | Subtypes<"ReactivateDomainUserRemoteJobStatus"> | Subtypes<"ReportingExportRequestRemoteJobStatus"> | Subtypes<"RequestAccessRemoteJobStatus"> | Subtypes<"SaveProjectAsWorkflowKitRemoteJobStatus"> | Subtypes<"UntrashItemsRelatedToPotRemoteJobStatus"> | Subtypes<"UntrashProjectTemplateConfigurationsInTeamRemoteJobStatus"> | Subtypes<"UntrashProjectsInTeamRemoteJobStatus">;
            concreteSubtypes: "RemoteJobStatus" | ConcreteSubtypes<"ApproveAllConnectedAppsRemoteJobStatus"> | ConcreteSubtypes<"BulkAddCustomPropertyToProjectsInPortfolioRemoteJobStatus"> | ConcreteSubtypes<"BulkAddFollowersRemoteJobStatus"> | ConcreteSubtypes<"BulkMultiActionRemoteJobStatus"> | ConcreteSubtypes<"CleanupNotificationThreadRemoteJobStatus"> | ConcreteSubtypes<"ConvertEnumToReferenceCustomFieldRemoteJobStatus"> | ConcreteSubtypes<"ConvertPortfolioToTemplateRemoteJobStatus"> | ConcreteSubtypes<"ConvertProjectToTemplateRemoteJobStatus"> | ConcreteSubtypes<"ConvertTaskToProjectRemoteJobStatus"> | ConcreteSubtypes<"ConvertTaskToTemplateRemoteJobStatus"> | ConcreteSubtypes<"DummyRemoteJobStatus"> | ConcreteSubtypes<"DuplicateAppliableProcessRemoteJobStatus"> | ConcreteSubtypes<"DuplicateObjectDashboardViewRemoteJobStatus"> | ConcreteSubtypes<"DuplicateObjectRemoteJobStatus"> | ConcreteSubtypes<"DuplicateTemplateObjectRemoteJobStatus"> | ConcreteSubtypes<"ExportRequestRemoteJobStatus"> | ConcreteSubtypes<"FindReplaceRemoteJobStatus"> | ConcreteSubtypes<"GenericRemoteJobStatus"> | ConcreteSubtypes<"GiveAdminAccessToDeactivatedUsersTasksRemoteJobStatus"> | ConcreteSubtypes<"ImportRemoteJobStatus"> | ConcreteSubtypes<"InstantiatePortfolioTemplateConfigurationRemoteJobStatus"> | ConcreteSubtypes<"InstantiateProjectTemplateConfigurationRemoteJobStatus"> | ConcreteSubtypes<"InstantiateTemplateTaskRemoteJobStatus"> | ConcreteSubtypes<"MergeAccountsRemoteJobStatus"> | ConcreteSubtypes<"PublishWorkflowKitRemoteJobStatus"> | ConcreteSubtypes<"ReactivateDomainUserRemoteJobStatus"> | ConcreteSubtypes<"ReportingExportRequestRemoteJobStatus"> | ConcreteSubtypes<"RequestAccessRemoteJobStatus"> | ConcreteSubtypes<"SaveProjectAsWorkflowKitRemoteJobStatus"> | ConcreteSubtypes<"UntrashItemsRelatedToPotRemoteJobStatus"> | ConcreteSubtypes<"UntrashProjectTemplateConfigurationsInTeamRemoteJobStatus"> | ConcreteSubtypes<"UntrashProjectsInTeamRemoteJobStatus">;
            registryName: "RemoteJobStatus";
        };
        ApproveAllConnectedAppsRemoteJobStatus: {
            supertypes: "ApproveAllConnectedAppsRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "ApproveAllConnectedAppsRemoteJobStatus";
            concreteSubtypes: "ApproveAllConnectedAppsRemoteJobStatus";
            registryName: "ApproveAllConnectedAppsRemoteJobStatus";
        };
        AppsSuggestion: {
            supertypes: "AppsSuggestion" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AppsSuggestion";
            concreteSubtypes: "AppsSuggestion";
            registryName: "AppsSuggestion";
        };
        ArchiveItemAutomationAction: {
            supertypes: "ArchiveItemAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "ArchiveItemAutomationAction";
            concreteSubtypes: "ArchiveItemAutomationAction";
            registryName: "ArchiveItemAutomationAction";
        };
        ArchivedTrialInfo: {
            supertypes: "ArchivedTrialInfo" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ArchivedTrialInfo";
            concreteSubtypes: "ArchivedTrialInfo";
            registryName: "ArchivedTrialInfo";
        };
        AsanaAcademyCourseCompletionStory: {
            supertypes: "AsanaAcademyCourseCompletionStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "AsanaAcademyCourseCompletionStory";
            concreteSubtypes: "AsanaAcademyCourseCompletionStory";
            registryName: "AsanaAcademyCourseCompletionStory";
        };
        AsanaFormField: {
            supertypes: "AsanaFormField" | Supertypes<ObjectHierarchyModel, "AbstractFormField">;
            subtypes: "AsanaFormField";
            concreteSubtypes: "AsanaFormField";
            registryName: "AsanaFormField";
        };
        AsanaStateObjectDeletedComment: {
            supertypes: "AsanaStateObjectDeletedComment" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "AsanaStateObjectDeletedComment";
            concreteSubtypes: "AsanaStateObjectDeletedComment";
            registryName: "AsanaStateObjectDeletedComment";
        };
        ThumbnailObject: {
            supertypes: "ThumbnailObject" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ThumbnailObject" | Subtypes<"Asset"> | Subtypes<"LinkPreview"> | Subtypes<"ThirdPartyThumbnail">;
            concreteSubtypes: ConcreteSubtypes<"Asset"> | ConcreteSubtypes<"LinkPreview"> | ConcreteSubtypes<"ThirdPartyThumbnail">;
            registryName: "ThumbnailObject";
        };
        TCuratedContentTarget: {
            supertypes: "TCuratedContentTarget" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TCuratedContentTarget" | Subtypes<"Asset"> | Subtypes<"Portfolio"> | Subtypes<"Pot"> | Subtypes<"ProjectTemplateConfiguration"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"Asset"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"ProjectTemplateConfiguration"> | ConcreteSubtypes<"Team">;
            registryName: "TCuratedContentTarget";
        };
        TAsanaAiAccessGrantable: {
            supertypes: "TAsanaAiAccessGrantable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TAsanaAiAccessGrantable" | Subtypes<"Asset">;
            concreteSubtypes: ConcreteSubtypes<"Asset">;
            registryName: "TAsanaAiAccessGrantable";
        };
        TResource: {
            supertypes: "TResource" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TResource" | Subtypes<"Asset"> | Subtypes<"Note">;
            concreteSubtypes: ConcreteSubtypes<"Asset"> | ConcreteSubtypes<"Note">;
            registryName: "TResource";
        };
        Asset: {
            supertypes: "Asset" | Supertypes<ObjectHierarchyModel, "ThumbnailObject"> | Supertypes<ObjectHierarchyModel, "TCuratedContentTarget"> | Supertypes<ObjectHierarchyModel, "TAutomationTriggerBase"> | Supertypes<ObjectHierarchyModel, "TAsanaAiAccessGrantable"> | Supertypes<ObjectHierarchyModel, "AiTeammateMemoryAssociable"> | Supertypes<ObjectHierarchyModel, "TResource">;
            subtypes: "Asset";
            concreteSubtypes: "Asset";
            registryName: "Asset";
        };
        AssetAddedAutomationTrigger: {
            supertypes: "AssetAddedAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "AssetAddedAutomationTrigger";
            concreteSubtypes: "AssetAddedAutomationTrigger";
            registryName: "AssetAddedAutomationTrigger";
        };
        AssetDuplicationRecord: {
            supertypes: "AssetDuplicationRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AssetDuplicationRecord";
            concreteSubtypes: "AssetDuplicationRecord";
            registryName: "AssetDuplicationRecord";
        };
        AssignTaskAutomationAction: {
            supertypes: "AssignTaskAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "AssignTaskAutomationAction";
            concreteSubtypes: "AssignTaskAutomationAction";
            registryName: "AssignTaskAutomationAction";
        };
        AssigneeSuggestionForObject: {
            supertypes: "AssigneeSuggestionForObject" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AssigneeSuggestionForObject";
            concreteSubtypes: "AssigneeSuggestionForObject";
            registryName: "AssigneeSuggestionForObject";
        };
        AssociatedSandboxDomain: {
            supertypes: "AssociatedSandboxDomain" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AssociatedSandboxDomain";
            concreteSubtypes: "AssociatedSandboxDomain";
            registryName: "AssociatedSandboxDomain";
        };
        AtMentionedStory: {
            supertypes: "AtMentionedStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "AtMentionedStory";
            concreteSubtypes: "AtMentionedStory";
            registryName: "AtMentionedStory";
        };
        Attachment: {
            supertypes: "Attachment" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "Attachment" | Subtypes<"BoxAttachment"> | Subtypes<"DropboxAttachment"> | Subtypes<"GdriveAttachment"> | Subtypes<"OnedriveAttachment"> | Subtypes<"S3Attachment"> | Subtypes<"UrlAttachment"> | Subtypes<"VcsResourceAttachment"> | Subtypes<"VimeoAttachment">;
            concreteSubtypes: ConcreteSubtypes<"BoxAttachment"> | ConcreteSubtypes<"DropboxAttachment"> | ConcreteSubtypes<"GdriveAttachment"> | ConcreteSubtypes<"OnedriveAttachment"> | ConcreteSubtypes<"S3Attachment"> | ConcreteSubtypes<"UrlAttachment"> | ConcreteSubtypes<"VcsResourceAttachment"> | ConcreteSubtypes<"VimeoAttachment">;
            registryName: "Attachment";
        };
        AttachmentExportRequest: {
            supertypes: "AttachmentExportRequest" | Supertypes<ObjectHierarchyModel, "AbstractExportRequest">;
            subtypes: "AttachmentExportRequest";
            concreteSubtypes: "AttachmentExportRequest";
            registryName: "AttachmentExportRequest";
        };
        StoryHeartedStory: {
            supertypes: "StoryHeartedStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "StoryHeartedStory" | Subtypes<"AttachmentHeartedStory"> | Subtypes<"CommentHeartedStory"> | Subtypes<"CompletionHeartedStory">;
            concreteSubtypes: "StoryHeartedStory" | ConcreteSubtypes<"AttachmentHeartedStory"> | ConcreteSubtypes<"CommentHeartedStory"> | ConcreteSubtypes<"CompletionHeartedStory">;
            registryName: "StoryHeartedStory";
        };
        AttachmentHeartedStory: {
            supertypes: "AttachmentHeartedStory" | Supertypes<ObjectHierarchyModel, "StoryHeartedStory">;
            subtypes: "AttachmentHeartedStory";
            concreteSubtypes: "AttachmentHeartedStory";
            registryName: "AttachmentHeartedStory";
        };
        AuditLogEvent: {
            supertypes: "AuditLogEvent" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AuditLogEvent";
            concreteSubtypes: "AuditLogEvent";
            registryName: "AuditLogEvent";
        };
        AuditLogExportRequest: {
            supertypes: "AuditLogExportRequest" | Supertypes<ObjectHierarchyModel, "AbstractExportRequest">;
            subtypes: "AuditLogExportRequest";
            concreteSubtypes: "AuditLogExportRequest";
            registryName: "AuditLogExportRequest";
        };
        UnguessableLink: {
            supertypes: "UnguessableLink" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "UnguessableLink" | Subtypes<"AuthenticatableUnguessableLink"> | Subtypes<"DomainUserPrivateAbstractLink"> | Subtypes<"DomainUserProfilePhotoLink"> | Subtypes<"EmailOptOutOfPreclaimLink"> | Subtypes<"ImportableProjectUnguessableLink"> | Subtypes<"RequestShareableAccessUnguessableLink">;
            concreteSubtypes: ConcreteSubtypes<"AuthenticatableUnguessableLink"> | ConcreteSubtypes<"DomainUserPrivateAbstractLink"> | ConcreteSubtypes<"DomainUserProfilePhotoLink"> | ConcreteSubtypes<"EmailOptOutOfPreclaimLink"> | ConcreteSubtypes<"ImportableProjectUnguessableLink"> | ConcreteSubtypes<"RequestShareableAccessUnguessableLink">;
            registryName: "UnguessableLink";
        };
        AuthenticatableUnguessableLink: {
            supertypes: "AuthenticatableUnguessableLink" | Supertypes<ObjectHierarchyModel, "UnguessableLink">;
            subtypes: "AuthenticatableUnguessableLink" | Subtypes<"AuthenticatedS3DownloadLink"> | Subtypes<"LoggedOutViewLink"> | Subtypes<"OttoActionVerificationLink"> | Subtypes<"ShareableFormLink">;
            concreteSubtypes: ConcreteSubtypes<"AuthenticatedS3DownloadLink"> | ConcreteSubtypes<"LoggedOutViewLink"> | ConcreteSubtypes<"OttoActionVerificationLink"> | ConcreteSubtypes<"ShareableFormLink">;
            registryName: "AuthenticatableUnguessableLink";
        };
        Registration: {
            supertypes: "Registration" | Supertypes<ObjectHierarchyModel, "UserShardedWorldObject">;
            subtypes: "Registration" | Subtypes<"Signup"> | Subtypes<"DomainInvite">;
            concreteSubtypes: ConcreteSubtypes<"Signup"> | ConcreteSubtypes<"DomainInvite">;
            registryName: "Registration";
        };
        Signup: {
            supertypes: "Signup" | Supertypes<ObjectHierarchyModel, "Registration">;
            subtypes: "Signup" | Subtypes<"AuthenticatedMemberSignup">;
            concreteSubtypes: "Signup" | ConcreteSubtypes<"AuthenticatedMemberSignup">;
            registryName: "Signup";
        };
        AuthenticatedMemberSignup: {
            supertypes: "AuthenticatedMemberSignup" | Supertypes<ObjectHierarchyModel, "Signup">;
            subtypes: "AuthenticatedMemberSignup";
            concreteSubtypes: "AuthenticatedMemberSignup";
            registryName: "AuthenticatedMemberSignup";
        };
        AuthenticatedS3DownloadLink: {
            supertypes: "AuthenticatedS3DownloadLink" | Supertypes<ObjectHierarchyModel, "AuthenticatableUnguessableLink">;
            subtypes: "AuthenticatedS3DownloadLink";
            concreteSubtypes: "AuthenticatedS3DownloadLink";
            registryName: "AuthenticatedS3DownloadLink";
        };
        Authentication: {
            supertypes: "Authentication" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "Authentication" | Subtypes<"ExternalOauthToken"> | Subtypes<"GenericOauth2Token">;
            concreteSubtypes: ConcreteSubtypes<"ExternalOauthToken"> | ConcreteSubtypes<"GenericOauth2Token">;
            registryName: "Authentication";
        };
        AutojoinRequestUser: {
            supertypes: "AutojoinRequestUser" | Supertypes<ObjectHierarchyModel, "ActionRequester">;
            subtypes: "AutojoinRequestUser";
            concreteSubtypes: "AutojoinRequestUser";
            registryName: "AutojoinRequestUser";
        };
        AutomatedDomainDeletionState: {
            supertypes: "AutomatedDomainDeletionState" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AutomatedDomainDeletionState";
            concreteSubtypes: "AutomatedDomainDeletionState";
            registryName: "AutomatedDomainDeletionState";
        };
        GoalMetric: {
            supertypes: "GoalMetric" | Supertypes<ObjectHierarchyModel, "AsanaStateObject"> | Supertypes<ObjectHierarchyModel, "AbstractTargetMetric">;
            subtypes: "GoalMetric" | Subtypes<"AutomaticGoalMetric"> | Subtypes<"IntegrationGoalMetric">;
            concreteSubtypes: "GoalMetric" | ConcreteSubtypes<"AutomaticGoalMetric"> | ConcreteSubtypes<"IntegrationGoalMetric">;
            registryName: "GoalMetric";
        };
        AutomaticGoalMetric: {
            supertypes: "AutomaticGoalMetric" | Supertypes<ObjectHierarchyModel, "GoalMetric">;
            subtypes: "AutomaticGoalMetric";
            concreteSubtypes: "AutomaticGoalMetric";
            registryName: "AutomaticGoalMetric";
        };
        AutomationActionRecord: {
            supertypes: "AutomationActionRecord" | Supertypes<ObjectHierarchyModel, "AbstractAutomationActionRecord">;
            subtypes: "AutomationActionRecord";
            concreteSubtypes: "AutomationActionRecord";
            registryName: "AutomationActionRecord";
        };
        AutomationActionStateChangeRecord: {
            supertypes: "AutomationActionStateChangeRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TS3Contentable">;
            subtypes: "AutomationActionStateChangeRecord";
            concreteSubtypes: "AutomationActionStateChangeRecord";
            registryName: "AutomationActionStateChangeRecord";
        };
        AutomationConditionsAndBranchingMigrationRecord: {
            supertypes: "AutomationConditionsAndBranchingMigrationRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AutomationConditionsAndBranchingMigrationRecord";
            concreteSubtypes: "AutomationConditionsAndBranchingMigrationRecord";
            registryName: "AutomationConditionsAndBranchingMigrationRecord";
        };
        AutomationContainer: {
            supertypes: "AutomationContainer" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AutomationContainer" | Subtypes<"AutomationRecord"> | Subtypes<"AutomationSuggestion"> | Subtypes<"CustomRecordType"> | Subtypes<"Portfolio"> | Subtypes<"Pot"> | Subtypes<"ProjectRecipe">;
            concreteSubtypes: ConcreteSubtypes<"AutomationRecord"> | ConcreteSubtypes<"AutomationSuggestion"> | ConcreteSubtypes<"CustomRecordType"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"ProjectRecipe">;
            registryName: "AutomationContainer";
        };
        AutomationExecutionScope: {
            supertypes: "AutomationExecutionScope" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AutomationExecutionScope";
            concreteSubtypes: "AutomationExecutionScope";
            registryName: "AutomationExecutionScope";
        };
        AutomationHttpRequestHeader: {
            supertypes: "AutomationHttpRequestHeader" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AutomationHttpRequestHeader";
            concreteSubtypes: "AutomationHttpRequestHeader";
            registryName: "AutomationHttpRequestHeader";
        };
        TGuidanceCompilationTarget: {
            supertypes: "TGuidanceCompilationTarget" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TGuidanceCompilationTarget" | Subtypes<"AutomationIfBranch"> | Subtypes<"LlmAutomationCondition"> | Subtypes<"LlmGuidanceAutomationAction">;
            concreteSubtypes: ConcreteSubtypes<"AutomationIfBranch"> | ConcreteSubtypes<"LlmAutomationCondition"> | ConcreteSubtypes<"LlmGuidanceAutomationAction">;
            registryName: "TGuidanceCompilationTarget";
        };
        TAutomationActionContainer: {
            supertypes: "TAutomationActionContainer" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TAutomationActionContainer" | Subtypes<"AutomationIfBranch"> | Subtypes<"AutomationStep"> | Subtypes<"AutomationStepVersion"> | Subtypes<"ForEachFlowControlAutomationAction"> | Subtypes<"LlmGuidanceAutomationAction">;
            concreteSubtypes: ConcreteSubtypes<"AutomationIfBranch"> | ConcreteSubtypes<"AutomationStep"> | ConcreteSubtypes<"AutomationStepVersion"> | ConcreteSubtypes<"ForEachFlowControlAutomationAction"> | ConcreteSubtypes<"LlmGuidanceAutomationAction">;
            registryName: "TAutomationActionContainer";
        };
        AutomationIfBranch: {
            supertypes: "AutomationIfBranch" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TGuidanceCompilationTarget"> | Supertypes<ObjectHierarchyModel, "TAutomationActionContainer"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable">;
            subtypes: "AutomationIfBranch";
            concreteSubtypes: "AutomationIfBranch";
            registryName: "AutomationIfBranch";
        };
        AutomationMembership: {
            supertypes: "AutomationMembership" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AutomationMembership";
            concreteSubtypes: "AutomationMembership";
            registryName: "AutomationMembership";
        };
        PartyLicenseAddedByGroupable: {
            supertypes: "PartyLicenseAddedByGroupable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "PartyLicenseAddedByGroupable" | Subtypes<"AutomationRecord"> | Subtypes<"DomainUser">;
            concreteSubtypes: ConcreteSubtypes<"AutomationRecord"> | ConcreteSubtypes<"DomainUser">;
            registryName: "PartyLicenseAddedByGroupable";
        };
        TAutomationStepHistoryItem: {
            supertypes: "TAutomationStepHistoryItem" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TAutomationStepHistoryItem" | Subtypes<"AutomationRecord"> | Subtypes<"AutomationStepAutomaticOwnershipTransferStory"> | Subtypes<"AutomationStepEditedStory">;
            concreteSubtypes: ConcreteSubtypes<"AutomationRecord"> | ConcreteSubtypes<"AutomationStepAutomaticOwnershipTransferStory"> | ConcreteSubtypes<"AutomationStepEditedStory">;
            registryName: "TAutomationStepHistoryItem";
        };
        AutomationRecord: {
            supertypes: "AutomationRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "PartyLicenseAddedByGroupable"> | Supertypes<ObjectHierarchyModel, "AutomationContainer"> | Supertypes<ObjectHierarchyModel, "TAutomationTriggerBase"> | Supertypes<ObjectHierarchyModel, "TAutomationStepHistoryItem"> | Supertypes<ObjectHierarchyModel, "TCreator">;
            subtypes: "AutomationRecord";
            concreteSubtypes: "AutomationRecord";
            registryName: "AutomationRecord";
        };
        AutomationRelativeDateTriggerable: {
            supertypes: "AutomationRelativeDateTriggerable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AutomationRelativeDateTriggerable" | Subtypes<"MockRdtAutomationTrigger"> | Subtypes<"PortfolioItemRelativeDueDateAutomationTrigger"> | Subtypes<"PortfolioItemRelativeStartDateAutomationTrigger"> | Subtypes<"RelativeCustomPropertyDateValueAutomationTrigger"> | Subtypes<"RelativeStartDateAutomationTrigger"> | Subtypes<"ScheduledAutomationTrigger"> | Subtypes<"WorkGraphRelativeDueDateAutomationTrigger">;
            concreteSubtypes: ConcreteSubtypes<"MockRdtAutomationTrigger"> | ConcreteSubtypes<"PortfolioItemRelativeDueDateAutomationTrigger"> | ConcreteSubtypes<"PortfolioItemRelativeStartDateAutomationTrigger"> | ConcreteSubtypes<"RelativeCustomPropertyDateValueAutomationTrigger"> | ConcreteSubtypes<"RelativeStartDateAutomationTrigger"> | ConcreteSubtypes<"ScheduledAutomationTrigger"> | ConcreteSubtypes<"WorkGraphRelativeDueDateAutomationTrigger">;
            registryName: "AutomationRelativeDateTriggerable";
        };
        TDynamicValueContainer: {
            supertypes: "TDynamicValueContainer" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TDynamicValueContainer" | Subtypes<"AutomationStep"> | Subtypes<"AutomationStepVersion"> | Subtypes<"TemplateTaskRecipe">;
            concreteSubtypes: ConcreteSubtypes<"AutomationStep"> | ConcreteSubtypes<"AutomationStepVersion"> | ConcreteSubtypes<"TemplateTaskRecipe">;
            registryName: "TDynamicValueContainer";
        };
        TTaskCollaborator: {
            supertypes: "TTaskCollaborator" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TTaskCollaborator" | Subtypes<"AutomationStep"> | Subtypes<"DomainUser">;
            concreteSubtypes: ConcreteSubtypes<"AutomationStep"> | ConcreteSubtypes<"DomainUser">;
            registryName: "TTaskCollaborator";
        };
        AutomationStep: {
            supertypes: "AutomationStep" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TAutomationActionContainer"> | Supertypes<ObjectHierarchyModel, "TDynamicValueContainer"> | Supertypes<ObjectHierarchyModel, "TTaskCollaborator"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable"> | Supertypes<ObjectHierarchyModel, "TAgentLike"> | Supertypes<ObjectHierarchyModel, "TStoryParent"> | Supertypes<ObjectHierarchyModel, "AiTeammateTriggerConfigurable">;
            subtypes: "AutomationStep";
            concreteSubtypes: "AutomationStep";
            registryName: "AutomationStep";
        };
        AutomationStepAutomaticOwnershipTransferStory: {
            supertypes: "AutomationStepAutomaticOwnershipTransferStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory"> | Supertypes<ObjectHierarchyModel, "TAutomationStepHistoryItem">;
            subtypes: "AutomationStepAutomaticOwnershipTransferStory";
            concreteSubtypes: "AutomationStepAutomaticOwnershipTransferStory";
            registryName: "AutomationStepAutomaticOwnershipTransferStory";
        };
        AutomationStepAutomaticOwnershipTransferStoryParent: {
            supertypes: "AutomationStepAutomaticOwnershipTransferStoryParent" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TStoryParent">;
            subtypes: "AutomationStepAutomaticOwnershipTransferStoryParent";
            concreteSubtypes: "AutomationStepAutomaticOwnershipTransferStoryParent";
            registryName: "AutomationStepAutomaticOwnershipTransferStoryParent";
        };
        AutomationStepCreditRateLimitedStory: {
            supertypes: "AutomationStepCreditRateLimitedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory"> | Supertypes<ObjectHierarchyModel, "TAutomationActivityHistoryItemBaseObject">;
            subtypes: "AutomationStepCreditRateLimitedStory";
            concreteSubtypes: "AutomationStepCreditRateLimitedStory";
            registryName: "AutomationStepCreditRateLimitedStory";
        };
        AutomationStepEditedStory: {
            supertypes: "AutomationStepEditedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory"> | Supertypes<ObjectHierarchyModel, "TAutomationStepHistoryItem">;
            subtypes: "AutomationStepEditedStory";
            concreteSubtypes: "AutomationStepEditedStory";
            registryName: "AutomationStepEditedStory";
        };
        AutomationStepRecipe: {
            supertypes: "AutomationStepRecipe" | Supertypes<ObjectHierarchyModel, "AbstractRecipe"> | Supertypes<ObjectHierarchyModel, "Dirtyable"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable">;
            subtypes: "AutomationStepRecipe";
            concreteSubtypes: "AutomationStepRecipe";
            registryName: "AutomationStepRecipe";
        };
        AutomationStepSystemRateLimitedStory: {
            supertypes: "AutomationStepSystemRateLimitedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory"> | Supertypes<ObjectHierarchyModel, "TAutomationActivityHistoryItemBaseObject">;
            subtypes: "AutomationStepSystemRateLimitedStory";
            concreteSubtypes: "AutomationStepSystemRateLimitedStory";
            registryName: "AutomationStepSystemRateLimitedStory";
        };
        AutomationStepVersion: {
            supertypes: "AutomationStepVersion" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TAutomationActionContainer"> | Supertypes<ObjectHierarchyModel, "TDynamicValueContainer">;
            subtypes: "AutomationStepVersion";
            concreteSubtypes: "AutomationStepVersion";
            registryName: "AutomationStepVersion";
        };
        AutomationSuggestion: {
            supertypes: "AutomationSuggestion" | Supertypes<ObjectHierarchyModel, "AutomationContainer"> | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AutomationSuggestion";
            concreteSubtypes: "AutomationSuggestion";
            registryName: "AutomationSuggestion";
        };
        AutomationSuggestionUserState: {
            supertypes: "AutomationSuggestionUserState" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AutomationSuggestionUserState";
            concreteSubtypes: "AutomationSuggestionUserState";
            registryName: "AutomationSuggestionUserState";
        };
        AutomationTraceRecord: {
            supertypes: "AutomationTraceRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "AutomationTraceRecord";
            concreteSubtypes: "AutomationTraceRecord";
            registryName: "AutomationTraceRecord";
        };
        AwardedBadge: {
            supertypes: "AwardedBadge" | Supertypes<ObjectHierarchyModel, "AsanaStateObject">;
            subtypes: "AwardedBadge";
            concreteSubtypes: "AwardedBadge";
            registryName: "AwardedBadge";
        };
        BacklinkStory: {
            supertypes: "BacklinkStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "BacklinkStory";
            concreteSubtypes: "BacklinkStory";
            registryName: "BacklinkStoryV2";
        };
        Badge: {
            supertypes: "Badge" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "Badge";
            concreteSubtypes: "Badge";
            registryName: "Badge";
        };
        BillingAccountBilledProcessConfiguration: {
            supertypes: "BillingAccountBilledProcessConfiguration" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "BillingAccountBilledProcessConfiguration";
            concreteSubtypes: "BillingAccountBilledProcessConfiguration";
            registryName: "BillingAccountBilledProcessConfiguration";
        };
        BillingInfo: {
            supertypes: "BillingInfo" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "ActionRequestable">;
            subtypes: "BillingInfo";
            concreteSubtypes: "BillingInfo";
            registryName: "BillingInfo";
        };
        BillingOfferRedemption: {
            supertypes: "BillingOfferRedemption" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "BillingOfferRedemption";
            concreteSubtypes: "BillingOfferRedemption";
            registryName: "BillingOfferRedemption";
        };
        BillingPause: {
            supertypes: "BillingPause" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "BillingPause";
            concreteSubtypes: "BillingPause";
            registryName: "BillingPause";
        };
        BillingSnapshot: {
            supertypes: "BillingSnapshot" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "BillingSnapshot";
            concreteSubtypes: "BillingSnapshot";
            registryName: "BillingSnapshot";
        };
        BooleanDomainUserNotificationSettingValue: {
            supertypes: "BooleanDomainUserNotificationSettingValue" | Supertypes<ObjectHierarchyModel, "AbstractDomainUserNotificationSettingValue">;
            subtypes: "BooleanDomainUserNotificationSettingValue";
            concreteSubtypes: "BooleanDomainUserNotificationSettingValue";
            registryName: "BooleanDomainUserNotificationSettingValue";
        };
        Bot: {
            supertypes: "Bot" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "Bot";
            concreteSubtypes: "Bot";
            registryName: "Bot";
        };
        BotAuthorization: {
            supertypes: "BotAuthorization" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "BotAuthorization";
            concreteSubtypes: "BotAuthorization";
            registryName: "BotAuthorization";
        };
        BotToken: {
            supertypes: "BotToken" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "BotToken";
            concreteSubtypes: "BotToken";
            registryName: "BotToken";
        };
        BoxAttachment: {
            supertypes: "BoxAttachment" | Supertypes<ObjectHierarchyModel, "Attachment">;
            subtypes: "BoxAttachment";
            concreteSubtypes: "BoxAttachment";
            registryName: "BoxAttachment";
        };
        Breadcrumbable: {
            supertypes: "Breadcrumbable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TPageHeaderable">;
            subtypes: "Breadcrumbable" | Subtypes<"Portfolio"> | Subtypes<"Pot">;
            concreteSubtypes: ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Pot">;
            registryName: "Breadcrumbable";
        };
        BroadcastConfigurableNotificationSettings: {
            supertypes: "BroadcastConfigurableNotificationSettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "AbstractBroadcastSubscription">;
            subtypes: "BroadcastConfigurableNotificationSettings";
            concreteSubtypes: "BroadcastConfigurableNotificationSettings";
            registryName: "BroadcastConfigurableNotificationSettings";
        };
        BroadcastUnconditionalSubscription: {
            supertypes: "BroadcastUnconditionalSubscription" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "AbstractBroadcastSubscription">;
            subtypes: "BroadcastUnconditionalSubscription";
            concreteSubtypes: "BroadcastUnconditionalSubscription";
            registryName: "BroadcastUnconditionalSubscription";
        };
        PushSubscription: {
            supertypes: "PushSubscription" | Supertypes<ObjectHierarchyModel, "UserShardedWorldObject">;
            subtypes: "PushSubscription" | Subtypes<"BrowserPushSubscription"> | Subtypes<"DesktopPushSubscription"> | Subtypes<"MobilePushSubscription">;
            concreteSubtypes: ConcreteSubtypes<"BrowserPushSubscription"> | ConcreteSubtypes<"DesktopPushSubscription"> | ConcreteSubtypes<"MobilePushSubscription">;
            registryName: "PushSubscription";
        };
        BrowserPushSubscription: {
            supertypes: "BrowserPushSubscription" | Supertypes<ObjectHierarchyModel, "PushSubscription">;
            subtypes: "BrowserPushSubscription";
            concreteSubtypes: "BrowserPushSubscription";
            registryName: "BrowserPushSubscription";
        };
        BuiltinPortfolioFieldSetting: {
            supertypes: "BuiltinPortfolioFieldSetting" | Supertypes<ObjectHierarchyModel, "AbstractPortfolioFieldSetting">;
            subtypes: "BuiltinPortfolioFieldSetting";
            concreteSubtypes: "BuiltinPortfolioFieldSetting";
            registryName: "BuiltinPortfolioFieldSetting";
        };
        BuiltinProjectFieldSetting: {
            supertypes: "BuiltinProjectFieldSetting" | Supertypes<ObjectHierarchyModel, "AbstractProjectFieldSetting">;
            subtypes: "BuiltinProjectFieldSetting";
            concreteSubtypes: "BuiltinProjectFieldSetting";
            registryName: "BuiltinProjectFieldSetting";
        };
        BuiltinProjectFieldSettingRecipe: {
            supertypes: "BuiltinProjectFieldSettingRecipe" | Supertypes<ObjectHierarchyModel, "AbstractProjectFieldSettingRecipe">;
            subtypes: "BuiltinProjectFieldSettingRecipe";
            concreteSubtypes: "BuiltinProjectFieldSettingRecipe";
            registryName: "BuiltinProjectFieldSettingRecipe";
        };
        BuiltinPropertyRollup: {
            supertypes: "BuiltinPropertyRollup" | Supertypes<ObjectHierarchyModel, "AbstractRollup">;
            subtypes: "BuiltinPropertyRollup";
            concreteSubtypes: "BuiltinPropertyRollup";
            registryName: "BuiltinPropertyRollup";
        };
        BuiltinPropertyRollupPortfolioFieldSetting: {
            supertypes: "BuiltinPropertyRollupPortfolioFieldSetting" | Supertypes<ObjectHierarchyModel, "AbstractPortfolioFieldSetting"> | Supertypes<ObjectHierarchyModel, "AbstractFieldSetting">;
            subtypes: "BuiltinPropertyRollupPortfolioFieldSetting";
            concreteSubtypes: "BuiltinPropertyRollupPortfolioFieldSetting";
            registryName: "BuiltinPropertyRollupPortfolioFieldSetting";
        };
        BulkAddCustomPropertyToProjectsInPortfolioRemoteJobStatus: {
            supertypes: "BulkAddCustomPropertyToProjectsInPortfolioRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "BulkAddCustomPropertyToProjectsInPortfolioRemoteJobStatus";
            concreteSubtypes: "BulkAddCustomPropertyToProjectsInPortfolioRemoteJobStatus";
            registryName: "BulkAddCustomPropertyToProjectsInPortfolioRemoteJobStatus";
        };
        BulkAddFollowersRemoteJobStatus: {
            supertypes: "BulkAddFollowersRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "BulkAddFollowersRemoteJobStatus";
            concreteSubtypes: "BulkAddFollowersRemoteJobStatus";
            registryName: "BulkAddFollowersRemoteJobStatus";
        };
        BulkAutomationRecord: {
            supertypes: "BulkAutomationRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "BulkAutomationRecord";
            concreteSubtypes: "BulkAutomationRecord";
            registryName: "BulkAutomationRecord";
        };
        BulkMultiActionRemoteJobStatus: {
            supertypes: "BulkMultiActionRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "BulkMultiActionRemoteJobStatus";
            concreteSubtypes: "BulkMultiActionRemoteJobStatus";
            registryName: "BulkMultiActionRemoteJobStatus";
        };
        Widget: {
            supertypes: "Widget" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "Widget" | Subtypes<"Chart"> | Subtypes<"DashboardDataForProject"> | Subtypes<"DashboardDocument"> | Subtypes<"DashboardEmbed"> | Subtypes<"GoalWidget">;
            concreteSubtypes: ConcreteSubtypes<"Chart"> | ConcreteSubtypes<"DashboardDataForProject"> | ConcreteSubtypes<"DashboardDocument"> | ConcreteSubtypes<"DashboardEmbed"> | ConcreteSubtypes<"GoalWidget">;
            registryName: "Widget";
        };
        Chart: {
            supertypes: "Chart" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable"> | Supertypes<ObjectHierarchyModel, "Widget">;
            subtypes: "Chart";
            concreteSubtypes: "Chart";
            registryName: "Chart";
        };
        ChartEmbed: {
            supertypes: "ChartEmbed" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ChartEmbed";
            concreteSubtypes: "ChartEmbed";
            registryName: "ChartEmbed";
        };
        ChartRecipe: {
            supertypes: "ChartRecipe" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ChartRecipe";
            concreteSubtypes: "ChartRecipe";
            registryName: "ChartRecipe";
        };
        TChartEmbeddable: {
            supertypes: "TChartEmbeddable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TChartEmbeddable" | Subtypes<"ChartSnapshot">;
            concreteSubtypes: ConcreteSubtypes<"ChartSnapshot">;
            registryName: "TChartEmbeddable";
        };
        ChartSnapshot: {
            supertypes: "ChartSnapshot" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TChartEmbeddable">;
            subtypes: "ChartSnapshot";
            concreteSubtypes: "ChartSnapshot";
            registryName: "ChartSnapshot";
        };
        ChunkEmbedding: {
            supertypes: "ChunkEmbedding" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ChunkEmbedding";
            concreteSubtypes: "ChunkEmbedding";
            registryName: "ChunkEmbedding";
        };
        ChunkyString: {
            supertypes: "ChunkyString" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ChunkyString";
            concreteSubtypes: "ChunkyString";
            registryName: "ChunkyString";
        };
        CleanupNotificationThreadRemoteJobStatus: {
            supertypes: "CleanupNotificationThreadRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "CleanupNotificationThreadRemoteJobStatus";
            concreteSubtypes: "CleanupNotificationThreadRemoteJobStatus";
            registryName: "CleanupNotificationThreadRemoteJobStatus";
        };
        ClearCustomPropertyDateAutomationAction: {
            supertypes: "ClearCustomPropertyDateAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "ClearCustomPropertyDateAutomationAction";
            concreteSubtypes: "ClearCustomPropertyDateAutomationAction";
            registryName: "ClearCustomPropertyDateAutomationAction";
        };
        ClearCustomPropertyMultiEnumAutomationAction: {
            supertypes: "ClearCustomPropertyMultiEnumAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForEnumProto">;
            subtypes: "ClearCustomPropertyMultiEnumAutomationAction";
            concreteSubtypes: "ClearCustomPropertyMultiEnumAutomationAction";
            registryName: "ClearCustomPropertyMultiEnumAutomationAction";
        };
        ClearCustomPropertyNumberAutomationAction: {
            supertypes: "ClearCustomPropertyNumberAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "ClearCustomPropertyNumberAutomationAction";
            concreteSubtypes: "ClearCustomPropertyNumberAutomationAction";
            registryName: "ClearCustomPropertyNumberAutomationAction";
        };
        ClearCustomPropertyPeopleAutomationAction: {
            supertypes: "ClearCustomPropertyPeopleAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "ClearCustomPropertyPeopleAutomationAction";
            concreteSubtypes: "ClearCustomPropertyPeopleAutomationAction";
            registryName: "ClearCustomPropertyPeopleAutomationAction";
        };
        ClearCustomPropertyTextAutomationAction: {
            supertypes: "ClearCustomPropertyTextAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "ClearCustomPropertyTextAutomationAction";
            concreteSubtypes: "ClearCustomPropertyTextAutomationAction";
            registryName: "ClearCustomPropertyTextAutomationAction";
        };
        ClearItemOwnerAutomationAction: {
            supertypes: "ClearItemOwnerAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "ClearItemOwnerAutomationAction";
            concreteSubtypes: "ClearItemOwnerAutomationAction";
            registryName: "ClearItemOwnerAutomationAction";
        };
        ClonedObjectRecord: {
            supertypes: "ClonedObjectRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ClonedObjectRecord";
            concreteSubtypes: "ClonedObjectRecord";
            registryName: "ClonedObjectRecord";
        };
        CloningMigrationRecord: {
            supertypes: "CloningMigrationRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "CloningMigrationRecord";
            concreteSubtypes: "CloningMigrationRecord";
            registryName: "CloningMigrationRecord";
        };
        Column: {
            supertypes: "Column" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TAutomationTriggerBase">;
            subtypes: "Column" | Subtypes<"UserTaskListColumn">;
            concreteSubtypes: "Column" | ConcreteSubtypes<"UserTaskListColumn">;
            registryName: "Column";
        };
        ReportablePropertyChangeEvent: {
            supertypes: "ReportablePropertyChangeEvent" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ReportablePropertyChangeEvent" | Subtypes<"ColumnChangeEvent"> | Subtypes<"CompletionChangeEvent"> | Subtypes<"EnumValueChangeEvent">;
            concreteSubtypes: ConcreteSubtypes<"ColumnChangeEvent"> | ConcreteSubtypes<"CompletionChangeEvent"> | ConcreteSubtypes<"EnumValueChangeEvent">;
            registryName: "ReportablePropertyChangeEvent";
        };
        ColumnChangeEvent: {
            supertypes: "ColumnChangeEvent" | Supertypes<ObjectHierarchyModel, "ReportablePropertyChangeEvent">;
            subtypes: "ColumnChangeEvent";
            concreteSubtypes: "ColumnChangeEvent";
            registryName: "ColumnChangeEvent";
        };
        ColumnJoinTaskRecipe: {
            supertypes: "ColumnJoinTaskRecipe" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ColumnJoinTaskRecipe";
            concreteSubtypes: "ColumnJoinTaskRecipe";
            registryName: "ColumnJoinTaskRecipe";
        };
        ColumnMigrationRecord: {
            supertypes: "ColumnMigrationRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ColumnMigrationRecord";
            concreteSubtypes: "ColumnMigrationRecord";
            registryName: "ColumnMigrationRecord";
        };
        ColumnRecipe: {
            supertypes: "ColumnRecipe" | Supertypes<ObjectHierarchyModel, "AbstractRecipe"> | Supertypes<ObjectHierarchyModel, "Dirtyable"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable">;
            subtypes: "ColumnRecipe";
            concreteSubtypes: "ColumnRecipe";
            registryName: "ColumnRecipe";
        };
        ColumnRecipeJoinTaskRecipe: {
            supertypes: "ColumnRecipeJoinTaskRecipe" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ColumnRecipeJoinTaskRecipe";
            concreteSubtypes: "ColumnRecipeJoinTaskRecipe";
            registryName: "ColumnRecipeJoinTaskRecipe";
        };
        ColumnTask: {
            supertypes: "ColumnTask" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TAutomationTriggerBase">;
            subtypes: "ColumnTask" | Subtypes<"UserTaskListColumnTask">;
            concreteSubtypes: "ColumnTask" | ConcreteSubtypes<"UserTaskListColumnTask">;
            registryName: "ColumnTask";
        };
        ColumnTaskDraft: {
            supertypes: "ColumnTaskDraft" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ColumnTaskDraft";
            concreteSubtypes: "ColumnTaskDraft";
            registryName: "ColumnTaskDraft";
        };
        ColumnTaskExistsAutomationCondition: {
            supertypes: "ColumnTaskExistsAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition">;
            subtypes: "ColumnTaskExistsAutomationCondition";
            concreteSubtypes: "ColumnTaskExistsAutomationCondition";
            registryName: "ColumnTaskExistsAutomationCondition";
        };
        ColumnTaskExistsAutomationConditionJoinColumnLike: {
            supertypes: "ColumnTaskExistsAutomationConditionJoinColumnLike" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ColumnTaskExistsAutomationConditionJoinColumnLike";
            concreteSubtypes: "ColumnTaskExistsAutomationConditionJoinColumnLike";
            registryName: "ColumnTaskExistsAutomationConditionJoinColumnLike";
        };
        ColumnTaskSetAutomationTrigger: {
            supertypes: "ColumnTaskSetAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "ColumnTaskSetAutomationTrigger";
            concreteSubtypes: "ColumnTaskSetAutomationTrigger";
            registryName: "ColumnTaskSetAutomationTrigger";
        };
        CombinationalAutomationCondition: {
            supertypes: "CombinationalAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition">;
            subtypes: "CombinationalAutomationCondition";
            concreteSubtypes: "CombinationalAutomationCondition";
            registryName: "CombinationalAutomationCondition";
        };
        RichTextable: {
            supertypes: "RichTextable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "RichTextable" | Subtypes<"TextEditable"> | Subtypes<"DeprecatedTextable"> | Subtypes<"LlmRefusalStory"> | Subtypes<"LlmThought"> | Subtypes<"TaskDescriptionChangedStory">;
            concreteSubtypes: ConcreteSubtypes<"TextEditable"> | ConcreteSubtypes<"DeprecatedTextable"> | ConcreteSubtypes<"LlmRefusalStory"> | ConcreteSubtypes<"LlmThought"> | ConcreteSubtypes<"TaskDescriptionChangedStory">;
            registryName: "RichTextable";
        };
        TextEditable: {
            supertypes: "TextEditable" | Supertypes<ObjectHierarchyModel, "AttachmentTargetable"> | Supertypes<ObjectHierarchyModel, "RichTextable">;
            subtypes: "TextEditable" | Subtypes<"CommentData"> | Subtypes<"CommentDraft"> | Subtypes<"CommentStory"> | Subtypes<"Conversation"> | Subtypes<"ConversationDraft"> | Subtypes<"CustomPropertyTextValue"> | Subtypes<"DashboardDocument"> | Subtypes<"Document"> | Subtypes<"FormSubmissionCommunicationStory"> | Subtypes<"KnowledgeEntry"> | Subtypes<"LlmAgentMessageDraft"> | Subtypes<"ReportTextBlock"> | Subtypes<"TStatusUpdate"> | Subtypes<"Task"> | Subtypes<"TaskDraft">;
            concreteSubtypes: ConcreteSubtypes<"CommentData"> | ConcreteSubtypes<"CommentDraft"> | ConcreteSubtypes<"CommentStory"> | ConcreteSubtypes<"Conversation"> | ConcreteSubtypes<"ConversationDraft"> | ConcreteSubtypes<"CustomPropertyTextValue"> | ConcreteSubtypes<"DashboardDocument"> | ConcreteSubtypes<"Document"> | ConcreteSubtypes<"FormSubmissionCommunicationStory"> | ConcreteSubtypes<"KnowledgeEntry"> | ConcreteSubtypes<"LlmAgentMessageDraft"> | ConcreteSubtypes<"ReportTextBlock"> | ConcreteSubtypes<"TStatusUpdate"> | ConcreteSubtypes<"Task"> | ConcreteSubtypes<"TaskDraft">;
            registryName: "TextEditable";
        };
        CommentData: {
            supertypes: "CommentData" | Supertypes<ObjectHierarchyModel, "TextEditable"> | Supertypes<ObjectHierarchyModel, "TReactable">;
            subtypes: "CommentData";
            concreteSubtypes: "CommentData";
            registryName: "CommentData";
        };
        DeprecatedTextable: {
            supertypes: "DeprecatedTextable" | Supertypes<ObjectHierarchyModel, "RichTextable">;
            subtypes: "DeprecatedTextable" | Subtypes<"CommentDraft"> | Subtypes<"CommentStory"> | Subtypes<"Conversation"> | Subtypes<"ConversationDraft"> | Subtypes<"CustomPropertyTextValue"> | Subtypes<"Task">;
            concreteSubtypes: ConcreteSubtypes<"CommentDraft"> | ConcreteSubtypes<"CommentStory"> | ConcreteSubtypes<"Conversation"> | ConcreteSubtypes<"ConversationDraft"> | ConcreteSubtypes<"CustomPropertyTextValue"> | ConcreteSubtypes<"Task">;
            registryName: "DeprecatedTextable";
        };
        CommentDraft: {
            supertypes: "CommentDraft" | Supertypes<ObjectHierarchyModel, "AsanaStateObject"> | Supertypes<ObjectHierarchyModel, "TextEditable"> | Supertypes<ObjectHierarchyModel, "DeprecatedTextable">;
            subtypes: "CommentDraft" | Subtypes<"ProjectUpdateDraft">;
            concreteSubtypes: "CommentDraft" | ConcreteSubtypes<"ProjectUpdateDraft">;
            registryName: "CommentDraft";
        };
        CommentEnvelope: {
            supertypes: "CommentEnvelope" | Supertypes<ObjectHierarchyModel, "THasCreator"> | Supertypes<ObjectHierarchyModel, "TCommentable">;
            subtypes: "CommentEnvelope";
            concreteSubtypes: "CommentEnvelope";
            registryName: "CommentEnvelope";
        };
        CommentHeartedStory: {
            supertypes: "CommentHeartedStory" | Supertypes<ObjectHierarchyModel, "StoryHeartedStory">;
            subtypes: "CommentHeartedStory";
            concreteSubtypes: "CommentHeartedStory";
            registryName: "CommentHeartedStory";
        };
        DomainUserPrivateAbstractLink: {
            supertypes: "DomainUserPrivateAbstractLink" | Supertypes<ObjectHierarchyModel, "UnguessableLink">;
            subtypes: "DomainUserPrivateAbstractLink" | Subtypes<"DomainUserAbstractAmpEmailLink"> | Subtypes<"DomainUserChangeNotificationCategorySettingLink"> | Subtypes<"DomainUserFollowItemLink"> | Subtypes<"DomainUserPrivateAdvancedSearchQuerySpreadsheetExportLink"> | Subtypes<"DomainUserPrivateCalendarLink"> | Subtypes<"DomainUserPrivatePortfolioSpreadsheetExportLink"> | Subtypes<"DomainUserPrivateProjectSpreadsheetExportLink"> | Subtypes<"DomainUserUnfollowItemLink">;
            concreteSubtypes: ConcreteSubtypes<"DomainUserAbstractAmpEmailLink"> | ConcreteSubtypes<"DomainUserChangeNotificationCategorySettingLink"> | ConcreteSubtypes<"DomainUserFollowItemLink"> | ConcreteSubtypes<"DomainUserPrivateAdvancedSearchQuerySpreadsheetExportLink"> | ConcreteSubtypes<"DomainUserPrivateCalendarLink"> | ConcreteSubtypes<"DomainUserPrivatePortfolioSpreadsheetExportLink"> | ConcreteSubtypes<"DomainUserPrivateProjectSpreadsheetExportLink"> | ConcreteSubtypes<"DomainUserUnfollowItemLink">;
            registryName: "DomainUserPrivateAbstractLink";
        };
        DomainUserAbstractAmpEmailLink: {
            supertypes: "DomainUserAbstractAmpEmailLink" | Supertypes<ObjectHierarchyModel, "DomainUserPrivateAbstractLink">;
            subtypes: "DomainUserAbstractAmpEmailLink" | Subtypes<"CommentOnObjectEmailLink"> | Subtypes<"CompleteObjectEmailLink"> | Subtypes<"DomainUserActionsOnObjectAmpEmailLink"> | Subtypes<"LikeObjectAmpEmailLink"> | Subtypes<"LoadObjectAmpEmailLink"> | Subtypes<"SetDueDateOfObjectEmailLink">;
            concreteSubtypes: ConcreteSubtypes<"CommentOnObjectEmailLink"> | ConcreteSubtypes<"CompleteObjectEmailLink"> | ConcreteSubtypes<"DomainUserActionsOnObjectAmpEmailLink"> | ConcreteSubtypes<"LikeObjectAmpEmailLink"> | ConcreteSubtypes<"LoadObjectAmpEmailLink"> | ConcreteSubtypes<"SetDueDateOfObjectEmailLink">;
            registryName: "DomainUserAbstractAmpEmailLink";
        };
        CommentOnObjectEmailLink: {
            supertypes: "CommentOnObjectEmailLink" | Supertypes<ObjectHierarchyModel, "DomainUserAbstractAmpEmailLink">;
            subtypes: "CommentOnObjectEmailLink";
            concreteSubtypes: "CommentOnObjectEmailLink";
            registryName: "CommentOnObjectEmailLink";
        };
        CommentStory: {
            supertypes: "CommentStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory"> | Supertypes<ObjectHierarchyModel, "TextEditable"> | Supertypes<ObjectHierarchyModel, "DeprecatedTextable"> | Supertypes<ObjectHierarchyModel, "TAutomationTriggerBase">;
            subtypes: "CommentStory" | Subtypes<"ConversationCreatedStory"> | Subtypes<"ProjectUpdateStory">;
            concreteSubtypes: "CommentStory" | ConcreteSubtypes<"ConversationCreatedStory"> | ConcreteSubtypes<"ProjectUpdateStory">;
            registryName: "Comment";
        };
        CommentStoryAddedAutomationTrigger: {
            supertypes: "CommentStoryAddedAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "CommentStoryAddedAutomationTrigger";
            concreteSubtypes: "CommentStoryAddedAutomationTrigger";
            registryName: "CommentStoryAddedAutomationTrigger";
        };
        CompleteItemAutomationAction: {
            supertypes: "CompleteItemAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "CompleteItemAutomationAction";
            concreteSubtypes: "CompleteItemAutomationAction";
            registryName: "CompleteItemAutomationAction";
        };
        CompleteObjectEmailLink: {
            supertypes: "CompleteObjectEmailLink" | Supertypes<ObjectHierarchyModel, "DomainUserAbstractAmpEmailLink">;
            subtypes: "CompleteObjectEmailLink";
            concreteSubtypes: "CompleteObjectEmailLink";
            registryName: "CompleteObjectEmailLink";
        };
        CompleteTaskAutomationAction: {
            supertypes: "CompleteTaskAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "CompleteTaskAutomationAction";
            concreteSubtypes: "CompleteTaskAutomationAction";
            registryName: "CompleteTaskAutomationAction";
        };
        CompletedTaskSearchQuery: {
            supertypes: "CompletedTaskSearchQuery" | Supertypes<ObjectHierarchyModel, "PredefinedSearchQuery">;
            subtypes: "CompletedTaskSearchQuery";
            concreteSubtypes: "CompletedTaskSearchQuery";
            registryName: "CompletedTaskSearchQuery";
        };
        CompletionChangeEvent: {
            supertypes: "CompletionChangeEvent" | Supertypes<ObjectHierarchyModel, "ReportablePropertyChangeEvent">;
            subtypes: "CompletionChangeEvent";
            concreteSubtypes: "CompletionChangeEvent";
            registryName: "CompletionChangeEvent";
        };
        CompletionHeartedStory: {
            supertypes: "CompletionHeartedStory" | Supertypes<ObjectHierarchyModel, "StoryHeartedStory">;
            subtypes: "CompletionHeartedStory";
            concreteSubtypes: "CompletionHeartedStory";
            registryName: "CompletionHeartedStory";
        };
        ConditionEvaluatedStory: {
            supertypes: "ConditionEvaluatedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "ConditionEvaluatedStory";
            concreteSubtypes: "ConditionEvaluatedStory";
            registryName: "ConditionEvaluatedStory";
        };
        TDivisionAllocation: {
            supertypes: "TDivisionAllocation" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TDivisionAllocation" | Subtypes<"ConsumptionAllocation">;
            concreteSubtypes: ConcreteSubtypes<"ConsumptionAllocation">;
            registryName: "TDivisionAllocation";
        };
        ConsumptionAllocation: {
            supertypes: "ConsumptionAllocation" | Supertypes<ObjectHierarchyModel, "TDivisionAllocation">;
            subtypes: "ConsumptionAllocation";
            concreteSubtypes: "ConsumptionAllocation";
            registryName: "ConsumptionAllocation";
        };
        ConsumptionAllocationTrigger: {
            supertypes: "ConsumptionAllocationTrigger" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ConsumptionAllocationTrigger";
            concreteSubtypes: "ConsumptionAllocationTrigger";
            registryName: "ConsumptionAllocationTrigger";
        };
        ConsumptionAllotment: {
            supertypes: "ConsumptionAllotment" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ConsumptionAllotment";
            concreteSubtypes: "ConsumptionAllotment";
            registryName: "ConsumptionAllotment";
        };
        Contact: {
            supertypes: "Contact" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "Contact";
            concreteSubtypes: "Contact";
            registryName: "Contact";
        };
        SystemTrashable: {
            supertypes: "SystemTrashable" | Supertypes<ObjectHierarchyModel, "AsanaStateObject">;
            subtypes: "SystemTrashable" | Subtypes<"Conversation"> | Subtypes<"Pot"> | Subtypes<"RecordItem"> | Subtypes<"Task">;
            concreteSubtypes: ConcreteSubtypes<"Conversation"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"RecordItem"> | ConcreteSubtypes<"Task">;
            registryName: "SystemTrashable";
        };
        Recoverable: {
            supertypes: "Recoverable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "Recoverable" | Subtypes<"Conversation"> | Subtypes<"Note"> | Subtypes<"Pot"> | Subtypes<"RecordItem"> | Subtypes<"Task">;
            concreteSubtypes: ConcreteSubtypes<"Conversation"> | ConcreteSubtypes<"Note"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"RecordItem"> | ConcreteSubtypes<"Task">;
            registryName: "Recoverable";
        };
        TEmailThreadable: {
            supertypes: "TEmailThreadable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TEmailThreadable" | Subtypes<"Conversation"> | Subtypes<"Task">;
            concreteSubtypes: ConcreteSubtypes<"Conversation"> | ConcreteSubtypes<"Task">;
            registryName: "TEmailThreadable";
        };
        Conversation: {
            supertypes: "Conversation" | Supertypes<ObjectHierarchyModel, "AsanaStateObject"> | Supertypes<ObjectHierarchyModel, "Heartable"> | Supertypes<ObjectHierarchyModel, "SystemTrashable"> | Supertypes<ObjectHierarchyModel, "TextEditable"> | Supertypes<ObjectHierarchyModel, "DeprecatedTextable"> | Supertypes<ObjectHierarchyModel, "Recoverable"> | Supertypes<ObjectHierarchyModel, "TAutomationTriggerBase"> | Supertypes<ObjectHierarchyModel, "TReactable"> | Supertypes<ObjectHierarchyModel, "TEmailThreadable">;
            subtypes: "Conversation" | Subtypes<"StatusUpdateConversation">;
            concreteSubtypes: "Conversation" | ConcreteSubtypes<"StatusUpdateConversation">;
            registryName: "Conversation";
        };
        ConversationAddedStory: {
            supertypes: "ConversationAddedStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "ConversationAddedStory";
            concreteSubtypes: "ConversationAddedStory";
            registryName: "ConversationAddedStory";
        };
        ConversationCreatedStory: {
            supertypes: "ConversationCreatedStory" | Supertypes<ObjectHierarchyModel, "CommentStory">;
            subtypes: "ConversationCreatedStory";
            concreteSubtypes: "ConversationCreatedStory";
            registryName: "ConversationCreatedStory";
        };
        ConversationDraft: {
            supertypes: "ConversationDraft" | Supertypes<ObjectHierarchyModel, "AsanaStateObject"> | Supertypes<ObjectHierarchyModel, "TextEditable"> | Supertypes<ObjectHierarchyModel, "DeprecatedTextable">;
            subtypes: "ConversationDraft";
            concreteSubtypes: "ConversationDraft";
            registryName: "ConversationDraft";
        };
        ItemHeartedStory: {
            supertypes: "ItemHeartedStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "ItemHeartedStory" | Subtypes<"ConversationHeartedStory"> | Subtypes<"GoalHeartedStory"> | Subtypes<"TaskHeartedStory">;
            concreteSubtypes: "ItemHeartedStory" | ConcreteSubtypes<"ConversationHeartedStory"> | ConcreteSubtypes<"GoalHeartedStory"> | ConcreteSubtypes<"TaskHeartedStory">;
            registryName: "ItemHeartedStory";
        };
        ConversationHeartedStory: {
            supertypes: "ConversationHeartedStory" | Supertypes<ObjectHierarchyModel, "ItemHeartedStory">;
            subtypes: "ConversationHeartedStory";
            concreteSubtypes: "ConversationHeartedStory";
            registryName: "ConversationHeartedStory";
        };
        ConvertEnumToReferenceCustomFieldRemoteJobStatus: {
            supertypes: "ConvertEnumToReferenceCustomFieldRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "ConvertEnumToReferenceCustomFieldRemoteJobStatus";
            concreteSubtypes: "ConvertEnumToReferenceCustomFieldRemoteJobStatus";
            registryName: "ConvertEnumToReferenceCustomFieldRemoteJobStatus";
        };
        ConvertPortfolioToTemplateRemoteJobStatus: {
            supertypes: "ConvertPortfolioToTemplateRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "ConvertPortfolioToTemplateRemoteJobStatus";
            concreteSubtypes: "ConvertPortfolioToTemplateRemoteJobStatus";
            registryName: "ConvertPortfolioToTemplateRemoteJobStatus";
        };
        ConvertPotComment: {
            supertypes: "ConvertPotComment" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "ConvertPotComment";
            concreteSubtypes: "ConvertPotComment";
            registryName: "ConvertPotComment";
        };
        ConvertProjectToTemplateRemoteJobStatus: {
            supertypes: "ConvertProjectToTemplateRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "ConvertProjectToTemplateRemoteJobStatus";
            concreteSubtypes: "ConvertProjectToTemplateRemoteJobStatus";
            registryName: "ConvertProjectToTemplateRemoteJobStatus";
        };
        ConvertTaskToProjectAutomationAction: {
            supertypes: "ConvertTaskToProjectAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "ConvertTaskToProjectAutomationAction";
            concreteSubtypes: "ConvertTaskToProjectAutomationAction";
            registryName: "ConvertTaskToProjectAutomationAction";
        };
        ConvertTaskToProjectRemoteJobStatus: {
            supertypes: "ConvertTaskToProjectRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "ConvertTaskToProjectRemoteJobStatus";
            concreteSubtypes: "ConvertTaskToProjectRemoteJobStatus";
            registryName: "ConvertTaskToProjectRemoteJobStatus";
        };
        ConvertTaskToTemplateRemoteJobStatus: {
            supertypes: "ConvertTaskToTemplateRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "ConvertTaskToTemplateRemoteJobStatus";
            concreteSubtypes: "ConvertTaskToTemplateRemoteJobStatus";
            registryName: "ConvertTaskToTemplateRemoteJobStatus";
        };
        ConvertTaskViaProjectTemplateAutomationAction: {
            supertypes: "ConvertTaskViaProjectTemplateAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "ConvertTaskViaProjectTemplateAutomationAction";
            concreteSubtypes: "ConvertTaskViaProjectTemplateAutomationAction";
            registryName: "ConvertTaskViaProjectTemplateAutomationAction";
        };
        ConvertedRecipeRecord: {
            supertypes: "ConvertedRecipeRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ConvertedRecipeRecord";
            concreteSubtypes: "ConvertedRecipeRecord";
            registryName: "ConvertedRecipeRecord";
        };
        CostCenter: {
            supertypes: "CostCenter" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "CostCenter";
            concreteSubtypes: "CostCenter";
            registryName: "CostCenter";
        };
        CreateStatusReminderAutomationAction: {
            supertypes: "CreateStatusReminderAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "CreateStatusReminderAutomationAction";
            concreteSubtypes: "CreateStatusReminderAutomationAction";
            registryName: "CreateStatusReminderAutomationAction";
        };
        CreateTaskAndSyncAutomationAction: {
            supertypes: "CreateTaskAndSyncAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "CreateTaskAndSyncAutomationAction";
            concreteSubtypes: "CreateTaskAndSyncAutomationAction";
            registryName: "CreateTaskAndSyncAutomationAction";
        };
        CreateTaskAndSyncMapping: {
            supertypes: "CreateTaskAndSyncMapping" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "CreateTaskAndSyncMapping";
            concreteSubtypes: "CreateTaskAndSyncMapping";
            registryName: "CreateTaskAndSyncMapping";
        };
        CreateTaskAutomationAction: {
            supertypes: "CreateTaskAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "CreateTaskAutomationAction";
            concreteSubtypes: "CreateTaskAutomationAction";
            registryName: "CreateTaskAutomationAction";
        };
        CreatedAsAnnotationStory: {
            supertypes: "CreatedAsAnnotationStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "CreatedAsAnnotationStory";
            concreteSubtypes: "CreatedAsAnnotationStory";
            registryName: "CreatedAsAnnotationStory";
        };
        CueState: {
            supertypes: "CueState" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "CueState";
            concreteSubtypes: "CueState";
            registryName: "CueState";
        };
        TCuratedContentEditable: {
            supertypes: "TCuratedContentEditable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TCuratedContentEditable" | Subtypes<"CuratedContent"> | Subtypes<"ResourceHubContent">;
            concreteSubtypes: ConcreteSubtypes<"CuratedContent"> | ConcreteSubtypes<"ResourceHubContent">;
            registryName: "TCuratedContentEditable";
        };
        CuratedContent: {
            supertypes: "CuratedContent" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TCuratedContentEditable">;
            subtypes: "CuratedContent";
            concreteSubtypes: "CuratedContent";
            registryName: "CuratedContent";
        };
        CuratedContentSection: {
            supertypes: "CuratedContentSection" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "CuratedContentSection";
            concreteSubtypes: "CuratedContentSection";
            registryName: "CuratedContentSection";
        };
        CustomAnnouncement: {
            supertypes: "CustomAnnouncement" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "CustomAnnouncement";
            concreteSubtypes: "CustomAnnouncement";
            registryName: "CustomAnnouncement";
        };
        CustomBranding: {
            supertypes: "CustomBranding" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "CustomBranding";
            concreteSubtypes: "CustomBranding";
            registryName: "CustomDomainBranding";
        };
        CustomDomainOnboardingFlow: {
            supertypes: "CustomDomainOnboardingFlow" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "CustomDomainOnboardingFlow";
            concreteSubtypes: "CustomDomainOnboardingFlow";
            registryName: "CustomDomainOnboardingFlow";
        };
        CustomFieldDirectObject: {
            supertypes: "CustomFieldDirectObject" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TCanHaveCustomFieldSettings">;
            subtypes: "CustomFieldDirectObject" | Subtypes<"TGoal"> | Subtypes<"TStatusUpdate">;
            concreteSubtypes: ConcreteSubtypes<"TGoal"> | ConcreteSubtypes<"TStatusUpdate">;
            registryName: "CustomFieldDirectObject";
        };
        CustomPropertyFieldSetting: {
            supertypes: "CustomPropertyFieldSetting" | Supertypes<ObjectHierarchyModel, "AbstractFieldSetting">;
            subtypes: "CustomPropertyFieldSetting" | Subtypes<"TCustomFieldDirectSetting"> | Subtypes<"TCustomFieldCollectionSetting">;
            concreteSubtypes: ConcreteSubtypes<"TCustomFieldDirectSetting"> | ConcreteSubtypes<"TCustomFieldCollectionSetting">;
            registryName: "CustomPropertyFieldSetting";
        };
        TCustomFieldDirectSetting: {
            supertypes: "TCustomFieldDirectSetting" | Supertypes<ObjectHierarchyModel, "CustomPropertyFieldSetting">;
            subtypes: "TCustomFieldDirectSetting" | Subtypes<"CustomFieldGoalSetting"> | Subtypes<"CustomFieldStatusUpdateDirectSetting">;
            concreteSubtypes: ConcreteSubtypes<"CustomFieldGoalSetting"> | ConcreteSubtypes<"CustomFieldStatusUpdateDirectSetting">;
            registryName: "TCustomFieldDirectSetting";
        };
        CustomFieldGoalSetting: {
            supertypes: "CustomFieldGoalSetting" | Supertypes<ObjectHierarchyModel, "TCustomFieldDirectSetting">;
            subtypes: "CustomFieldGoalSetting";
            concreteSubtypes: "CustomFieldGoalSetting";
            registryName: "CustomFieldDirectSetting";
        };
        CustomFieldReferenceAutomationAction: {
            supertypes: "CustomFieldReferenceAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "CustomFieldReferenceAutomationAction";
            concreteSubtypes: "CustomFieldReferenceAutomationAction";
            registryName: "CustomFieldReferenceAutomationAction";
        };
        CustomFieldReferenceAutomationCondition: {
            supertypes: "CustomFieldReferenceAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "CustomFieldReferenceAutomationCondition";
            concreteSubtypes: "CustomFieldReferenceAutomationCondition";
            registryName: "CustomFieldReferenceAutomationCondition";
        };
        CustomFieldReferenceAutomationTrigger: {
            supertypes: "CustomFieldReferenceAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "CustomFieldReferenceAutomationTrigger";
            concreteSubtypes: "CustomFieldReferenceAutomationTrigger";
            registryName: "CustomFieldReferenceAutomationTrigger";
        };
        CustomFieldStatusUpdateDirectSetting: {
            supertypes: "CustomFieldStatusUpdateDirectSetting" | Supertypes<ObjectHierarchyModel, "TCustomFieldDirectSetting">;
            subtypes: "CustomFieldStatusUpdateDirectSetting";
            concreteSubtypes: "CustomFieldStatusUpdateDirectSetting";
            registryName: "CustomFieldStatusUpdateDirectSetting";
        };
        TCustomFieldCollectionSetting: {
            supertypes: "TCustomFieldCollectionSetting" | Supertypes<ObjectHierarchyModel, "CustomPropertyFieldSetting">;
            subtypes: "TCustomFieldCollectionSetting" | Subtypes<"CustomFieldTypeOrTeamSetting"> | Subtypes<"CustomPropertyPortfolioSetting"> | Subtypes<"CustomPropertyProjectSetting"> | Subtypes<"CustomPropertyProjectSettingRecipe">;
            concreteSubtypes: ConcreteSubtypes<"CustomFieldTypeOrTeamSetting"> | ConcreteSubtypes<"CustomPropertyPortfolioSetting"> | ConcreteSubtypes<"CustomPropertyProjectSetting"> | ConcreteSubtypes<"CustomPropertyProjectSettingRecipe">;
            registryName: "TCustomFieldCollectionSetting";
        };
        CustomFieldTypeOrTeamSetting: {
            supertypes: "CustomFieldTypeOrTeamSetting" | Supertypes<ObjectHierarchyModel, "TCustomFieldCollectionSetting">;
            subtypes: "CustomFieldTypeOrTeamSetting";
            concreteSubtypes: "CustomFieldTypeOrTeamSetting";
            registryName: "CustomFieldSetting";
        };
        CustomIcon: {
            supertypes: "CustomIcon" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "CustomIcon";
            concreteSubtypes: "CustomIcon";
            registryName: "CustomIcon";
        };
        CustomObjectType: {
            supertypes: "CustomObjectType" | Supertypes<ObjectHierarchyModel, "AbstractCustomType">;
            subtypes: "CustomObjectType";
            concreteSubtypes: "CustomObjectType";
            registryName: "CustomObjectType";
        };
        CustomObjectTypeContainerSetting: {
            supertypes: "CustomObjectTypeContainerSetting" | Supertypes<ObjectHierarchyModel, "AbstractRecipe"> | Supertypes<ObjectHierarchyModel, "Dirtyable">;
            subtypes: "CustomObjectTypeContainerSetting";
            concreteSubtypes: "CustomObjectTypeContainerSetting";
            registryName: "CustomObjectTypeContainerSetting";
        };
        CustomObjectTypeMembership: {
            supertypes: "CustomObjectTypeMembership" | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "CustomObjectTypeMembership";
            concreteSubtypes: "CustomObjectTypeMembership";
            registryName: "CustomObjectTypeMembership";
        };
        CustomOnboardingFlowDefaultTeamConfig: {
            supertypes: "CustomOnboardingFlowDefaultTeamConfig" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "CustomOnboardingFlowDefaultTeamConfig";
            concreteSubtypes: "CustomOnboardingFlowDefaultTeamConfig";
            registryName: "CustomOnboardingFlowDefaultTeamConfig";
        };
        CustomOnboardingFlowOnboardingProjectConfig: {
            supertypes: "CustomOnboardingFlowOnboardingProjectConfig" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "CustomOnboardingFlowOnboardingProjectConfig";
            concreteSubtypes: "CustomOnboardingFlowOnboardingProjectConfig";
            registryName: "CustomOnboardingFlowOnboardingProjectConfig";
        };
        CustomOnboardingFlowWelcomeMessage: {
            supertypes: "CustomOnboardingFlowWelcomeMessage" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "CustomOnboardingFlowWelcomeMessage";
            concreteSubtypes: "CustomOnboardingFlowWelcomeMessage";
            registryName: "CustomOnboardingFlowWelcomeMessage";
        };
        CustomPropertyAbstractFormField: {
            supertypes: "CustomPropertyAbstractFormField" | Supertypes<ObjectHierarchyModel, "AbstractFormField">;
            subtypes: "CustomPropertyAbstractFormField" | Subtypes<"CustomPropertyEnumFormField"> | Subtypes<"CustomPropertyNumberFormField"> | Subtypes<"CustomPropertyTextFormField">;
            concreteSubtypes: ConcreteSubtypes<"CustomPropertyEnumFormField"> | ConcreteSubtypes<"CustomPropertyNumberFormField"> | ConcreteSubtypes<"CustomPropertyTextFormField">;
            registryName: "CustomPropertyAbstractFormField";
        };
        CustomPropertyAbstractProto: {
            supertypes: "CustomPropertyAbstractProto" | Supertypes<ObjectHierarchyModel, "Shareable"> | Supertypes<ObjectHierarchyModel, "AppliableProcess"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable"> | Supertypes<ObjectHierarchyModel, "TAutomationMembershipTarget">;
            subtypes: "CustomPropertyAbstractProto" | Subtypes<"CustomPropertyDateProto"> | Subtypes<"CustomPropertyEnumProto"> | Subtypes<"CustomPropertyMultiEnumProto"> | Subtypes<"CustomPropertyNumberProto"> | Subtypes<"CustomPropertyPeopleProto"> | Subtypes<"CustomPropertyReferenceProto"> | Subtypes<"CustomPropertyTextProto">;
            concreteSubtypes: ConcreteSubtypes<"CustomPropertyDateProto"> | ConcreteSubtypes<"CustomPropertyEnumProto"> | ConcreteSubtypes<"CustomPropertyMultiEnumProto"> | ConcreteSubtypes<"CustomPropertyNumberProto"> | ConcreteSubtypes<"CustomPropertyPeopleProto"> | ConcreteSubtypes<"CustomPropertyReferenceProto"> | ConcreteSubtypes<"CustomPropertyTextProto">;
            registryName: "CustomPropertyAbstractProto";
        };
        CustomPropertyAbstractValue: {
            supertypes: "CustomPropertyAbstractValue" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TAutomationTriggerBase">;
            subtypes: "CustomPropertyAbstractValue" | Subtypes<"CustomPropertyDynamicValue"> | Subtypes<"CustomPropertyDateValue"> | Subtypes<"CustomPropertyEnumValue"> | Subtypes<"CustomPropertyMultiEnumValue"> | Subtypes<"CustomPropertyNumberValue"> | Subtypes<"CustomPropertyPeopleValue"> | Subtypes<"CustomPropertyReferenceValue"> | Subtypes<"CustomPropertyTextValue">;
            concreteSubtypes: ConcreteSubtypes<"CustomPropertyDynamicValue"> | ConcreteSubtypes<"CustomPropertyDateValue"> | ConcreteSubtypes<"CustomPropertyEnumValue"> | ConcreteSubtypes<"CustomPropertyMultiEnumValue"> | ConcreteSubtypes<"CustomPropertyNumberValue"> | ConcreteSubtypes<"CustomPropertyPeopleValue"> | ConcreteSubtypes<"CustomPropertyReferenceValue"> | ConcreteSubtypes<"CustomPropertyTextValue">;
            registryName: "CustomPropertyAbstractValue";
        };
        CustomPropertyAbstractValueChangedStory: {
            supertypes: "CustomPropertyAbstractValueChangedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "CustomPropertyAbstractValueChangedStory" | Subtypes<"CustomPropertyDateValueChangedStory"> | Subtypes<"CustomPropertyEnumValueChangedStory"> | Subtypes<"CustomPropertyMultiEnumValueChangedStory"> | Subtypes<"CustomPropertyNumberValueChangedStory"> | Subtypes<"CustomPropertyPeopleValueChangedStory"> | Subtypes<"CustomPropertyReferenceValueChangedStory"> | Subtypes<"CustomPropertyTextValueChangedStory">;
            concreteSubtypes: ConcreteSubtypes<"CustomPropertyDateValueChangedStory"> | ConcreteSubtypes<"CustomPropertyEnumValueChangedStory"> | ConcreteSubtypes<"CustomPropertyMultiEnumValueChangedStory"> | ConcreteSubtypes<"CustomPropertyNumberValueChangedStory"> | ConcreteSubtypes<"CustomPropertyPeopleValueChangedStory"> | ConcreteSubtypes<"CustomPropertyReferenceValueChangedStory"> | ConcreteSubtypes<"CustomPropertyTextValueChangedStory">;
            registryName: "TaskCustomPropertyAbstractChangedStory";
        };
        CustomPropertyDateAutomationCondition: {
            supertypes: "CustomPropertyDateAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "CustomPropertyDateAutomationCondition";
            concreteSubtypes: "CustomPropertyDateAutomationCondition";
            registryName: "CustomPropertyDateAutomationCondition";
        };
        CustomPropertyDateChangedAutomationTrigger: {
            supertypes: "CustomPropertyDateChangedAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "CustomPropertyDateChangedAutomationTrigger";
            concreteSubtypes: "CustomPropertyDateChangedAutomationTrigger";
            registryName: "CustomPropertyDateChangedAutomationTrigger";
        };
        CustomPropertyDynamicValue: {
            supertypes: "CustomPropertyDynamicValue" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractValue">;
            subtypes: "CustomPropertyDynamicValue" | Subtypes<"CustomPropertyDateDynamicValue"> | Subtypes<"CustomPropertyEnumDynamicValue"> | Subtypes<"CustomPropertyMultiEnumDynamicValue"> | Subtypes<"CustomPropertyNumberDynamicValue"> | Subtypes<"CustomPropertyPeopleDynamicValue"> | Subtypes<"CustomPropertyReferenceDynamicValue"> | Subtypes<"CustomPropertyTextDynamicValue">;
            concreteSubtypes: ConcreteSubtypes<"CustomPropertyDateDynamicValue"> | ConcreteSubtypes<"CustomPropertyEnumDynamicValue"> | ConcreteSubtypes<"CustomPropertyMultiEnumDynamicValue"> | ConcreteSubtypes<"CustomPropertyNumberDynamicValue"> | ConcreteSubtypes<"CustomPropertyPeopleDynamicValue"> | ConcreteSubtypes<"CustomPropertyReferenceDynamicValue"> | ConcreteSubtypes<"CustomPropertyTextDynamicValue">;
            registryName: "CustomPropertyDynamicValue";
        };
        CustomPropertyDateDynamicValue: {
            supertypes: "CustomPropertyDateDynamicValue" | Supertypes<ObjectHierarchyModel, "CustomPropertyDynamicValue">;
            subtypes: "CustomPropertyDateDynamicValue";
            concreteSubtypes: "CustomPropertyDateDynamicValue";
            registryName: "CustomPropertyDateDynamicValue";
        };
        CustomPropertyDateProto: {
            supertypes: "CustomPropertyDateProto" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractProto">;
            subtypes: "CustomPropertyDateProto";
            concreteSubtypes: "CustomPropertyDateProto";
            registryName: "CustomPropertyDateProto";
        };
        CustomPropertyDateValue: {
            supertypes: "CustomPropertyDateValue" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractValue">;
            subtypes: "CustomPropertyDateValue";
            concreteSubtypes: "CustomPropertyDateValue";
            registryName: "CustomPropertyDateValue";
        };
        CustomPropertyDateValueChangedStory: {
            supertypes: "CustomPropertyDateValueChangedStory" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractValueChangedStory">;
            subtypes: "CustomPropertyDateValueChangedStory";
            concreteSubtypes: "CustomPropertyDateValueChangedStory";
            registryName: "CustomPropertyDateValueChangedStory";
        };
        TCustomPropertyEnumAutomationCondition: {
            supertypes: "TCustomPropertyEnumAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForEnumProto">;
            subtypes: "TCustomPropertyEnumAutomationCondition" | Subtypes<"CustomPropertyEnumAutomationCondition"> | Subtypes<"CustomStatusAutomationCondition">;
            concreteSubtypes: ConcreteSubtypes<"CustomPropertyEnumAutomationCondition"> | ConcreteSubtypes<"CustomStatusAutomationCondition">;
            registryName: "TCustomPropertyEnumAutomationCondition";
        };
        CustomPropertyEnumAutomationCondition: {
            supertypes: "CustomPropertyEnumAutomationCondition" | Supertypes<ObjectHierarchyModel, "TCustomPropertyEnumAutomationCondition">;
            subtypes: "CustomPropertyEnumAutomationCondition";
            concreteSubtypes: "CustomPropertyEnumAutomationCondition";
            registryName: "CustomPropertyEnumAutomationCondition";
        };
        CustomPropertyEnumDynamicValue: {
            supertypes: "CustomPropertyEnumDynamicValue" | Supertypes<ObjectHierarchyModel, "CustomPropertyDynamicValue">;
            subtypes: "CustomPropertyEnumDynamicValue";
            concreteSubtypes: "CustomPropertyEnumDynamicValue";
            registryName: "CustomPropertyEnumDynamicValue";
        };
        CustomPropertyEnumFormField: {
            supertypes: "CustomPropertyEnumFormField" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractFormField">;
            subtypes: "CustomPropertyEnumFormField";
            concreteSubtypes: "CustomPropertyEnumFormField";
            registryName: "CustomPropertyEnumFormField";
        };
        CustomPropertyEnumFormFieldBranch: {
            supertypes: "CustomPropertyEnumFormFieldBranch" | Supertypes<ObjectHierarchyModel, "AbstractFormFieldBranch">;
            subtypes: "CustomPropertyEnumFormFieldBranch";
            concreteSubtypes: "CustomPropertyEnumFormFieldBranch";
            registryName: "CustomPropertyEnumFormFieldBranch";
        };
        TCustomPropertyEnumOptionOrDynamicValue: {
            supertypes: "TCustomPropertyEnumOptionOrDynamicValue" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TCustomPropertyEnumOptionOrDynamicValue" | Subtypes<"CustomPropertyEnumOption"> | Subtypes<"DynamicValue">;
            concreteSubtypes: ConcreteSubtypes<"CustomPropertyEnumOption"> | ConcreteSubtypes<"DynamicValue">;
            registryName: "TCustomPropertyEnumOptionOrDynamicValue";
        };
        CustomPropertyEnumOption: {
            supertypes: "CustomPropertyEnumOption" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TCustomPropertyEnumOptionOrDynamicValue"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable"> | Supertypes<ObjectHierarchyModel, "WorkloadGroupable">;
            subtypes: "CustomPropertyEnumOption";
            concreteSubtypes: "CustomPropertyEnumOption";
            registryName: "CustomPropertyEnumOption";
        };
        CustomPropertyEnumOptionRecipe: {
            supertypes: "CustomPropertyEnumOptionRecipe" | Supertypes<ObjectHierarchyModel, "AbstractRecipe"> | Supertypes<ObjectHierarchyModel, "Dirtyable"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable">;
            subtypes: "CustomPropertyEnumOptionRecipe";
            concreteSubtypes: "CustomPropertyEnumOptionRecipe";
            registryName: "CustomPropertyEnumOptionRecipe";
        };
        CustomPropertyEnumProto: {
            supertypes: "CustomPropertyEnumProto" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractProto">;
            subtypes: "CustomPropertyEnumProto";
            concreteSubtypes: "CustomPropertyEnumProto";
            registryName: "CustomPropertyEnumProto";
        };
        TCustomPropertyEnumSetAutomationTrigger: {
            supertypes: "TCustomPropertyEnumSetAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForEnumProto">;
            subtypes: "TCustomPropertyEnumSetAutomationTrigger" | Subtypes<"CustomPropertyEnumSetAutomationTrigger"> | Subtypes<"CustomStatusSetAutomationTrigger">;
            concreteSubtypes: ConcreteSubtypes<"CustomPropertyEnumSetAutomationTrigger"> | ConcreteSubtypes<"CustomStatusSetAutomationTrigger">;
            registryName: "TCustomPropertyEnumSetAutomationTrigger";
        };
        CustomPropertyEnumSetAutomationTrigger: {
            supertypes: "CustomPropertyEnumSetAutomationTrigger" | Supertypes<ObjectHierarchyModel, "TCustomPropertyEnumSetAutomationTrigger">;
            subtypes: "CustomPropertyEnumSetAutomationTrigger";
            concreteSubtypes: "CustomPropertyEnumSetAutomationTrigger";
            registryName: "CustomPropertyEnumSetAutomationTrigger";
        };
        CustomPropertyEnumValue: {
            supertypes: "CustomPropertyEnumValue" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractValue">;
            subtypes: "CustomPropertyEnumValue";
            concreteSubtypes: "CustomPropertyEnumValue";
            registryName: "CustomPropertyEnumValue";
        };
        CustomPropertyEnumValueChangedStory: {
            supertypes: "CustomPropertyEnumValueChangedStory" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractValueChangedStory">;
            subtypes: "CustomPropertyEnumValueChangedStory";
            concreteSubtypes: "CustomPropertyEnumValueChangedStory";
            registryName: "TaskCustomPropertyEnumChangedStory";
        };
        CustomPropertyMultiEnumClearAutomationCondition: {
            supertypes: "CustomPropertyMultiEnumClearAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "CustomPropertyMultiEnumClearAutomationCondition";
            concreteSubtypes: "CustomPropertyMultiEnumClearAutomationCondition";
            registryName: "CustomPropertyMultiEnumClearAutomationCondition";
        };
        CustomPropertyMultiEnumClearedAutomationTrigger: {
            supertypes: "CustomPropertyMultiEnumClearedAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "CustomPropertyMultiEnumClearedAutomationTrigger";
            concreteSubtypes: "CustomPropertyMultiEnumClearedAutomationTrigger";
            registryName: "CustomPropertyMultiEnumClearedAutomationTrigger";
        };
        CustomPropertyMultiEnumDynamicValue: {
            supertypes: "CustomPropertyMultiEnumDynamicValue" | Supertypes<ObjectHierarchyModel, "CustomPropertyDynamicValue">;
            subtypes: "CustomPropertyMultiEnumDynamicValue";
            concreteSubtypes: "CustomPropertyMultiEnumDynamicValue";
            registryName: "CustomPropertyMultiEnumDynamicValue";
        };
        CustomPropertyMultiEnumProto: {
            supertypes: "CustomPropertyMultiEnumProto" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractProto">;
            subtypes: "CustomPropertyMultiEnumProto";
            concreteSubtypes: "CustomPropertyMultiEnumProto";
            registryName: "CustomPropertyMultiEnumProto";
        };
        CustomPropertyMultiEnumSetAutomationCondition: {
            supertypes: "CustomPropertyMultiEnumSetAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "CustomPropertyMultiEnumSetAutomationCondition";
            concreteSubtypes: "CustomPropertyMultiEnumSetAutomationCondition";
            registryName: "CustomPropertyMultiEnumSetAutomationCondition";
        };
        CustomPropertyMultiEnumSetAutomationTrigger: {
            supertypes: "CustomPropertyMultiEnumSetAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "CustomPropertyMultiEnumSetAutomationTrigger";
            concreteSubtypes: "CustomPropertyMultiEnumSetAutomationTrigger";
            registryName: "CustomPropertyMultiEnumSetAutomationTrigger";
        };
        CustomPropertyMultiEnumValue: {
            supertypes: "CustomPropertyMultiEnumValue" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractValue">;
            subtypes: "CustomPropertyMultiEnumValue";
            concreteSubtypes: "CustomPropertyMultiEnumValue";
            registryName: "CustomPropertyMultiEnumValue";
        };
        CustomPropertyMultiEnumValueChangedStory: {
            supertypes: "CustomPropertyMultiEnumValueChangedStory" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractValueChangedStory">;
            subtypes: "CustomPropertyMultiEnumValueChangedStory";
            concreteSubtypes: "CustomPropertyMultiEnumValueChangedStory";
            registryName: "CustomPropertyMultiEnumValueChangedStory";
        };
        CustomPropertyNumberChangedAutomationTrigger: {
            supertypes: "CustomPropertyNumberChangedAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "CustomPropertyNumberChangedAutomationTrigger";
            concreteSubtypes: "CustomPropertyNumberChangedAutomationTrigger";
            registryName: "CustomPropertyNumberChangedAutomationTrigger";
        };
        CustomPropertyNumberDynamicValue: {
            supertypes: "CustomPropertyNumberDynamicValue" | Supertypes<ObjectHierarchyModel, "CustomPropertyDynamicValue">;
            subtypes: "CustomPropertyNumberDynamicValue";
            concreteSubtypes: "CustomPropertyNumberDynamicValue";
            registryName: "CustomPropertyNumberDynamicValue";
        };
        CustomPropertyNumberFormField: {
            supertypes: "CustomPropertyNumberFormField" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractFormField">;
            subtypes: "CustomPropertyNumberFormField";
            concreteSubtypes: "CustomPropertyNumberFormField";
            registryName: "CustomPropertyNumberFormField";
        };
        CustomPropertyNumberProto: {
            supertypes: "CustomPropertyNumberProto" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractProto">;
            subtypes: "CustomPropertyNumberProto";
            concreteSubtypes: "CustomPropertyNumberProto";
            registryName: "CustomPropertyNumberProto";
        };
        CustomPropertyNumberValue: {
            supertypes: "CustomPropertyNumberValue" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractValue">;
            subtypes: "CustomPropertyNumberValue";
            concreteSubtypes: "CustomPropertyNumberValue";
            registryName: "CustomPropertyNumberValue";
        };
        CustomPropertyNumberValueChangedStory: {
            supertypes: "CustomPropertyNumberValueChangedStory" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractValueChangedStory">;
            subtypes: "CustomPropertyNumberValueChangedStory";
            concreteSubtypes: "CustomPropertyNumberValueChangedStory";
            registryName: "TaskCustomPropertyNumberChangedStory";
        };
        CustomPropertyPeopleClearAutomationCondition: {
            supertypes: "CustomPropertyPeopleClearAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "CustomPropertyPeopleClearAutomationCondition";
            concreteSubtypes: "CustomPropertyPeopleClearAutomationCondition";
            registryName: "CustomPropertyPeopleClearAutomationCondition";
        };
        CustomPropertyPeopleClearedAutomationTrigger: {
            supertypes: "CustomPropertyPeopleClearedAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "CustomPropertyPeopleClearedAutomationTrigger";
            concreteSubtypes: "CustomPropertyPeopleClearedAutomationTrigger";
            registryName: "CustomPropertyPeopleClearedAutomationTrigger";
        };
        CustomPropertyPeopleDynamicValue: {
            supertypes: "CustomPropertyPeopleDynamicValue" | Supertypes<ObjectHierarchyModel, "CustomPropertyDynamicValue">;
            subtypes: "CustomPropertyPeopleDynamicValue";
            concreteSubtypes: "CustomPropertyPeopleDynamicValue";
            registryName: "CustomPropertyPeopleDynamicValue";
        };
        CustomPropertyPeopleProto: {
            supertypes: "CustomPropertyPeopleProto" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractProto">;
            subtypes: "CustomPropertyPeopleProto";
            concreteSubtypes: "CustomPropertyPeopleProto";
            registryName: "CustomPropertyPeopleProto";
        };
        CustomPropertyPeopleSetAutomationCondition: {
            supertypes: "CustomPropertyPeopleSetAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "CustomPropertyPeopleSetAutomationCondition";
            concreteSubtypes: "CustomPropertyPeopleSetAutomationCondition";
            registryName: "CustomPropertyPeopleSetAutomationCondition";
        };
        CustomPropertyPeopleSetAutomationTrigger: {
            supertypes: "CustomPropertyPeopleSetAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "CustomPropertyPeopleSetAutomationTrigger";
            concreteSubtypes: "CustomPropertyPeopleSetAutomationTrigger";
            registryName: "CustomPropertyPeopleSetAutomationTrigger";
        };
        CustomPropertyPeopleValue: {
            supertypes: "CustomPropertyPeopleValue" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractValue">;
            subtypes: "CustomPropertyPeopleValue";
            concreteSubtypes: "CustomPropertyPeopleValue";
            registryName: "CustomPropertyPeopleValue";
        };
        CustomPropertyPeopleValueChangedStory: {
            supertypes: "CustomPropertyPeopleValueChangedStory" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractValueChangedStory">;
            subtypes: "CustomPropertyPeopleValueChangedStory";
            concreteSubtypes: "CustomPropertyPeopleValueChangedStory";
            registryName: "CustomPropertyPeopleValueChangedStory";
        };
        CustomPropertyPortfolioSetting: {
            supertypes: "CustomPropertyPortfolioSetting" | Supertypes<ObjectHierarchyModel, "AbstractPortfolioFieldSetting"> | Supertypes<ObjectHierarchyModel, "TCustomFieldCollectionSetting">;
            subtypes: "CustomPropertyPortfolioSetting";
            concreteSubtypes: "CustomPropertyPortfolioSetting";
            registryName: "CustomPropertyPortfolioSetting";
        };
        CustomPropertyProjectSetting: {
            supertypes: "CustomPropertyProjectSetting" | Supertypes<ObjectHierarchyModel, "AbstractProjectFieldSetting"> | Supertypes<ObjectHierarchyModel, "TCustomFieldCollectionSetting">;
            subtypes: "CustomPropertyProjectSetting";
            concreteSubtypes: "CustomPropertyProjectSetting";
            registryName: "CustomPropertyProjectSetting";
        };
        CustomPropertyProjectSettingRecipe: {
            supertypes: "CustomPropertyProjectSettingRecipe" | Supertypes<ObjectHierarchyModel, "AbstractProjectFieldSettingRecipe"> | Supertypes<ObjectHierarchyModel, "TCustomFieldCollectionSetting">;
            subtypes: "CustomPropertyProjectSettingRecipe";
            concreteSubtypes: "CustomPropertyProjectSettingRecipe";
            registryName: "CustomPropertyProjectSettingRecipe";
        };
        CustomPropertyProtoDuplicationRecord: {
            supertypes: "CustomPropertyProtoDuplicationRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "CustomPropertyProtoDuplicationRecord";
            concreteSubtypes: "CustomPropertyProtoDuplicationRecord";
            registryName: "CustomPropertyProtoDuplicationRecord";
        };
        CustomPropertyProtoMembership: {
            supertypes: "CustomPropertyProtoMembership" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "CustomPropertyProtoMembership";
            concreteSubtypes: "CustomPropertyProtoMembership";
            registryName: "CustomPropertyProtoMembership";
        };
        CustomPropertyProtoRecipe: {
            supertypes: "CustomPropertyProtoRecipe" | Supertypes<ObjectHierarchyModel, "AbstractRecipe"> | Supertypes<ObjectHierarchyModel, "Dirtyable"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable">;
            subtypes: "CustomPropertyProtoRecipe";
            concreteSubtypes: "CustomPropertyProtoRecipe";
            registryName: "CustomPropertyProtoRecipe";
        };
        CustomPropertyProtoSubmission: {
            supertypes: "CustomPropertyProtoSubmission" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "CustomPropertyProtoSubmission";
            concreteSubtypes: "CustomPropertyProtoSubmission";
            registryName: "CustomPropertyProtoSubmission";
        };
        CustomPropertyRecord: {
            supertypes: "CustomPropertyRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "CustomPropertyRecord";
            concreteSubtypes: "CustomPropertyRecord";
            registryName: "CustomProperty";
        };
        CustomPropertyReferenceDynamicValue: {
            supertypes: "CustomPropertyReferenceDynamicValue" | Supertypes<ObjectHierarchyModel, "CustomPropertyDynamicValue">;
            subtypes: "CustomPropertyReferenceDynamicValue";
            concreteSubtypes: "CustomPropertyReferenceDynamicValue";
            registryName: "CustomPropertyReferenceDynamicValue";
        };
        CustomPropertyReferenceItem: {
            supertypes: "CustomPropertyReferenceItem" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TAutomationTriggerBase">;
            subtypes: "CustomPropertyReferenceItem";
            concreteSubtypes: "CustomPropertyReferenceItem";
            registryName: "CustomPropertyReferenceItem";
        };
        CustomPropertyReferenceProto: {
            supertypes: "CustomPropertyReferenceProto" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractProto">;
            subtypes: "CustomPropertyReferenceProto";
            concreteSubtypes: "CustomPropertyReferenceProto";
            registryName: "CustomPropertyReferenceProto";
        };
        CustomPropertyReferenceValue: {
            supertypes: "CustomPropertyReferenceValue" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractValue">;
            subtypes: "CustomPropertyReferenceValue";
            concreteSubtypes: "CustomPropertyReferenceValue";
            registryName: "CustomPropertyReferenceValue";
        };
        CustomPropertyReferenceValueChangedStory: {
            supertypes: "CustomPropertyReferenceValueChangedStory" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractValueChangedStory">;
            subtypes: "CustomPropertyReferenceValueChangedStory";
            concreteSubtypes: "CustomPropertyReferenceValueChangedStory";
            registryName: "CustomPropertyReferenceValueChangedStory";
        };
        CustomPropertyRollup: {
            supertypes: "CustomPropertyRollup" | Supertypes<ObjectHierarchyModel, "AbstractRollup">;
            subtypes: "CustomPropertyRollup";
            concreteSubtypes: "CustomPropertyRollup";
            registryName: "CustomPropertyRollup";
        };
        CustomPropertyRollupPortfolioFieldSetting: {
            supertypes: "CustomPropertyRollupPortfolioFieldSetting" | Supertypes<ObjectHierarchyModel, "AbstractPortfolioFieldSetting"> | Supertypes<ObjectHierarchyModel, "AbstractFieldSetting">;
            subtypes: "CustomPropertyRollupPortfolioFieldSetting";
            concreteSubtypes: "CustomPropertyRollupPortfolioFieldSetting";
            registryName: "CustomPropertyRollupPortfolioFieldSetting";
        };
        CustomPropertyTextChangedAutomationTrigger: {
            supertypes: "CustomPropertyTextChangedAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "CustomPropertyTextChangedAutomationTrigger";
            concreteSubtypes: "CustomPropertyTextChangedAutomationTrigger";
            registryName: "CustomPropertyTextChangedAutomationTrigger";
        };
        CustomPropertyTextDynamicValue: {
            supertypes: "CustomPropertyTextDynamicValue" | Supertypes<ObjectHierarchyModel, "CustomPropertyDynamicValue">;
            subtypes: "CustomPropertyTextDynamicValue";
            concreteSubtypes: "CustomPropertyTextDynamicValue";
            registryName: "CustomPropertyTextDynamicValue";
        };
        CustomPropertyTextFormField: {
            supertypes: "CustomPropertyTextFormField" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractFormField">;
            subtypes: "CustomPropertyTextFormField";
            concreteSubtypes: "CustomPropertyTextFormField";
            registryName: "CustomPropertyTextFormField";
        };
        CustomPropertyTextProto: {
            supertypes: "CustomPropertyTextProto" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractProto">;
            subtypes: "CustomPropertyTextProto";
            concreteSubtypes: "CustomPropertyTextProto";
            registryName: "CustomPropertyTextProto";
        };
        CustomPropertyTextValue: {
            supertypes: "CustomPropertyTextValue" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractValue"> | Supertypes<ObjectHierarchyModel, "TextEditable"> | Supertypes<ObjectHierarchyModel, "DeprecatedTextable"> | Supertypes<ObjectHierarchyModel, "WorkloadGroupable">;
            subtypes: "CustomPropertyTextValue";
            concreteSubtypes: "CustomPropertyTextValue";
            registryName: "CustomPropertyTextValue";
        };
        CustomPropertyTextValueChangedStory: {
            supertypes: "CustomPropertyTextValueChangedStory" | Supertypes<ObjectHierarchyModel, "CustomPropertyAbstractValueChangedStory">;
            subtypes: "CustomPropertyTextValueChangedStory";
            concreteSubtypes: "CustomPropertyTextValueChangedStory";
            registryName: "TaskCustomPropertyTextChangedStory";
        };
        TWorkSchedulable: {
            supertypes: "TWorkSchedulable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TWorkSchedulable" | Subtypes<"CustomPropertyTimerEvent"> | Subtypes<"Pot"> | Subtypes<"ProjectRecipe">;
            concreteSubtypes: ConcreteSubtypes<"CustomPropertyTimerEvent"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"ProjectRecipe">;
            registryName: "TWorkSchedulable";
        };
        CustomPropertyTimerEvent: {
            supertypes: "CustomPropertyTimerEvent" | Supertypes<ObjectHierarchyModel, "AsanaStateObject"> | Supertypes<ObjectHierarchyModel, "TWorkSchedulable">;
            subtypes: "CustomPropertyTimerEvent";
            concreteSubtypes: "CustomPropertyTimerEvent";
            registryName: "CustomPropertyTimerEvent";
        };
        CustomPropertyTimerEventStory: {
            supertypes: "CustomPropertyTimerEventStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "CustomPropertyTimerEventStory";
            concreteSubtypes: "CustomPropertyTimerEventStory";
            registryName: "CustomPropertyTimerEventStory";
        };
        CustomRecordType: {
            supertypes: "CustomRecordType" | Supertypes<ObjectHierarchyModel, "AbstractCustomType"> | Supertypes<ObjectHierarchyModel, "AutomationContainer">;
            subtypes: "CustomRecordType";
            concreteSubtypes: "CustomRecordType";
            registryName: "CustomRecordType";
        };
        CustomStatusAutomationCondition: {
            supertypes: "CustomStatusAutomationCondition" | Supertypes<ObjectHierarchyModel, "TCustomPropertyEnumAutomationCondition">;
            subtypes: "CustomStatusAutomationCondition";
            concreteSubtypes: "CustomStatusAutomationCondition";
            registryName: "CustomStatusAutomationCondition";
        };
        CustomStatusSetAutomationTrigger: {
            supertypes: "CustomStatusSetAutomationTrigger" | Supertypes<ObjectHierarchyModel, "TCustomPropertyEnumSetAutomationTrigger">;
            subtypes: "CustomStatusSetAutomationTrigger";
            concreteSubtypes: "CustomStatusSetAutomationTrigger";
            registryName: "CustomStatusSetAutomationTrigger";
        };
        CustomerSuccessManagerRelationship: {
            supertypes: "CustomerSuccessManagerRelationship" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "CustomerSuccessManagerRelationship";
            concreteSubtypes: "CustomerSuccessManagerRelationship";
            registryName: "CustomerSuccessManagerRelationship";
        };
        CwmPrototypeCalendarSyncConfig: {
            supertypes: "CwmPrototypeCalendarSyncConfig" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "CwmPrototypeCalendarSyncConfig";
            concreteSubtypes: "CwmPrototypeCalendarSyncConfig";
            registryName: "CwmPrototypeCalendarSyncConfig";
        };
        DailySummaryStory: {
            supertypes: "DailySummaryStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "DailySummaryStory";
            concreteSubtypes: "DailySummaryStory";
            registryName: "DailySummaryStory";
        };
        Dashboard: {
            supertypes: "Dashboard" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "Dashboard" | Subtypes<"DomainDashboard"> | Subtypes<"PortfolioDashboard"> | Subtypes<"ProjectDashboard"> | Subtypes<"ProjectDashboardRecipe"> | Subtypes<"TeamDashboard">;
            concreteSubtypes: ConcreteSubtypes<"DomainDashboard"> | ConcreteSubtypes<"PortfolioDashboard"> | ConcreteSubtypes<"ProjectDashboard"> | ConcreteSubtypes<"ProjectDashboardRecipe"> | ConcreteSubtypes<"TeamDashboard">;
            registryName: "Dashboard";
        };
        DashboardDataForProject: {
            supertypes: "DashboardDataForProject" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "Widget">;
            subtypes: "DashboardDataForProject";
            concreteSubtypes: "DashboardDataForProject";
            registryName: "DashboardDataForProject";
        };
        DashboardDocument: {
            supertypes: "DashboardDocument" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TextEditable"> | Supertypes<ObjectHierarchyModel, "Widget">;
            subtypes: "DashboardDocument";
            concreteSubtypes: "DashboardDocument";
            registryName: "DashboardDocument";
        };
        DashboardEmbed: {
            supertypes: "DashboardEmbed" | Supertypes<ObjectHierarchyModel, "Widget">;
            subtypes: "DashboardEmbed";
            concreteSubtypes: "DashboardEmbed";
            registryName: "DashboardEmbed";
        };
        DashboardItem: {
            supertypes: "DashboardItem" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable">;
            subtypes: "DashboardItem";
            concreteSubtypes: "DashboardItem";
            registryName: "DashboardItem";
        };
        DashboardSettingsForDomainUser: {
            supertypes: "DashboardSettingsForDomainUser" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DashboardSettingsForDomainUser";
            concreteSubtypes: "DashboardSettingsForDomainUser";
            registryName: "DashboardSettingsForDomainUser";
        };
        TDataPolicy: {
            supertypes: "TDataPolicy" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TDataPolicy" | Subtypes<"DataPolicy">;
            concreteSubtypes: ConcreteSubtypes<"DataPolicy">;
            registryName: "TDataPolicy";
        };
        DataPolicy: {
            supertypes: "DataPolicy" | Supertypes<ObjectHierarchyModel, "TDataPolicy">;
            subtypes: "DataPolicy";
            concreteSubtypes: "DataPolicy";
            registryName: "DataPolicy";
        };
        DataPolicyAdministrativeSettings: {
            supertypes: "DataPolicyAdministrativeSettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DataPolicyAdministrativeSettings";
            concreteSubtypes: "DataPolicyAdministrativeSettings";
            registryName: "DataPolicyAdministrativeSettings";
        };
        DataPolicyRelationship: {
            supertypes: "DataPolicyRelationship" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DataPolicyRelationship";
            concreteSubtypes: "DataPolicyRelationship";
            registryName: "DataPolicyRelationship";
        };
        DataRetentionPolicyTrashingSettings: {
            supertypes: "DataRetentionPolicyTrashingSettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DataRetentionPolicyTrashingSettings";
            concreteSubtypes: "DataRetentionPolicyTrashingSettings";
            registryName: "DataRetentionPolicyTrashingSettings";
        };
        DedicatedCsmRelationship: {
            supertypes: "DedicatedCsmRelationship" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DedicatedCsmRelationship";
            concreteSubtypes: "DedicatedCsmRelationship";
            registryName: "DedicatedCsmRelationship";
        };
        TDefaultTaskTypeable: {
            supertypes: "TDefaultTaskTypeable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TDefaultTaskTypeable" | Subtypes<"DefaultTaskTypeRecipe"> | Subtypes<"Pot">;
            concreteSubtypes: ConcreteSubtypes<"DefaultTaskTypeRecipe"> | ConcreteSubtypes<"Pot">;
            registryName: "TDefaultTaskTypeable";
        };
        DefaultTaskTypeRecipe: {
            supertypes: "DefaultTaskTypeRecipe" | Supertypes<ObjectHierarchyModel, "AbstractRecipe"> | Supertypes<ObjectHierarchyModel, "TDefaultTaskTypeable"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable">;
            subtypes: "DefaultTaskTypeRecipe";
            concreteSubtypes: "DefaultTaskTypeRecipe";
            registryName: "DefaultTaskTypeRecipe";
        };
        DenormalizedPushSubscription: {
            supertypes: "DenormalizedPushSubscription" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DenormalizedPushSubscription" | Subtypes<"DenormalizedBrowserPushSubscription"> | Subtypes<"DenormalizedDesktopPushSubscription"> | Subtypes<"DenormalizedMobilePushSubscription">;
            concreteSubtypes: ConcreteSubtypes<"DenormalizedBrowserPushSubscription"> | ConcreteSubtypes<"DenormalizedDesktopPushSubscription"> | ConcreteSubtypes<"DenormalizedMobilePushSubscription">;
            registryName: "DenormalizedPushSubscription";
        };
        DenormalizedBrowserPushSubscription: {
            supertypes: "DenormalizedBrowserPushSubscription" | Supertypes<ObjectHierarchyModel, "DenormalizedPushSubscription">;
            subtypes: "DenormalizedBrowserPushSubscription";
            concreteSubtypes: "DenormalizedBrowserPushSubscription";
            registryName: "DenormalizedBrowserPushSubscription";
        };
        DenormalizedDesktopPushSubscription: {
            supertypes: "DenormalizedDesktopPushSubscription" | Supertypes<ObjectHierarchyModel, "DenormalizedPushSubscription">;
            subtypes: "DenormalizedDesktopPushSubscription";
            concreteSubtypes: "DenormalizedDesktopPushSubscription";
            registryName: "DenormalizedDesktopPushSubscription";
        };
        DenormalizedMobilePushSubscription: {
            supertypes: "DenormalizedMobilePushSubscription" | Supertypes<ObjectHierarchyModel, "DenormalizedPushSubscription">;
            subtypes: "DenormalizedMobilePushSubscription" | Subtypes<"DenormalizedMobileAndroidPushSubscription"> | Subtypes<"DenormalizedMobileIosPushSubscription">;
            concreteSubtypes: ConcreteSubtypes<"DenormalizedMobileAndroidPushSubscription"> | ConcreteSubtypes<"DenormalizedMobileIosPushSubscription">;
            registryName: "DenormalizedMobilePushSubscription";
        };
        DenormalizedMobileAndroidPushSubscription: {
            supertypes: "DenormalizedMobileAndroidPushSubscription" | Supertypes<ObjectHierarchyModel, "DenormalizedMobilePushSubscription">;
            subtypes: "DenormalizedMobileAndroidPushSubscription";
            concreteSubtypes: "DenormalizedMobileAndroidPushSubscription";
            registryName: "DenormalizedMobileAndroidPushSubscription";
        };
        DenormalizedMobileIosPushSubscription: {
            supertypes: "DenormalizedMobileIosPushSubscription" | Supertypes<ObjectHierarchyModel, "DenormalizedMobilePushSubscription">;
            subtypes: "DenormalizedMobileIosPushSubscription";
            concreteSubtypes: "DenormalizedMobileIosPushSubscription";
            registryName: "DenormalizedMobileIosPushSubscription";
        };
        DenormalizedVerifiedEmail: {
            supertypes: "DenormalizedVerifiedEmail" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DenormalizedVerifiedEmail";
            concreteSubtypes: "DenormalizedVerifiedEmail";
            registryName: "DenormalizedVerifiedEmail";
        };
        DesktopPushNotification: {
            supertypes: "DesktopPushNotification" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DesktopPushNotification";
            concreteSubtypes: "DesktopPushNotification";
            registryName: "DesktopPushNotification";
        };
        DesktopPushSubscription: {
            supertypes: "DesktopPushSubscription" | Supertypes<ObjectHierarchyModel, "PushSubscription">;
            subtypes: "DesktopPushSubscription";
            concreteSubtypes: "DesktopPushSubscription";
            registryName: "DesktopPushSubscription";
        };
        DirectSubscriptionBaseObject: {
            supertypes: "DirectSubscriptionBaseObject" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject">;
            subtypes: "DirectSubscriptionBaseObject" | Subtypes<"PaidSubscription"> | Subtypes<"TrialInfo">;
            concreteSubtypes: ConcreteSubtypes<"PaidSubscription"> | ConcreteSubtypes<"TrialInfo">;
            registryName: "DirectSubscriptionBaseObject";
        };
        Discussion: {
            supertypes: "Discussion" | Supertypes<ObjectHierarchyModel, "AsanaStateObject">;
            subtypes: "Discussion";
            concreteSubtypes: "Discussion";
            registryName: "Discussion";
        };
        DismissalState: {
            supertypes: "DismissalState" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DismissalState";
            concreteSubtypes: "DismissalState";
            registryName: "DismissalState";
        };
        DistributedJobRecord: {
            supertypes: "DistributedJobRecord" | Supertypes<ObjectHierarchyModel, "WorldObject">;
            subtypes: "DistributedJobRecord" | Subtypes<"MultiDbAllObjectsDistributedJobRecord">;
            concreteSubtypes: "DistributedJobRecord" | ConcreteSubtypes<"MultiDbAllObjectsDistributedJobRecord">;
            registryName: "DistributedJobRecord";
        };
        TAdministrativeScope: {
            supertypes: "TAdministrativeScope" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject">;
            subtypes: "TAdministrativeScope" | Subtypes<"Division"> | Subtypes<"Domain"> | Subtypes<"StubAdministrativeScope">;
            concreteSubtypes: ConcreteSubtypes<"Division"> | ConcreteSubtypes<"Domain"> | ConcreteSubtypes<"StubAdministrativeScope">;
            registryName: "TDataPolicyScopable";
        };
        TSharingDataPolicyAllowListable: {
            supertypes: "TSharingDataPolicyAllowListable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TSharingDataPolicyAllowListable" | Subtypes<"Division"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"Division"> | ConcreteSubtypes<"Team">;
            registryName: "TSharingDataPolicyAllowListable";
        };
        TAdminConsoleAdminableGroup: {
            supertypes: "TAdminConsoleAdminableGroup" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject">;
            subtypes: "TAdminConsoleAdminableGroup" | Subtypes<"Division"> | Subtypes<"Domain">;
            concreteSubtypes: ConcreteSubtypes<"Division"> | ConcreteSubtypes<"Domain">;
            registryName: "TAdminConsoleAdminableGroup";
        };
        Division: {
            supertypes: "Division" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "PartyLicenseContextObjectGroupable"> | Supertypes<ObjectHierarchyModel, "TAdministrativeScope"> | Supertypes<ObjectHierarchyModel, "TSharingDataPolicyAllowListable"> | Supertypes<ObjectHierarchyModel, "TAdminConsoleAdminableGroup">;
            subtypes: "Division";
            concreteSubtypes: "Division";
            registryName: "Division";
        };
        DivisionCountDenormalizations: {
            supertypes: "DivisionCountDenormalizations" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DivisionCountDenormalizations";
            concreteSubtypes: "DivisionCountDenormalizations";
            registryName: "DivisionCountDenormalizations";
        };
        DivisionInsights: {
            supertypes: "DivisionInsights" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DivisionInsights";
            concreteSubtypes: "DivisionInsights";
            registryName: "DivisionInsights";
        };
        DivisionInsightsUserOriented: {
            supertypes: "DivisionInsightsUserOriented" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DivisionInsightsUserOriented";
            concreteSubtypes: "DivisionInsightsUserOriented";
            registryName: "DivisionInsightsUserOriented";
        };
        DivisionMembersViews: {
            supertypes: "DivisionMembersViews" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "MultiViewable">;
            subtypes: "DivisionMembersViews";
            concreteSubtypes: "DivisionMembersViews";
            registryName: "DivisionMembersViews";
        };
        DivisionMembership: {
            supertypes: "DivisionMembership" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DivisionMembership";
            concreteSubtypes: "DivisionMembership";
            registryName: "DivisionMembership";
        };
        DivisionMembershipRole: {
            supertypes: "DivisionMembershipRole" | Supertypes<ObjectHierarchyModel, "AbstractMembershipRole">;
            subtypes: "DivisionMembershipRole";
            concreteSubtypes: "DivisionMembershipRole";
            registryName: "DivisionMembershipRole";
        };
        DivisionRelationship: {
            supertypes: "DivisionRelationship" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DivisionRelationship";
            concreteSubtypes: "DivisionRelationship";
            registryName: "DivisionRelationship";
        };
        DivisionTeam: {
            supertypes: "DivisionTeam" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DivisionTeam";
            concreteSubtypes: "DivisionTeam";
            registryName: "DivisionTeam";
        };
        Document: {
            supertypes: "Document" | Supertypes<ObjectHierarchyModel, "AsanaStateObject"> | Supertypes<ObjectHierarchyModel, "TextEditable">;
            subtypes: "Document" | Subtypes<"Note"> | Subtypes<"ProjectBrief">;
            concreteSubtypes: ConcreteSubtypes<"Note"> | ConcreteSubtypes<"ProjectBrief">;
            registryName: "Document";
        };
        StringPropertyChangedStory: {
            supertypes: "StringPropertyChangedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "StringPropertyChangedStory" | Subtypes<"DocumentRichTextChangedStory"> | Subtypes<"NoteTitleChangedStory"> | Subtypes<"RecordItemNameChangedStory">;
            concreteSubtypes: ConcreteSubtypes<"DocumentRichTextChangedStory"> | ConcreteSubtypes<"NoteTitleChangedStory"> | ConcreteSubtypes<"RecordItemNameChangedStory">;
            registryName: "StringPropertyChangedStory";
        };
        DocumentRichTextChangedStory: {
            supertypes: "DocumentRichTextChangedStory" | Supertypes<ObjectHierarchyModel, "StringPropertyChangedStory">;
            subtypes: "DocumentRichTextChangedStory";
            concreteSubtypes: "DocumentRichTextChangedStory";
            registryName: "DocumentRichTextChangedStory";
        };
        Party: {
            supertypes: "Party" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject">;
            subtypes: "Party" | Subtypes<"Domain"> | Subtypes<"DomainUser"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"Domain"> | ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"Team">;
            registryName: "Party";
        };
        Domain: {
            supertypes: "Domain" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "Party"> | Supertypes<ObjectHierarchyModel, "TScpResource"> | Supertypes<ObjectHierarchyModel, "ActionRequestable"> | Supertypes<ObjectHierarchyModel, "TAdministrativeScope"> | Supertypes<ObjectHierarchyModel, "TAdminConsoleAdminableGroup">;
            subtypes: "Domain";
            concreteSubtypes: "Domain";
            registryName: "Domain";
        };
        DomainActivity: {
            supertypes: "DomainActivity" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainActivity";
            concreteSubtypes: "DomainActivity";
            registryName: "DomainActivity";
        };
        DomainAdministrativeSettings: {
            supertypes: "DomainAdministrativeSettings" | Supertypes<ObjectHierarchyModel, "AdministrativeGroupSettings">;
            subtypes: "DomainAdministrativeSettings";
            concreteSubtypes: "DomainAdministrativeSettings";
            registryName: "DomainAdministrativeSettings";
        };
        DomainChannelSettings: {
            supertypes: "DomainChannelSettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainChannelSettings";
            concreteSubtypes: "DomainChannelSettings";
            registryName: "DomainChannelSettings";
        };
        DomainCountDenormalizations: {
            supertypes: "DomainCountDenormalizations" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainCountDenormalizations";
            concreteSubtypes: "DomainCountDenormalizations";
            registryName: "DomainCountDenormalizations";
        };
        TNameable: {
            supertypes: "TNameable" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TPageHeaderable">;
            subtypes: "TNameable" | Subtypes<"DomainDashboard"> | Subtypes<"DomainWorkload"> | Subtypes<"TReferenceable"> | Subtypes<"Goal"> | Subtypes<"Note"> | Subtypes<"Portfolio"> | Subtypes<"TPortfolioLike"> | Subtypes<"Pot"> | Subtypes<"RecordItem"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"DomainDashboard"> | ConcreteSubtypes<"DomainWorkload"> | ConcreteSubtypes<"TReferenceable"> | ConcreteSubtypes<"Goal"> | ConcreteSubtypes<"Note"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"TPortfolioLike"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"RecordItem"> | ConcreteSubtypes<"Team">;
            registryName: "TNameable";
        };
        TPlanObject: {
            supertypes: "TPlanObject" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TPlanObject" | Subtypes<"DomainDashboard"> | Subtypes<"DomainWorkload"> | Subtypes<"Goal">;
            concreteSubtypes: ConcreteSubtypes<"DomainDashboard"> | ConcreteSubtypes<"DomainWorkload"> | ConcreteSubtypes<"Goal">;
            registryName: "TPlanObject";
        };
        DomainDashboard: {
            supertypes: "DomainDashboard" | Supertypes<ObjectHierarchyModel, "Dashboard"> | Supertypes<ObjectHierarchyModel, "Shareable"> | Supertypes<ObjectHierarchyModel, "TFavoriteable"> | Supertypes<ObjectHierarchyModel, "TNameable"> | Supertypes<ObjectHierarchyModel, "TIconCustomizable"> | Supertypes<ObjectHierarchyModel, "TColorCustomizable"> | Supertypes<ObjectHierarchyModel, "TStoryParent"> | Supertypes<ObjectHierarchyModel, "TPlanObject">;
            subtypes: "DomainDashboard";
            concreteSubtypes: "DomainDashboard";
            registryName: "DomainDashboard";
        };
        DomainDashboardMembership: {
            supertypes: "DomainDashboardMembership" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "DomainDashboardMembership";
            concreteSubtypes: "DomainDashboardMembership";
            registryName: "DomainDashboardMembership";
        };
        DomainDashboardOwnerSetStory: {
            supertypes: "DomainDashboardOwnerSetStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "DomainDashboardOwnerSetStory";
            concreteSubtypes: "DomainDashboardOwnerSetStory";
            registryName: "DomainDashboardOwnerSetStory";
        };
        DomainDashboardShareStory: {
            supertypes: "DomainDashboardShareStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "DomainDashboardShareStory";
            concreteSubtypes: "DomainDashboardShareStory";
            registryName: "DomainDashboardShareStory";
        };
        DomainDeletionState: {
            supertypes: "DomainDeletionState" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainDeletionState";
            concreteSubtypes: "DomainDeletionState";
            registryName: "DomainDeletionState";
        };
        DomainEmailSuppression: {
            supertypes: "DomainEmailSuppression" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainEmailSuppression";
            concreteSubtypes: "DomainEmailSuppression";
            registryName: "DomainEmailSuppression";
        };
        DomainExportRequest: {
            supertypes: "DomainExportRequest" | Supertypes<ObjectHierarchyModel, "AbstractExportRequest">;
            subtypes: "DomainExportRequest";
            concreteSubtypes: "DomainExportRequest";
            registryName: "DomainExportRequest";
        };
        DomainExternalUserConfig: {
            supertypes: "DomainExternalUserConfig" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainExternalUserConfig";
            concreteSubtypes: "DomainExternalUserConfig";
            registryName: "DomainExternalUserConfig";
        };
        DomainFlagSetting: {
            supertypes: "DomainFlagSetting" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainFlagSetting";
            concreteSubtypes: "DomainFlagSetting";
            registryName: "DomainFlagSetting";
        };
        DomainHipaaAgreement: {
            supertypes: "DomainHipaaAgreement" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainHipaaAgreement";
            concreteSubtypes: "DomainHipaaAgreement";
            registryName: "DomainHipaaAgreement";
        };
        DomainInsights: {
            supertypes: "DomainInsights" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainInsights";
            concreteSubtypes: "DomainInsights";
            registryName: "DomainInsights";
        };
        DomainInvite: {
            supertypes: "DomainInvite" | Supertypes<ObjectHierarchyModel, "Registration">;
            subtypes: "DomainInvite";
            concreteSubtypes: "DomainInvite";
            registryName: "DomainInvite";
        };
        DomainInviteNotAcceptedYetStory: {
            supertypes: "DomainInviteNotAcceptedYetStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "DomainInviteNotAcceptedYetStory";
            concreteSubtypes: "DomainInviteNotAcceptedYetStory";
            registryName: "DomainInviteNotAcceptedYetStory";
        };
        DomainMigrationRecord: {
            supertypes: "DomainMigrationRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainMigrationRecord";
            concreteSubtypes: "DomainMigrationRecord";
            registryName: "DomainMigrationRecord";
        };
        DomainMission: {
            supertypes: "DomainMission" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TStoryParent">;
            subtypes: "DomainMission";
            concreteSubtypes: "DomainMission";
            registryName: "DomainMission";
        };
        DomainMissionStringPropertyChangedStory: {
            supertypes: "DomainMissionStringPropertyChangedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "DomainMissionStringPropertyChangedStory" | Subtypes<"DomainMissionDescriptionChangedStory"> | Subtypes<"DomainMissionTitleChangedStory">;
            concreteSubtypes: "DomainMissionStringPropertyChangedStory" | ConcreteSubtypes<"DomainMissionDescriptionChangedStory"> | ConcreteSubtypes<"DomainMissionTitleChangedStory">;
            registryName: "DomainMissionStringPropertyChangedStory";
        };
        DomainMissionDescriptionChangedStory: {
            supertypes: "DomainMissionDescriptionChangedStory" | Supertypes<ObjectHierarchyModel, "DomainMissionStringPropertyChangedStory">;
            subtypes: "DomainMissionDescriptionChangedStory";
            concreteSubtypes: "DomainMissionDescriptionChangedStory";
            registryName: "DomainMissionDescriptionChangedStory";
        };
        DomainMissionTitleChangedStory: {
            supertypes: "DomainMissionTitleChangedStory" | Supertypes<ObjectHierarchyModel, "DomainMissionStringPropertyChangedStory">;
            subtypes: "DomainMissionTitleChangedStory";
            concreteSubtypes: "DomainMissionTitleChangedStory";
            registryName: "DomainMissionTitleChangedStory";
        };
        DomainProjectScore: {
            supertypes: "DomainProjectScore" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainProjectScore";
            concreteSubtypes: "DomainProjectScore";
            registryName: "DomainProjectScore";
        };
        DomainQAppSettings: {
            supertypes: "DomainQAppSettings" | Supertypes<ObjectHierarchyModel, "AbstractDomainQAppSettings">;
            subtypes: "DomainQAppSettings";
            concreteSubtypes: "DomainQAppSettings";
            registryName: "DomainQAppSettings";
        };
        DomainSamlConfig: {
            supertypes: "DomainSamlConfig" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainSamlConfig";
            concreteSubtypes: "DomainSamlConfig";
            registryName: "DomainSamlConfig";
        };
        DomainSelfHostedQAppSettings: {
            supertypes: "DomainSelfHostedQAppSettings" | Supertypes<ObjectHierarchyModel, "AbstractDomainQAppSettings">;
            subtypes: "DomainSelfHostedQAppSettings";
            concreteSubtypes: "DomainSelfHostedQAppSettings";
            registryName: "DomainSelfHostedQAppSettings";
        };
        DomainSettingsTreatment: {
            supertypes: "DomainSettingsTreatment" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainSettingsTreatment";
            concreteSubtypes: "DomainSettingsTreatment";
            registryName: "DomainSettingsTreatment";
        };
        DomainState: {
            supertypes: "DomainState" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainState";
            concreteSubtypes: "DomainState";
            registryName: "DomainState";
        };
        DomainTeamScore: {
            supertypes: "DomainTeamScore" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainTeamScore";
            concreteSubtypes: "DomainTeamScore";
            registryName: "DomainTeamScore";
        };
        TDomainUserOrDynamicValue: {
            supertypes: "TDomainUserOrDynamicValue" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TDomainUserOrDynamicValue" | Subtypes<"DomainUser"> | Subtypes<"DynamicValue">;
            concreteSubtypes: ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"DynamicValue">;
            registryName: "TDomainUserOrDynamicValue";
        };
        TAdministrativeSubject: {
            supertypes: "TAdministrativeSubject" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TAdministrativeSubject" | Subtypes<"DomainUser">;
            concreteSubtypes: ConcreteSubtypes<"DomainUser">;
            registryName: "TAdministrativeSubject";
        };
        TSetupHelperTarget: {
            supertypes: "TSetupHelperTarget" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TSetupHelperTarget" | Subtypes<"DomainUser">;
            concreteSubtypes: ConcreteSubtypes<"DomainUser">;
            registryName: "TSetupHelperTarget";
        };
        TDataPolicyAudience: {
            supertypes: "TDataPolicyAudience" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TDataPolicyAudience" | Subtypes<"DomainUser"> | Subtypes<"TDataPolicyApplicable">;
            concreteSubtypes: ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"TDataPolicyApplicable">;
            registryName: "TDataPolicyAudience";
        };
        TLlmCreationRecommendationTarget: {
            supertypes: "TLlmCreationRecommendationTarget" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TLlmCreationRecommendationTarget" | Subtypes<"DomainUser">;
            concreteSubtypes: ConcreteSubtypes<"DomainUser">;
            registryName: "TLlmCreationRecommendationTarget";
        };
        DomainUser: {
            supertypes: "DomainUser" | Supertypes<ObjectHierarchyModel, "AsanaStateObject"> | Supertypes<ObjectHierarchyModel, "WorkloadGroupable"> | Supertypes<ObjectHierarchyModel, "TAllocationResource"> | Supertypes<ObjectHierarchyModel, "PartyLicenseAddedByGroupable"> | Supertypes<ObjectHierarchyModel, "Party"> | Supertypes<ObjectHierarchyModel, "TShareableMember"> | Supertypes<ObjectHierarchyModel, "TDomainUserOrDynamicValue"> | Supertypes<ObjectHierarchyModel, "TTaskCollaborator"> | Supertypes<ObjectHierarchyModel, "TTeamItem"> | Supertypes<ObjectHierarchyModel, "TFavoriteable"> | Supertypes<ObjectHierarchyModel, "TAssignee"> | Supertypes<ObjectHierarchyModel, "TUserLike"> | Supertypes<ObjectHierarchyModel, "TAutomationAssignable"> | Supertypes<ObjectHierarchyModel, "TBroadcastLeafRecipient"> | Supertypes<ObjectHierarchyModel, "TBroadcastSubscribingRecipient"> | Supertypes<ObjectHierarchyModel, "AiTeammateMemoryAssociable"> | Supertypes<ObjectHierarchyModel, "TCanHaveCustomFieldValues"> | Supertypes<ObjectHierarchyModel, "TAdministrativeSubject"> | Supertypes<ObjectHierarchyModel, "TSetupHelperTarget"> | Supertypes<ObjectHierarchyModel, "TDataPolicyAudience"> | Supertypes<ObjectHierarchyModel, "TLlmCreationRecommendationTarget"> | Supertypes<ObjectHierarchyModel, "TCreator"> | Supertypes<ObjectHierarchyModel, "TJoinTeamRequester">;
            subtypes: "DomainUser";
            concreteSubtypes: "DomainUser";
            registryName: "DomainUser";
        };
        DomainUserAbstractTemplateActivity: {
            supertypes: "DomainUserAbstractTemplateActivity" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserAbstractTemplateActivity" | Subtypes<"DomainUserAsanaCreatedTemplateActivity"> | Subtypes<"DomainUserProjectTemplateActivity"> | Subtypes<"DomainUserProjectTemplateConfigurationActivity"> | Subtypes<"DomainUserWorkflowKitConfigurationActivity">;
            concreteSubtypes: ConcreteSubtypes<"DomainUserAsanaCreatedTemplateActivity"> | ConcreteSubtypes<"DomainUserProjectTemplateActivity"> | ConcreteSubtypes<"DomainUserProjectTemplateConfigurationActivity"> | ConcreteSubtypes<"DomainUserWorkflowKitConfigurationActivity">;
            registryName: "DomainUserAbstractTemplateActivity";
        };
        DomainUserActionsOnObjectAmpEmailLink: {
            supertypes: "DomainUserActionsOnObjectAmpEmailLink" | Supertypes<ObjectHierarchyModel, "DomainUserAbstractAmpEmailLink">;
            subtypes: "DomainUserActionsOnObjectAmpEmailLink";
            concreteSubtypes: "DomainUserActionsOnObjectAmpEmailLink";
            registryName: "DomainUserActionsOnObjectAmpEmailLink";
        };
        DomainUserActivity: {
            supertypes: "DomainUserActivity" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserActivity";
            concreteSubtypes: "DomainUserActivity";
            registryName: "DomainUserActivity";
        };
        DomainUserAiTeammateMembership: {
            supertypes: "DomainUserAiTeammateMembership" | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "DomainUserAiTeammateMembership";
            concreteSubtypes: "DomainUserAiTeammateMembership";
            registryName: "DomainUserAiTeammateMembership";
        };
        DomainUserApiAppAllAiTeammatesAuthorization: {
            supertypes: "DomainUserApiAppAllAiTeammatesAuthorization" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserApiAppAllAiTeammatesAuthorization";
            concreteSubtypes: "DomainUserApiAppAllAiTeammatesAuthorization";
            registryName: "DomainUserApiAppAllAiTeammatesAuthorization";
        };
        DomainUserAppSettings: {
            supertypes: "DomainUserAppSettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserAppSettings" | Subtypes<"DomainUserGdriveAppSettings"> | Subtypes<"DomainUserGoogleCalendarAppSettings"> | Subtypes<"DomainUserMsTeamsAppSettings">;
            concreteSubtypes: ConcreteSubtypes<"DomainUserGdriveAppSettings"> | ConcreteSubtypes<"DomainUserGoogleCalendarAppSettings"> | ConcreteSubtypes<"DomainUserMsTeamsAppSettings">;
            registryName: "DomainUserAppSettings";
        };
        DomainUserAsanaCreatedTemplateActivity: {
            supertypes: "DomainUserAsanaCreatedTemplateActivity" | Supertypes<ObjectHierarchyModel, "DomainUserAbstractTemplateActivity">;
            subtypes: "DomainUserAsanaCreatedTemplateActivity";
            concreteSubtypes: "DomainUserAsanaCreatedTemplateActivity";
            registryName: "DomainUserAsanaCreatedTemplateActivity";
        };
        DomainUserAuthenticationProperties: {
            supertypes: "DomainUserAuthenticationProperties" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserAuthenticationProperties";
            concreteSubtypes: "DomainUserAuthenticationProperties";
            registryName: "DomainUserAuthenticationProperties";
        };
        DomainUserAutojoinRequest: {
            supertypes: "DomainUserAutojoinRequest" | Supertypes<ObjectHierarchyModel, "ActionRequest">;
            subtypes: "DomainUserAutojoinRequest";
            concreteSubtypes: "DomainUserAutojoinRequest";
            registryName: "DomainUserAutojoinRequest";
        };
        DomainUserAutojoinResponse: {
            supertypes: "DomainUserAutojoinResponse" | Supertypes<ObjectHierarchyModel, "ActionResponse">;
            subtypes: "DomainUserAutojoinResponse";
            concreteSubtypes: "DomainUserAutojoinResponse";
            registryName: "DomainUserAutojoinResponse";
        };
        DomainUserChangeNotificationCategorySettingLink: {
            supertypes: "DomainUserChangeNotificationCategorySettingLink" | Supertypes<ObjectHierarchyModel, "DomainUserPrivateAbstractLink">;
            subtypes: "DomainUserChangeNotificationCategorySettingLink";
            concreteSubtypes: "DomainUserChangeNotificationCategorySettingLink";
            registryName: "DomainUserChangeNotificationCategorySettingLink";
        };
        DomainUserDnsVerification: {
            supertypes: "DomainUserDnsVerification" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserDnsVerification";
            concreteSubtypes: "DomainUserDnsVerification";
            registryName: "DomainUserDnsVerification";
        };
        DomainUserDomainDashboardActivity: {
            supertypes: "DomainUserDomainDashboardActivity" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserDomainDashboardActivity";
            concreteSubtypes: "DomainUserDomainDashboardActivity";
            registryName: "DomainUserDomainDashboardActivity";
        };
        DomainUserDomainWorkloadActivity: {
            supertypes: "DomainUserDomainWorkloadActivity" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserDomainWorkloadActivity";
            concreteSubtypes: "DomainUserDomainWorkloadActivity";
            registryName: "DomainUserDomainWorkloadActivity";
        };
        DomainUserFlagSetting: {
            supertypes: "DomainUserFlagSetting" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserFlagSetting";
            concreteSubtypes: "DomainUserFlagSetting";
            registryName: "DomainUserFlagSetting";
        };
        DomainUserFollowItemLink: {
            supertypes: "DomainUserFollowItemLink" | Supertypes<ObjectHierarchyModel, "DomainUserPrivateAbstractLink">;
            subtypes: "DomainUserFollowItemLink";
            concreteSubtypes: "DomainUserFollowItemLink";
            registryName: "DomainUserFollowItemLink";
        };
        DomainUserFormActivity: {
            supertypes: "DomainUserFormActivity" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserFormActivity";
            concreteSubtypes: "DomainUserFormActivity";
            registryName: "DomainUserFormActivity";
        };
        TAsanaAiAccessToAttachmentsGrantable: {
            supertypes: "TAsanaAiAccessToAttachmentsGrantable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TAsanaAiAccessToAttachmentsGrantable" | Subtypes<"DomainUserGdriveAppSettings">;
            concreteSubtypes: ConcreteSubtypes<"DomainUserGdriveAppSettings">;
            registryName: "TAsanaAiAccessToAttachmentsGrantable";
        };
        DomainUserGdriveAppSettings: {
            supertypes: "DomainUserGdriveAppSettings" | Supertypes<ObjectHierarchyModel, "DomainUserAppSettings"> | Supertypes<ObjectHierarchyModel, "TAsanaAiAccessToAttachmentsGrantable">;
            subtypes: "DomainUserGdriveAppSettings";
            concreteSubtypes: "DomainUserGdriveAppSettings";
            registryName: "DomainUserGdriveAppSettings";
        };
        DomainUserGoalActivity: {
            supertypes: "DomainUserGoalActivity" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserGoalActivity";
            concreteSubtypes: "DomainUserGoalActivity";
            registryName: "DomainUserGoalActivity";
        };
        DomainUserGoalsViewSettings: {
            supertypes: "DomainUserGoalsViewSettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserGoalsViewSettings";
            concreteSubtypes: "DomainUserGoalsViewSettings";
            registryName: "DomainUserGoalsViewSettings";
        };
        DomainUserGoalsViews: {
            supertypes: "DomainUserGoalsViews" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "MultiViewable"> | Supertypes<ObjectHierarchyModel, "TPageHeaderable">;
            subtypes: "DomainUserGoalsViews";
            concreteSubtypes: "DomainUserGoalsViews";
            registryName: "DomainUserGoalsViews";
        };
        DomainUserGoogleCalendarAppSettings: {
            supertypes: "DomainUserGoogleCalendarAppSettings" | Supertypes<ObjectHierarchyModel, "DomainUserAppSettings">;
            subtypes: "DomainUserGoogleCalendarAppSettings";
            concreteSubtypes: "DomainUserGoogleCalendarAppSettings";
            registryName: "DomainUserGoogleCalendarAppSettings";
        };
        DomainUserHomeWidget: {
            supertypes: "DomainUserHomeWidget" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserHomeWidget" | Subtypes<"DomainUserHomeAiChatWidget"> | Subtypes<"DomainUserHomeCommentsMentioningMeWidget"> | Subtypes<"DomainUserHomeDraftsWidget"> | Subtypes<"DomainUserHomeFormsWidget"> | Subtypes<"DomainUserHomeGettingStartedWidget"> | Subtypes<"DomainUserHomeGoalsWidget"> | Subtypes<"DomainUserHomeHackableWidget"> | Subtypes<"DomainUserHomeLearningWidget"> | Subtypes<"DomainUserHomeMyTasksWidget"> | Subtypes<"DomainUserHomeNotepadWidget"> | Subtypes<"DomainUserHomePeopleWidget"> | Subtypes<"DomainUserHomePortfoliosWidget"> | Subtypes<"DomainUserHomeProjectsWidget"> | Subtypes<"DomainUserHomeStatusUpdatesWidget"> | Subtypes<"DomainUserHomeTasksAssignedToOthersWidget">;
            concreteSubtypes: ConcreteSubtypes<"DomainUserHomeAiChatWidget"> | ConcreteSubtypes<"DomainUserHomeCommentsMentioningMeWidget"> | ConcreteSubtypes<"DomainUserHomeDraftsWidget"> | ConcreteSubtypes<"DomainUserHomeFormsWidget"> | ConcreteSubtypes<"DomainUserHomeGettingStartedWidget"> | ConcreteSubtypes<"DomainUserHomeGoalsWidget"> | ConcreteSubtypes<"DomainUserHomeHackableWidget"> | ConcreteSubtypes<"DomainUserHomeLearningWidget"> | ConcreteSubtypes<"DomainUserHomeMyTasksWidget"> | ConcreteSubtypes<"DomainUserHomeNotepadWidget"> | ConcreteSubtypes<"DomainUserHomePeopleWidget"> | ConcreteSubtypes<"DomainUserHomePortfoliosWidget"> | ConcreteSubtypes<"DomainUserHomeProjectsWidget"> | ConcreteSubtypes<"DomainUserHomeStatusUpdatesWidget"> | ConcreteSubtypes<"DomainUserHomeTasksAssignedToOthersWidget">;
            registryName: "DomainUserHomeWidget";
        };
        DomainUserHomeAiChatWidget: {
            supertypes: "DomainUserHomeAiChatWidget" | Supertypes<ObjectHierarchyModel, "DomainUserHomeWidget">;
            subtypes: "DomainUserHomeAiChatWidget";
            concreteSubtypes: "DomainUserHomeAiChatWidget";
            registryName: "DomainUserHomeAiChatWidget";
        };
        DomainUserHomeCommentsMentioningMeWidget: {
            supertypes: "DomainUserHomeCommentsMentioningMeWidget" | Supertypes<ObjectHierarchyModel, "DomainUserHomeWidget">;
            subtypes: "DomainUserHomeCommentsMentioningMeWidget";
            concreteSubtypes: "DomainUserHomeCommentsMentioningMeWidget";
            registryName: "DomainUserHomeCommentsMentioningMeWidget";
        };
        DomainUserHomeDraftsWidget: {
            supertypes: "DomainUserHomeDraftsWidget" | Supertypes<ObjectHierarchyModel, "DomainUserHomeWidget">;
            subtypes: "DomainUserHomeDraftsWidget";
            concreteSubtypes: "DomainUserHomeDraftsWidget";
            registryName: "DomainUserHomeDraftsWidget";
        };
        DomainUserHomeFormsWidget: {
            supertypes: "DomainUserHomeFormsWidget" | Supertypes<ObjectHierarchyModel, "DomainUserHomeWidget">;
            subtypes: "DomainUserHomeFormsWidget";
            concreteSubtypes: "DomainUserHomeFormsWidget";
            registryName: "DomainUserHomeFormsWidget";
        };
        DomainUserHomeGettingStartedWidget: {
            supertypes: "DomainUserHomeGettingStartedWidget" | Supertypes<ObjectHierarchyModel, "DomainUserHomeWidget">;
            subtypes: "DomainUserHomeGettingStartedWidget";
            concreteSubtypes: "DomainUserHomeGettingStartedWidget";
            registryName: "DomainUserHomeGettingStartedWidget";
        };
        DomainUserHomeGoalsWidget: {
            supertypes: "DomainUserHomeGoalsWidget" | Supertypes<ObjectHierarchyModel, "DomainUserHomeWidget">;
            subtypes: "DomainUserHomeGoalsWidget";
            concreteSubtypes: "DomainUserHomeGoalsWidget";
            registryName: "DomainUserHomeGoalsWidget";
        };
        DomainUserHomeHackableWidget: {
            supertypes: "DomainUserHomeHackableWidget" | Supertypes<ObjectHierarchyModel, "DomainUserHomeWidget">;
            subtypes: "DomainUserHomeHackableWidget";
            concreteSubtypes: "DomainUserHomeHackableWidget";
            registryName: "DomainUserHomeHackableWidget";
        };
        DomainUserHomeLearningWidget: {
            supertypes: "DomainUserHomeLearningWidget" | Supertypes<ObjectHierarchyModel, "DomainUserHomeWidget">;
            subtypes: "DomainUserHomeLearningWidget";
            concreteSubtypes: "DomainUserHomeLearningWidget";
            registryName: "DomainUserHomeLearningWidget";
        };
        DomainUserHomeMyTasksWidget: {
            supertypes: "DomainUserHomeMyTasksWidget" | Supertypes<ObjectHierarchyModel, "DomainUserHomeWidget">;
            subtypes: "DomainUserHomeMyTasksWidget";
            concreteSubtypes: "DomainUserHomeMyTasksWidget";
            registryName: "DomainUserHomeMyTasksWidget";
        };
        DomainUserHomeNotepadWidget: {
            supertypes: "DomainUserHomeNotepadWidget" | Supertypes<ObjectHierarchyModel, "DomainUserHomeWidget">;
            subtypes: "DomainUserHomeNotepadWidget";
            concreteSubtypes: "DomainUserHomeNotepadWidget";
            registryName: "DomainUserHomeNotepadWidget";
        };
        DomainUserHomePeopleWidget: {
            supertypes: "DomainUserHomePeopleWidget" | Supertypes<ObjectHierarchyModel, "DomainUserHomeWidget">;
            subtypes: "DomainUserHomePeopleWidget";
            concreteSubtypes: "DomainUserHomePeopleWidget";
            registryName: "DomainUserHomePeopleWidget";
        };
        DomainUserHomePortfoliosWidget: {
            supertypes: "DomainUserHomePortfoliosWidget" | Supertypes<ObjectHierarchyModel, "DomainUserHomeWidget">;
            subtypes: "DomainUserHomePortfoliosWidget";
            concreteSubtypes: "DomainUserHomePortfoliosWidget";
            registryName: "DomainUserHomePortfoliosWidget";
        };
        DomainUserHomeProjectsWidget: {
            supertypes: "DomainUserHomeProjectsWidget" | Supertypes<ObjectHierarchyModel, "DomainUserHomeWidget">;
            subtypes: "DomainUserHomeProjectsWidget";
            concreteSubtypes: "DomainUserHomeProjectsWidget";
            registryName: "DomainUserHomeProjectsWidget";
        };
        DomainUserHomeStatusUpdatesWidget: {
            supertypes: "DomainUserHomeStatusUpdatesWidget" | Supertypes<ObjectHierarchyModel, "DomainUserHomeWidget">;
            subtypes: "DomainUserHomeStatusUpdatesWidget";
            concreteSubtypes: "DomainUserHomeStatusUpdatesWidget";
            registryName: "DomainUserHomeStatusUpdatesWidget";
        };
        DomainUserHomeTasksAssignedToOthersWidget: {
            supertypes: "DomainUserHomeTasksAssignedToOthersWidget" | Supertypes<ObjectHierarchyModel, "DomainUserHomeWidget">;
            subtypes: "DomainUserHomeTasksAssignedToOthersWidget";
            concreteSubtypes: "DomainUserHomeTasksAssignedToOthersWidget";
            registryName: "DomainUserHomeTasksAssignedToOthersWidget";
        };
        DomainUserInviteRequest: {
            supertypes: "DomainUserInviteRequest" | Supertypes<ObjectHierarchyModel, "ActionRequest">;
            subtypes: "DomainUserInviteRequest";
            concreteSubtypes: "DomainUserInviteRequest";
            registryName: "DomainUserInviteRequest";
        };
        DomainUserInviteRequestShareable: {
            supertypes: "DomainUserInviteRequestShareable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserInviteRequestShareable";
            concreteSubtypes: "DomainUserInviteRequestShareable";
            registryName: "DomainUserInviteRequestShareable";
        };
        DomainUserInviteResponse: {
            supertypes: "DomainUserInviteResponse" | Supertypes<ObjectHierarchyModel, "ActionResponse">;
            subtypes: "DomainUserInviteResponse";
            concreteSubtypes: "DomainUserInviteResponse";
            registryName: "DomainUserInviteResponse";
        };
        DomainUserLifecycleProperties: {
            supertypes: "DomainUserLifecycleProperties" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserLifecycleProperties";
            concreteSubtypes: "DomainUserLifecycleProperties";
            registryName: "DomainUserLifecycleProperties";
        };
        DomainUserLocation: {
            supertypes: "DomainUserLocation" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserLocation";
            concreteSubtypes: "DomainUserLocation";
            registryName: "DomainUserLocation";
        };
        DomainUserMcpAppSettings: {
            supertypes: "DomainUserMcpAppSettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserMcpAppSettings";
            concreteSubtypes: "DomainUserMcpAppSettings";
            registryName: "DomainUserMcpAppSettings";
        };
        DomainUserMsTeamsAppSettings: {
            supertypes: "DomainUserMsTeamsAppSettings" | Supertypes<ObjectHierarchyModel, "DomainUserAppSettings">;
            subtypes: "DomainUserMsTeamsAppSettings";
            concreteSubtypes: "DomainUserMsTeamsAppSettings";
            registryName: "DomainUserMsTeamsAppSettings";
        };
        DomainUserNotificationProperties: {
            supertypes: "DomainUserNotificationProperties" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserNotificationProperties";
            concreteSubtypes: "DomainUserNotificationProperties";
            registryName: "DomainUserNotificationProperties";
        };
        DomainUserNotificationSettings: {
            supertypes: "DomainUserNotificationSettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserNotificationSettings";
            concreteSubtypes: "DomainUserNotificationSettings";
            registryName: "DomainUserNotificationSettings";
        };
        DomainUserObjectDevViewSettings: {
            supertypes: "DomainUserObjectDevViewSettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserObjectDevViewSettings";
            concreteSubtypes: "DomainUserObjectDevViewSettings";
            registryName: "DomainUserObjectDevViewSettings";
        };
        DomainUserPersonalizationProperties: {
            supertypes: "DomainUserPersonalizationProperties" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserPersonalizationProperties";
            concreteSubtypes: "DomainUserPersonalizationProperties";
            registryName: "DomainUserPersonalizationProperties";
        };
        DomainUserPhoneNumber: {
            supertypes: "DomainUserPhoneNumber" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserPhoneNumber";
            concreteSubtypes: "DomainUserPhoneNumber";
            registryName: "DomainUserPhoneNumber";
        };
        DomainUserPortfolioActivity: {
            supertypes: "DomainUserPortfolioActivity" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserPortfolioActivity";
            concreteSubtypes: "DomainUserPortfolioActivity";
            registryName: "DomainUserPortfolioActivity";
        };
        DomainUserPrivateAdvancedSearchQuerySpreadsheetExportLink: {
            supertypes: "DomainUserPrivateAdvancedSearchQuerySpreadsheetExportLink" | Supertypes<ObjectHierarchyModel, "DomainUserPrivateAbstractLink">;
            subtypes: "DomainUserPrivateAdvancedSearchQuerySpreadsheetExportLink";
            concreteSubtypes: "DomainUserPrivateAdvancedSearchQuerySpreadsheetExportLink";
            registryName: "DomainUserPrivateAdvancedSearchQuerySpreadsheetExportLink";
        };
        DomainUserPrivateCalendarLink: {
            supertypes: "DomainUserPrivateCalendarLink" | Supertypes<ObjectHierarchyModel, "DomainUserPrivateAbstractLink">;
            subtypes: "DomainUserPrivateCalendarLink";
            concreteSubtypes: "DomainUserPrivateCalendarLink";
            registryName: "DomainUserPrivateCalendarLink";
        };
        DomainUserPrivatePortfolioSpreadsheetExportLink: {
            supertypes: "DomainUserPrivatePortfolioSpreadsheetExportLink" | Supertypes<ObjectHierarchyModel, "DomainUserPrivateAbstractLink">;
            subtypes: "DomainUserPrivatePortfolioSpreadsheetExportLink";
            concreteSubtypes: "DomainUserPrivatePortfolioSpreadsheetExportLink";
            registryName: "DomainUserPrivatePortfolioLink";
        };
        DomainUserPrivateProjectSpreadsheetExportLink: {
            supertypes: "DomainUserPrivateProjectSpreadsheetExportLink" | Supertypes<ObjectHierarchyModel, "DomainUserPrivateAbstractLink">;
            subtypes: "DomainUserPrivateProjectSpreadsheetExportLink";
            concreteSubtypes: "DomainUserPrivateProjectSpreadsheetExportLink";
            registryName: "DomainUserPrivateProjectSpreadsheetExportLink";
        };
        DomainUserPrivateViewSettings: {
            supertypes: "DomainUserPrivateViewSettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserPrivateViewSettings";
            concreteSubtypes: "DomainUserPrivateViewSettings";
            registryName: "DomainUserPrivateViewSettings";
        };
        DomainUserPrivilegedAccessPeriod: {
            supertypes: "DomainUserPrivilegedAccessPeriod" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserPrivilegedAccessPeriod";
            concreteSubtypes: "DomainUserPrivilegedAccessPeriod";
            registryName: "DomainUserPrivilegedAccessPeriod";
        };
        DomainUserPrivilegedAccessProperties: {
            supertypes: "DomainUserPrivilegedAccessProperties" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserPrivilegedAccessProperties";
            concreteSubtypes: "DomainUserPrivilegedAccessProperties";
            registryName: "DomainUserPrivilegedAccessProperties";
        };
        DomainUserProductUsageData: {
            supertypes: "DomainUserProductUsageData" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserProductUsageData";
            concreteSubtypes: "DomainUserProductUsageData";
            registryName: "DomainUserProductUsageData";
        };
        DomainUserProfileInfo: {
            supertypes: "DomainUserProfileInfo" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserProfileInfo";
            concreteSubtypes: "DomainUserProfileInfo";
            registryName: "DomainUserProfileInfo";
        };
        DomainUserProfilePhotoLink: {
            supertypes: "DomainUserProfilePhotoLink" | Supertypes<ObjectHierarchyModel, "UnguessableLink">;
            subtypes: "DomainUserProfilePhotoLink";
            concreteSubtypes: "DomainUserProfilePhotoLink";
            registryName: "DomainUserProfilePhotoLink";
        };
        DomainUserProjectActivity: {
            supertypes: "DomainUserProjectActivity" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserProjectActivity";
            concreteSubtypes: "DomainUserProjectActivity";
            registryName: "DomainUserProjectActivity";
        };
        DomainUserProjectTemplateActivity: {
            supertypes: "DomainUserProjectTemplateActivity" | Supertypes<ObjectHierarchyModel, "DomainUserAbstractTemplateActivity">;
            subtypes: "DomainUserProjectTemplateActivity";
            concreteSubtypes: "DomainUserProjectTemplateActivity";
            registryName: "DomainUserProjectTemplateActivity";
        };
        DomainUserProjectTemplateConfigurationActivity: {
            supertypes: "DomainUserProjectTemplateConfigurationActivity" | Supertypes<ObjectHierarchyModel, "DomainUserAbstractTemplateActivity">;
            subtypes: "DomainUserProjectTemplateConfigurationActivity";
            concreteSubtypes: "DomainUserProjectTemplateConfigurationActivity";
            registryName: "DomainUserProjectTemplateConfigurationActivity";
        };
        DomainUserReferralInfo: {
            supertypes: "DomainUserReferralInfo" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserReferralInfo";
            concreteSubtypes: "DomainUserReferralInfo";
            registryName: "DomainUserReferralInfo";
        };
        DomainUserRelationship: {
            supertypes: "DomainUserRelationship" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserRelationship";
            concreteSubtypes: "DomainUserRelationship";
            registryName: "DomainUserRelationship";
        };
        DomainUserSecondaryProperties: {
            supertypes: "DomainUserSecondaryProperties" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserSecondaryProperties";
            concreteSubtypes: "DomainUserSecondaryProperties";
            registryName: "DomainUserSecondaryProperties";
        };
        DomainUserSlackIntegrationSettings: {
            supertypes: "DomainUserSlackIntegrationSettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserSlackIntegrationSettings";
            concreteSubtypes: "DomainUserSlackIntegrationSettings";
            registryName: "DomainUserSlackIntegrationSettings";
        };
        DomainUserTimeReviewerSetting: {
            supertypes: "DomainUserTimeReviewerSetting" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserTimeReviewerSetting";
            concreteSubtypes: "DomainUserTimeReviewerSetting";
            registryName: "DomainUserTimeReviewerSetting";
        };
        DomainUserTimeTrackingEntryCategoryActivity: {
            supertypes: "DomainUserTimeTrackingEntryCategoryActivity" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserTimeTrackingEntryCategoryActivity";
            concreteSubtypes: "DomainUserTimeTrackingEntryCategoryActivity";
            registryName: "DomainUserTimeTrackingEntryCategoryActivity";
        };
        DomainUserTimesheetsSettings: {
            supertypes: "DomainUserTimesheetsSettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserTimesheetsSettings";
            concreteSubtypes: "DomainUserTimesheetsSettings";
            registryName: "DomainUserTimesheetsSettings";
        };
        DomainUserTimesheetsViews: {
            supertypes: "DomainUserTimesheetsViews" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "MultiViewable">;
            subtypes: "DomainUserTimesheetsViews";
            concreteSubtypes: "DomainUserTimesheetsViews";
            registryName: "DomainUserTimesheetsViews";
        };
        DomainUserTrayIoMetadata: {
            supertypes: "DomainUserTrayIoMetadata" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DomainUserTrayIoMetadata";
            concreteSubtypes: "DomainUserTrayIoMetadata";
            registryName: "DomainUserTrayIoMetadata";
        };
        DomainUserUnfollowItemLink: {
            supertypes: "DomainUserUnfollowItemLink" | Supertypes<ObjectHierarchyModel, "DomainUserPrivateAbstractLink">;
            subtypes: "DomainUserUnfollowItemLink";
            concreteSubtypes: "DomainUserUnfollowItemLink";
            registryName: "DomainUserUnfollowItemLink";
        };
        DomainUserWorkflowKitConfigurationActivity: {
            supertypes: "DomainUserWorkflowKitConfigurationActivity" | Supertypes<ObjectHierarchyModel, "DomainUserAbstractTemplateActivity">;
            subtypes: "DomainUserWorkflowKitConfigurationActivity";
            concreteSubtypes: "DomainUserWorkflowKitConfigurationActivity";
            registryName: "DomainUserWorkflowKitConfigurationActivity";
        };
        WorkloadScopeable: {
            supertypes: "WorkloadScopeable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "WorkloadScopeable" | Subtypes<"DomainWorkload"> | Subtypes<"Portfolio"> | Subtypes<"Pot">;
            concreteSubtypes: ConcreteSubtypes<"DomainWorkload"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Pot">;
            registryName: "WorkloadScopeable";
        };
        DomainWorkload: {
            supertypes: "DomainWorkload" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "MultiViewable"> | Supertypes<ObjectHierarchyModel, "Shareable"> | Supertypes<ObjectHierarchyModel, "WorkloadScopeable"> | Supertypes<ObjectHierarchyModel, "TAutomationMembershipTarget"> | Supertypes<ObjectHierarchyModel, "TFavoriteable"> | Supertypes<ObjectHierarchyModel, "TStoryParent"> | Supertypes<ObjectHierarchyModel, "TIconCustomizable"> | Supertypes<ObjectHierarchyModel, "TColorCustomizable"> | Supertypes<ObjectHierarchyModel, "TNameable"> | Supertypes<ObjectHierarchyModel, "TPlanObject">;
            subtypes: "DomainWorkload";
            concreteSubtypes: "DomainWorkload";
            registryName: "DomainWorkload";
        };
        DomainWorkloadMembership: {
            supertypes: "DomainWorkloadMembership" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "DomainWorkloadMembership";
            concreteSubtypes: "DomainWorkloadMembership";
            registryName: "DomainWorkloadMembership";
        };
        DomainWorkloadShareStory: {
            supertypes: "DomainWorkloadShareStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "DomainWorkloadShareStory";
            concreteSubtypes: "DomainWorkloadShareStory";
            registryName: "DomainWorkloadShareStory";
        };
        DpepTaskRecommendation: {
            supertypes: "DpepTaskRecommendation" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "DpepTaskRecommendation";
            concreteSubtypes: "DpepTaskRecommendation";
            registryName: "DpepTaskRecommendation";
        };
        DraftSmartStatusAutomationAction: {
            supertypes: "DraftSmartStatusAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "DraftSmartStatusAutomationAction";
            concreteSubtypes: "DraftSmartStatusAutomationAction";
            registryName: "DraftSmartStatusAutomationAction";
        };
        DropboxAttachment: {
            supertypes: "DropboxAttachment" | Supertypes<ObjectHierarchyModel, "Attachment">;
            subtypes: "DropboxAttachment";
            concreteSubtypes: "DropboxAttachment";
            registryName: "DropboxAsset";
        };
        DummyRemoteJobStatus: {
            supertypes: "DummyRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "DummyRemoteJobStatus";
            concreteSubtypes: "DummyRemoteJobStatus";
            registryName: "DummyRemoteJobStatus";
        };
        DuplicateAppliableProcessRemoteJobStatus: {
            supertypes: "DuplicateAppliableProcessRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "DuplicateAppliableProcessRemoteJobStatus";
            concreteSubtypes: "DuplicateAppliableProcessRemoteJobStatus";
            registryName: "DuplicateAppliableProcessRemoteJobStatus";
        };
        DuplicateMergedFromStory: {
            supertypes: "DuplicateMergedFromStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "DuplicateMergedFromStory";
            concreteSubtypes: "DuplicateMergedFromStory";
            registryName: "DuplicateMergedFromStory";
        };
        DuplicateMergedIntoStory: {
            supertypes: "DuplicateMergedIntoStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "DuplicateMergedIntoStory";
            concreteSubtypes: "DuplicateMergedIntoStory";
            registryName: "DuplicateMergedIntoStory";
        };
        DuplicateObjectDashboardViewRemoteJobStatus: {
            supertypes: "DuplicateObjectDashboardViewRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "DuplicateObjectDashboardViewRemoteJobStatus";
            concreteSubtypes: "DuplicateObjectDashboardViewRemoteJobStatus";
            registryName: "DuplicateObjectDashboardViewRemoteJobStatus";
        };
        DuplicateObjectRemoteJobStatus: {
            supertypes: "DuplicateObjectRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "DuplicateObjectRemoteJobStatus";
            concreteSubtypes: "DuplicateObjectRemoteJobStatus";
            registryName: "DuplicateObjectRemoteJobStatus";
        };
        DuplicateTemplateObjectRemoteJobStatus: {
            supertypes: "DuplicateTemplateObjectRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "DuplicateTemplateObjectRemoteJobStatus";
            concreteSubtypes: "DuplicateTemplateObjectRemoteJobStatus";
            registryName: "DuplicateTemplateObjectRemoteJobStatus";
        };
        DuplicateUnMergedFromStory: {
            supertypes: "DuplicateUnMergedFromStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "DuplicateUnMergedFromStory";
            concreteSubtypes: "DuplicateUnMergedFromStory";
            registryName: "DuplicateUnMergedFromStory";
        };
        DuplicateUnMergedIntoStory: {
            supertypes: "DuplicateUnMergedIntoStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "DuplicateUnMergedIntoStory";
            concreteSubtypes: "DuplicateUnMergedIntoStory";
            registryName: "DuplicateUnMergedIntoStory";
        };
        TWorkflowParameter: {
            supertypes: "TWorkflowParameter" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TWorkflowParameter" | Subtypes<"DynamicValue"> | Subtypes<"PrimitiveValue">;
            concreteSubtypes: ConcreteSubtypes<"DynamicValue"> | ConcreteSubtypes<"PrimitiveValue">;
            registryName: "TWorkflowParameter";
        };
        TReferenceableOrDynamicValue: {
            supertypes: "TReferenceableOrDynamicValue" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TReferenceableOrDynamicValue" | Subtypes<"DynamicValue"> | Subtypes<"TReferenceable">;
            concreteSubtypes: ConcreteSubtypes<"DynamicValue"> | ConcreteSubtypes<"TReferenceable">;
            registryName: "TReferenceableOrDynamicValue";
        };
        DynamicValue: {
            supertypes: "DynamicValue" | Supertypes<ObjectHierarchyModel, "AbstractDynamicValue"> | Supertypes<ObjectHierarchyModel, "TCustomPropertyEnumOptionOrDynamicValue"> | Supertypes<ObjectHierarchyModel, "TDomainUserOrDynamicValue"> | Supertypes<ObjectHierarchyModel, "TWorkflowParameter"> | Supertypes<ObjectHierarchyModel, "TAutomationAssignable"> | Supertypes<ObjectHierarchyModel, "TReferenceableOrDynamicValue">;
            subtypes: "DynamicValue";
            concreteSubtypes: "DynamicValue";
            registryName: "DynamicValue";
        };
        ElsePlaceholderAutomationCondition: {
            supertypes: "ElsePlaceholderAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition">;
            subtypes: "ElsePlaceholderAutomationCondition";
            concreteSubtypes: "ElsePlaceholderAutomationCondition";
            registryName: "ElsePlaceholderAutomationCondition";
        };
        EmailDomain: {
            supertypes: "EmailDomain" | Supertypes<ObjectHierarchyModel, "MasterShardedWorldObject">;
            subtypes: "EmailDomain";
            concreteSubtypes: "EmailDomain";
            registryName: "EmailDomain";
        };
        EmailDomainConfiguration: {
            supertypes: "EmailDomainConfiguration" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "EmailDomainConfiguration";
            concreteSubtypes: "EmailDomainConfiguration";
            registryName: "EmailDomainConfiguration";
        };
        EmailDomainDnsVerification: {
            supertypes: "EmailDomainDnsVerification" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "EmailDomainDnsVerification";
            concreteSubtypes: "EmailDomainDnsVerification";
            registryName: "EmailDomainDnsVerification";
        };
        EmailHandle: {
            supertypes: "EmailHandle" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TCreator">;
            subtypes: "EmailHandle";
            concreteSubtypes: "EmailHandle";
            registryName: "EmailHandle";
        };
        EmailOptOutOfPreclaimLink: {
            supertypes: "EmailOptOutOfPreclaimLink" | Supertypes<ObjectHierarchyModel, "UnguessableLink">;
            subtypes: "EmailOptOutOfPreclaimLink";
            concreteSubtypes: "EmailOptOutOfPreclaimLink";
            registryName: "EmailOptOutOfPreclaimLink";
        };
        Embedding: {
            supertypes: "Embedding" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "Embedding";
            concreteSubtypes: "Embedding";
            registryName: "Embedding";
        };
        EmbeddingRequest: {
            supertypes: "EmbeddingRequest" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "EmbeddingRequest";
            concreteSubtypes: "EmbeddingRequest";
            registryName: "EmbeddingRequest";
        };
        EmployeeInsights: {
            supertypes: "EmployeeInsights" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "EmployeeInsights";
            concreteSubtypes: "EmployeeInsights";
            registryName: "EmployeeInsights";
        };
        Endorsement: {
            supertypes: "Endorsement" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "Endorsement";
            concreteSubtypes: "Endorsement";
            registryName: "Endorsement";
        };
        EnrollmentRecord: {
            supertypes: "EnrollmentRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "EnrollmentRecord";
            concreteSubtypes: "EnrollmentRecord";
            registryName: "EnrollmentRecord";
        };
        Entitlement: {
            supertypes: "Entitlement" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "Entitlement";
            concreteSubtypes: "Entitlement";
            registryName: "Entitlement";
        };
        EnumValueChangeEvent: {
            supertypes: "EnumValueChangeEvent" | Supertypes<ObjectHierarchyModel, "ReportablePropertyChangeEvent">;
            subtypes: "EnumValueChangeEvent";
            concreteSubtypes: "EnumValueChangeEvent";
            registryName: "EnumValueChangeEvent";
        };
        TBillableAllocation: {
            supertypes: "TBillableAllocation" | Supertypes<ObjectHierarchyModel, "Allocation">;
            subtypes: "TBillableAllocation" | Subtypes<"EstimatedTimeAllocation"> | Subtypes<"TimeTrackingEntry">;
            concreteSubtypes: ConcreteSubtypes<"EstimatedTimeAllocation"> | ConcreteSubtypes<"TimeTrackingEntry">;
            registryName: "TBillableAllocation";
        };
        EstimatedTimeAllocation: {
            supertypes: "EstimatedTimeAllocation" | Supertypes<ObjectHierarchyModel, "TBillableAllocation">;
            subtypes: "EstimatedTimeAllocation";
            concreteSubtypes: "EstimatedTimeAllocation";
            registryName: "EstimatedTimeAllocation";
        };
        ExportRequest: {
            supertypes: "ExportRequest" | Supertypes<ObjectHierarchyModel, "AbstractExportRequest">;
            subtypes: "ExportRequest";
            concreteSubtypes: "ExportRequest";
            registryName: "ExportRequest";
        };
        ExportRequestRemoteJobStatus: {
            supertypes: "ExportRequestRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "ExportRequestRemoteJobStatus";
            concreteSubtypes: "ExportRequestRemoteJobStatus";
            registryName: "ExportRequestRemoteJobStatus";
        };
        ExternalEmailDomain: {
            supertypes: "ExternalEmailDomain" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ExternalEmailDomain";
            concreteSubtypes: "ExternalEmailDomain";
            registryName: "ExternalEmailDomain";
        };
        ExternalOauthToken: {
            supertypes: "ExternalOauthToken" | Supertypes<ObjectHierarchyModel, "Authentication">;
            subtypes: "ExternalOauthToken";
            concreteSubtypes: "ExternalOauthToken";
            registryName: "ExternalOauthToken";
        };
        ExternalVimeoTeam: {
            supertypes: "ExternalVimeoTeam" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ExternalVimeoTeam";
            concreteSubtypes: "ExternalVimeoTeam";
            registryName: "ExternalVimeoTeam";
        };
        FallReleaseRecommendationStory: {
            supertypes: "FallReleaseRecommendationStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "FallReleaseRecommendationStory";
            concreteSubtypes: "FallReleaseRecommendationStory";
            registryName: "FallReleaseRecommendationStory";
        };
        FeatureGroupAggregateCount: {
            supertypes: "FeatureGroupAggregateCount" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "FeatureGroupAggregateCount";
            concreteSubtypes: "FeatureGroupAggregateCount";
            registryName: "FeatureGroupAggregateCount";
        };
        FeatureGroupDenormalizedThresholds: {
            supertypes: "FeatureGroupDenormalizedThresholds" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "FeatureGroupDenormalizedThresholds";
            concreteSubtypes: "FeatureGroupDenormalizedThresholds";
            registryName: "FeatureGroupDenormalizedThresholds";
        };
        FeatureOverride: {
            supertypes: "FeatureOverride" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "FeatureOverride";
            concreteSubtypes: "FeatureOverride";
            registryName: "FeatureOverride";
        };
        FindReplaceRemoteJobStatus: {
            supertypes: "FindReplaceRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "FindReplaceRemoteJobStatus";
            concreteSubtypes: "FindReplaceRemoteJobStatus";
            registryName: "FindReplaceRemoteJobStatus";
        };
        FlagSetting: {
            supertypes: "FlagSetting" | Supertypes<ObjectHierarchyModel, "UserShardedWorldObject">;
            subtypes: "FlagSetting";
            concreteSubtypes: "FlagSetting";
            registryName: "FlagSetting";
        };
        FocusPlan: {
            supertypes: "FocusPlan" | Supertypes<ObjectHierarchyModel, "AsanaStateObject">;
            subtypes: "FocusPlan";
            concreteSubtypes: "FocusPlan";
            registryName: "FocusPlan";
        };
        FocusPlanTask: {
            supertypes: "FocusPlanTask" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "FocusPlanTask";
            concreteSubtypes: "FocusPlanTask";
            registryName: "FocusPlanTask";
        };
        FollowerAddedAutomationCondition: {
            supertypes: "FollowerAddedAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition">;
            subtypes: "FollowerAddedAutomationCondition";
            concreteSubtypes: "FollowerAddedAutomationCondition";
            registryName: "FollowerAddedAutomationCondition";
        };
        FollowerAddedAutomationTrigger: {
            supertypes: "FollowerAddedAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "FollowerAddedAutomationTrigger";
            concreteSubtypes: "FollowerAddedAutomationTrigger";
            registryName: "FollowerAddedAutomationTrigger";
        };
        ForEachFlowControlAutomationAction: {
            supertypes: "ForEachFlowControlAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction"> | Supertypes<ObjectHierarchyModel, "TAutomationActionContainer">;
            subtypes: "ForEachFlowControlAutomationAction";
            concreteSubtypes: "ForEachFlowControlAutomationAction";
            registryName: "ForEachFlowControlAutomationAction";
        };
        TIntakeSource: {
            supertypes: "TIntakeSource" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TIntakeSource" | Subtypes<"FormConfiguration">;
            concreteSubtypes: ConcreteSubtypes<"FormConfiguration">;
            registryName: "TIntakeSource";
        };
        FormConfiguration: {
            supertypes: "FormConfiguration" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TFavoriteable"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable"> | Supertypes<ObjectHierarchyModel, "AiTeammateTriggerConfigurable"> | Supertypes<ObjectHierarchyModel, "TIntakeSource">;
            subtypes: "FormConfiguration";
            concreteSubtypes: "FormConfiguration";
            registryName: "FormConfiguration";
        };
        FormConfigurationRecipe: {
            supertypes: "FormConfigurationRecipe" | Supertypes<ObjectHierarchyModel, "AbstractRecipe"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable">;
            subtypes: "FormConfigurationRecipe";
            concreteSubtypes: "FormConfigurationRecipe";
            registryName: "FormConfigurationRecipe";
        };
        FormFieldAttachmentQuestion: {
            supertypes: "FormFieldAttachmentQuestion" | Supertypes<ObjectHierarchyModel, "AbstractFormField">;
            subtypes: "FormFieldAttachmentQuestion";
            concreteSubtypes: "FormFieldAttachmentQuestion";
            registryName: "FormFieldAttachmentQuestion";
        };
        FormFieldDateQuestion: {
            supertypes: "FormFieldDateQuestion" | Supertypes<ObjectHierarchyModel, "AbstractFormField">;
            subtypes: "FormFieldDateQuestion";
            concreteSubtypes: "FormFieldDateQuestion";
            registryName: "FormFieldDateQuestion";
        };
        FormFieldEmailQuestion: {
            supertypes: "FormFieldEmailQuestion" | Supertypes<ObjectHierarchyModel, "AbstractFormField">;
            subtypes: "FormFieldEmailQuestion";
            concreteSubtypes: "FormFieldEmailQuestion";
            registryName: "FormFieldEmailQuestion";
        };
        FormFieldEnumBranch: {
            supertypes: "FormFieldEnumBranch" | Supertypes<ObjectHierarchyModel, "AbstractFormFieldBranch">;
            subtypes: "FormFieldEnumBranch";
            concreteSubtypes: "FormFieldEnumBranch";
            registryName: "FormFieldEnumBranch";
        };
        FormFieldEnumOption: {
            supertypes: "FormFieldEnumOption" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "FormFieldEnumOption";
            concreteSubtypes: "FormFieldEnumOption";
            registryName: "FormFieldEnumOption";
        };
        FormFieldEnumQuestion: {
            supertypes: "FormFieldEnumQuestion" | Supertypes<ObjectHierarchyModel, "AbstractFormField">;
            subtypes: "FormFieldEnumQuestion";
            concreteSubtypes: "FormFieldEnumQuestion";
            registryName: "FormFieldEnumQuestion";
        };
        FormFieldHeading: {
            supertypes: "FormFieldHeading" | Supertypes<ObjectHierarchyModel, "AbstractFormField">;
            subtypes: "FormFieldHeading";
            concreteSubtypes: "FormFieldHeading";
            registryName: "FormFieldHeading";
        };
        FormFieldLongTextQuestion: {
            supertypes: "FormFieldLongTextQuestion" | Supertypes<ObjectHierarchyModel, "AbstractFormField">;
            subtypes: "FormFieldLongTextQuestion";
            concreteSubtypes: "FormFieldLongTextQuestion";
            registryName: "FormFieldLongTextQuestion";
        };
        FormFieldNameQuestion: {
            supertypes: "FormFieldNameQuestion" | Supertypes<ObjectHierarchyModel, "AbstractFormField">;
            subtypes: "FormFieldNameQuestion";
            concreteSubtypes: "FormFieldNameQuestion";
            registryName: "FormFieldNameQuestion";
        };
        FormFieldNumberQuestion: {
            supertypes: "FormFieldNumberQuestion" | Supertypes<ObjectHierarchyModel, "AbstractFormField">;
            subtypes: "FormFieldNumberQuestion";
            concreteSubtypes: "FormFieldNumberQuestion";
            registryName: "FormFieldNumberQuestion";
        };
        FormFieldShortTextQuestion: {
            supertypes: "FormFieldShortTextQuestion" | Supertypes<ObjectHierarchyModel, "AbstractFormField">;
            subtypes: "FormFieldShortTextQuestion";
            concreteSubtypes: "FormFieldShortTextQuestion";
            registryName: "FormFieldShortTextQuestion";
        };
        FormSubmission: {
            supertypes: "FormSubmission" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "FormSubmission";
            concreteSubtypes: "FormSubmission";
            registryName: "FormSubmission";
        };
        FormSubmissionCommunicationStory: {
            supertypes: "FormSubmissionCommunicationStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory"> | Supertypes<ObjectHierarchyModel, "TextEditable"> | Supertypes<ObjectHierarchyModel, "TAutomationTriggerBase">;
            subtypes: "FormSubmissionCommunicationStory" | Subtypes<"FormSubmissionIncomingCommunicationStory"> | Subtypes<"FormSubmissionOutgoingCommunicationStory">;
            concreteSubtypes: ConcreteSubtypes<"FormSubmissionIncomingCommunicationStory"> | ConcreteSubtypes<"FormSubmissionOutgoingCommunicationStory">;
            registryName: "FormSubmissionCommunicationStory";
        };
        FormSubmissionIncomingCommunicationStory: {
            supertypes: "FormSubmissionIncomingCommunicationStory" | Supertypes<ObjectHierarchyModel, "FormSubmissionCommunicationStory">;
            subtypes: "FormSubmissionIncomingCommunicationStory";
            concreteSubtypes: "FormSubmissionIncomingCommunicationStory";
            registryName: "FormSubmissionIncomingCommunicationStory";
        };
        FormSubmissionOutgoingCommunicationStory: {
            supertypes: "FormSubmissionOutgoingCommunicationStory" | Supertypes<ObjectHierarchyModel, "FormSubmissionCommunicationStory">;
            subtypes: "FormSubmissionOutgoingCommunicationStory";
            concreteSubtypes: "FormSubmissionOutgoingCommunicationStory";
            registryName: "FormSubmissionOutgoingCommunicationStory";
        };
        FormSubmitter: {
            supertypes: "FormSubmitter" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TCreator">;
            subtypes: "FormSubmitter";
            concreteSubtypes: "FormSubmitter";
            registryName: "FormSubmitter";
        };
        FreezeState: {
            supertypes: "FreezeState" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "FreezeState";
            concreteSubtypes: "FreezeState";
            registryName: "FreezeState";
        };
        FrontierLlmAgent: {
            supertypes: "FrontierLlmAgent" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "FrontierLlmAgent";
            concreteSubtypes: "FrontierLlmAgent";
            registryName: "FrontierLlmAgent";
        };
        FrontierLlmAgentConnection: {
            supertypes: "FrontierLlmAgentConnection" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "FrontierLlmAgentConnection";
            concreteSubtypes: "FrontierLlmAgentConnection";
            registryName: "FrontierLlmAgentConnection";
        };
        FrontierLlmAgentMessageDraft: {
            supertypes: "FrontierLlmAgentMessageDraft" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "FrontierLlmAgentMessageDraft";
            concreteSubtypes: "FrontierLlmAgentMessageDraft";
            registryName: "FrontierLlmAgentMessageDraft";
        };
        FrontierLlmAgentSignal: {
            supertypes: "FrontierLlmAgentSignal" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "FrontierLlmAgentSignal";
            concreteSubtypes: "FrontierLlmAgentSignal";
            registryName: "FrontierLlmAgentSignal";
        };
        FrontierLlmAgentTool: {
            supertypes: "FrontierLlmAgentTool" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "FrontierLlmAgentTool";
            concreteSubtypes: "FrontierLlmAgentTool";
            registryName: "FrontierLlmAgentTool";
        };
        FrontierLlmAgentToolProcess: {
            supertypes: "FrontierLlmAgentToolProcess" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "FrontierLlmAgentToolProcess";
            concreteSubtypes: "FrontierLlmAgentToolProcess";
            registryName: "FrontierLlmAgentToolProcess";
        };
        FrontierLlmEpisode: {
            supertypes: "FrontierLlmEpisode" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "FrontierLlmEpisode";
            concreteSubtypes: "FrontierLlmEpisode";
            registryName: "FrontierLlmEpisode";
        };
        FrontierLlmEpisodeStep: {
            supertypes: "FrontierLlmEpisodeStep" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "FrontierLlmEpisodeStep";
            concreteSubtypes: "FrontierLlmEpisodeStep";
            registryName: "FrontierLlmEpisodeStep";
        };
        FrontierLlmKnowledge: {
            supertypes: "FrontierLlmKnowledge" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "FrontierLlmKnowledge";
            concreteSubtypes: "FrontierLlmKnowledge";
            registryName: "FrontierLlmKnowledge";
        };
        FrontierLlmKnowledgeSource: {
            supertypes: "FrontierLlmKnowledgeSource" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "FrontierLlmKnowledgeSource";
            concreteSubtypes: "FrontierLlmKnowledgeSource";
            registryName: "FrontierLlmKnowledgeSource";
        };
        GdriveAttachment: {
            supertypes: "GdriveAttachment" | Supertypes<ObjectHierarchyModel, "Attachment">;
            subtypes: "GdriveAttachment";
            concreteSubtypes: "GdriveAttachment";
            registryName: "GdriveAttachment";
        };
        GenericAutomationCondition: {
            supertypes: "GenericAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition">;
            subtypes: "GenericAutomationCondition";
            concreteSubtypes: "GenericAutomationCondition";
            registryName: "GenericAutomationCondition";
        };
        GenericLlmResult: {
            supertypes: "GenericLlmResult" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject">;
            subtypes: "GenericLlmResult";
            concreteSubtypes: "GenericLlmResult";
            registryName: "GenericLlmResult";
        };
        GenericOauth2Token: {
            supertypes: "GenericOauth2Token" | Supertypes<ObjectHierarchyModel, "Authentication">;
            subtypes: "GenericOauth2Token";
            concreteSubtypes: "GenericOauth2Token";
            registryName: "GenericOauth2Token";
        };
        GenericRemoteJobStatus: {
            supertypes: "GenericRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "GenericRemoteJobStatus";
            concreteSubtypes: "GenericRemoteJobStatus";
            registryName: "GenericRemoteJobStatus";
        };
        GettingStartedCard: {
            supertypes: "GettingStartedCard" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "GettingStartedCard";
            concreteSubtypes: "GettingStartedCard";
            registryName: "GettingStartedCard";
        };
        GithubAppConnection: {
            supertypes: "GithubAppConnection" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "GithubAppConnection";
            concreteSubtypes: "GithubAppConnection";
            registryName: "GithubAppConnection";
        };
        TVcsLinkable: {
            supertypes: "TVcsLinkable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TVcsLinkable" | Subtypes<"VcsBranch"> | Subtypes<"VcsPullRequest">;
            concreteSubtypes: ConcreteSubtypes<"VcsBranch"> | ConcreteSubtypes<"VcsPullRequest">;
            registryName: "TVcsLinkable";
        };
        VcsBranch: {
            supertypes: "VcsBranch" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TVcsLinkable">;
            subtypes: "VcsBranch" | Subtypes<"GithubBranch">;
            concreteSubtypes: ConcreteSubtypes<"GithubBranch">;
            registryName: "VcsBranch";
        };
        GithubBranch: {
            supertypes: "GithubBranch" | Supertypes<ObjectHierarchyModel, "VcsBranch">;
            subtypes: "GithubBranch";
            concreteSubtypes: "GithubBranch";
            registryName: "GithubBranch";
        };
        GithubCommentStoryMapping: {
            supertypes: "GithubCommentStoryMapping" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "GithubCommentStoryMapping";
            concreteSubtypes: "GithubCommentStoryMapping";
            registryName: "GithubCommentStoryMapping";
        };
        GithubIntegrationSpaceSettings: {
            supertypes: "GithubIntegrationSpaceSettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "GithubIntegrationSpaceSettings";
            concreteSubtypes: "GithubIntegrationSpaceSettings";
            registryName: "GithubIntegrationSpaceSettings";
        };
        VcsPullRequest: {
            supertypes: "VcsPullRequest" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TVcsLinkable">;
            subtypes: "VcsPullRequest" | Subtypes<"GithubPullRequest">;
            concreteSubtypes: ConcreteSubtypes<"GithubPullRequest">;
            registryName: "VcsPullRequest";
        };
        GithubPullRequest: {
            supertypes: "GithubPullRequest" | Supertypes<ObjectHierarchyModel, "VcsPullRequest">;
            subtypes: "GithubPullRequest";
            concreteSubtypes: "GithubPullRequest";
            registryName: "GithubPullRequest";
        };
        VcsRepository: {
            supertypes: "VcsRepository" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "VcsRepository" | Subtypes<"GithubRepository">;
            concreteSubtypes: ConcreteSubtypes<"GithubRepository">;
            registryName: "VcsRepository";
        };
        GithubRepository: {
            supertypes: "GithubRepository" | Supertypes<ObjectHierarchyModel, "VcsRepository">;
            subtypes: "GithubRepository";
            concreteSubtypes: "GithubRepository";
            registryName: "GithubRepository";
        };
        GithubUser: {
            supertypes: "GithubUser" | Supertypes<ObjectHierarchyModel, "AbstractExternalUser">;
            subtypes: "GithubUser";
            concreteSubtypes: "GithubUser";
            registryName: "GithubUser";
        };
        GithubUserProfile: {
            supertypes: "GithubUserProfile" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "GithubUserProfile";
            concreteSubtypes: "GithubUserProfile";
            registryName: "GithubUserProfile";
        };
        GiveAdminAccessToDeactivatedUsersTasksRemoteJobStatus: {
            supertypes: "GiveAdminAccessToDeactivatedUsersTasksRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "GiveAdminAccessToDeactivatedUsersTasksRemoteJobStatus";
            concreteSubtypes: "GiveAdminAccessToDeactivatedUsersTasksRemoteJobStatus";
            registryName: "GiveAdminAccessToDeactivatedUsersTasksRemoteJobStatus";
        };
        GlobalIndexRecord: {
            supertypes: "GlobalIndexRecord" | Supertypes<ObjectHierarchyModel, "WorldObject">;
            subtypes: "GlobalIndexRecord";
            concreteSubtypes: "GlobalIndexRecord";
            registryName: "GlobalIndexRecord";
        };
        GlobalTimeTrackingCategory: {
            supertypes: "GlobalTimeTrackingCategory" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "GlobalTimeTrackingCategory";
            concreteSubtypes: "GlobalTimeTrackingCategory";
            registryName: "GlobalTimeTrackingCategory";
        };
        TGoal: {
            supertypes: "TGoal" | Supertypes<ObjectHierarchyModel, "CustomFieldDirectObject">;
            subtypes: "TGoal" | Subtypes<"Goal"> | Subtypes<"GoalRecipe">;
            concreteSubtypes: ConcreteSubtypes<"Goal"> | ConcreteSubtypes<"GoalRecipe">;
            registryName: "TGoal";
        };
        TReferenceable: {
            supertypes: "TReferenceable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TReferenceableOrDynamicValue"> | Supertypes<ObjectHierarchyModel, "TNameable">;
            subtypes: "TReferenceable" | Subtypes<"Goal"> | Subtypes<"Portfolio"> | Subtypes<"Pot"> | Subtypes<"RecordItem"> | Subtypes<"Task"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"Goal"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"RecordItem"> | ConcreteSubtypes<"Task"> | ConcreteSubtypes<"Team">;
            registryName: "TReferenceable";
        };
        TBroadcaster: {
            supertypes: "TBroadcaster" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TBroadcastRecipient">;
            subtypes: "TBroadcaster" | Subtypes<"TConfigurableBroadcaster">;
            concreteSubtypes: ConcreteSubtypes<"TConfigurableBroadcaster">;
            registryName: "TBroadcaster";
        };
        TConfigurableBroadcaster: {
            supertypes: "TConfigurableBroadcaster" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TBroadcaster">;
            subtypes: "TConfigurableBroadcaster" | Subtypes<"Goal"> | Subtypes<"Portfolio"> | Subtypes<"Pot">;
            concreteSubtypes: ConcreteSubtypes<"Goal"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Pot">;
            registryName: "TConfigurableBroadcaster";
        };
        Goal: {
            supertypes: "Goal" | Supertypes<ObjectHierarchyModel, "AsanaStateObject"> | Supertypes<ObjectHierarchyModel, "Shareable"> | Supertypes<ObjectHierarchyModel, "Heartable"> | Supertypes<ObjectHierarchyModel, "TAutomationMembershipTarget"> | Supertypes<ObjectHierarchyModel, "TFavoriteable"> | Supertypes<ObjectHierarchyModel, "TGoal"> | Supertypes<ObjectHierarchyModel, "TPageHeaderable"> | Supertypes<ObjectHierarchyModel, "TScpResource"> | Supertypes<ObjectHierarchyModel, "TNameable"> | Supertypes<ObjectHierarchyModel, "TReferenceable"> | Supertypes<ObjectHierarchyModel, "TCanHaveCustomFieldValues"> | Supertypes<ObjectHierarchyModel, "TPlanObject"> | Supertypes<ObjectHierarchyModel, "TConfigurableBroadcaster">;
            subtypes: "Goal";
            concreteSubtypes: "Goal";
            registryName: "Goal";
        };
        GoalDefaultViewerRoleChangedStory: {
            supertypes: "GoalDefaultViewerRoleChangedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "GoalDefaultViewerRoleChangedStory";
            concreteSubtypes: "GoalDefaultViewerRoleChangedStory";
            registryName: "GoalDefaultViewerRoleChangedStory";
        };
        GoalStringPropertyChangedStory: {
            supertypes: "GoalStringPropertyChangedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "GoalStringPropertyChangedStory" | Subtypes<"GoalDescriptionChangedStory"> | Subtypes<"GoalNameChangedStory">;
            concreteSubtypes: "GoalStringPropertyChangedStory" | ConcreteSubtypes<"GoalDescriptionChangedStory"> | ConcreteSubtypes<"GoalNameChangedStory">;
            registryName: "GoalStringPropertyChangedStory";
        };
        GoalDescriptionChangedStory: {
            supertypes: "GoalDescriptionChangedStory" | Supertypes<ObjectHierarchyModel, "GoalStringPropertyChangedStory">;
            subtypes: "GoalDescriptionChangedStory";
            concreteSubtypes: "GoalDescriptionChangedStory";
            registryName: "GoalDescriptionChangedStory";
        };
        GoalDueDateChangedStory: {
            supertypes: "GoalDueDateChangedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "GoalDueDateChangedStory";
            concreteSubtypes: "GoalDueDateChangedStory";
            registryName: "GoalDueDateChangedStory";
        };
        GoalRelationship: {
            supertypes: "GoalRelationship" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "GoalRelationship" | Subtypes<"GoalGoalRelationship"> | Subtypes<"GoalWorkRelationship">;
            concreteSubtypes: ConcreteSubtypes<"GoalGoalRelationship"> | ConcreteSubtypes<"GoalWorkRelationship">;
            registryName: "GoalRelationship";
        };
        GoalGoalRelationship: {
            supertypes: "GoalGoalRelationship" | Supertypes<ObjectHierarchyModel, "GoalRelationship">;
            subtypes: "GoalGoalRelationship";
            concreteSubtypes: "GoalGoalRelationship";
            registryName: "GoalGoalRelationship";
        };
        GoalHeartedStory: {
            supertypes: "GoalHeartedStory" | Supertypes<ObjectHierarchyModel, "ItemHeartedStory">;
            subtypes: "GoalHeartedStory";
            concreteSubtypes: "GoalHeartedStory";
            registryName: "GoalHeartedStory";
        };
        GoalMemberAddedStory: {
            supertypes: "GoalMemberAddedStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "GoalMemberAddedStory";
            concreteSubtypes: "GoalMemberAddedStory";
            registryName: "GoalMemberAddedStory";
        };
        GoalMembership: {
            supertypes: "GoalMembership" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "GoalMembership";
            concreteSubtypes: "GoalMembership";
            registryName: "GoalMembership";
        };
        GoalMembershipRecipe: {
            supertypes: "GoalMembershipRecipe" | Supertypes<ObjectHierarchyModel, "AbstractRecipe">;
            subtypes: "GoalMembershipRecipe";
            concreteSubtypes: "GoalMembershipRecipe";
            registryName: "GoalMembershipRecipe";
        };
        GoalMetricChangedStory: {
            supertypes: "GoalMetricChangedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "GoalMetricChangedStory";
            concreteSubtypes: "GoalMetricChangedStory";
            registryName: "GoalMetricChangedStory";
        };
        GoalMetricSnapshot: {
            supertypes: "GoalMetricSnapshot" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "GoalMetricSnapshot";
            concreteSubtypes: "GoalMetricSnapshot";
            registryName: "GoalMetricSnapshot";
        };
        GoalMetricValueChangedStory: {
            supertypes: "GoalMetricValueChangedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "GoalMetricValueChangedStory";
            concreteSubtypes: "GoalMetricValueChangedStory";
            registryName: "GoalMetricValueChangedStory";
        };
        GoalNameChangedStory: {
            supertypes: "GoalNameChangedStory" | Supertypes<ObjectHierarchyModel, "GoalStringPropertyChangedStory">;
            subtypes: "GoalNameChangedStory";
            concreteSubtypes: "GoalNameChangedStory";
            registryName: "GoalNameChangedStory";
        };
        GoalOwnerRemovedStory: {
            supertypes: "GoalOwnerRemovedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "GoalOwnerRemovedStory";
            concreteSubtypes: "GoalOwnerRemovedStory";
            registryName: "GoalOwnerRemovedStory";
        };
        GoalOwnerSetStory: {
            supertypes: "GoalOwnerSetStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "GoalOwnerSetStory";
            concreteSubtypes: "GoalOwnerSetStory";
            registryName: "GoalOwnerSetStory";
        };
        GoalPrivacyChangedStory: {
            supertypes: "GoalPrivacyChangedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "GoalPrivacyChangedStory";
            concreteSubtypes: "GoalPrivacyChangedStory";
            registryName: "GoalPrivacyChangedStory";
        };
        GoalRelationshipStory: {
            supertypes: "GoalRelationshipStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "GoalRelationshipStory" | Subtypes<"GoalProgressContributionWeightChangedStory"> | Subtypes<"GoalRelationshipAddedStory"> | Subtypes<"GoalRelationshipRemovedStory">;
            concreteSubtypes: ConcreteSubtypes<"GoalProgressContributionWeightChangedStory"> | ConcreteSubtypes<"GoalRelationshipAddedStory"> | ConcreteSubtypes<"GoalRelationshipRemovedStory">;
            registryName: "GoalRelationshipStory";
        };
        GoalProgressContributionWeightChangedStory: {
            supertypes: "GoalProgressContributionWeightChangedStory" | Supertypes<ObjectHierarchyModel, "GoalRelationshipStory">;
            subtypes: "GoalProgressContributionWeightChangedStory";
            concreteSubtypes: "GoalProgressContributionWeightChangedStory";
            registryName: "GoalProgressContributionWeightChangedStory";
        };
        GoalRecipe: {
            supertypes: "GoalRecipe" | Supertypes<ObjectHierarchyModel, "AbstractRecipe"> | Supertypes<ObjectHierarchyModel, "TCanHaveCustomFieldValues"> | Supertypes<ObjectHierarchyModel, "TGoal">;
            subtypes: "GoalRecipe";
            concreteSubtypes: "GoalRecipe";
            registryName: "GoalRecipe";
        };
        GoalRelationshipAddedStory: {
            supertypes: "GoalRelationshipAddedStory" | Supertypes<ObjectHierarchyModel, "GoalRelationshipStory">;
            subtypes: "GoalRelationshipAddedStory";
            concreteSubtypes: "GoalRelationshipAddedStory";
            registryName: "GoalRelationshipAddedStory";
        };
        GoalRelationshipRemovedStory: {
            supertypes: "GoalRelationshipRemovedStory" | Supertypes<ObjectHierarchyModel, "GoalRelationshipStory">;
            subtypes: "GoalRelationshipRemovedStory";
            concreteSubtypes: "GoalRelationshipRemovedStory";
            registryName: "GoalRelationshipRemovedStory";
        };
        GoalStatusChangedStory: {
            supertypes: "GoalStatusChangedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "GoalStatusChangedStory";
            concreteSubtypes: "GoalStatusChangedStory";
            registryName: "GoalStatusChangedStory";
        };
        GoalTeamChangedStory: {
            supertypes: "GoalTeamChangedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "GoalTeamChangedStory";
            concreteSubtypes: "GoalTeamChangedStory";
            registryName: "GoalTeamChangedStory";
        };
        GoalTeamViewSetting: {
            supertypes: "GoalTeamViewSetting" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "GoalTeamViewSetting";
            concreteSubtypes: "GoalTeamViewSetting";
            registryName: "GoalTeamViewSetting";
        };
        GoalTemplateConfiguration: {
            supertypes: "GoalTemplateConfiguration" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "GoalTemplateConfiguration";
            concreteSubtypes: "GoalTemplateConfiguration";
            registryName: "GoalTemplateConfiguration";
        };
        GoalTimePeriodChangedStory: {
            supertypes: "GoalTimePeriodChangedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "GoalTimePeriodChangedStory";
            concreteSubtypes: "GoalTimePeriodChangedStory";
            registryName: "GoalTimePeriodChangedStory";
        };
        GoalTimingChangedStory: {
            supertypes: "GoalTimingChangedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "GoalTimingChangedStory";
            concreteSubtypes: "GoalTimingChangedStory";
            registryName: "GoalTimingChangedStory";
        };
        GoalTypeChangedStory: {
            supertypes: "GoalTypeChangedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "GoalTypeChangedStory";
            concreteSubtypes: "GoalTypeChangedStory";
            registryName: "GoalTypeChangedStory";
        };
        GoalWidget: {
            supertypes: "GoalWidget" | Supertypes<ObjectHierarchyModel, "Widget">;
            subtypes: "GoalWidget";
            concreteSubtypes: "GoalWidget";
            registryName: "GoalWidget";
        };
        GoalWorkRelationship: {
            supertypes: "GoalWorkRelationship" | Supertypes<ObjectHierarchyModel, "GoalRelationship">;
            subtypes: "GoalWorkRelationship";
            concreteSubtypes: "GoalWorkRelationship";
            registryName: "GoalWorkRelationship";
        };
        GoalsExportRequest: {
            supertypes: "GoalsExportRequest" | Supertypes<ObjectHierarchyModel, "AbstractExportRequest">;
            subtypes: "GoalsExportRequest";
            concreteSubtypes: "GoalsExportRequest";
            registryName: "GoalsExportRequest";
        };
        GoogleChatSubscription: {
            supertypes: "GoogleChatSubscription" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "GoogleChatSubscription";
            concreteSubtypes: "GoogleChatSubscription";
            registryName: "GoogleChatSubscription";
        };
        HasAssetAutomationCondition: {
            supertypes: "HasAssetAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition">;
            subtypes: "HasAssetAutomationCondition";
            concreteSubtypes: "HasAssetAutomationCondition";
            registryName: "HasAssetAutomationCondition";
        };
        HasCommentStoryAutomationCondition: {
            supertypes: "HasCommentStoryAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition">;
            subtypes: "HasCommentStoryAutomationCondition";
            concreteSubtypes: "HasCommentStoryAutomationCondition";
            registryName: "HasCommentStoryAutomationCondition";
        };
        Heart: {
            supertypes: "Heart" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "Heart";
            concreteSubtypes: "Heart";
            registryName: "Heart";
        };
        HttpRequestAutomationTrigger: {
            supertypes: "HttpRequestAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "HttpRequestAutomationTrigger";
            concreteSubtypes: "HttpRequestAutomationTrigger";
            registryName: "HttpRequestAutomationTrigger";
        };
        HttpRequestAutomationTriggerEndpoint: {
            supertypes: "HttpRequestAutomationTriggerEndpoint" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "HttpRequestAutomationTriggerEndpoint";
            concreteSubtypes: "HttpRequestAutomationTriggerEndpoint";
            registryName: "HttpRequestAutomationTriggerEndpoint";
        };
        IfElseFlowControlAutomationAction: {
            supertypes: "IfElseFlowControlAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "IfElseFlowControlAutomationAction";
            concreteSubtypes: "IfElseFlowControlAutomationAction";
            registryName: "IfElseFlowControlAutomationAction";
        };
        ImportRemoteJobStatus: {
            supertypes: "ImportRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "ImportRemoteJobStatus";
            concreteSubtypes: "ImportRemoteJobStatus";
            registryName: "ImportRemoteJobStatus";
        };
        ImportableProjectUnguessableLink: {
            supertypes: "ImportableProjectUnguessableLink" | Supertypes<ObjectHierarchyModel, "UnguessableLink">;
            subtypes: "ImportableProjectUnguessableLink";
            concreteSubtypes: "ImportableProjectUnguessableLink";
            registryName: "ImportableProjectUnguessableLink";
        };
        Inbox: {
            supertypes: "Inbox" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "MultiViewable">;
            subtypes: "Inbox";
            concreteSubtypes: "Inbox";
            registryName: "Inbox";
        };
        InboxOnboardingAutomationStory: {
            supertypes: "InboxOnboardingAutomationStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "InboxOnboardingAutomationStory";
            concreteSubtypes: "InboxOnboardingAutomationStory";
            registryName: "InboxOnboardingAutomationStory";
        };
        InboxOnboardingIntegrationsStory: {
            supertypes: "InboxOnboardingIntegrationsStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "InboxOnboardingIntegrationsStory";
            concreteSubtypes: "InboxOnboardingIntegrationsStory";
            registryName: "InboxOnboardingIntegrationsStory";
        };
        InboxStartStateStory: {
            supertypes: "InboxStartStateStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "InboxStartStateStory";
            concreteSubtypes: "InboxStartStateStory";
            registryName: "InboxStartStateStory";
        };
        IncomingEmailRecord: {
            supertypes: "IncomingEmailRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "IncomingEmailRecord";
            concreteSubtypes: "IncomingEmailRecord";
            registryName: "IncomingEmailRecord";
        };
        IncrementalWorkOutput: {
            supertypes: "IncrementalWorkOutput" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "IncrementalWorkOutput";
            concreteSubtypes: "IncrementalWorkOutput";
            registryName: "IncrementalWorkOutput";
        };
        InlineDiscussion: {
            supertypes: "InlineDiscussion" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TCommentable"> | Supertypes<ObjectHierarchyModel, "TStoryParent">;
            subtypes: "InlineDiscussion";
            concreteSubtypes: "InlineDiscussion";
            registryName: "InlineDiscussion";
        };
        InstantiatePortfolioTemplateConfigurationRemoteJobStatus: {
            supertypes: "InstantiatePortfolioTemplateConfigurationRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "InstantiatePortfolioTemplateConfigurationRemoteJobStatus";
            concreteSubtypes: "InstantiatePortfolioTemplateConfigurationRemoteJobStatus";
            registryName: "InstantiatePortfolioTemplateConfigurationRemoteJobStatus";
        };
        InstantiateProjectTemplateConfigurationRemoteJobStatus: {
            supertypes: "InstantiateProjectTemplateConfigurationRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "InstantiateProjectTemplateConfigurationRemoteJobStatus";
            concreteSubtypes: "InstantiateProjectTemplateConfigurationRemoteJobStatus";
            registryName: "InstantiateProjectTemplateConfigurationRemoteJobStatus";
        };
        InstantiateTemplateTaskRemoteJobStatus: {
            supertypes: "InstantiateTemplateTaskRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "InstantiateTemplateTaskRemoteJobStatus";
            concreteSubtypes: "InstantiateTemplateTaskRemoteJobStatus";
            registryName: "InstantiateTemplateTaskRemoteJobStatus";
        };
        IntakeAppProjectMembership: {
            supertypes: "IntakeAppProjectMembership" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "IntakeAppProjectMembership";
            concreteSubtypes: "IntakeAppProjectMembership";
            registryName: "IntakeAppProjectMembership";
        };
        IntegrationGoalMetric: {
            supertypes: "IntegrationGoalMetric" | Supertypes<ObjectHierarchyModel, "GoalMetric">;
            subtypes: "IntegrationGoalMetric";
            concreteSubtypes: "IntegrationGoalMetric";
            registryName: "IntegrationGoalMetric";
        };
        InviteAcceptedStory: {
            supertypes: "InviteAcceptedStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "InviteAcceptedStory";
            concreteSubtypes: "InviteAcceptedStory";
            registryName: "InviteAcceptedStory";
        };
        IpAddressRange: {
            supertypes: "IpAddressRange" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "IpAddressRange";
            concreteSubtypes: "IpAddressRange";
            registryName: "IpAddressRange";
        };
        IpAllowlistSettings: {
            supertypes: "IpAllowlistSettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "IpAllowlistSettings";
            concreteSubtypes: "IpAllowlistSettings";
            registryName: "IpAllowlistSettings";
        };
        ItPrototypeAssigneeSlackNotificationAutomationAction: {
            supertypes: "ItPrototypeAssigneeSlackNotificationAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "ItPrototypeAssigneeSlackNotificationAutomationAction";
            concreteSubtypes: "ItPrototypeAssigneeSlackNotificationAutomationAction";
            registryName: "ItPrototypeAssigneeSlackNotificationAutomationAction";
        };
        ItPrototypeChat: {
            supertypes: "ItPrototypeChat" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ItPrototypeChat";
            concreteSubtypes: "ItPrototypeChat";
            registryName: "ItPrototypeChat";
        };
        ItPrototypeDomainSettings: {
            supertypes: "ItPrototypeDomainSettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ItPrototypeDomainSettings";
            concreteSubtypes: "ItPrototypeDomainSettings";
            registryName: "ItPrototypeDomainSettings";
        };
        ItPrototypeLastCommentActionAutomationAction: {
            supertypes: "ItPrototypeLastCommentActionAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "ItPrototypeLastCommentActionAutomationAction";
            concreteSubtypes: "ItPrototypeLastCommentActionAutomationAction";
            registryName: "ItPrototypeLastCommentActionAutomationAction";
        };
        ItPrototypeOnTicketStatusChangedAutomationAction: {
            supertypes: "ItPrototypeOnTicketStatusChangedAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "ItPrototypeOnTicketStatusChangedAutomationAction";
            concreteSubtypes: "ItPrototypeOnTicketStatusChangedAutomationAction";
            registryName: "ItPrototypeOnTicketStatusChangedAutomationAction";
        };
        ItPrototypeSendTicketCommentToSlackThreadAutomationAction: {
            supertypes: "ItPrototypeSendTicketCommentToSlackThreadAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "ItPrototypeSendTicketCommentToSlackThreadAutomationAction";
            concreteSubtypes: "ItPrototypeSendTicketCommentToSlackThreadAutomationAction";
            registryName: "ItPrototypeSendTicketCommentToSlackThreadAutomationAction";
        };
        ItPrototypeSlackCreateTicketAutomationAction: {
            supertypes: "ItPrototypeSlackCreateTicketAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "ItPrototypeSlackCreateTicketAutomationAction";
            concreteSubtypes: "ItPrototypeSlackCreateTicketAutomationAction";
            registryName: "ItPrototypeSlackCreateTicketAutomationAction";
        };
        ItPrototypeSlackEmojiReactionAutomationAction: {
            supertypes: "ItPrototypeSlackEmojiReactionAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "ItPrototypeSlackEmojiReactionAutomationAction";
            concreteSubtypes: "ItPrototypeSlackEmojiReactionAutomationAction";
            registryName: "ItPrototypeSlackEmojiReactionAutomationAction";
        };
        ItPrototypeSlackThreadReplyAutomationAction: {
            supertypes: "ItPrototypeSlackThreadReplyAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "ItPrototypeSlackThreadReplyAutomationAction";
            concreteSubtypes: "ItPrototypeSlackThreadReplyAutomationAction";
            registryName: "ItPrototypeSlackThreadReplyAutomationAction";
        };
        ItPrototypeTicketProperties: {
            supertypes: "ItPrototypeTicketProperties" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ItPrototypeTicketProperties";
            concreteSubtypes: "ItPrototypeTicketProperties";
            registryName: "ItPrototypeTicketProperties";
        };
        ItemAddedToPortfolioAutomationTrigger: {
            supertypes: "ItemAddedToPortfolioAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "ItemAddedToPortfolioAutomationTrigger";
            concreteSubtypes: "ItemAddedToPortfolioAutomationTrigger";
            registryName: "ItemAddedToPortfolioAutomationTrigger";
        };
        ItemArchivedAutomationTrigger: {
            supertypes: "ItemArchivedAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "ItemArchivedAutomationTrigger";
            concreteSubtypes: "ItemArchivedAutomationTrigger";
            registryName: "ItemArchivedAutomationTrigger";
        };
        ItemDueDateChangedAutomationTrigger: {
            supertypes: "ItemDueDateChangedAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "ItemDueDateChangedAutomationTrigger";
            concreteSubtypes: "ItemDueDateChangedAutomationTrigger";
            registryName: "ItemDueDateChangedAutomationTrigger";
        };
        ItemDueDateSetAutomationCondition: {
            supertypes: "ItemDueDateSetAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition">;
            subtypes: "ItemDueDateSetAutomationCondition";
            concreteSubtypes: "ItemDueDateSetAutomationCondition";
            registryName: "ItemDueDateSetAutomationCondition";
        };
        TDomainUserComparisonCondition: {
            supertypes: "TDomainUserComparisonCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition">;
            subtypes: "TDomainUserComparisonCondition" | Subtypes<"ItemOwnerAutomationCondition">;
            concreteSubtypes: ConcreteSubtypes<"ItemOwnerAutomationCondition">;
            registryName: "TDomainUserComparisonCondition";
        };
        ItemOwnerAutomationCondition: {
            supertypes: "ItemOwnerAutomationCondition" | Supertypes<ObjectHierarchyModel, "TDomainUserComparisonCondition">;
            subtypes: "ItemOwnerAutomationCondition";
            concreteSubtypes: "ItemOwnerAutomationCondition";
            registryName: "ItemOwnerAutomationCondition";
        };
        ItemOwnerChangedAutomationTrigger: {
            supertypes: "ItemOwnerChangedAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "ItemOwnerChangedAutomationTrigger";
            concreteSubtypes: "ItemOwnerChangedAutomationTrigger";
            registryName: "ItemOwnerChangedAutomationTrigger";
        };
        ItemRemovedFromPortfolioAutomationTrigger: {
            supertypes: "ItemRemovedFromPortfolioAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "ItemRemovedFromPortfolioAutomationTrigger";
            concreteSubtypes: "ItemRemovedFromPortfolioAutomationTrigger";
            registryName: "ItemRemovedFromPortfolioAutomationTrigger";
        };
        ItemStatusAddedAutomationTrigger: {
            supertypes: "ItemStatusAddedAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "ItemStatusAddedAutomationTrigger";
            concreteSubtypes: "ItemStatusAddedAutomationTrigger";
            registryName: "ItemStatusAddedAutomationTrigger";
        };
        ItemStatusAutomationCondition: {
            supertypes: "ItemStatusAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition">;
            subtypes: "ItemStatusAutomationCondition";
            concreteSubtypes: "ItemStatusAutomationCondition";
            registryName: "ItemStatusAutomationCondition";
        };
        JoinTeamRequest: {
            supertypes: "JoinTeamRequest" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "JoinTeamRequest";
            concreteSubtypes: "JoinTeamRequest";
            registryName: "JoinTeamRequest";
        };
        JoinTeamRequestStatusStory: {
            supertypes: "JoinTeamRequestStatusStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "JoinTeamRequestStatusStory";
            concreteSubtypes: "JoinTeamRequestStatusStory";
            registryName: "JoinTeamRequestStatusStory";
        };
        KnowledgeEntry: {
            supertypes: "KnowledgeEntry" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TextEditable">;
            subtypes: "KnowledgeEntry";
            concreteSubtypes: "KnowledgeEntry";
            registryName: "KnowledgeEntry";
        };
        KnowledgeSource: {
            supertypes: "KnowledgeSource" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "KnowledgeSource";
            concreteSubtypes: "KnowledgeSource";
            registryName: "KnowledgeSource";
        };
        LicenseControl: {
            supertypes: "LicenseControl" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "LicenseControl";
            concreteSubtypes: "LicenseControl";
            registryName: "LicenseControl";
        };
        LicenseRequest: {
            supertypes: "LicenseRequest" | Supertypes<ObjectHierarchyModel, "ActionRequest"> | Supertypes<ObjectHierarchyModel, "PartyLicenseContextObjectGroupable">;
            subtypes: "LicenseRequest";
            concreteSubtypes: "LicenseRequest";
            registryName: "LicenseRequest";
        };
        LicenseRequestResponse: {
            supertypes: "LicenseRequestResponse" | Supertypes<ObjectHierarchyModel, "ActionResponse">;
            subtypes: "LicenseRequestResponse";
            concreteSubtypes: "LicenseRequestResponse";
            registryName: "LicenseRequestResponse";
        };
        LikeObjectAmpEmailLink: {
            supertypes: "LikeObjectAmpEmailLink" | Supertypes<ObjectHierarchyModel, "DomainUserAbstractAmpEmailLink">;
            subtypes: "LikeObjectAmpEmailLink";
            concreteSubtypes: "LikeObjectAmpEmailLink";
            registryName: "LikeObjectAmpEmailLink";
        };
        LinkPreview: {
            supertypes: "LinkPreview" | Supertypes<ObjectHierarchyModel, "ThumbnailObject">;
            subtypes: "LinkPreview";
            concreteSubtypes: "LinkPreview";
            registryName: "LinkPreview";
        };
        ListSnapshot: {
            supertypes: "ListSnapshot" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ListSnapshot";
            concreteSubtypes: "ListSnapshot";
            registryName: "ListSnapshot";
        };
        ListSnapshotEntry: {
            supertypes: "ListSnapshotEntry" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ListSnapshotEntry" | Subtypes<"ListSnapshotProjectEntry"> | Subtypes<"ListSnapshotTaskEntry">;
            concreteSubtypes: ConcreteSubtypes<"ListSnapshotProjectEntry"> | ConcreteSubtypes<"ListSnapshotTaskEntry">;
            registryName: "ListSnapshotEntry";
        };
        ListSnapshotProjectEntry: {
            supertypes: "ListSnapshotProjectEntry" | Supertypes<ObjectHierarchyModel, "ListSnapshotEntry">;
            subtypes: "ListSnapshotProjectEntry";
            concreteSubtypes: "ListSnapshotProjectEntry";
            registryName: "ListSnapshotProjectEntry";
        };
        ListSnapshotTaskEntry: {
            supertypes: "ListSnapshotTaskEntry" | Supertypes<ObjectHierarchyModel, "ListSnapshotEntry">;
            subtypes: "ListSnapshotTaskEntry";
            concreteSubtypes: "ListSnapshotTaskEntry";
            registryName: "ListSnapshotTaskEntry";
        };
        LlmActivityDigest: {
            supertypes: "LlmActivityDigest" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TStoryParent">;
            subtypes: "LlmActivityDigest";
            concreteSubtypes: "LlmActivityDigest";
            registryName: "LlmActivityDigest";
        };
        LlmActivityDigestGeneratedStory: {
            supertypes: "LlmActivityDigestGeneratedStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "LlmActivityDigestGeneratedStory";
            concreteSubtypes: "LlmActivityDigestGeneratedStory";
            registryName: "LlmActivityDigestGeneratedStory";
        };
        LlmActivityDigestOptIn: {
            supertypes: "LlmActivityDigestOptIn" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "LlmActivityDigestOptIn";
            concreteSubtypes: "LlmActivityDigestOptIn";
            registryName: "LlmActivityDigestOptIn";
        };
        LlmAgentAutomationMemory: {
            supertypes: "LlmAgentAutomationMemory" | Supertypes<ObjectHierarchyModel, "TAgentExecutionRecord">;
            subtypes: "LlmAgentAutomationMemory";
            concreteSubtypes: "LlmAgentAutomationMemory";
            registryName: "LlmAgentAutomationMemory";
        };
        LlmAgentExecution: {
            supertypes: "LlmAgentExecution" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TAgentExecutionRecord">;
            subtypes: "LlmAgentExecution";
            concreteSubtypes: "LlmAgentExecution";
            registryName: "LlmAgentExecution";
        };
        LlmAgentMessage: {
            supertypes: "LlmAgentMessage" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TS3Contentable"> | Supertypes<ObjectHierarchyModel, "AttachmentTargetable"> | Supertypes<ObjectHierarchyModel, "ActionRequestable">;
            subtypes: "LlmAgentMessage";
            concreteSubtypes: "LlmAgentMessage";
            registryName: "LlmAgentMessage";
        };
        LlmAgentMessageDraft: {
            supertypes: "LlmAgentMessageDraft" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TextEditable">;
            subtypes: "LlmAgentMessageDraft";
            concreteSubtypes: "LlmAgentMessageDraft";
            registryName: "LlmAgentMessageDraft";
        };
        LlmAgentMessageable: {
            supertypes: "LlmAgentMessageable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "LlmAgentMessageable" | Subtypes<"ToolProcess">;
            concreteSubtypes: ConcreteSubtypes<"ToolProcess">;
            registryName: "LlmAgentMessageable";
        };
        LlmAgentThread: {
            supertypes: "LlmAgentThread" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TLlmAgentThread">;
            subtypes: "LlmAgentThread";
            concreteSubtypes: "LlmAgentThread";
            registryName: "LlmAgentThread";
        };
        LlmAgentThreadCreatedObject: {
            supertypes: "LlmAgentThreadCreatedObject" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "LlmAgentThreadCreatedObject";
            concreteSubtypes: "LlmAgentThreadCreatedObject";
            registryName: "LlmAgentThreadCreatedObject";
        };
        LlmAskQuestion: {
            supertypes: "LlmAskQuestion" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "LlmAskQuestion";
            concreteSubtypes: "LlmAskQuestion";
            registryName: "LlmAskQuestion";
        };
        LlmAutomationCondition: {
            supertypes: "LlmAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition"> | Supertypes<ObjectHierarchyModel, "TGuidanceCompilationTarget">;
            subtypes: "LlmAutomationCondition";
            concreteSubtypes: "LlmAutomationCondition";
            registryName: "LlmAutomationCondition";
        };
        LlmComposeStatusUpdateExecution: {
            supertypes: "LlmComposeStatusUpdateExecution" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "LlmComposeStatusUpdateExecution";
            concreteSubtypes: "LlmComposeStatusUpdateExecution";
            registryName: "LlmComposeStatusUpdateExecution";
        };
        LlmCustomPropertiesRecommendation: {
            supertypes: "LlmCustomPropertiesRecommendation" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "LlmCustomPropertiesRecommendation";
            concreteSubtypes: "LlmCustomPropertiesRecommendation";
            registryName: "LlmCustomPropertiesRecommendation";
        };
        LlmExecutionFeedback: {
            supertypes: "LlmExecutionFeedback" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "LlmExecutionFeedback";
            concreteSubtypes: "LlmExecutionFeedback";
            registryName: "LlmExecutionFeedback";
        };
        LlmExecutionRecord: {
            supertypes: "LlmExecutionRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TCreator">;
            subtypes: "LlmExecutionRecord";
            concreteSubtypes: "LlmExecutionRecord";
            registryName: "LlmExecutionRecord";
        };
        LlmFillInCustomPropertyValuesExecution: {
            supertypes: "LlmFillInCustomPropertyValuesExecution" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "LlmFillInCustomPropertyValuesExecution";
            concreteSubtypes: "LlmFillInCustomPropertyValuesExecution";
            registryName: "LlmFillInCustomPropertyValuesExecution";
        };
        LlmGoalRecommendation: {
            supertypes: "LlmGoalRecommendation" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "LlmGoalRecommendation";
            concreteSubtypes: "LlmGoalRecommendation";
            registryName: "LlmGoalRecommendation";
        };
        LlmGuidanceAutomationAction: {
            supertypes: "LlmGuidanceAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction"> | Supertypes<ObjectHierarchyModel, "AttachmentTargetable"> | Supertypes<ObjectHierarchyModel, "TGuidanceCompilationTarget"> | Supertypes<ObjectHierarchyModel, "TAutomationActionContainer">;
            subtypes: "LlmGuidanceAutomationAction";
            concreteSubtypes: "LlmGuidanceAutomationAction";
            registryName: "LlmGuidanceAutomationAction";
        };
        LlmGuidanceAutomationActionRecord: {
            supertypes: "LlmGuidanceAutomationActionRecord" | Supertypes<ObjectHierarchyModel, "AbstractAutomationActionRecord">;
            subtypes: "LlmGuidanceAutomationActionRecord";
            concreteSubtypes: "LlmGuidanceAutomationActionRecord";
            registryName: "LlmGuidanceAutomationActionRecord";
        };
        LlmInboxSummary: {
            supertypes: "LlmInboxSummary" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "LlmInboxSummary";
            concreteSubtypes: "LlmInboxSummary";
            registryName: "LlmInboxSummary";
        };
        LlmNeedsYourAttentionRecommendationCache: {
            supertypes: "LlmNeedsYourAttentionRecommendationCache" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "LlmNeedsYourAttentionRecommendationCache";
            concreteSubtypes: "LlmNeedsYourAttentionRecommendationCache";
            registryName: "LlmNeedsYourAttentionRecommendationCache";
        };
        LlmNeedsYourAttentionRecommendationEntry: {
            supertypes: "LlmNeedsYourAttentionRecommendationEntry" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "LlmNeedsYourAttentionRecommendationEntry";
            concreteSubtypes: "LlmNeedsYourAttentionRecommendationEntry";
            registryName: "LlmNeedsYourAttentionRecommendationEntry";
        };
        LlmNoteRecommendation: {
            supertypes: "LlmNoteRecommendation" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "LlmNoteRecommendation";
            concreteSubtypes: "LlmNoteRecommendation";
            registryName: "LlmNoteRecommendation";
        };
        LlmProjectCreationRecommendation: {
            supertypes: "LlmProjectCreationRecommendation" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "LlmProjectCreationRecommendation";
            concreteSubtypes: "LlmProjectCreationRecommendation";
            registryName: "LlmProjectCreationRecommendation";
        };
        LlmRefusalStory: {
            supertypes: "LlmRefusalStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory"> | Supertypes<ObjectHierarchyModel, "RichTextable"> | Supertypes<ObjectHierarchyModel, "TAutomationActivityHistoryItemBaseObject">;
            subtypes: "LlmRefusalStory";
            concreteSubtypes: "LlmRefusalStory";
            registryName: "LlmRefusalStory";
        };
        LlmSubtasksRecommendation: {
            supertypes: "LlmSubtasksRecommendation" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "LlmSubtasksRecommendation";
            concreteSubtypes: "LlmSubtasksRecommendation";
            registryName: "LlmSubtasksRecommendation";
        };
        LlmSuggestedResponses: {
            supertypes: "LlmSuggestedResponses" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "LlmSuggestedResponses";
            concreteSubtypes: "LlmSuggestedResponses";
            registryName: "LlmSuggestedResponses";
        };
        LlmTeamDescription: {
            supertypes: "LlmTeamDescription" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "LlmTeamDescription";
            concreteSubtypes: "LlmTeamDescription";
            registryName: "LlmTeamDescription";
        };
        LlmTestDataExportRequest: {
            supertypes: "LlmTestDataExportRequest" | Supertypes<ObjectHierarchyModel, "AbstractExportRequest">;
            subtypes: "LlmTestDataExportRequest";
            concreteSubtypes: "LlmTestDataExportRequest";
            registryName: "LlmTestDataExportRequest";
        };
        LlmThought: {
            supertypes: "LlmThought" | Supertypes<ObjectHierarchyModel, "RichTextable"> | Supertypes<ObjectHierarchyModel, "AsanaStateObject">;
            subtypes: "LlmThought";
            concreteSubtypes: "LlmThought";
            registryName: "LlmThought";
        };
        LlmWorkImport: {
            supertypes: "LlmWorkImport" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "AttachmentTargetable">;
            subtypes: "LlmWorkImport";
            concreteSubtypes: "LlmWorkImport";
            registryName: "LlmWorkImport";
        };
        LoadObjectAmpEmailLink: {
            supertypes: "LoadObjectAmpEmailLink" | Supertypes<ObjectHierarchyModel, "DomainUserAbstractAmpEmailLink">;
            subtypes: "LoadObjectAmpEmailLink";
            concreteSubtypes: "LoadObjectAmpEmailLink";
            registryName: "LoadObjectAmpEmailLink";
        };
        LoggedOutViewLink: {
            supertypes: "LoggedOutViewLink" | Supertypes<ObjectHierarchyModel, "AuthenticatableUnguessableLink">;
            subtypes: "LoggedOutViewLink" | Subtypes<"LoggedOutProjectViewLink">;
            concreteSubtypes: ConcreteSubtypes<"LoggedOutProjectViewLink">;
            registryName: "LoggedOutViewLink";
        };
        LoggedOutProjectViewLink: {
            supertypes: "LoggedOutProjectViewLink" | Supertypes<ObjectHierarchyModel, "LoggedOutViewLink">;
            subtypes: "LoggedOutProjectViewLink";
            concreteSubtypes: "LoggedOutProjectViewLink";
            registryName: "LoggedOutProjectViewLink";
        };
        ShareLink: {
            supertypes: "ShareLink" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TStoryParent">;
            subtypes: "ShareLink" | Subtypes<"ProjectShareLink"> | Subtypes<"TeamShareLink">;
            concreteSubtypes: ConcreteSubtypes<"ProjectShareLink"> | ConcreteSubtypes<"TeamShareLink">;
            registryName: "ShareLink";
        };
        ProjectShareLink: {
            supertypes: "ProjectShareLink" | Supertypes<ObjectHierarchyModel, "ShareLink">;
            subtypes: "ProjectShareLink" | Subtypes<"LoggedOutViewProjectShareLink">;
            concreteSubtypes: "ProjectShareLink" | ConcreteSubtypes<"LoggedOutViewProjectShareLink">;
            registryName: "ProjectShareLink";
        };
        LoggedOutViewProjectShareLink: {
            supertypes: "LoggedOutViewProjectShareLink" | Supertypes<ObjectHierarchyModel, "ProjectShareLink">;
            subtypes: "LoggedOutViewProjectShareLink";
            concreteSubtypes: "LoggedOutViewProjectShareLink";
            registryName: "LoggedOutViewProjectShareLink";
        };
        Login: {
            supertypes: "Login" | Supertypes<ObjectHierarchyModel, "UserShardedWorldObject">;
            subtypes: "Login";
            concreteSubtypes: "Login";
            registryName: "Login";
        };
        MockMasterScopedWorldObject: {
            supertypes: "MockMasterScopedWorldObject" | Supertypes<ObjectHierarchyModel, "MasterShardedWorldObject">;
            subtypes: "MockMasterScopedWorldObject" | Subtypes<"LunaDbTestStateObject">;
            concreteSubtypes: "MockMasterScopedWorldObject" | ConcreteSubtypes<"LunaDbTestStateObject">;
            registryName: "MockMasterScopedWorldObject";
        };
        LunaDbTestStateObject: {
            supertypes: "LunaDbTestStateObject" | Supertypes<ObjectHierarchyModel, "MockMasterScopedWorldObject">;
            subtypes: "LunaDbTestStateObject" | Subtypes<"LunaDbTestStateObjectSub">;
            concreteSubtypes: "LunaDbTestStateObject" | ConcreteSubtypes<"LunaDbTestStateObjectSub">;
            registryName: "LunaDbTestStateObject";
        };
        LunaDbTestStateObjectSub: {
            supertypes: "LunaDbTestStateObjectSub" | Supertypes<ObjectHierarchyModel, "LunaDbTestStateObject">;
            subtypes: "LunaDbTestStateObjectSub";
            concreteSubtypes: "LunaDbTestStateObjectSub";
            registryName: "LunaDbTestStateObjectSub";
        };
        MachineLearningDomainSettings: {
            supertypes: "MachineLearningDomainSettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "MachineLearningDomainSettings";
            concreteSubtypes: "MachineLearningDomainSettings";
            registryName: "MachineLearningDomainSettings";
        };
        MachineLearningProductFeature: {
            supertypes: "MachineLearningProductFeature" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "MachineLearningProductFeature";
            concreteSubtypes: "MachineLearningProductFeature";
            registryName: "MachineLearningProductFeature";
        };
        MakeHttpRequestAutomationAction: {
            supertypes: "MakeHttpRequestAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "MakeHttpRequestAutomationAction";
            concreteSubtypes: "MakeHttpRequestAutomationAction";
            registryName: "MakeHttpRequestAutomationAction";
        };
        ManagerPlusPortfolioPromotionStory: {
            supertypes: "ManagerPlusPortfolioPromotionStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "ManagerPlusPortfolioPromotionStory";
            concreteSubtypes: "ManagerPlusPortfolioPromotionStory";
            registryName: "ManagerPlusPortfolioPromotionStory";
        };
        ManualAutomationTrigger: {
            supertypes: "ManualAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "ManualAutomationTrigger";
            concreteSubtypes: "ManualAutomationTrigger";
            registryName: "ManualAutomationTrigger";
        };
        ManualChartBenchmark: {
            supertypes: "ManualChartBenchmark" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ManualChartBenchmark";
            concreteSubtypes: "ManualChartBenchmark";
            registryName: "ManualChartBenchmark";
        };
        MarkTaskAsApprovalAutomationAction: {
            supertypes: "MarkTaskAsApprovalAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "MarkTaskAsApprovalAutomationAction";
            concreteSubtypes: "MarkTaskAsApprovalAutomationAction";
            registryName: "MarkTaskAsApprovalAutomationAction";
        };
        MentionedCommentReminderStory: {
            supertypes: "MentionedCommentReminderStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "MentionedCommentReminderStory";
            concreteSubtypes: "MentionedCommentReminderStory";
            registryName: "MentionedCommentReminderStory";
        };
        MergeAccountsEmailVerificationWorkflow: {
            supertypes: "MergeAccountsEmailVerificationWorkflow" | Supertypes<ObjectHierarchyModel, "AbstractEmailVerificationWorkflow">;
            subtypes: "MergeAccountsEmailVerificationWorkflow";
            concreteSubtypes: "MergeAccountsEmailVerificationWorkflow";
            registryName: "MergeAccountsEmailVerificationWorkflow";
        };
        MergeAccountsRemoteJobStatus: {
            supertypes: "MergeAccountsRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "MergeAccountsRemoteJobStatus";
            concreteSubtypes: "MergeAccountsRemoteJobStatus";
            registryName: "MergeAccountsRemoteJobStatus";
        };
        MobilePushSubscription: {
            supertypes: "MobilePushSubscription" | Supertypes<ObjectHierarchyModel, "PushSubscription">;
            subtypes: "MobilePushSubscription" | Subtypes<"MobileAndroidPushSubscription"> | Subtypes<"MobileIosPushSubscription">;
            concreteSubtypes: ConcreteSubtypes<"MobileAndroidPushSubscription"> | ConcreteSubtypes<"MobileIosPushSubscription">;
            registryName: "MobilePushSubscription";
        };
        MobileAndroidPushSubscription: {
            supertypes: "MobileAndroidPushSubscription" | Supertypes<ObjectHierarchyModel, "MobilePushSubscription">;
            subtypes: "MobileAndroidPushSubscription";
            concreteSubtypes: "MobileAndroidPushSubscription";
            registryName: "MobileAndroidPushSubscription";
        };
        MobileIosPushSubscription: {
            supertypes: "MobileIosPushSubscription" | Supertypes<ObjectHierarchyModel, "MobilePushSubscription">;
            subtypes: "MobileIosPushSubscription";
            concreteSubtypes: "MobileIosPushSubscription";
            registryName: "MobileIosPushSubscription";
        };
        MobileNux: {
            supertypes: "MobileNux" | Supertypes<ObjectHierarchyModel, "UserShardedWorldObject">;
            subtypes: "MobileNux";
            concreteSubtypes: "MobileNux";
            registryName: "MobileNux";
        };
        MockRdtAutomationTrigger: {
            supertypes: "MockRdtAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger"> | Supertypes<ObjectHierarchyModel, "AutomationRelativeDateTriggerable">;
            subtypes: "MockRdtAutomationTrigger";
            concreteSubtypes: "MockRdtAutomationTrigger";
            registryName: "MockRdtAutomationTrigger";
        };
        MockSelfScopedWorldObject: {
            supertypes: "MockSelfScopedWorldObject" | Supertypes<ObjectHierarchyModel, "WorldObject">;
            subtypes: "MockSelfScopedWorldObject";
            concreteSubtypes: "MockSelfScopedWorldObject";
            registryName: "MockSelfScopedWorldObject";
        };
        MockUserScopedWorldObject: {
            supertypes: "MockUserScopedWorldObject" | Supertypes<ObjectHierarchyModel, "UserShardedWorldObject">;
            subtypes: "MockUserScopedWorldObject";
            concreteSubtypes: "MockUserScopedWorldObject";
            registryName: "MockUserScopedWorldObject";
        };
        MoveItemToPortfolioAutomationAction: {
            supertypes: "MoveItemToPortfolioAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "MoveItemToPortfolioAutomationAction";
            concreteSubtypes: "MoveItemToPortfolioAutomationAction";
            registryName: "MoveItemToPortfolioAutomationAction";
        };
        MoveTaskToColumnAutomationAction: {
            supertypes: "MoveTaskToColumnAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "MoveTaskToColumnAutomationAction";
            concreteSubtypes: "MoveTaskToColumnAutomationAction";
            registryName: "MoveTaskToColumnAutomationAction";
        };
        MoveTaskToPotAutomationAction: {
            supertypes: "MoveTaskToPotAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "MoveTaskToPotAutomationAction";
            concreteSubtypes: "MoveTaskToPotAutomationAction";
            registryName: "MoveTaskToPotAutomationAction";
        };
        MsTeamsChannel: {
            supertypes: "MsTeamsChannel" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TBroadcastSubscribingRecipient"> | Supertypes<ObjectHierarchyModel, "TBroadcastLeafRecipient">;
            subtypes: "MsTeamsChannel";
            concreteSubtypes: "MsTeamsChannel";
            registryName: "MsTeamsChannel";
        };
        TAsanaAuthorizedExternalUser: {
            supertypes: "TAsanaAuthorizedExternalUser" | Supertypes<ObjectHierarchyModel, "AbstractExternalUser">;
            subtypes: "TAsanaAuthorizedExternalUser" | Subtypes<"MsTeamsUser">;
            concreteSubtypes: ConcreteSubtypes<"MsTeamsUser">;
            registryName: "TAsanaAuthorizedExternalUser";
        };
        MsTeamsUser: {
            supertypes: "MsTeamsUser" | Supertypes<ObjectHierarchyModel, "TAsanaAuthorizedExternalUser">;
            subtypes: "MsTeamsUser";
            concreteSubtypes: "MsTeamsUser";
            registryName: "MsTeamsUser";
        };
        MultiDbAllObjectsDistributedJobRecord: {
            supertypes: "MultiDbAllObjectsDistributedJobRecord" | Supertypes<ObjectHierarchyModel, "DistributedJobRecord">;
            subtypes: "MultiDbAllObjectsDistributedJobRecord";
            concreteSubtypes: "MultiDbAllObjectsDistributedJobRecord";
            registryName: "MultiDbAllObjectsDistributedJobRecord";
        };
        MyTasksColumnMigrationRecord: {
            supertypes: "MyTasksColumnMigrationRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "MyTasksColumnMigrationRecord";
            concreteSubtypes: "MyTasksColumnMigrationRecord";
            registryName: "MyTasksColumnMigrationRecord";
        };
        TDiscussionParent: {
            supertypes: "TDiscussionParent" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject">;
            subtypes: "TDiscussionParent" | Subtypes<"Note">;
            concreteSubtypes: ConcreteSubtypes<"Note">;
            registryName: "TDiscussionParent";
        };
        Note: {
            supertypes: "Note" | Supertypes<ObjectHierarchyModel, "Document"> | Supertypes<ObjectHierarchyModel, "Recoverable"> | Supertypes<ObjectHierarchyModel, "Shareable"> | Supertypes<ObjectHierarchyModel, "TNameable"> | Supertypes<ObjectHierarchyModel, "TScpResource"> | Supertypes<ObjectHierarchyModel, "TFavoriteable"> | Supertypes<ObjectHierarchyModel, "TResource"> | Supertypes<ObjectHierarchyModel, "TAutomationMembershipTarget"> | Supertypes<ObjectHierarchyModel, "TDiscussionParent">;
            subtypes: "Note";
            concreteSubtypes: "Note";
            registryName: "Note";
        };
        NoteMembership: {
            supertypes: "NoteMembership" | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "NoteMembership";
            concreteSubtypes: "NoteMembership";
            registryName: "NoteMembership";
        };
        TShareableInheritance: {
            supertypes: "TShareableInheritance" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject">;
            subtypes: "TShareableInheritance" | Subtypes<"NoteRelationship"> | Subtypes<"ProjectPortfolioSetting">;
            concreteSubtypes: ConcreteSubtypes<"NoteRelationship"> | ConcreteSubtypes<"ProjectPortfolioSetting">;
            registryName: "TShareableInheritance";
        };
        NoteRelationship: {
            supertypes: "NoteRelationship" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TShareableInheritance">;
            subtypes: "NoteRelationship";
            concreteSubtypes: "NoteRelationship";
            registryName: "NoteRelationship";
        };
        NoteTitleChangedStory: {
            supertypes: "NoteTitleChangedStory" | Supertypes<ObjectHierarchyModel, "StringPropertyChangedStory">;
            subtypes: "NoteTitleChangedStory";
            concreteSubtypes: "NoteTitleChangedStory";
            registryName: "NoteTitleChangedStory";
        };
        Notification: {
            supertypes: "Notification" | Supertypes<ObjectHierarchyModel, "AsanaStateObject">;
            subtypes: "Notification";
            concreteSubtypes: "Notification";
            registryName: "Notification";
        };
        NotificationThread: {
            supertypes: "NotificationThread" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "NotificationThread";
            concreteSubtypes: "NotificationThread";
            registryName: "NotificationThread";
        };
        NotificationThreadStar: {
            supertypes: "NotificationThreadStar" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "NotificationThreadStar";
            concreteSubtypes: "NotificationThreadStar";
            registryName: "NotificationThreadStar";
        };
        NumericRollup: {
            supertypes: "NumericRollup" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "NumericRollup";
            concreteSubtypes: "NumericRollup";
            registryName: "NumericRollup";
        };
        ThirdPartyAuthConfig: {
            supertypes: "ThirdPartyAuthConfig" | Supertypes<ObjectHierarchyModel, "MasterShardedWorldObject">;
            subtypes: "ThirdPartyAuthConfig" | Subtypes<"Oauth2CodeFlowConfig">;
            concreteSubtypes: ConcreteSubtypes<"Oauth2CodeFlowConfig">;
            registryName: "ThirdPartyAuthConfig";
        };
        Oauth2CodeFlowConfig: {
            supertypes: "Oauth2CodeFlowConfig" | Supertypes<ObjectHierarchyModel, "ThirdPartyAuthConfig">;
            subtypes: "Oauth2CodeFlowConfig";
            concreteSubtypes: "Oauth2CodeFlowConfig";
            registryName: "Oauth2CodeFlowConfig";
        };
        OauthAppAuthorization: {
            supertypes: "OauthAppAuthorization" | Supertypes<ObjectHierarchyModel, "UserShardedWorldObject">;
            subtypes: "OauthAppAuthorization";
            concreteSubtypes: "OauthAppAuthorization";
            registryName: "OauthAppAuthorization";
        };
        OauthAppExternalField: {
            supertypes: "OauthAppExternalField" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "OauthAppExternalField" | Subtypes<"OauthAppExternalBlob"> | Subtypes<"OauthAppExternalId">;
            concreteSubtypes: "OauthAppExternalField" | ConcreteSubtypes<"OauthAppExternalBlob"> | ConcreteSubtypes<"OauthAppExternalId">;
            registryName: "OauthAppExternalField";
        };
        OauthAppExternalBlob: {
            supertypes: "OauthAppExternalBlob" | Supertypes<ObjectHierarchyModel, "OauthAppExternalField">;
            subtypes: "OauthAppExternalBlob";
            concreteSubtypes: "OauthAppExternalBlob";
            registryName: "OauthAppExternalBlob";
        };
        OauthAppExternalId: {
            supertypes: "OauthAppExternalId" | Supertypes<ObjectHierarchyModel, "OauthAppExternalField">;
            subtypes: "OauthAppExternalId";
            concreteSubtypes: "OauthAppExternalId";
            registryName: "OauthAppExternalId";
        };
        OauthAppSecrets: {
            supertypes: "OauthAppSecrets" | Supertypes<ObjectHierarchyModel, "MasterShardedWorldObject">;
            subtypes: "OauthAppSecrets";
            concreteSubtypes: "OauthAppSecrets";
            registryName: "OauthAppSecrets";
        };
        OauthToken: {
            supertypes: "OauthToken" | Supertypes<ObjectHierarchyModel, "UserShardedWorldObject">;
            subtypes: "OauthToken";
            concreteSubtypes: "OauthToken";
            registryName: "OauthToken";
        };
        ObjectAbstractView: {
            supertypes: "ObjectAbstractView" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "AbstractRecipe"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable"> | Supertypes<ObjectHierarchyModel, "TCanHaveCustomFieldSettings">;
            subtypes: "ObjectAbstractView" | Subtypes<"ObjectActivityView"> | Subtypes<"ObjectArchiveView"> | Subtypes<"ObjectBoardView"> | Subtypes<"ObjectBookmarksView"> | Subtypes<"ObjectCalendarView"> | Subtypes<"ObjectDashboardView"> | Subtypes<"ObjectDevView"> | Subtypes<"ObjectEmbedView"> | Subtypes<"ObjectFilesView"> | Subtypes<"ObjectGanttView"> | Subtypes<"ObjectGridView"> | Subtypes<"ObjectKnowledgeBaseView"> | Subtypes<"ObjectMembersView"> | Subtypes<"ObjectMessagesView"> | Subtypes<"ObjectNoteView"> | Subtypes<"ObjectOverviewView"> | Subtypes<"ObjectProgressView"> | Subtypes<"ObjectTimelineView"> | Subtypes<"ObjectTimesheetView"> | Subtypes<"ObjectTimesheetsByPeopleView"> | Subtypes<"ObjectTreeView"> | Subtypes<"ObjectWorkflowView"> | Subtypes<"ObjectWorkloadView">;
            concreteSubtypes: ConcreteSubtypes<"ObjectActivityView"> | ConcreteSubtypes<"ObjectArchiveView"> | ConcreteSubtypes<"ObjectBoardView"> | ConcreteSubtypes<"ObjectBookmarksView"> | ConcreteSubtypes<"ObjectCalendarView"> | ConcreteSubtypes<"ObjectDashboardView"> | ConcreteSubtypes<"ObjectDevView"> | ConcreteSubtypes<"ObjectEmbedView"> | ConcreteSubtypes<"ObjectFilesView"> | ConcreteSubtypes<"ObjectGanttView"> | ConcreteSubtypes<"ObjectGridView"> | ConcreteSubtypes<"ObjectKnowledgeBaseView"> | ConcreteSubtypes<"ObjectMembersView"> | ConcreteSubtypes<"ObjectMessagesView"> | ConcreteSubtypes<"ObjectNoteView"> | ConcreteSubtypes<"ObjectOverviewView"> | ConcreteSubtypes<"ObjectProgressView"> | ConcreteSubtypes<"ObjectTimelineView"> | ConcreteSubtypes<"ObjectTimesheetView"> | ConcreteSubtypes<"ObjectTimesheetsByPeopleView"> | ConcreteSubtypes<"ObjectTreeView"> | ConcreteSubtypes<"ObjectWorkflowView"> | ConcreteSubtypes<"ObjectWorkloadView">;
            registryName: "ObjectAbstractView";
        };
        ObjectActivityView: {
            supertypes: "ObjectActivityView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView">;
            subtypes: "ObjectActivityView";
            concreteSubtypes: "ObjectActivityView";
            registryName: "ObjectActivityView";
        };
        ObjectArchiveView: {
            supertypes: "ObjectArchiveView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView">;
            subtypes: "ObjectArchiveView";
            concreteSubtypes: "ObjectArchiveView";
            registryName: "ObjectArchiveView";
        };
        ObjectBoardView: {
            supertypes: "ObjectBoardView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView">;
            subtypes: "ObjectBoardView";
            concreteSubtypes: "ObjectBoardView";
            registryName: "ObjectBoardView";
        };
        ObjectBookmarksView: {
            supertypes: "ObjectBookmarksView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView">;
            subtypes: "ObjectBookmarksView";
            concreteSubtypes: "ObjectBookmarksView";
            registryName: "ObjectBookmarksView";
        };
        ObjectBudget: {
            supertypes: "ObjectBudget" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ObjectBudget" | Subtypes<"ProjectBudget">;
            concreteSubtypes: ConcreteSubtypes<"ProjectBudget">;
            registryName: "ObjectBudget";
        };
        ObjectCalendarView: {
            supertypes: "ObjectCalendarView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView">;
            subtypes: "ObjectCalendarView";
            concreteSubtypes: "ObjectCalendarView";
            registryName: "ObjectCalendarView";
        };
        ObjectDashboardView: {
            supertypes: "ObjectDashboardView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView">;
            subtypes: "ObjectDashboardView";
            concreteSubtypes: "ObjectDashboardView";
            registryName: "ObjectDashboardView";
        };
        ObjectDevView: {
            supertypes: "ObjectDevView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView">;
            subtypes: "ObjectDevView";
            concreteSubtypes: "ObjectDevView";
            registryName: "ObjectDevView";
        };
        ObjectDuplicationRecord: {
            supertypes: "ObjectDuplicationRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ObjectDuplicationRecord";
            concreteSubtypes: "ObjectDuplicationRecord";
            registryName: "ObjectDuplicationRecord";
        };
        ObjectEmbedView: {
            supertypes: "ObjectEmbedView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView"> | Supertypes<ObjectHierarchyModel, "AttachmentTargetable">;
            subtypes: "ObjectEmbedView";
            concreteSubtypes: "ObjectEmbedView";
            registryName: "ObjectEmbedView";
        };
        ObjectFilesView: {
            supertypes: "ObjectFilesView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView">;
            subtypes: "ObjectFilesView";
            concreteSubtypes: "ObjectFilesView";
            registryName: "ObjectFilesView";
        };
        ObjectGanttView: {
            supertypes: "ObjectGanttView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView">;
            subtypes: "ObjectGanttView";
            concreteSubtypes: "ObjectGanttView";
            registryName: "ObjectGanttView";
        };
        ObjectGridView: {
            supertypes: "ObjectGridView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView">;
            subtypes: "ObjectGridView";
            concreteSubtypes: "ObjectGridView";
            registryName: "ObjectGridView";
        };
        ObjectImportRecord: {
            supertypes: "ObjectImportRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ObjectImportRecord";
            concreteSubtypes: "ObjectImportRecord";
            registryName: "ObjectImportRecord";
        };
        ObjectKnowledgeBaseView: {
            supertypes: "ObjectKnowledgeBaseView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView">;
            subtypes: "ObjectKnowledgeBaseView";
            concreteSubtypes: "ObjectKnowledgeBaseView";
            registryName: "ObjectKnowledgeBaseView";
        };
        ObjectMembersView: {
            supertypes: "ObjectMembersView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView">;
            subtypes: "ObjectMembersView";
            concreteSubtypes: "ObjectMembersView";
            registryName: "ObjectMembersView";
        };
        ObjectMessagesView: {
            supertypes: "ObjectMessagesView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView">;
            subtypes: "ObjectMessagesView";
            concreteSubtypes: "ObjectMessagesView";
            registryName: "ObjectMessagesView";
        };
        ObjectNoteView: {
            supertypes: "ObjectNoteView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView">;
            subtypes: "ObjectNoteView";
            concreteSubtypes: "ObjectNoteView";
            registryName: "ObjectNoteView";
        };
        ObjectOverviewView: {
            supertypes: "ObjectOverviewView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView">;
            subtypes: "ObjectOverviewView";
            concreteSubtypes: "ObjectOverviewView";
            registryName: "ObjectOverviewView";
        };
        ObjectProgressView: {
            supertypes: "ObjectProgressView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView">;
            subtypes: "ObjectProgressView";
            concreteSubtypes: "ObjectProgressView";
            registryName: "ObjectProgressView";
        };
        ReactionAddedStory: {
            supertypes: "ReactionAddedStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "ReactionAddedStory" | Subtypes<"ObjectReactionAddedStory"> | Subtypes<"StoryReactionAddedStory">;
            concreteSubtypes: ConcreteSubtypes<"ObjectReactionAddedStory"> | ConcreteSubtypes<"StoryReactionAddedStory">;
            registryName: "ReactionAddedStory";
        };
        ObjectReactionAddedStory: {
            supertypes: "ObjectReactionAddedStory" | Supertypes<ObjectHierarchyModel, "ReactionAddedStory">;
            subtypes: "ObjectReactionAddedStory";
            concreteSubtypes: "ObjectReactionAddedStory";
            registryName: "ObjectReactionAddedStory";
        };
        ObjectTimelineView: {
            supertypes: "ObjectTimelineView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView">;
            subtypes: "ObjectTimelineView";
            concreteSubtypes: "ObjectTimelineView";
            registryName: "ObjectTimelineView";
        };
        ObjectTimesheetView: {
            supertypes: "ObjectTimesheetView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView">;
            subtypes: "ObjectTimesheetView";
            concreteSubtypes: "ObjectTimesheetView";
            registryName: "ObjectTimesheetView";
        };
        ObjectTimesheetsByPeopleView: {
            supertypes: "ObjectTimesheetsByPeopleView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView">;
            subtypes: "ObjectTimesheetsByPeopleView";
            concreteSubtypes: "ObjectTimesheetsByPeopleView";
            registryName: "ObjectTimesheetsByPeopleView";
        };
        ObjectTreeView: {
            supertypes: "ObjectTreeView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView">;
            subtypes: "ObjectTreeView";
            concreteSubtypes: "ObjectTreeView";
            registryName: "ObjectTreeView";
        };
        ObjectWorkflowView: {
            supertypes: "ObjectWorkflowView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView">;
            subtypes: "ObjectWorkflowView";
            concreteSubtypes: "ObjectWorkflowView";
            registryName: "ObjectWorkflowView";
        };
        ObjectWorkloadView: {
            supertypes: "ObjectWorkloadView" | Supertypes<ObjectHierarchyModel, "ObjectAbstractView"> | Supertypes<ObjectHierarchyModel, "TAutomationMembershipTarget">;
            subtypes: "ObjectWorkloadView";
            concreteSubtypes: "ObjectWorkloadView";
            registryName: "ObjectWorkloadView";
        };
        OneOnOneProjectMembership: {
            supertypes: "OneOnOneProjectMembership" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "OneOnOneProjectMembership";
            concreteSubtypes: "OneOnOneProjectMembership";
            registryName: "OneOnOneProjectMembership";
        };
        OnedriveAttachment: {
            supertypes: "OnedriveAttachment" | Supertypes<ObjectHierarchyModel, "Attachment">;
            subtypes: "OnedriveAttachment";
            concreteSubtypes: "OnedriveAttachment";
            registryName: "OnedriveAttachment";
        };
        OooEntry: {
            supertypes: "OooEntry" | Supertypes<ObjectHierarchyModel, "Allocation">;
            subtypes: "OooEntry";
            concreteSubtypes: "OooEntry";
            registryName: "OooEntry";
        };
        TMetric: {
            supertypes: "TMetric" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TMetric" | Subtypes<"OpenSearchMetric">;
            concreteSubtypes: ConcreteSubtypes<"OpenSearchMetric">;
            registryName: "TMetric";
        };
        OpenSearchMetric: {
            supertypes: "OpenSearchMetric" | Supertypes<ObjectHierarchyModel, "AsanaStateObject"> | Supertypes<ObjectHierarchyModel, "TMetric">;
            subtypes: "OpenSearchMetric";
            concreteSubtypes: "OpenSearchMetric";
            registryName: "OpenSearchMetric";
        };
        OrgAssociatedEmailDomain: {
            supertypes: "OrgAssociatedEmailDomain" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "OrgAssociatedEmailDomain";
            concreteSubtypes: "OrgAssociatedEmailDomain";
            registryName: "OrgAssociatedEmailDomain";
        };
        OttoActionVerificationLink: {
            supertypes: "OttoActionVerificationLink" | Supertypes<ObjectHierarchyModel, "AuthenticatableUnguessableLink">;
            subtypes: "OttoActionVerificationLink";
            concreteSubtypes: "OttoActionVerificationLink";
            registryName: "OttoActionVerificationLink";
        };
        OverdueTaskReminderForAssigneeStory: {
            supertypes: "OverdueTaskReminderForAssigneeStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "OverdueTaskReminderForAssigneeStory";
            concreteSubtypes: "OverdueTaskReminderForAssigneeStory";
            registryName: "OverdueTaskReminderForAssigneeStory";
        };
        OverdueTasksReminderStory: {
            supertypes: "OverdueTasksReminderStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "OverdueTasksReminderStory";
            concreteSubtypes: "OverdueTasksReminderStory";
            registryName: "OverdueTasksReminderStory";
        };
        PaidSubscription: {
            supertypes: "PaidSubscription" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "DirectSubscriptionBaseObject">;
            subtypes: "PaidSubscription";
            concreteSubtypes: "PaidSubscription";
            registryName: "PaidSubscription";
        };
        PartitionAnalysisRequest: {
            supertypes: "PartitionAnalysisRequest" | Supertypes<ObjectHierarchyModel, "AbstractExportRequest">;
            subtypes: "PartitionAnalysisRequest";
            concreteSubtypes: "PartitionAnalysisRequest";
            registryName: "PartitionAnalysisRequest";
        };
        PartitionClassificationRecord: {
            supertypes: "PartitionClassificationRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "PartitionClassificationRecord";
            concreteSubtypes: "PartitionClassificationRecord";
            registryName: "PartitionClassificationRecord";
        };
        PartyLicense: {
            supertypes: "PartyLicense" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "PartyLicense";
            concreteSubtypes: "PartyLicense";
            registryName: "PartyLicense";
        };
        PasswordRequirements: {
            supertypes: "PasswordRequirements" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "PasswordRequirements";
            concreteSubtypes: "PasswordRequirements";
            registryName: "PasswordRequirements";
        };
        PaymentMethod: {
            supertypes: "PaymentMethod" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "PaymentMethod";
            concreteSubtypes: "PaymentMethod";
            registryName: "PaymentMethod";
        };
        PendingAdminRequest: {
            supertypes: "PendingAdminRequest" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "PendingAdminRequest";
            concreteSubtypes: "PendingAdminRequest";
            registryName: "PendingAdminRequest";
        };
        PeopleWidgetSavedUser: {
            supertypes: "PeopleWidgetSavedUser" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "PeopleWidgetSavedUser";
            concreteSubtypes: "PeopleWidgetSavedUser";
            registryName: "PeopleWidgetSavedUser";
        };
        PersistentSourceJoinSharedPublishedObject: {
            supertypes: "PersistentSourceJoinSharedPublishedObject" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "PersistentSourceJoinSharedPublishedObject";
            concreteSubtypes: "PersistentSourceJoinSharedPublishedObject";
            registryName: "PersistentSourceJoinSharedPublishedObject";
        };
        PersonalCommentReminderStory: {
            supertypes: "PersonalCommentReminderStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "PersonalCommentReminderStory";
            concreteSubtypes: "PersonalCommentReminderStory";
            registryName: "PersonalCommentReminderStory";
        };
        Placeholder: {
            supertypes: "Placeholder" | Supertypes<ObjectHierarchyModel, "TAllocationResource"> | Supertypes<ObjectHierarchyModel, "WorkloadGroupable"> | Supertypes<ObjectHierarchyModel, "TTeamItem"> | Supertypes<ObjectHierarchyModel, "TCanHaveCustomFieldValues">;
            subtypes: "Placeholder";
            concreteSubtypes: "Placeholder";
            registryName: "Placeholder";
        };
        PlaceholderTeamSetting: {
            supertypes: "PlaceholderTeamSetting" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TTeamItemAssociation">;
            subtypes: "PlaceholderTeamSetting";
            concreteSubtypes: "PlaceholderTeamSetting";
            registryName: "PlaceholderTeamSetting";
        };
        SmartSummarizable: {
            supertypes: "SmartSummarizable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "SmartSummarizable" | Subtypes<"Portfolio">;
            concreteSubtypes: ConcreteSubtypes<"Portfolio">;
            registryName: "SmartSummarizable";
        };
        WorkloadContainerGroupable: {
            supertypes: "WorkloadContainerGroupable" | Supertypes<ObjectHierarchyModel, "TWorkloadGroupOrGroupContainer">;
            subtypes: "WorkloadContainerGroupable" | Subtypes<"Portfolio"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Team">;
            registryName: "WorkloadContainerGroupable";
        };
        TAutomationTarget: {
            supertypes: "TAutomationTarget" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TAutomationTarget" | Subtypes<"Portfolio"> | Subtypes<"Pot"> | Subtypes<"RecordItem"> | Subtypes<"Task">;
            concreteSubtypes: ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"RecordItem"> | ConcreteSubtypes<"Task">;
            registryName: "TAutomationTarget";
        };
        TPrivateItemCollection: {
            supertypes: "TPrivateItemCollection" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TPrivateItemCollection" | Subtypes<"Portfolio">;
            concreteSubtypes: ConcreteSubtypes<"Portfolio">;
            registryName: "TPrivateItemCollection";
        };
        TSmartReportable: {
            supertypes: "TSmartReportable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TSmartReportable" | Subtypes<"Portfolio"> | Subtypes<"Pot">;
            concreteSubtypes: ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Pot">;
            registryName: "TSmartReportable";
        };
        TCustomObjectTypeable: {
            supertypes: "TCustomObjectTypeable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TCustomObjectTypeable" | Subtypes<"Portfolio"> | Subtypes<"Pot"> | Subtypes<"RecordItem"> | Subtypes<"SetTaskTypeAutomationAction"> | Subtypes<"Task"> | Subtypes<"TaskDraft"> | Subtypes<"TaskTypeAutomationCondition"> | Subtypes<"TemplateTaskRecipe">;
            concreteSubtypes: ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"RecordItem"> | ConcreteSubtypes<"SetTaskTypeAutomationAction"> | ConcreteSubtypes<"Task"> | ConcreteSubtypes<"TaskDraft"> | ConcreteSubtypes<"TaskTypeAutomationCondition"> | ConcreteSubtypes<"TemplateTaskRecipe">;
            registryName: "TCustomObjectTypeable";
        };
        TStatusUpdateTemplateSettingContainer: {
            supertypes: "TStatusUpdateTemplateSettingContainer" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TStatusUpdateTemplateSettingContainer" | Subtypes<"Portfolio"> | Subtypes<"Pot"> | Subtypes<"ProjectRecipe">;
            concreteSubtypes: ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"ProjectRecipe">;
            registryName: "TStatusUpdateTemplateSettingContainer";
        };
        TDataPolicyApplicable: {
            supertypes: "TDataPolicyApplicable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TDataPolicyAudience">;
            subtypes: "TDataPolicyApplicable" | Subtypes<"Portfolio"> | Subtypes<"Pot"> | Subtypes<"Task"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"Task"> | ConcreteSubtypes<"Team">;
            registryName: "TDataPolicyApplicable";
        };
        Portfolio: {
            supertypes: "Portfolio" | Supertypes<ObjectHierarchyModel, "AsanaStateObject"> | Supertypes<ObjectHierarchyModel, "Breadcrumbable"> | Supertypes<ObjectHierarchyModel, "Shareable"> | Supertypes<ObjectHierarchyModel, "AutomationContainer"> | Supertypes<ObjectHierarchyModel, "MultiViewable"> | Supertypes<ObjectHierarchyModel, "SmartSummarizable"> | Supertypes<ObjectHierarchyModel, "WorkloadContainerGroupable"> | Supertypes<ObjectHierarchyModel, "WorkloadScopeable"> | Supertypes<ObjectHierarchyModel, "CustomFieldCollection"> | Supertypes<ObjectHierarchyModel, "TCuratedContentTarget"> | Supertypes<ObjectHierarchyModel, "TAutomationTarget"> | Supertypes<ObjectHierarchyModel, "TAutomationTriggerBase"> | Supertypes<ObjectHierarchyModel, "TPrivateItemCollection"> | Supertypes<ObjectHierarchyModel, "TAutomationMembershipTarget"> | Supertypes<ObjectHierarchyModel, "TSmartReportable"> | Supertypes<ObjectHierarchyModel, "TConfigurableBroadcaster"> | Supertypes<ObjectHierarchyModel, "TFavoriteable"> | Supertypes<ObjectHierarchyModel, "TColorCustomizable"> | Supertypes<ObjectHierarchyModel, "TNameable"> | Supertypes<ObjectHierarchyModel, "TReferenceable"> | Supertypes<ObjectHierarchyModel, "TCanHaveCustomFieldValues"> | Supertypes<ObjectHierarchyModel, "TCustomObjectTypeable"> | Supertypes<ObjectHierarchyModel, "TStatusUpdateTemplateSettingContainer"> | Supertypes<ObjectHierarchyModel, "TDataPolicyApplicable"> | Supertypes<ObjectHierarchyModel, "TScpResource">;
            subtypes: "Portfolio";
            concreteSubtypes: "Portfolio";
            registryName: "Portfolio";
        };
        PortfolioAutomationMembership: {
            supertypes: "PortfolioAutomationMembership" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "PortfolioAutomationMembership";
            concreteSubtypes: "PortfolioAutomationMembership";
            registryName: "PortfolioAutomationMembership";
        };
        PortfolioDashboard: {
            supertypes: "PortfolioDashboard" | Supertypes<ObjectHierarchyModel, "Dashboard">;
            subtypes: "PortfolioDashboard";
            concreteSubtypes: "PortfolioDashboard";
            registryName: "PortfolioDashboard";
        };
        PortfolioExportRequest: {
            supertypes: "PortfolioExportRequest" | Supertypes<ObjectHierarchyModel, "AbstractExportRequest">;
            subtypes: "PortfolioExportRequest";
            concreteSubtypes: "PortfolioExportRequest";
            registryName: "PortfolioExportRequest";
        };
        PortfolioItemAddedToPortfolioStory: {
            supertypes: "PortfolioItemAddedToPortfolioStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "PortfolioItemAddedToPortfolioStory";
            concreteSubtypes: "PortfolioItemAddedToPortfolioStory";
            registryName: "PortfolioItemAddedToPortfolioStory";
        };
        PortfolioItemRelativeDueDateAutomationTrigger: {
            supertypes: "PortfolioItemRelativeDueDateAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AutomationRelativeDateTriggerable"> | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "PortfolioItemRelativeDueDateAutomationTrigger";
            concreteSubtypes: "PortfolioItemRelativeDueDateAutomationTrigger";
            registryName: "PortfolioItemRelativeDueDateAutomationTrigger";
        };
        PortfolioItemRelativeStartDateAutomationTrigger: {
            supertypes: "PortfolioItemRelativeStartDateAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AutomationRelativeDateTriggerable"> | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "PortfolioItemRelativeStartDateAutomationTrigger";
            concreteSubtypes: "PortfolioItemRelativeStartDateAutomationTrigger";
            registryName: "PortfolioItemRelativeStartDateAutomationTrigger";
        };
        PortfolioItemSetting: {
            supertypes: "PortfolioItemSetting" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "PortfolioItemSetting" | Subtypes<"PortfolioPortfolioSetting"> | Subtypes<"ProjectPortfolioSetting">;
            concreteSubtypes: ConcreteSubtypes<"PortfolioPortfolioSetting"> | ConcreteSubtypes<"ProjectPortfolioSetting">;
            registryName: "PortfolioItemSetting";
        };
        PortfolioMembership: {
            supertypes: "PortfolioMembership" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "PortfolioMembership";
            concreteSubtypes: "PortfolioMembership";
            registryName: "PortfolioMembership";
        };
        PortfolioOwnerRemovedStory: {
            supertypes: "PortfolioOwnerRemovedStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "PortfolioOwnerRemovedStory";
            concreteSubtypes: "PortfolioOwnerRemovedStory";
            registryName: "PortfolioOwnerRemovedStory";
        };
        PortfolioOwnerSetStory: {
            supertypes: "PortfolioOwnerSetStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "PortfolioOwnerSetStory";
            concreteSubtypes: "PortfolioOwnerSetStory";
            registryName: "PortfolioOwnerSetStory";
        };
        PortfolioPortfolioSetting: {
            supertypes: "PortfolioPortfolioSetting" | Supertypes<ObjectHierarchyModel, "PortfolioItemSetting"> | Supertypes<ObjectHierarchyModel, "TAutomationTriggerBase">;
            subtypes: "PortfolioPortfolioSetting";
            concreteSubtypes: "PortfolioPortfolioSetting";
            registryName: "PortfolioPortfolioSetting";
        };
        TPortfolioLike: {
            supertypes: "TPortfolioLike" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TColorCustomizable"> | Supertypes<ObjectHierarchyModel, "TNameable">;
            subtypes: "TPortfolioLike" | Subtypes<"PortfolioRecipe">;
            concreteSubtypes: ConcreteSubtypes<"PortfolioRecipe">;
            registryName: "TPortfolioLike";
        };
        PortfolioRecipe: {
            supertypes: "PortfolioRecipe" | Supertypes<ObjectHierarchyModel, "AbstractRecipe"> | Supertypes<ObjectHierarchyModel, "TPortfolioLike">;
            subtypes: "PortfolioRecipe";
            concreteSubtypes: "PortfolioRecipe";
            registryName: "PortfolioRecipe";
        };
        PortfolioShareStory: {
            supertypes: "PortfolioShareStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "PortfolioShareStory";
            concreteSubtypes: "PortfolioShareStory";
            registryName: "PortfolioShareStory";
        };
        TTemplateConfiguration: {
            supertypes: "TTemplateConfiguration" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TFavoriteable">;
            subtypes: "TTemplateConfiguration" | Subtypes<"PortfolioTemplateConfiguration">;
            concreteSubtypes: ConcreteSubtypes<"PortfolioTemplateConfiguration">;
            registryName: "TTemplateConfiguration";
        };
        PortfolioTemplateConfiguration: {
            supertypes: "PortfolioTemplateConfiguration" | Supertypes<ObjectHierarchyModel, "TTemplateConfiguration">;
            subtypes: "PortfolioTemplateConfiguration";
            concreteSubtypes: "PortfolioTemplateConfiguration";
            registryName: "PortfolioTemplateConfiguration";
        };
        TCustomObjectTypeContainer: {
            supertypes: "TCustomObjectTypeContainer" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TCustomObjectTypeContainer" | Subtypes<"Pot"> | Subtypes<"ProjectRecipe">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"ProjectRecipe">;
            registryName: "TCustomObjectTypeContainer";
        };
        TImageCustomizable: {
            supertypes: "TImageCustomizable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TAvatarCustomizable">;
            subtypes: "TImageCustomizable" | Subtypes<"Pot"> | Subtypes<"ResourceHub"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"ResourceHub"> | ConcreteSubtypes<"Team">;
            registryName: "TImageCustomizable";
        };
        TAllocationWorkObject: {
            supertypes: "TAllocationWorkObject" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "AsanaStateObject">;
            subtypes: "TAllocationWorkObject" | Subtypes<"Pot"> | Subtypes<"Task">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"Task">;
            registryName: "TAllocationWorkObject";
        };
        TBudgetable: {
            supertypes: "TBudgetable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "AsanaStateObject">;
            subtypes: "TBudgetable" | Subtypes<"Pot">;
            concreteSubtypes: ConcreteSubtypes<"Pot">;
            registryName: "TBudgetable";
        };
        TLlmAgentThreadCreatable: {
            supertypes: "TLlmAgentThreadCreatable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TLlmAgentThreadCreatable" | Subtypes<"Pot">;
            concreteSubtypes: ConcreteSubtypes<"Pot">;
            registryName: "TLlmAgentThreadCreatable";
        };
        THasResources: {
            supertypes: "THasResources" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "THasNotes">;
            subtypes: "THasResources" | Subtypes<"Pot"> | Subtypes<"RecordItem"> | Subtypes<"Task">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"RecordItem"> | ConcreteSubtypes<"Task">;
            registryName: "THasResources";
        };
        TSetupHelperContainer: {
            supertypes: "TSetupHelperContainer" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TSetupHelperContainer" | Subtypes<"Pot">;
            concreteSubtypes: ConcreteSubtypes<"Pot">;
            registryName: "TSetupHelperContainer";
        };
        Pot: {
            supertypes: "Pot" | Supertypes<ObjectHierarchyModel, "AsanaStateObject"> | Supertypes<ObjectHierarchyModel, "AutomationContainer"> | Supertypes<ObjectHierarchyModel, "TCustomObjectTypeContainer"> | Supertypes<ObjectHierarchyModel, "TCustomObjectTypeable"> | Supertypes<ObjectHierarchyModel, "TStatusUpdateTemplateSettingContainer"> | Supertypes<ObjectHierarchyModel, "Breadcrumbable"> | Supertypes<ObjectHierarchyModel, "Shareable"> | Supertypes<ObjectHierarchyModel, "MultiViewable"> | Supertypes<ObjectHierarchyModel, "SystemTrashable"> | Supertypes<ObjectHierarchyModel, "WorkloadGroupable"> | Supertypes<ObjectHierarchyModel, "WorkloadScopeable"> | Supertypes<ObjectHierarchyModel, "CustomFieldCollection"> | Supertypes<ObjectHierarchyModel, "TAutomationMembershipTarget"> | Supertypes<ObjectHierarchyModel, "TCuratedContentTarget"> | Supertypes<ObjectHierarchyModel, "TAutomationTarget"> | Supertypes<ObjectHierarchyModel, "Recoverable"> | Supertypes<ObjectHierarchyModel, "TAutomationTriggerBase"> | Supertypes<ObjectHierarchyModel, "TWorkSchedulable"> | Supertypes<ObjectHierarchyModel, "TDefaultTaskTypeable"> | Supertypes<ObjectHierarchyModel, "TIconCustomizable"> | Supertypes<ObjectHierarchyModel, "TColorCustomizable"> | Supertypes<ObjectHierarchyModel, "TImageCustomizable"> | Supertypes<ObjectHierarchyModel, "TAllocationWorkObject"> | Supertypes<ObjectHierarchyModel, "TSmartReportable"> | Supertypes<ObjectHierarchyModel, "TConfigurableBroadcaster"> | Supertypes<ObjectHierarchyModel, "TScpResource"> | Supertypes<ObjectHierarchyModel, "TFavoriteable"> | Supertypes<ObjectHierarchyModel, "TNameable"> | Supertypes<ObjectHierarchyModel, "TReferenceable"> | Supertypes<ObjectHierarchyModel, "TBudgetable"> | Supertypes<ObjectHierarchyModel, "AiTeammateMemoryAssociable"> | Supertypes<ObjectHierarchyModel, "TAvatarCustomizable"> | Supertypes<ObjectHierarchyModel, "TCanHaveCustomFieldValues"> | Supertypes<ObjectHierarchyModel, "TLlmAgentThreadCreatable"> | Supertypes<ObjectHierarchyModel, "TDataPolicyApplicable"> | Supertypes<ObjectHierarchyModel, "THasResources"> | Supertypes<ObjectHierarchyModel, "TSetupHelperContainer">;
            subtypes: "Pot";
            concreteSubtypes: "Pot";
            registryName: "ItemList";
        };
        PotExportRequest: {
            supertypes: "PotExportRequest" | Supertypes<ObjectHierarchyModel, "AbstractExportRequest">;
            subtypes: "PotExportRequest";
            concreteSubtypes: "PotExportRequest";
            registryName: "PotExportRequest";
        };
        PotIsSubtractive: {
            supertypes: "PotIsSubtractive" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "PotIsSubtractive";
            concreteSubtypes: "PotIsSubtractive";
            registryName: "PotIsSubtractive";
        };
        PrecedentTasksCompletedAutomationCondition: {
            supertypes: "PrecedentTasksCompletedAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition">;
            subtypes: "PrecedentTasksCompletedAutomationCondition";
            concreteSubtypes: "PrecedentTasksCompletedAutomationCondition";
            registryName: "PrecedentTasksCompletedAutomationCondition";
        };
        PrecedentTasksCompletedAutomationTrigger: {
            supertypes: "PrecedentTasksCompletedAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "PrecedentTasksCompletedAutomationTrigger";
            concreteSubtypes: "PrecedentTasksCompletedAutomationTrigger";
            registryName: "PrecedentTasksCompletedAutomationTrigger";
        };
        PreviousCommentVersion: {
            supertypes: "PreviousCommentVersion" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "PreviousCommentVersion";
            concreteSubtypes: "PreviousCommentVersion";
            registryName: "PreviousCommentVersion";
        };
        PreviousConversationVersion: {
            supertypes: "PreviousConversationVersion" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "PreviousConversationVersion";
            concreteSubtypes: "PreviousConversationVersion";
            registryName: "PreviousConversationVersion";
        };
        TEventOrReference: {
            supertypes: "TEventOrReference" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject">;
            subtypes: "TEventOrReference" | Subtypes<"PrimaryEvent"> | Subtypes<"ReferencedEvent">;
            concreteSubtypes: ConcreteSubtypes<"PrimaryEvent"> | ConcreteSubtypes<"ReferencedEvent">;
            registryName: "TEventOrReference";
        };
        PrimaryEvent: {
            supertypes: "PrimaryEvent" | Supertypes<ObjectHierarchyModel, "TEventOrReference">;
            subtypes: "PrimaryEvent" | Subtypes<"TaskCreatedEvent">;
            concreteSubtypes: ConcreteSubtypes<"TaskCreatedEvent">;
            registryName: "PrimaryEvent";
        };
        PrimaryEventData: {
            supertypes: "PrimaryEventData" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject">;
            subtypes: "PrimaryEventData";
            concreteSubtypes: never;
            registryName: "PrimaryEventData";
        };
        PrimitiveValue: {
            supertypes: "PrimitiveValue" | Supertypes<ObjectHierarchyModel, "TWorkflowParameter">;
            subtypes: "PrimitiveValue";
            concreteSubtypes: "PrimitiveValue";
            registryName: "PrimitiveValue";
        };
        PriorityChangeComment: {
            supertypes: "PriorityChangeComment" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "PriorityChangeComment";
            concreteSubtypes: "PriorityChangeComment";
            registryName: "PriorityChangeComment";
        };
        ProductCatalogPlan: {
            supertypes: "ProductCatalogPlan" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ProductCatalogPlan";
            concreteSubtypes: "ProductCatalogPlan";
            registryName: "ProductCatalogPlan";
        };
        ProjectAllocation: {
            supertypes: "ProjectAllocation" | Supertypes<ObjectHierarchyModel, "Allocation">;
            subtypes: "ProjectAllocation";
            concreteSubtypes: "ProjectAllocation";
            registryName: "ProjectAllocation";
        };
        ProjectAutomationMembership: {
            supertypes: "ProjectAutomationMembership" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ProjectAutomationMembership";
            concreteSubtypes: "ProjectAutomationMembership";
            registryName: "ProjectAutomationMembership";
        };
        ProjectBaselineTime: {
            supertypes: "ProjectBaselineTime" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ProjectBaselineTime";
            concreteSubtypes: "ProjectBaselineTime";
            registryName: "ProjectBaselineTime";
        };
        ProjectBrief: {
            supertypes: "ProjectBrief" | Supertypes<ObjectHierarchyModel, "Document">;
            subtypes: "ProjectBrief";
            concreteSubtypes: "ProjectBrief";
            registryName: "ProjectBrief";
        };
        ProjectBudget: {
            supertypes: "ProjectBudget" | Supertypes<ObjectHierarchyModel, "ObjectBudget"> | Supertypes<ObjectHierarchyModel, "TStoryParent">;
            subtypes: "ProjectBudget";
            concreteSubtypes: "ProjectBudget";
            registryName: "ProjectBudget";
        };
        ProjectBudgetAlertSetting: {
            supertypes: "ProjectBudgetAlertSetting" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ProjectBudgetAlertSetting";
            concreteSubtypes: "ProjectBudgetAlertSetting";
            registryName: "ProjectBudgetAlertSetting";
        };
        ProjectBudgetAlertStory: {
            supertypes: "ProjectBudgetAlertStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "ProjectBudgetAlertStory";
            concreteSubtypes: "ProjectBudgetAlertStory";
            registryName: "ProjectBudgetAlertStory";
        };
        ProjectBudgetCreatedStory: {
            supertypes: "ProjectBudgetCreatedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "ProjectBudgetCreatedStory";
            concreteSubtypes: "ProjectBudgetCreatedStory";
            registryName: "ProjectBudgetCreatedStory";
        };
        ProjectBudgetDeletedStory: {
            supertypes: "ProjectBudgetDeletedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "ProjectBudgetDeletedStory";
            concreteSubtypes: "ProjectBudgetDeletedStory";
            registryName: "ProjectBudgetDeletedStory";
        };
        ProjectBudgetUpdatedStory: {
            supertypes: "ProjectBudgetUpdatedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "ProjectBudgetUpdatedStory";
            concreteSubtypes: "ProjectBudgetUpdatedStory";
            registryName: "ProjectBudgetUpdatedStory";
        };
        ProjectBurnupData: {
            supertypes: "ProjectBurnupData" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ProjectBurnupData";
            concreteSubtypes: "ProjectBurnupData";
            registryName: "ProjectBurnupData";
        };
        ProjectDashboard: {
            supertypes: "ProjectDashboard" | Supertypes<ObjectHierarchyModel, "Dashboard">;
            subtypes: "ProjectDashboard";
            concreteSubtypes: "ProjectDashboard";
            registryName: "ProjectDashboard";
        };
        ProjectDashboardRecipe: {
            supertypes: "ProjectDashboardRecipe" | Supertypes<ObjectHierarchyModel, "Dashboard"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable">;
            subtypes: "ProjectDashboardRecipe";
            concreteSubtypes: "ProjectDashboardRecipe";
            registryName: "ProjectDashboardRecipe";
        };
        ProjectDueDateChangedStory: {
            supertypes: "ProjectDueDateChangedStory" | Supertypes<ObjectHierarchyModel, "Story">;
            subtypes: "ProjectDueDateChangedStory";
            concreteSubtypes: "ProjectDueDateChangedStory";
            registryName: "ProjectDueDateChangedStory";
        };
        ProjectEmailConfiguration: {
            supertypes: "ProjectEmailConfiguration" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ProjectEmailConfiguration";
            concreteSubtypes: "ProjectEmailConfiguration";
            registryName: "ProjectEmailConfiguration";
        };
        ProjectEmailSubmission: {
            supertypes: "ProjectEmailSubmission" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ProjectEmailSubmission";
            concreteSubtypes: "ProjectEmailSubmission";
            registryName: "ProjectEmailSubmission";
        };
        ProjectMembership: {
            supertypes: "ProjectMembership" | Supertypes<ObjectHierarchyModel, "AbstractPartyProjectMembership">;
            subtypes: "ProjectMembership";
            concreteSubtypes: "ProjectMembership";
            registryName: "ProjectMembership";
        };
        ProjectMembershipRecipe: {
            supertypes: "ProjectMembershipRecipe" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "ProjectMembershipRecipe";
            concreteSubtypes: "ProjectMembershipRecipe";
            registryName: "ProjectMembershipRecipe";
        };
        ProjectNestedTask: {
            supertypes: "ProjectNestedTask" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ProjectNestedTask";
            concreteSubtypes: "ProjectNestedTask";
            registryName: "ProjectNestedTask";
        };
        ProjectOwnerRemoveStory: {
            supertypes: "ProjectOwnerRemoveStory" | Supertypes<ObjectHierarchyModel, "Story">;
            subtypes: "ProjectOwnerRemoveStory";
            concreteSubtypes: "ProjectOwnerRemoveStory";
            registryName: "ProjectOwnerRemoveStory";
        };
        ProjectOwnerSetStory: {
            supertypes: "ProjectOwnerSetStory" | Supertypes<ObjectHierarchyModel, "Story">;
            subtypes: "ProjectOwnerSetStory";
            concreteSubtypes: "ProjectOwnerSetStory";
            registryName: "ProjectOwnerSetStory";
        };
        ProjectPortfolioSetting: {
            supertypes: "ProjectPortfolioSetting" | Supertypes<ObjectHierarchyModel, "PortfolioItemSetting"> | Supertypes<ObjectHierarchyModel, "TAutomationTriggerBase"> | Supertypes<ObjectHierarchyModel, "TShareableInheritance"> | Supertypes<ObjectHierarchyModel, "TScpResource">;
            subtypes: "ProjectPortfolioSetting";
            concreteSubtypes: "ProjectPortfolioSetting";
            registryName: "ProjectPortfolioSetting";
        };
        ProjectRecipe: {
            supertypes: "ProjectRecipe" | Supertypes<ObjectHierarchyModel, "AsanaStateObject"> | Supertypes<ObjectHierarchyModel, "AutomationContainer"> | Supertypes<ObjectHierarchyModel, "TCustomObjectTypeContainer"> | Supertypes<ObjectHierarchyModel, "TStatusUpdateTemplateSettingContainer"> | Supertypes<ObjectHierarchyModel, "Shareable"> | Supertypes<ObjectHierarchyModel, "MultiViewable"> | Supertypes<ObjectHierarchyModel, "TWorkSchedulable"> | Supertypes<ObjectHierarchyModel, "Dirtyable"> | Supertypes<ObjectHierarchyModel, "CustomFieldCollection"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable"> | Supertypes<ObjectHierarchyModel, "TCanHaveCustomFieldValues"> | Supertypes<ObjectHierarchyModel, "TColorCustomizable"> | Supertypes<ObjectHierarchyModel, "TIconCustomizable">;
            subtypes: "ProjectRecipe";
            concreteSubtypes: "ProjectRecipe";
            registryName: "ProjectRecipe";
        };
        ProjectRecipePortfolioSetting: {
            supertypes: "ProjectRecipePortfolioSetting" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ProjectRecipePortfolioSetting";
            concreteSubtypes: "ProjectRecipePortfolioSetting";
            registryName: "ProjectRecipePortfolioSetting";
        };
        ProjectRecommendationStory: {
            supertypes: "ProjectRecommendationStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "ProjectRecommendationStory";
            concreteSubtypes: "ProjectRecommendationStory";
            registryName: "ProjectRecommendationStory";
        };
        ProjectScore: {
            supertypes: "ProjectScore" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ProjectScore";
            concreteSubtypes: "ProjectScore";
            registryName: "ProjectScore";
        };
        ProjectShareStory: {
            supertypes: "ProjectShareStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "ProjectShareStory";
            concreteSubtypes: "ProjectShareStory";
            registryName: "ProjectShareStory";
        };
        ProjectTemplate: {
            supertypes: "ProjectTemplate" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ProjectTemplate";
            concreteSubtypes: "ProjectTemplate";
            registryName: "ProjectTemplate";
        };
        ProjectTemplateConfiguration: {
            supertypes: "ProjectTemplateConfiguration" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "PartyLicenseContextObjectGroupable"> | Supertypes<ObjectHierarchyModel, "AppliableProcess"> | Supertypes<ObjectHierarchyModel, "TCuratedContentTarget"> | Supertypes<ObjectHierarchyModel, "TFavoriteable">;
            subtypes: "ProjectTemplateConfiguration";
            concreteSubtypes: "ProjectTemplateConfiguration";
            registryName: "ProjectTemplateConfiguration";
        };
        ProjectTemplateConfigurationAutomationMembership: {
            supertypes: "ProjectTemplateConfigurationAutomationMembership" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ProjectTemplateConfigurationAutomationMembership";
            concreteSubtypes: "ProjectTemplateConfigurationAutomationMembership";
            registryName: "ProjectTemplateConfigurationAutomationMembership";
        };
        ProjectTemplateConfigurationMembership: {
            supertypes: "ProjectTemplateConfigurationMembership" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ProjectTemplateConfigurationMembership";
            concreteSubtypes: "ProjectTemplateConfigurationMembership";
            registryName: "ProjectTemplateConfigurationMembership";
        };
        ProjectUpdateDraft: {
            supertypes: "ProjectUpdateDraft" | Supertypes<ObjectHierarchyModel, "CommentDraft">;
            subtypes: "ProjectUpdateDraft";
            concreteSubtypes: "ProjectUpdateDraft";
            registryName: "ProjectUpdateDraft";
        };
        ProjectUpdateStory: {
            supertypes: "ProjectUpdateStory" | Supertypes<ObjectHierarchyModel, "CommentStory">;
            subtypes: "ProjectUpdateStory";
            concreteSubtypes: "ProjectUpdateStory";
            registryName: "ProjectUpdateStory";
        };
        PublicDomainInsights: {
            supertypes: "PublicDomainInsights" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "PublicDomainInsights";
            concreteSubtypes: "PublicDomainInsights";
            registryName: "PublicDomainInsights";
        };
        PublishWorkflowKitRemoteJobStatus: {
            supertypes: "PublishWorkflowKitRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "PublishWorkflowKitRemoteJobStatus";
            concreteSubtypes: "PublishWorkflowKitRemoteJobStatus";
            registryName: "PublishWorkflowKitRemoteJobStatus";
        };
        RbacRole: {
            supertypes: "RbacRole" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "RbacRole";
            concreteSubtypes: "RbacRole";
            registryName: "RbacRole";
        };
        RbacRoleAssignment: {
            supertypes: "RbacRoleAssignment" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "RbacRoleAssignment";
            concreteSubtypes: "RbacRoleAssignment";
            registryName: "RbacRoleAssignment";
        };
        RdtEtaTracker: {
            supertypes: "RdtEtaTracker" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "RdtEtaTracker";
            concreteSubtypes: "RdtEtaTracker";
            registryName: "RdtEtaTracker";
        };
        Reaction: {
            supertypes: "Reaction" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "Reaction";
            concreteSubtypes: "Reaction";
            registryName: "Reaction";
        };
        ReactivateDomainUserRemoteJobStatus: {
            supertypes: "ReactivateDomainUserRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "ReactivateDomainUserRemoteJobStatus";
            concreteSubtypes: "ReactivateDomainUserRemoteJobStatus";
            registryName: "ReactivateDomainUserRemoteJobStatus";
        };
        RecipeInstantiationRecord: {
            supertypes: "RecipeInstantiationRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "RecipeInstantiationRecord";
            concreteSubtypes: "RecipeInstantiationRecord";
            registryName: "RecipeInstantiationRecord";
        };
        RecordItem: {
            supertypes: "RecordItem" | Supertypes<ObjectHierarchyModel, "AsanaStateObject"> | Supertypes<ObjectHierarchyModel, "Recoverable"> | Supertypes<ObjectHierarchyModel, "Shareable"> | Supertypes<ObjectHierarchyModel, "SystemTrashable"> | Supertypes<ObjectHierarchyModel, "TAutomationTarget"> | Supertypes<ObjectHierarchyModel, "TCanHaveCustomFieldValues"> | Supertypes<ObjectHierarchyModel, "TCustomObjectTypeable"> | Supertypes<ObjectHierarchyModel, "TNameable"> | Supertypes<ObjectHierarchyModel, "TReferenceable"> | Supertypes<ObjectHierarchyModel, "AttachmentTargetable"> | Supertypes<ObjectHierarchyModel, "TStoryParent"> | Supertypes<ObjectHierarchyModel, "THasResources"> | Supertypes<ObjectHierarchyModel, "TAutomationTriggerBase"> | Supertypes<ObjectHierarchyModel, "TAutomationMembershipTarget">;
            subtypes: "RecordItem";
            concreteSubtypes: "RecordItem";
            registryName: "RecordItem";
        };
        RecordItemCreatedInDatabaseAutomationTrigger: {
            supertypes: "RecordItemCreatedInDatabaseAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "RecordItemCreatedInDatabaseAutomationTrigger";
            concreteSubtypes: "RecordItemCreatedInDatabaseAutomationTrigger";
            registryName: "RecordItemCreatedInDatabaseAutomationTrigger";
        };
        RecordItemNameChangedStory: {
            supertypes: "RecordItemNameChangedStory" | Supertypes<ObjectHierarchyModel, "StringPropertyChangedStory">;
            subtypes: "RecordItemNameChangedStory";
            concreteSubtypes: "RecordItemNameChangedStory";
            registryName: "RecordItemNameChangedStory";
        };
        RecurlySubscription: {
            supertypes: "RecurlySubscription" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "RecurlySubscription";
            concreteSubtypes: "RecurlySubscription";
            registryName: "RecurlySubscription";
        };
        RecurringWorkScheduleSegment: {
            supertypes: "RecurringWorkScheduleSegment" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "AbstractRecipe"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable">;
            subtypes: "RecurringWorkScheduleSegment";
            concreteSubtypes: "RecurringWorkScheduleSegment";
            registryName: "RecurringWorkScheduleSegment";
        };
        TTimeSegmentable: {
            supertypes: "TTimeSegmentable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TTimeSegmentable" | Subtypes<"RecurringWorkSegment">;
            concreteSubtypes: ConcreteSubtypes<"RecurringWorkSegment">;
            registryName: "TTimeSegmentable";
        };
        RecurringWorkSegment: {
            supertypes: "RecurringWorkSegment" | Supertypes<ObjectHierarchyModel, "TTimeSegmentable"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable">;
            subtypes: "RecurringWorkSegment";
            concreteSubtypes: "RecurringWorkSegment";
            registryName: "RecurringWorkSegment";
        };
        ReferencedEvent: {
            supertypes: "ReferencedEvent" | Supertypes<ObjectHierarchyModel, "TEventOrReference">;
            subtypes: "ReferencedEvent";
            concreteSubtypes: never;
            registryName: "ReferencedEvent";
        };
        RelativeCustomPropertyDateValueAutomationTrigger: {
            supertypes: "RelativeCustomPropertyDateValueAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto"> | Supertypes<ObjectHierarchyModel, "AutomationRelativeDateTriggerable">;
            subtypes: "RelativeCustomPropertyDateValueAutomationTrigger";
            concreteSubtypes: "RelativeCustomPropertyDateValueAutomationTrigger";
            registryName: "RelativeCustomPropertyDateValueAutomationTrigger";
        };
        RelativeDueDateAutomationTrigger: {
            supertypes: "RelativeDueDateAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "RelativeDueDateAutomationTrigger";
            concreteSubtypes: "RelativeDueDateAutomationTrigger";
            registryName: "RelativeDueDateAutomationTrigger";
        };
        RelativeStartDateAutomationTrigger: {
            supertypes: "RelativeStartDateAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AutomationRelativeDateTriggerable"> | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "RelativeStartDateAutomationTrigger";
            concreteSubtypes: "RelativeStartDateAutomationTrigger";
            registryName: "RelativeStartDateAutomationTrigger";
        };
        RemoveEmailDomainRequestRecord: {
            supertypes: "RemoveEmailDomainRequestRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "RemoveEmailDomainRequestRecord";
            concreteSubtypes: "RemoveEmailDomainRequestRecord";
            registryName: "RemoveEmailDomainRequestRecord";
        };
        RemoveFollowersAutomationAction: {
            supertypes: "RemoveFollowersAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "RemoveFollowersAutomationAction";
            concreteSubtypes: "RemoveFollowersAutomationAction";
            registryName: "RemoveFollowersAutomationAction";
        };
        RemoveItemFromPortfolioAutomationAction: {
            supertypes: "RemoveItemFromPortfolioAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "RemoveItemFromPortfolioAutomationAction";
            concreteSubtypes: "RemoveItemFromPortfolioAutomationAction";
            registryName: "RemoveItemFromPortfolioAutomationAction";
        };
        RemoveMembersFromItemAutomationAction: {
            supertypes: "RemoveMembersFromItemAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "RemoveMembersFromItemAutomationAction";
            concreteSubtypes: "RemoveMembersFromItemAutomationAction";
            registryName: "RemoveMembersFromItemAutomationAction";
        };
        RemoveTaskDatesAutomationAction: {
            supertypes: "RemoveTaskDatesAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "RemoveTaskDatesAutomationAction";
            concreteSubtypes: "RemoveTaskDatesAutomationAction";
            registryName: "RemoveTaskDatesAutomationAction";
        };
        RemoveTaskFromProjectAutomationAction: {
            supertypes: "RemoveTaskFromProjectAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "RemoveTaskFromProjectAutomationAction";
            concreteSubtypes: "RemoveTaskFromProjectAutomationAction";
            registryName: "RemoveTaskFromProjectAutomationAction";
        };
        ReportBlock: {
            supertypes: "ReportBlock" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ReportBlock" | Subtypes<"ReportChartBlock"> | Subtypes<"ReportProjectsBlock"> | Subtypes<"ReportTasksBlock"> | Subtypes<"ReportTextBlock">;
            concreteSubtypes: ConcreteSubtypes<"ReportChartBlock"> | ConcreteSubtypes<"ReportProjectsBlock"> | ConcreteSubtypes<"ReportTasksBlock"> | ConcreteSubtypes<"ReportTextBlock">;
            registryName: "ReportBlock";
        };
        ReportChartBlock: {
            supertypes: "ReportChartBlock" | Supertypes<ObjectHierarchyModel, "ReportBlock">;
            subtypes: "ReportChartBlock";
            concreteSubtypes: "ReportChartBlock";
            registryName: "ReportChartBlock";
        };
        ReportProjectSnapshot: {
            supertypes: "ReportProjectSnapshot" | Supertypes<ObjectHierarchyModel, "AbstractReportProjectSnapshot">;
            subtypes: "ReportProjectSnapshot";
            concreteSubtypes: "ReportProjectSnapshot";
            registryName: "ReportProjectSnapshot";
        };
        ReportProjectsBlock: {
            supertypes: "ReportProjectsBlock" | Supertypes<ObjectHierarchyModel, "ReportBlock">;
            subtypes: "ReportProjectsBlock";
            concreteSubtypes: "ReportProjectsBlock";
            registryName: "ReportProjectsBlock";
        };
        ReportSection: {
            supertypes: "ReportSection" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ReportSection";
            concreteSubtypes: "ReportSection";
            registryName: "ReportSection";
        };
        ReportTaskProjectSnapshotRelationship: {
            supertypes: "ReportTaskProjectSnapshotRelationship" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ReportTaskProjectSnapshotRelationship";
            concreteSubtypes: "ReportTaskProjectSnapshotRelationship";
            registryName: "ReportTaskProjectSnapshotRelationship";
        };
        ReportTaskSnapshot: {
            supertypes: "ReportTaskSnapshot" | Supertypes<ObjectHierarchyModel, "AbstractReportTaskSnapshot">;
            subtypes: "ReportTaskSnapshot";
            concreteSubtypes: "ReportTaskSnapshot";
            registryName: "ReportTaskSnapshot";
        };
        ReportTasksBlock: {
            supertypes: "ReportTasksBlock" | Supertypes<ObjectHierarchyModel, "ReportBlock">;
            subtypes: "ReportTasksBlock";
            concreteSubtypes: "ReportTasksBlock";
            registryName: "ReportTasksBlock";
        };
        ReportTextBlock: {
            supertypes: "ReportTextBlock" | Supertypes<ObjectHierarchyModel, "ReportBlock"> | Supertypes<ObjectHierarchyModel, "TextEditable">;
            subtypes: "ReportTextBlock";
            concreteSubtypes: "ReportTextBlock";
            registryName: "ReportTextBlock";
        };
        ReportingExportRequest: {
            supertypes: "ReportingExportRequest" | Supertypes<ObjectHierarchyModel, "AbstractExportRequest">;
            subtypes: "ReportingExportRequest";
            concreteSubtypes: "ReportingExportRequest";
            registryName: "ReportingExportRequest";
        };
        ReportingExportRequestRemoteJobStatus: {
            supertypes: "ReportingExportRequestRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "ReportingExportRequestRemoteJobStatus";
            concreteSubtypes: "ReportingExportRequestRemoteJobStatus";
            registryName: "ReportingExportRequestRemoteJobStatus";
        };
        RequestAccessRecord: {
            supertypes: "RequestAccessRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "RequestAccessRecord";
            concreteSubtypes: "RequestAccessRecord";
            registryName: "RequestAccessRecord";
        };
        RequestAccessRemoteJobStatus: {
            supertypes: "RequestAccessRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "RequestAccessRemoteJobStatus";
            concreteSubtypes: "RequestAccessRemoteJobStatus";
            registryName: "RequestAccessRemoteJobStatus";
        };
        RequestShareableAccess: {
            supertypes: "RequestShareableAccess" | Supertypes<ObjectHierarchyModel, "ActionRequest">;
            subtypes: "RequestShareableAccess";
            concreteSubtypes: "RequestShareableAccess";
            registryName: "RequestShareableAccess";
        };
        RequestShareableAccessResponse: {
            supertypes: "RequestShareableAccessResponse" | Supertypes<ObjectHierarchyModel, "ActionResponse">;
            subtypes: "RequestShareableAccessResponse";
            concreteSubtypes: "RequestShareableAccessResponse";
            registryName: "RequestShareableAccessResponse";
        };
        RequestShareableAccessResponseStory: {
            supertypes: "RequestShareableAccessResponseStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "RequestShareableAccessResponseStory";
            concreteSubtypes: "RequestShareableAccessResponseStory";
            registryName: "RequestShareableAccessResponseStory";
        };
        RequestShareableAccessStory: {
            supertypes: "RequestShareableAccessStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "RequestShareableAccessStory";
            concreteSubtypes: "RequestShareableAccessStory";
            registryName: "RequestShareableAccessStory";
        };
        RequestShareableAccessUnguessableLink: {
            supertypes: "RequestShareableAccessUnguessableLink" | Supertypes<ObjectHierarchyModel, "UnguessableLink">;
            subtypes: "RequestShareableAccessUnguessableLink";
            concreteSubtypes: "RequestShareableAccessUnguessableLink";
            registryName: "RequestShareableAccessUnguessableLink";
        };
        TCuratedContentParent: {
            supertypes: "TCuratedContentParent" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "AttachmentTargetable">;
            subtypes: "TCuratedContentParent" | Subtypes<"ResourceHub"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"ResourceHub"> | ConcreteSubtypes<"Team">;
            registryName: "TCuratedContentParent";
        };
        ResourceHub: {
            supertypes: "ResourceHub" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "MultiViewable"> | Supertypes<ObjectHierarchyModel, "TCuratedContentParent"> | Supertypes<ObjectHierarchyModel, "TImageCustomizable"> | Supertypes<ObjectHierarchyModel, "TColorCustomizable"> | Supertypes<ObjectHierarchyModel, "THasNotes">;
            subtypes: "ResourceHub";
            concreteSubtypes: "ResourceHub";
            registryName: "ResourceHub";
        };
        ResourceHubContent: {
            supertypes: "ResourceHubContent" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TCuratedContentEditable">;
            subtypes: "ResourceHubContent";
            concreteSubtypes: "ResourceHubContent";
            registryName: "ResourceHubContent";
        };
        ResourceObjectRate: {
            supertypes: "ResourceObjectRate" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ResourceObjectRate" | Subtypes<"ResourceProjectRate">;
            concreteSubtypes: ConcreteSubtypes<"ResourceProjectRate">;
            registryName: "ResourceObjectRate";
        };
        ResourceProjectRate: {
            supertypes: "ResourceProjectRate" | Supertypes<ObjectHierarchyModel, "ResourceObjectRate">;
            subtypes: "ResourceProjectRate";
            concreteSubtypes: "ResourceProjectRate";
            registryName: "ResourceProjectRate";
        };
        ResourceProjectRateAddedStory: {
            supertypes: "ResourceProjectRateAddedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "ResourceProjectRateAddedStory";
            concreteSubtypes: "ResourceProjectRateAddedStory";
            registryName: "ResourceProjectRateAddedStory";
        };
        ResourceProjectRateDeletedStory: {
            supertypes: "ResourceProjectRateDeletedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "ResourceProjectRateDeletedStory";
            concreteSubtypes: "ResourceProjectRateDeletedStory";
            registryName: "ResourceProjectRateDeletedStory";
        };
        ResourceProjectRateStoryParent: {
            supertypes: "ResourceProjectRateStoryParent" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TStoryParent">;
            subtypes: "ResourceProjectRateStoryParent";
            concreteSubtypes: "ResourceProjectRateStoryParent";
            registryName: "ResourceProjectRateStoryParent";
        };
        ResourceProjectRateUpdatedStory: {
            supertypes: "ResourceProjectRateUpdatedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "ResourceProjectRateUpdatedStory";
            concreteSubtypes: "ResourceProjectRateUpdatedStory";
            registryName: "ResourceProjectRateUpdatedStory";
        };
        RichPreview: {
            supertypes: "RichPreview" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "RichPreview";
            concreteSubtypes: "RichPreview";
            registryName: "RichPreview";
        };
        RoleCountDenormalizations: {
            supertypes: "RoleCountDenormalizations" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "RoleCountDenormalizations";
            concreteSubtypes: "RoleCountDenormalizations";
            registryName: "RoleCountDenormalizations";
        };
        RunCustomScriptAutomationAction: {
            supertypes: "RunCustomScriptAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "RunCustomScriptAutomationAction";
            concreteSubtypes: "RunCustomScriptAutomationAction";
            registryName: "RunCustomScriptAutomationAction";
        };
        RunCustomScriptAutomationActionRecord: {
            supertypes: "RunCustomScriptAutomationActionRecord" | Supertypes<ObjectHierarchyModel, "AbstractAutomationActionRecord">;
            subtypes: "RunCustomScriptAutomationActionRecord";
            concreteSubtypes: "RunCustomScriptAutomationActionRecord";
            registryName: "RunCustomScriptAutomationActionRecord";
        };
        RunLlmAgentAutomationAction: {
            supertypes: "RunLlmAgentAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "RunLlmAgentAutomationAction";
            concreteSubtypes: "RunLlmAgentAutomationAction";
            registryName: "RunLlmAgentAutomationAction";
        };
        RunLlmAgentAutomationActionRecord: {
            supertypes: "RunLlmAgentAutomationActionRecord" | Supertypes<ObjectHierarchyModel, "AbstractAutomationActionRecord"> | Supertypes<ObjectHierarchyModel, "TAgentExecutionRecord">;
            subtypes: "RunLlmAgentAutomationActionRecord";
            concreteSubtypes: "RunLlmAgentAutomationActionRecord";
            registryName: "RunLlmAgentAutomationActionRecord";
        };
        S3Attachment: {
            supertypes: "S3Attachment" | Supertypes<ObjectHierarchyModel, "Attachment">;
            subtypes: "S3Attachment";
            concreteSubtypes: "S3Attachment";
            registryName: "AssetRole";
        };
        SamlAttributeMatchesCondition: {
            supertypes: "SamlAttributeMatchesCondition" | Supertypes<ObjectHierarchyModel, "AbstractSamlAttributeOperatorCondition">;
            subtypes: "SamlAttributeMatchesCondition";
            concreteSubtypes: "SamlAttributeMatchesCondition";
            registryName: "SamlAttributeMatchesCondition";
        };
        SamlAttributeOrCondition: {
            supertypes: "SamlAttributeOrCondition" | Supertypes<ObjectHierarchyModel, "AbstractSamlAttributeLogicalCondition">;
            subtypes: "SamlAttributeOrCondition";
            concreteSubtypes: "SamlAttributeOrCondition";
            registryName: "SamlAttributeOrCondition";
        };
        SamlAutojoinControlRule: {
            supertypes: "SamlAutojoinControlRule" | Supertypes<ObjectHierarchyModel, "AbstractSamlAttributeRule">;
            subtypes: "SamlAutojoinControlRule";
            concreteSubtypes: "SamlAutojoinControlRule";
            registryName: "SamlAutojoinControlRule";
        };
        SamlConfig: {
            supertypes: "SamlConfig" | Supertypes<ObjectHierarchyModel, "MasterShardedWorldObject">;
            subtypes: "SamlConfig";
            concreteSubtypes: "SamlConfig";
            registryName: "SamlConfig";
        };
        SamlGroupMappingRule: {
            supertypes: "SamlGroupMappingRule" | Supertypes<ObjectHierarchyModel, "AbstractSamlAttributeRule">;
            subtypes: "SamlGroupMappingRule";
            concreteSubtypes: "SamlGroupMappingRule";
            registryName: "SamlGroupMappingRule";
        };
        SandboxProperties: {
            supertypes: "SandboxProperties" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "SandboxProperties";
            concreteSubtypes: "SandboxProperties";
            registryName: "SandboxProperties";
        };
        SaveProjectAsWorkflowKitRemoteJobStatus: {
            supertypes: "SaveProjectAsWorkflowKitRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "SaveProjectAsWorkflowKitRemoteJobStatus";
            concreteSubtypes: "SaveProjectAsWorkflowKitRemoteJobStatus";
            registryName: "SaveProjectAsWorkflowKitRemoteJobStatus";
        };
        ScheduledAutomationTrigger: {
            supertypes: "ScheduledAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AutomationRelativeDateTriggerable"> | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "ScheduledAutomationTrigger";
            concreteSubtypes: "ScheduledAutomationTrigger";
            registryName: "ScheduledAutomationTrigger";
        };
        ScopedAdministrativeSettings: {
            supertypes: "ScopedAdministrativeSettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ScopedAdministrativeSettings";
            concreteSubtypes: "ScopedAdministrativeSettings";
            registryName: "ScopedAdministrativeSettings";
        };
        ServiceAccountInfo: {
            supertypes: "ServiceAccountInfo" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "ServiceAccountInfo";
            concreteSubtypes: "ServiceAccountInfo";
            registryName: "ServiceAccountInfo";
        };
        SetCustomPropertyDateAutomationAction: {
            supertypes: "SetCustomPropertyDateAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "SetCustomPropertyDateAutomationAction";
            concreteSubtypes: "SetCustomPropertyDateAutomationAction";
            registryName: "SetCustomPropertyDateAutomationAction";
        };
        TSetCustomPropertyEnumAutomationAction: {
            supertypes: "TSetCustomPropertyEnumAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForEnumProto">;
            subtypes: "TSetCustomPropertyEnumAutomationAction" | Subtypes<"SetCustomPropertyEnumAutomationAction"> | Subtypes<"SetCustomStatusAutomationAction">;
            concreteSubtypes: ConcreteSubtypes<"SetCustomPropertyEnumAutomationAction"> | ConcreteSubtypes<"SetCustomStatusAutomationAction">;
            registryName: "TSetCustomPropertyEnumAutomationAction";
        };
        SetCustomPropertyEnumAutomationAction: {
            supertypes: "SetCustomPropertyEnumAutomationAction" | Supertypes<ObjectHierarchyModel, "TSetCustomPropertyEnumAutomationAction">;
            subtypes: "SetCustomPropertyEnumAutomationAction";
            concreteSubtypes: "SetCustomPropertyEnumAutomationAction";
            registryName: "SetCustomPropertyEnumAutomationAction";
        };
        SetCustomPropertyMultiEnumAutomationAction: {
            supertypes: "SetCustomPropertyMultiEnumAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForEnumProto">;
            subtypes: "SetCustomPropertyMultiEnumAutomationAction";
            concreteSubtypes: "SetCustomPropertyMultiEnumAutomationAction";
            registryName: "SetCustomPropertyMultiEnumAutomationAction";
        };
        SetCustomPropertyNumberAutomationAction: {
            supertypes: "SetCustomPropertyNumberAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "SetCustomPropertyNumberAutomationAction";
            concreteSubtypes: "SetCustomPropertyNumberAutomationAction";
            registryName: "SetCustomPropertyNumberAutomationAction";
        };
        SetCustomPropertyPeopleAutomationAction: {
            supertypes: "SetCustomPropertyPeopleAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "SetCustomPropertyPeopleAutomationAction";
            concreteSubtypes: "SetCustomPropertyPeopleAutomationAction";
            registryName: "SetCustomPropertyPeopleAutomationAction";
        };
        SetCustomPropertyTextAutomationAction: {
            supertypes: "SetCustomPropertyTextAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction"> | Supertypes<ObjectHierarchyModel, "TTemporaryCustomPropertyAutomationObjectForProto">;
            subtypes: "SetCustomPropertyTextAutomationAction";
            concreteSubtypes: "SetCustomPropertyTextAutomationAction";
            registryName: "SetCustomPropertyTextAutomationAction";
        };
        SetCustomStatusAutomationAction: {
            supertypes: "SetCustomStatusAutomationAction" | Supertypes<ObjectHierarchyModel, "TSetCustomPropertyEnumAutomationAction">;
            subtypes: "SetCustomStatusAutomationAction";
            concreteSubtypes: "SetCustomStatusAutomationAction";
            registryName: "SetCustomStatusAutomationAction";
        };
        SetDueDateOfObjectEmailLink: {
            supertypes: "SetDueDateOfObjectEmailLink" | Supertypes<ObjectHierarchyModel, "DomainUserAbstractAmpEmailLink">;
            subtypes: "SetDueDateOfObjectEmailLink";
            concreteSubtypes: "SetDueDateOfObjectEmailLink";
            registryName: "SetDueDateOfObjectEmailLink";
        };
        SetItemOwnerAutomationAction: {
            supertypes: "SetItemOwnerAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "SetItemOwnerAutomationAction";
            concreteSubtypes: "SetItemOwnerAutomationAction";
            registryName: "SetItemOwnerAutomationAction";
        };
        SetTaskDatesAutomationAction: {
            supertypes: "SetTaskDatesAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "SetTaskDatesAutomationAction";
            concreteSubtypes: "SetTaskDatesAutomationAction";
            registryName: "SetTaskDatesAutomationAction";
        };
        SetTaskDescriptionAutomationAction: {
            supertypes: "SetTaskDescriptionAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "SetTaskDescriptionAutomationAction";
            concreteSubtypes: "SetTaskDescriptionAutomationAction";
            registryName: "SetTaskDescriptionAutomationAction";
        };
        SetTaskTitleAutomationAction: {
            supertypes: "SetTaskTitleAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "SetTaskTitleAutomationAction";
            concreteSubtypes: "SetTaskTitleAutomationAction";
            registryName: "SetTaskTitleAutomationAction";
        };
        SetTaskTypeAutomationAction: {
            supertypes: "SetTaskTypeAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction"> | Supertypes<ObjectHierarchyModel, "TCustomObjectTypeable">;
            subtypes: "SetTaskTypeAutomationAction";
            concreteSubtypes: "SetTaskTypeAutomationAction";
            registryName: "SetTaskTypeAutomationAction";
        };
        SetupHelper: {
            supertypes: "SetupHelper" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "SetupHelper";
            concreteSubtypes: "SetupHelper";
            registryName: "SetupHelper";
        };
        ShardMigrationRecord: {
            supertypes: "ShardMigrationRecord" | Supertypes<ObjectHierarchyModel, "WorldObject">;
            subtypes: "ShardMigrationRecord";
            concreteSubtypes: "ShardMigrationRecord";
            registryName: "ShardMigrationRecord";
        };
        ShardedClientInstance: {
            supertypes: "ShardedClientInstance" | Supertypes<ObjectHierarchyModel, "WorldObject">;
            subtypes: "ShardedClientInstance";
            concreteSubtypes: "ShardedClientInstance";
            registryName: "ShardedClientInstance";
        };
        ShareLinkUseStory: {
            supertypes: "ShareLinkUseStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "ShareLinkUseStory";
            concreteSubtypes: "ShareLinkUseStory";
            registryName: "ShareLinkUseStory";
        };
        ShareableFormLink: {
            supertypes: "ShareableFormLink" | Supertypes<ObjectHierarchyModel, "AuthenticatableUnguessableLink">;
            subtypes: "ShareableFormLink";
            concreteSubtypes: "ShareableFormLink";
            registryName: "ShareableFormLink";
        };
        ShareableSharedStory: {
            supertypes: "ShareableSharedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "ShareableSharedStory";
            concreteSubtypes: "ShareableSharedStory";
            registryName: "ShareableSharedStory";
        };
        SharingDataPolicySettings: {
            supertypes: "SharingDataPolicySettings" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "SharingDataPolicySettings";
            concreteSubtypes: "SharingDataPolicySettings";
            registryName: "SharingDataPolicySettings";
        };
        SingleDomainFeatureRollout: {
            supertypes: "SingleDomainFeatureRollout" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "SingleDomainFeatureRollout";
            concreteSubtypes: "SingleDomainFeatureRollout";
            registryName: "SingleDomainFeatureRollout";
        };
        SlackBotToken: {
            supertypes: "SlackBotToken" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "SlackBotToken";
            concreteSubtypes: "SlackBotToken";
            registryName: "SlackBotToken";
        };
        SlackChannel: {
            supertypes: "SlackChannel" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TBroadcastSubscribingRecipient"> | Supertypes<ObjectHierarchyModel, "TBroadcastLeafRecipient">;
            subtypes: "SlackChannel";
            concreteSubtypes: "SlackChannel";
            registryName: "SlackChannel";
        };
        SlackUser: {
            supertypes: "SlackUser" | Supertypes<ObjectHierarchyModel, "AbstractExternalUser">;
            subtypes: "SlackUser";
            concreteSubtypes: "SlackUser";
            registryName: "SlackUser";
        };
        SmartReport: {
            supertypes: "SmartReport" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TStoryParent">;
            subtypes: "SmartReport";
            concreteSubtypes: "SmartReport";
            registryName: "SmartReport";
        };
        SmartReportConfiguration: {
            supertypes: "SmartReportConfiguration" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "SmartReportConfiguration";
            concreteSubtypes: "SmartReportConfiguration";
            registryName: "SmartReportConfiguration";
        };
        SmartReportGeneratedStory: {
            supertypes: "SmartReportGeneratedStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "SmartReportGeneratedStory";
            concreteSubtypes: "SmartReportGeneratedStory";
            registryName: "SmartReportGeneratedStory";
        };
        SoldToContact: {
            supertypes: "SoldToContact" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "SoldToContact";
            concreteSubtypes: "SoldToContact";
            registryName: "SoldToContact";
        };
        StatusReportHeaderItem: {
            supertypes: "StatusReportHeaderItem" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "StatusReportHeaderItem" | Subtypes<"StatusReportHeaderParentObjectCustomProperty"> | Subtypes<"StatusReportHeaderParentObjectDates"> | Subtypes<"StatusReportHeaderParentObjectExternalChannels"> | Subtypes<"StatusReportHeaderParentObjectName"> | Subtypes<"StatusReportHeaderParentObjectOwner"> | Subtypes<"StatusReportHeaderParentObjectProgress"> | Subtypes<"StatusReportHeaderParentObjectTimePeriod">;
            concreteSubtypes: ConcreteSubtypes<"StatusReportHeaderParentObjectCustomProperty"> | ConcreteSubtypes<"StatusReportHeaderParentObjectDates"> | ConcreteSubtypes<"StatusReportHeaderParentObjectExternalChannels"> | ConcreteSubtypes<"StatusReportHeaderParentObjectName"> | ConcreteSubtypes<"StatusReportHeaderParentObjectOwner"> | ConcreteSubtypes<"StatusReportHeaderParentObjectProgress"> | ConcreteSubtypes<"StatusReportHeaderParentObjectTimePeriod">;
            registryName: "StatusReportHeaderItem";
        };
        StatusReportHeaderParentObjectCustomProperty: {
            supertypes: "StatusReportHeaderParentObjectCustomProperty" | Supertypes<ObjectHierarchyModel, "StatusReportHeaderItem">;
            subtypes: "StatusReportHeaderParentObjectCustomProperty";
            concreteSubtypes: "StatusReportHeaderParentObjectCustomProperty";
            registryName: "StatusReportHeaderParentObjectCustomProperty";
        };
        StatusReportHeaderParentObjectDates: {
            supertypes: "StatusReportHeaderParentObjectDates" | Supertypes<ObjectHierarchyModel, "StatusReportHeaderItem">;
            subtypes: "StatusReportHeaderParentObjectDates";
            concreteSubtypes: "StatusReportHeaderParentObjectDates";
            registryName: "StatusReportHeaderParentObjectDates";
        };
        StatusReportHeaderParentObjectExternalChannels: {
            supertypes: "StatusReportHeaderParentObjectExternalChannels" | Supertypes<ObjectHierarchyModel, "StatusReportHeaderItem">;
            subtypes: "StatusReportHeaderParentObjectExternalChannels";
            concreteSubtypes: "StatusReportHeaderParentObjectExternalChannels";
            registryName: "StatusReportHeaderParentObjectExternalChannels";
        };
        StatusReportHeaderParentObjectName: {
            supertypes: "StatusReportHeaderParentObjectName" | Supertypes<ObjectHierarchyModel, "StatusReportHeaderItem">;
            subtypes: "StatusReportHeaderParentObjectName";
            concreteSubtypes: "StatusReportHeaderParentObjectName";
            registryName: "StatusReportHeaderParentObjectName";
        };
        StatusReportHeaderParentObjectOwner: {
            supertypes: "StatusReportHeaderParentObjectOwner" | Supertypes<ObjectHierarchyModel, "StatusReportHeaderItem">;
            subtypes: "StatusReportHeaderParentObjectOwner";
            concreteSubtypes: "StatusReportHeaderParentObjectOwner";
            registryName: "StatusReportHeaderParentObjectOwner";
        };
        StatusReportHeaderParentObjectProgress: {
            supertypes: "StatusReportHeaderParentObjectProgress" | Supertypes<ObjectHierarchyModel, "StatusReportHeaderItem">;
            subtypes: "StatusReportHeaderParentObjectProgress";
            concreteSubtypes: "StatusReportHeaderParentObjectProgress";
            registryName: "StatusReportHeaderParentObjectProgress";
        };
        StatusReportHeaderParentObjectTimePeriod: {
            supertypes: "StatusReportHeaderParentObjectTimePeriod" | Supertypes<ObjectHierarchyModel, "StatusReportHeaderItem">;
            subtypes: "StatusReportHeaderParentObjectTimePeriod";
            concreteSubtypes: "StatusReportHeaderParentObjectTimePeriod";
            registryName: "StatusReportHeaderParentObjectTimePeriod";
        };
        TStatusUpdate: {
            supertypes: "TStatusUpdate" | Supertypes<ObjectHierarchyModel, "TextEditable"> | Supertypes<ObjectHierarchyModel, "TCanHaveCustomFieldValues"> | Supertypes<ObjectHierarchyModel, "CustomFieldDirectObject">;
            subtypes: "TStatusUpdate" | Subtypes<"StatusUpdateConversation"> | Subtypes<"StatusUpdateRecipe">;
            concreteSubtypes: ConcreteSubtypes<"StatusUpdateConversation"> | ConcreteSubtypes<"StatusUpdateRecipe">;
            registryName: "TStatusUpdate";
        };
        StatusUpdateConversation: {
            supertypes: "StatusUpdateConversation" | Supertypes<ObjectHierarchyModel, "Conversation"> | Supertypes<ObjectHierarchyModel, "TCanHaveCustomFieldValues"> | Supertypes<ObjectHierarchyModel, "TStatusUpdate">;
            subtypes: "StatusUpdateConversation";
            concreteSubtypes: "StatusUpdateConversation";
            registryName: "StatusUpdateConversation";
        };
        StatusUpdateConversationAddedStory: {
            supertypes: "StatusUpdateConversationAddedStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "StatusUpdateConversationAddedStory";
            concreteSubtypes: "StatusUpdateConversationAddedStory";
            registryName: "StatusUpdateConversationAddedStory";
        };
        StatusUpdateRecipe: {
            supertypes: "StatusUpdateRecipe" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TStatusUpdate">;
            subtypes: "StatusUpdateRecipe";
            concreteSubtypes: "StatusUpdateRecipe";
            registryName: "StatusUpdateRecipe";
        };
        StatusUpdateTemplateConfiguration: {
            supertypes: "StatusUpdateTemplateConfiguration" | Supertypes<ObjectHierarchyModel, "Shareable"> | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "StatusUpdateTemplateConfiguration";
            concreteSubtypes: "StatusUpdateTemplateConfiguration";
            registryName: "StatusUpdateTemplateConfiguration";
        };
        StatusUpdateTemplateConfigurationMembership: {
            supertypes: "StatusUpdateTemplateConfigurationMembership" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "StatusUpdateTemplateConfigurationMembership";
            concreteSubtypes: "StatusUpdateTemplateConfigurationMembership";
            registryName: "StatusUpdateTemplateConfigurationMembership";
        };
        StatusUpdateTemplateSetting: {
            supertypes: "StatusUpdateTemplateSetting" | Supertypes<ObjectHierarchyModel, "AbstractRecipe"> | Supertypes<ObjectHierarchyModel, "Dirtyable">;
            subtypes: "StatusUpdateTemplateSetting";
            concreteSubtypes: "StatusUpdateTemplateSetting";
            registryName: "StatusUpdateTemplateSetting";
        };
        StickerCreatedStory: {
            supertypes: "StickerCreatedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "StickerCreatedStory";
            concreteSubtypes: "StickerCreatedStory";
            registryName: "StickerCreatedStory";
        };
        StoryBookmark: {
            supertypes: "StoryBookmark" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "StoryBookmark";
            concreteSubtypes: "StoryBookmark";
            registryName: "StoryBookmark";
        };
        StoryReactionAddedStory: {
            supertypes: "StoryReactionAddedStory" | Supertypes<ObjectHierarchyModel, "ReactionAddedStory">;
            subtypes: "StoryReactionAddedStory";
            concreteSubtypes: "StoryReactionAddedStory";
            registryName: "StoryReactionAddedStory";
        };
        StringDynamicValue: {
            supertypes: "StringDynamicValue" | Supertypes<ObjectHierarchyModel, "AbstractDynamicValue">;
            subtypes: "StringDynamicValue";
            concreteSubtypes: "StringDynamicValue";
            registryName: "StringDynamicValue";
        };
        StubAdministrativeScope: {
            supertypes: "StubAdministrativeScope" | Supertypes<ObjectHierarchyModel, "TAdministrativeScope"> | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "StubAdministrativeScope";
            concreteSubtypes: "StubAdministrativeScope";
            registryName: "StubAdministrativeScope";
        };
        SubscriptionMigration: {
            supertypes: "SubscriptionMigration" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "SubscriptionMigration";
            concreteSubtypes: "SubscriptionMigration";
            registryName: "SubscriptionMigration";
        };
        SuggestionMetric: {
            supertypes: "SuggestionMetric" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "SuggestionMetric";
            concreteSubtypes: "SuggestionMetric";
            registryName: "SuggestionMetric";
        };
        TAiTeammateSagaTarget: {
            supertypes: "TAiTeammateSagaTarget" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TAiTeammateSagaTarget" | Subtypes<"Task">;
            concreteSubtypes: ConcreteSubtypes<"Task">;
            registryName: "TAiTeammateSagaTarget";
        };
        TDomainUserStoryParent: {
            supertypes: "TDomainUserStoryParent" | Supertypes<ObjectHierarchyModel, "TStoryParent"> | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TDomainUserStoryParent" | Subtypes<"TimeReviewerStoryParent"> | Subtypes<"TimeSubmitterStoryParent">;
            concreteSubtypes: ConcreteSubtypes<"TimeReviewerStoryParent"> | ConcreteSubtypes<"TimeSubmitterStoryParent">;
            registryName: "TDomainUserStoryParent";
        };
        TDomainUserTimeReviewerSettingStory: {
            supertypes: "TDomainUserTimeReviewerSettingStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "TDomainUserTimeReviewerSettingStory" | Subtypes<"TimeReviewerAssignedStory"> | Subtypes<"TimeSubmitterAssignedStory">;
            concreteSubtypes: ConcreteSubtypes<"TimeReviewerAssignedStory"> | ConcreteSubtypes<"TimeSubmitterAssignedStory">;
            registryName: "TDomainUserTimeReviewerSettingStory";
        };
        TEventParent: {
            supertypes: "TEventParent" | Supertypes<ObjectHierarchyModel, "DomainShardedWorldObject">;
            subtypes: "TEventParent" | Subtypes<"Task">;
            concreteSubtypes: ConcreteSubtypes<"Task">;
            registryName: "TEventParent";
        };
        TFeatureOverridable: {
            supertypes: "TFeatureOverridable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TFeatureOverridable" | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"Team">;
            registryName: "TFeatureOverridable";
        };
        TLlmExecutionRecordContainer: {
            supertypes: "TLlmExecutionRecordContainer" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TLlmExecutionRecordContainer";
            concreteSubtypes: never;
            registryName: "TLlmExecutionRecordContainer";
        };
        TWorkloadAssociation: {
            supertypes: "TWorkloadAssociation" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TWorkloadAssociation" | Subtypes<"WorkloadCapacityAssociation"> | Subtypes<"WorkloadGroupAssociation"> | Subtypes<"WorkloadGroupContainerAssociation">;
            concreteSubtypes: ConcreteSubtypes<"WorkloadCapacityAssociation"> | ConcreteSubtypes<"WorkloadGroupAssociation"> | ConcreteSubtypes<"WorkloadGroupContainerAssociation">;
            registryName: "TWorkloadAssociation";
        };
        TargetMetric: {
            supertypes: "TargetMetric" | Supertypes<ObjectHierarchyModel, "AsanaStateObject"> | Supertypes<ObjectHierarchyModel, "AbstractTargetMetric">;
            subtypes: "TargetMetric";
            concreteSubtypes: "TargetMetric";
            registryName: "TargetMetric";
        };
        Task: {
            supertypes: "Task" | Supertypes<ObjectHierarchyModel, "AsanaStateObject"> | Supertypes<ObjectHierarchyModel, "TimelineViewable"> | Supertypes<ObjectHierarchyModel, "SystemTrashable"> | Supertypes<ObjectHierarchyModel, "TextEditable"> | Supertypes<ObjectHierarchyModel, "DeprecatedTextable"> | Supertypes<ObjectHierarchyModel, "Recoverable"> | Supertypes<ObjectHierarchyModel, "TAutomationMembershipTarget"> | Supertypes<ObjectHierarchyModel, "TAutomationTarget"> | Supertypes<ObjectHierarchyModel, "TAutomationTriggerBase"> | Supertypes<ObjectHierarchyModel, "TStoryParent"> | Supertypes<ObjectHierarchyModel, "Heartable"> | Supertypes<ObjectHierarchyModel, "TCustomObjectTypeable"> | Supertypes<ObjectHierarchyModel, "TAllocationWorkObject"> | Supertypes<ObjectHierarchyModel, "Shareable"> | Supertypes<ObjectHierarchyModel, "TReferenceable"> | Supertypes<ObjectHierarchyModel, "AiTeammateMemoryAssociable"> | Supertypes<ObjectHierarchyModel, "TAiTeammateSagaTarget"> | Supertypes<ObjectHierarchyModel, "TAiTeammateExecutionTarget"> | Supertypes<ObjectHierarchyModel, "TAiTeammatePersistedApprovalScope"> | Supertypes<ObjectHierarchyModel, "TScpResource"> | Supertypes<ObjectHierarchyModel, "TCanHaveCustomFieldValues"> | Supertypes<ObjectHierarchyModel, "TDataPolicyApplicable"> | Supertypes<ObjectHierarchyModel, "THasResources"> | Supertypes<ObjectHierarchyModel, "TEmailThreadable"> | Supertypes<ObjectHierarchyModel, "TEventParent">;
            subtypes: "Task";
            concreteSubtypes: "Task";
            registryName: "Task";
        };
        TaskListStory: {
            supertypes: "TaskListStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "TaskListStory" | Subtypes<"TaskAddedToListComment"> | Subtypes<"TaskRemovedFromListComment">;
            concreteSubtypes: "TaskListStory" | ConcreteSubtypes<"TaskAddedToListComment"> | ConcreteSubtypes<"TaskRemovedFromListComment">;
            registryName: "TaskListStory";
        };
        TaskAddedToListComment: {
            supertypes: "TaskAddedToListComment" | Supertypes<ObjectHierarchyModel, "TaskListStory">;
            subtypes: "TaskAddedToListComment";
            concreteSubtypes: "TaskAddedToListComment";
            registryName: "TaskAddedToListComment";
        };
        TaskAddedToPotAutomationTrigger: {
            supertypes: "TaskAddedToPotAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "TaskAddedToPotAutomationTrigger";
            concreteSubtypes: "TaskAddedToPotAutomationTrigger";
            registryName: "TaskAddedToPotAutomationTrigger";
        };
        TaskAddedViaFormAutomationTrigger: {
            supertypes: "TaskAddedViaFormAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "TaskAddedViaFormAutomationTrigger";
            concreteSubtypes: "TaskAddedViaFormAutomationTrigger";
            registryName: "TaskAddedViaFormAutomationTrigger";
        };
        TaskAssignedAutomationCondition: {
            supertypes: "TaskAssignedAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition">;
            subtypes: "TaskAssignedAutomationCondition";
            concreteSubtypes: "TaskAssignedAutomationCondition";
            registryName: "TaskAssignedAutomationCondition";
        };
        TaskAssignedAutomationTrigger: {
            supertypes: "TaskAssignedAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "TaskAssignedAutomationTrigger";
            concreteSubtypes: "TaskAssignedAutomationTrigger";
            registryName: "TaskAssignedAutomationTrigger";
        };
        TaskAssignedComment: {
            supertypes: "TaskAssignedComment" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "TaskAssignedComment";
            concreteSubtypes: "TaskAssignedComment";
            registryName: "TaskAssignedComment";
        };
        TaskAssignedReminderStory: {
            supertypes: "TaskAssignedReminderStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "TaskAssignedReminderStory";
            concreteSubtypes: "TaskAssignedReminderStory";
            registryName: "TaskAssignedReminderStory";
        };
        TaskDependencyStory: {
            supertypes: "TaskDependencyStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "TaskDependencyStory" | Subtypes<"TaskBlockingThisAddedStory"> | Subtypes<"TaskBlockingThisRemovedStory"> | Subtypes<"TaskWaitingOnThisAddedStory"> | Subtypes<"TaskWaitingOnThisRemovedStory"> | Subtypes<"WaitingOnTaskCompletedStory"> | Subtypes<"WaitingOnTaskDueDateChangedStory"> | Subtypes<"WaitingOnTaskUncompletedStory">;
            concreteSubtypes: "TaskDependencyStory" | ConcreteSubtypes<"TaskBlockingThisAddedStory"> | ConcreteSubtypes<"TaskBlockingThisRemovedStory"> | ConcreteSubtypes<"TaskWaitingOnThisAddedStory"> | ConcreteSubtypes<"TaskWaitingOnThisRemovedStory"> | ConcreteSubtypes<"WaitingOnTaskCompletedStory"> | ConcreteSubtypes<"WaitingOnTaskDueDateChangedStory"> | ConcreteSubtypes<"WaitingOnTaskUncompletedStory">;
            registryName: "TaskDependencyStory";
        };
        TaskBlockingThisAddedStory: {
            supertypes: "TaskBlockingThisAddedStory" | Supertypes<ObjectHierarchyModel, "TaskDependencyStory">;
            subtypes: "TaskBlockingThisAddedStory";
            concreteSubtypes: "TaskBlockingThisAddedStory";
            registryName: "TaskBlockingThisAddedStory";
        };
        TaskBlockingThisRemovedStory: {
            supertypes: "TaskBlockingThisRemovedStory" | Supertypes<ObjectHierarchyModel, "TaskDependencyStory">;
            subtypes: "TaskBlockingThisRemovedStory";
            concreteSubtypes: "TaskBlockingThisRemovedStory";
            registryName: "TaskBlockingThisRemovedStory";
        };
        TaskColumnChangeStory: {
            supertypes: "TaskColumnChangeStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "TaskColumnChangeStory";
            concreteSubtypes: "TaskColumnChangeStory";
            registryName: "TaskColumnChangeStory";
        };
        TaskCompletedAutomationCondition: {
            supertypes: "TaskCompletedAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition">;
            subtypes: "TaskCompletedAutomationCondition";
            concreteSubtypes: "TaskCompletedAutomationCondition";
            registryName: "TaskCompletedAutomationCondition";
        };
        TaskCompletedAutomationTrigger: {
            supertypes: "TaskCompletedAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "TaskCompletedAutomationTrigger";
            concreteSubtypes: "TaskCompletedAutomationTrigger";
            registryName: "TaskCompletedAutomationTrigger";
        };
        TaskCompletionAutomationCondition: {
            supertypes: "TaskCompletionAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition">;
            subtypes: "TaskCompletionAutomationCondition";
            concreteSubtypes: "TaskCompletionAutomationCondition";
            registryName: "TaskCompletionAutomationCondition";
        };
        TaskCompletionAutomationTrigger: {
            supertypes: "TaskCompletionAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "TaskCompletionAutomationTrigger";
            concreteSubtypes: "TaskCompletionAutomationTrigger";
            registryName: "TaskCompletionAutomationTrigger";
        };
        TaskCreatedEvent: {
            supertypes: "TaskCreatedEvent" | Supertypes<ObjectHierarchyModel, "PrimaryEvent"> | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "THasCreator">;
            subtypes: "TaskCreatedEvent";
            concreteSubtypes: "TaskCreatedEvent";
            registryName: "TaskCreatedEvent";
        };
        TaskCreatedFromAutomationStory: {
            supertypes: "TaskCreatedFromAutomationStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "TaskCreatedFromAutomationStory";
            concreteSubtypes: "TaskCreatedFromAutomationStory";
            registryName: "TaskCreatedFromAutomationStory";
        };
        TaskCreatedFromConversationStory: {
            supertypes: "TaskCreatedFromConversationStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "TaskCreatedFromConversationStory";
            concreteSubtypes: "TaskCreatedFromConversationStory";
            registryName: "TaskCreatedFromConversationStory";
        };
        TaskCreatedFromTemplateStory: {
            supertypes: "TaskCreatedFromTemplateStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "TaskCreatedFromTemplateStory";
            concreteSubtypes: "TaskCreatedFromTemplateStory";
            registryName: "TaskCreatedFromTemplateStory";
        };
        TaskCreatedViaFormAutomationCondition: {
            supertypes: "TaskCreatedViaFormAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition">;
            subtypes: "TaskCreatedViaFormAutomationCondition";
            concreteSubtypes: "TaskCreatedViaFormAutomationCondition";
            registryName: "TaskCreatedViaFormAutomationCondition";
        };
        TaskPropertyChangedStory: {
            supertypes: "TaskPropertyChangedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "TaskPropertyChangedStory" | Subtypes<"TaskCustomPropertyChangedStory"> | Subtypes<"TaskDescriptionChangedStory"> | Subtypes<"TaskNameChangedStory">;
            concreteSubtypes: "TaskPropertyChangedStory" | ConcreteSubtypes<"TaskCustomPropertyChangedStory"> | ConcreteSubtypes<"TaskDescriptionChangedStory"> | ConcreteSubtypes<"TaskNameChangedStory">;
            registryName: "TaskPropertyChangedStory";
        };
        TaskCustomPropertyChangedStory: {
            supertypes: "TaskCustomPropertyChangedStory" | Supertypes<ObjectHierarchyModel, "TaskPropertyChangedStory">;
            subtypes: "TaskCustomPropertyChangedStory";
            concreteSubtypes: "TaskCustomPropertyChangedStory";
            registryName: "TaskCustomPropertyChangedStory";
        };
        TaskDateChangedAutomationTrigger: {
            supertypes: "TaskDateChangedAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "TaskDateChangedAutomationTrigger";
            concreteSubtypes: "TaskDateChangedAutomationTrigger";
            registryName: "TaskDateChangedAutomationTrigger";
        };
        TaskDateSetAutomationCondition: {
            supertypes: "TaskDateSetAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition">;
            subtypes: "TaskDateSetAutomationCondition";
            concreteSubtypes: "TaskDateSetAutomationCondition";
            registryName: "TaskDateSetAutomationCondition";
        };
        TaskDependency: {
            supertypes: "TaskDependency" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TaskDependency";
            concreteSubtypes: "TaskDependency";
            registryName: "TaskDependency";
        };
        TaskDependencyRecipe: {
            supertypes: "TaskDependencyRecipe" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TaskDependencyRecipe";
            concreteSubtypes: "TaskDependencyRecipe";
            registryName: "TaskDependencyRecipe";
        };
        TaskDescriptionChangedAutomationTrigger: {
            supertypes: "TaskDescriptionChangedAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "TaskDescriptionChangedAutomationTrigger";
            concreteSubtypes: "TaskDescriptionChangedAutomationTrigger";
            registryName: "TaskDescriptionChangedAutomationTrigger";
        };
        Undoable: {
            supertypes: "Undoable" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "Undoable" | Subtypes<"TaskDescriptionChangedStory"> | Subtypes<"TaskNameChangedStory">;
            concreteSubtypes: ConcreteSubtypes<"TaskDescriptionChangedStory"> | ConcreteSubtypes<"TaskNameChangedStory">;
            registryName: "Undoable";
        };
        TaskDescriptionChangedStory: {
            supertypes: "TaskDescriptionChangedStory" | Supertypes<ObjectHierarchyModel, "TaskPropertyChangedStory"> | Supertypes<ObjectHierarchyModel, "Undoable"> | Supertypes<ObjectHierarchyModel, "RichTextable">;
            subtypes: "TaskDescriptionChangedStory";
            concreteSubtypes: "TaskDescriptionChangedStory";
            registryName: "TaskDescriptionChangedStory";
        };
        TaskDraft: {
            supertypes: "TaskDraft" | Supertypes<ObjectHierarchyModel, "AsanaStateObject"> | Supertypes<ObjectHierarchyModel, "TextEditable"> | Supertypes<ObjectHierarchyModel, "TCanHaveCustomFieldValues"> | Supertypes<ObjectHierarchyModel, "TCustomObjectTypeable">;
            subtypes: "TaskDraft";
            concreteSubtypes: "TaskDraft";
            registryName: "TaskDraft";
        };
        TaskDueDateChangedStory: {
            supertypes: "TaskDueDateChangedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "TaskDueDateChangedStory";
            concreteSubtypes: "TaskDueDateChangedStory";
            registryName: "TaskDueDateChangedStory";
        };
        TaskDueTimeApproachingStory: {
            supertypes: "TaskDueTimeApproachingStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "TaskDueTimeApproachingStory";
            concreteSubtypes: "TaskDueTimeApproachingStory";
            registryName: "TaskDueTimeApproachingStory";
        };
        TaskDuplicatedFromStory: {
            supertypes: "TaskDuplicatedFromStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "TaskDuplicatedFromStory";
            concreteSubtypes: "TaskDuplicatedFromStory";
            registryName: "TaskDuplicatedFromStory";
        };
        TaskDuplicationRecord: {
            supertypes: "TaskDuplicationRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TaskDuplicationRecord";
            concreteSubtypes: "TaskDuplicationRecord";
            registryName: "TaskDuplicationRecord";
        };
        TaskHeartedStory: {
            supertypes: "TaskHeartedStory" | Supertypes<ObjectHierarchyModel, "ItemHeartedStory">;
            subtypes: "TaskHeartedStory";
            concreteSubtypes: "TaskHeartedStory";
            registryName: "TaskHeartedStory";
        };
        TaskInProjectAutomationCondition: {
            supertypes: "TaskInProjectAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition">;
            subtypes: "TaskInProjectAutomationCondition";
            concreteSubtypes: "TaskInProjectAutomationCondition";
            registryName: "TaskInProjectAutomationCondition";
        };
        TaskMembership: {
            supertypes: "TaskMembership" | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "TaskMembership";
            concreteSubtypes: "TaskMembership";
            registryName: "TaskMembership";
        };
        TaskNameChangedAutomationTrigger: {
            supertypes: "TaskNameChangedAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "TaskNameChangedAutomationTrigger";
            concreteSubtypes: "TaskNameChangedAutomationTrigger";
            registryName: "TaskNameChangedAutomationTrigger";
        };
        TaskNameChangedStory: {
            supertypes: "TaskNameChangedStory" | Supertypes<ObjectHierarchyModel, "TaskPropertyChangedStory"> | Supertypes<ObjectHierarchyModel, "Undoable">;
            subtypes: "TaskNameChangedStory";
            concreteSubtypes: "TaskNameChangedStory";
            registryName: "TaskNameChangedStory";
        };
        TaskOverdueAssignerReminderStory: {
            supertypes: "TaskOverdueAssignerReminderStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "TaskOverdueAssignerReminderStory";
            concreteSubtypes: "TaskOverdueAssignerReminderStory";
            registryName: "TaskOverdueAssignerReminderStory";
        };
        TaskOverdueStory: {
            supertypes: "TaskOverdueStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "TaskOverdueStory";
            concreteSubtypes: "TaskOverdueStory";
            registryName: "TaskOverdueStory";
        };
        TaskPrivacyChangedStory: {
            supertypes: "TaskPrivacyChangedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "TaskPrivacyChangedStory";
            concreteSubtypes: "TaskPrivacyChangedStory";
            registryName: "TaskPrivacyChangedStory";
        };
        TaskPromotedToTodayStory: {
            supertypes: "TaskPromotedToTodayStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "TaskPromotedToTodayStory";
            concreteSubtypes: "TaskPromotedToTodayStory";
            registryName: "TaskPromotedToTodayStory";
        };
        TaskRecipeGroup: {
            supertypes: "TaskRecipeGroup" | Supertypes<ObjectHierarchyModel, "AsanaStateObject">;
            subtypes: "TaskRecipeGroup";
            concreteSubtypes: "TaskRecipeGroup";
            registryName: "TaskRecipeGroup";
        };
        TaskRecipeGroupAutomationActionAdapter: {
            supertypes: "TaskRecipeGroupAutomationActionAdapter" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TaskRecipeGroupAutomationActionAdapter";
            concreteSubtypes: "TaskRecipeGroupAutomationActionAdapter";
            registryName: "TaskRecipeGroupAutomationActionAdapter";
        };
        TaskRemovedFromListComment: {
            supertypes: "TaskRemovedFromListComment" | Supertypes<ObjectHierarchyModel, "TaskListStory">;
            subtypes: "TaskRemovedFromListComment";
            concreteSubtypes: "TaskRemovedFromListComment";
            registryName: "TaskRemovedFromListComment";
        };
        TaskStartDateAutomationCondition: {
            supertypes: "TaskStartDateAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition">;
            subtypes: "TaskStartDateAutomationCondition";
            concreteSubtypes: "TaskStartDateAutomationCondition";
            registryName: "TaskStartDateAutomationCondition";
        };
        TaskStartDateChangedAutomationTrigger: {
            supertypes: "TaskStartDateChangedAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "TaskStartDateChangedAutomationTrigger";
            concreteSubtypes: "TaskStartDateChangedAutomationTrigger";
            registryName: "TaskStartDateChangedAutomationTrigger";
        };
        TaskStartTimeApproachingStory: {
            supertypes: "TaskStartTimeApproachingStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "TaskStartTimeApproachingStory";
            concreteSubtypes: "TaskStartTimeApproachingStory";
            registryName: "TaskStartTimeApproachingStory";
        };
        TaskStartingTodayStory: {
            supertypes: "TaskStartingTodayStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "TaskStartingTodayStory";
            concreteSubtypes: "TaskStartingTodayStory";
            registryName: "TaskStartingTodayStory";
        };
        TaskTriggeredAutomationStory: {
            supertypes: "TaskTriggeredAutomationStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "TaskTriggeredAutomationStory";
            concreteSubtypes: "TaskTriggeredAutomationStory";
            registryName: "TaskTriggeredAutomationStory";
        };
        TaskTypeAutomationCondition: {
            supertypes: "TaskTypeAutomationCondition" | Supertypes<ObjectHierarchyModel, "AbstractAutomationCondition"> | Supertypes<ObjectHierarchyModel, "TCustomObjectTypeable">;
            subtypes: "TaskTypeAutomationCondition";
            concreteSubtypes: "TaskTypeAutomationCondition";
            registryName: "TaskTypeAutomationCondition";
        };
        TaskTypeChangedAutomationTrigger: {
            supertypes: "TaskTypeChangedAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "TaskTypeChangedAutomationTrigger";
            concreteSubtypes: "TaskTypeChangedAutomationTrigger";
            registryName: "TaskTypeChangedAutomationTrigger";
        };
        TaskTypeChangedStory: {
            supertypes: "TaskTypeChangedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "TaskTypeChangedStory";
            concreteSubtypes: "TaskTypeChangedStory";
            registryName: "TaskTypeChangedStory";
        };
        TaskUnassignedComment: {
            supertypes: "TaskUnassignedComment" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "TaskUnassignedComment";
            concreteSubtypes: "TaskUnassignedComment";
            registryName: "TaskUnassignedComment";
        };
        TaskUncompletedComment: {
            supertypes: "TaskUncompletedComment" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "TaskUncompletedComment";
            concreteSubtypes: "TaskUncompletedComment";
            registryName: "TaskUncompletedComment";
        };
        TaskVcsResourceLink: {
            supertypes: "TaskVcsResourceLink" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TaskVcsResourceLink";
            concreteSubtypes: "TaskVcsResourceLink";
            registryName: "TaskVcsResourceLink";
        };
        TaskWaitingOnThisAddedStory: {
            supertypes: "TaskWaitingOnThisAddedStory" | Supertypes<ObjectHierarchyModel, "TaskDependencyStory">;
            subtypes: "TaskWaitingOnThisAddedStory";
            concreteSubtypes: "TaskWaitingOnThisAddedStory";
            registryName: "TaskWaitingOnThisAddedStory";
        };
        TaskWaitingOnThisRemovedStory: {
            supertypes: "TaskWaitingOnThisRemovedStory" | Supertypes<ObjectHierarchyModel, "TaskDependencyStory">;
            subtypes: "TaskWaitingOnThisRemovedStory";
            concreteSubtypes: "TaskWaitingOnThisRemovedStory";
            registryName: "TaskWaitingOnThisRemovedStory";
        };
        TaskWithAttachmentInPotQuery: {
            supertypes: "TaskWithAttachmentInPotQuery" | Supertypes<ObjectHierarchyModel, "AdvancedSearchQuery">;
            subtypes: "TaskWithAttachmentInPotQuery";
            concreteSubtypes: "TaskWithAttachmentInPotQuery";
            registryName: "TaskWithAttachmentInPotQuery";
        };
        TasksForTeamSearchQuery: {
            supertypes: "TasksForTeamSearchQuery" | Supertypes<ObjectHierarchyModel, "AdvancedSearchQuery">;
            subtypes: "TasksForTeamSearchQuery";
            concreteSubtypes: "TasksForTeamSearchQuery";
            registryName: "TasksForTeamSearchQuery";
        };
        TaxIds: {
            supertypes: "TaxIds" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TaxIds";
            concreteSubtypes: "TaxIds";
            registryName: "TaxIds";
        };
        Team: {
            supertypes: "Team" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TStoryParent"> | Supertypes<ObjectHierarchyModel, "WorkloadContainerGroupable"> | Supertypes<ObjectHierarchyModel, "TAllocationResource"> | Supertypes<ObjectHierarchyModel, "WorkloadGroupable"> | Supertypes<ObjectHierarchyModel, "PartyLicenseContextObjectGroupable"> | Supertypes<ObjectHierarchyModel, "Party"> | Supertypes<ObjectHierarchyModel, "TCuratedContentParent"> | Supertypes<ObjectHierarchyModel, "TColorCustomizable"> | Supertypes<ObjectHierarchyModel, "TImageCustomizable"> | Supertypes<ObjectHierarchyModel, "TAutomationMembershipTarget"> | Supertypes<ObjectHierarchyModel, "TShareableMember"> | Supertypes<ObjectHierarchyModel, "TCuratedContentTarget"> | Supertypes<ObjectHierarchyModel, "TSharingDataPolicyAllowListable"> | Supertypes<ObjectHierarchyModel, "MultiViewable"> | Supertypes<ObjectHierarchyModel, "TFeatureOverridable"> | Supertypes<ObjectHierarchyModel, "CustomFieldCollection"> | Supertypes<ObjectHierarchyModel, "TFavoriteable"> | Supertypes<ObjectHierarchyModel, "TNameable"> | Supertypes<ObjectHierarchyModel, "Shareable"> | Supertypes<ObjectHierarchyModel, "TBroadcastSubscribingRecipient"> | Supertypes<ObjectHierarchyModel, "AiTeammateMemoryAssociable"> | Supertypes<ObjectHierarchyModel, "TScpResource"> | Supertypes<ObjectHierarchyModel, "TDataPolicyApplicable"> | Supertypes<ObjectHierarchyModel, "TReferenceable">;
            subtypes: "Team";
            concreteSubtypes: "Team";
            registryName: "Team";
        };
        TeamAdministrativeSettings: {
            supertypes: "TeamAdministrativeSettings" | Supertypes<ObjectHierarchyModel, "AdministrativeGroupSettings">;
            subtypes: "TeamAdministrativeSettings";
            concreteSubtypes: "TeamAdministrativeSettings";
            registryName: "TeamAdministrativeSettings";
        };
        TeamAiTeammateMembership: {
            supertypes: "TeamAiTeammateMembership" | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "TeamAiTeammateMembership";
            concreteSubtypes: "TeamAiTeammateMembership";
            registryName: "TeamAiTeammateMembership";
        };
        TeamConversationsSearchQuery: {
            supertypes: "TeamConversationsSearchQuery" | Supertypes<ObjectHierarchyModel, "PredefinedSearchQuery">;
            subtypes: "TeamConversationsSearchQuery";
            concreteSubtypes: "TeamConversationsSearchQuery";
            registryName: "TeamConversationsSearchQuery";
        };
        TeamCountDenormalizations: {
            supertypes: "TeamCountDenormalizations" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TeamCountDenormalizations";
            concreteSubtypes: "TeamCountDenormalizations";
            registryName: "TeamCountDenormalizations";
        };
        TeamCustomPropertyProtoMembership: {
            supertypes: "TeamCustomPropertyProtoMembership" | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "TeamCustomPropertyProtoMembership";
            concreteSubtypes: "TeamCustomPropertyProtoMembership";
            registryName: "TeamCustomPropertyProtoMembership";
        };
        TeamDashboard: {
            supertypes: "TeamDashboard" | Supertypes<ObjectHierarchyModel, "Dashboard">;
            subtypes: "TeamDashboard";
            concreteSubtypes: "TeamDashboard";
            registryName: "TeamDashboard";
        };
        TeamDataSource: {
            supertypes: "TeamDataSource" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TeamDataSource";
            concreteSubtypes: "TeamDataSource";
            registryName: "TeamDataSource";
        };
        TeamDomainDashboardMembership: {
            supertypes: "TeamDomainDashboardMembership" | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "TeamDomainDashboardMembership";
            concreteSubtypes: "TeamDomainDashboardMembership";
            registryName: "TeamDomainDashboardMembership";
        };
        TeamMemberAddedStory: {
            supertypes: "TeamMemberAddedStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "TeamMemberAddedStory";
            concreteSubtypes: "TeamMemberAddedStory";
            registryName: "TeamMemberAddedStory";
        };
        TeamMemberAdminshipChangedStory: {
            supertypes: "TeamMemberAdminshipChangedStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "TeamMemberAdminshipChangedStory";
            concreteSubtypes: "TeamMemberAdminshipChangedStory";
            registryName: "TeamMemberAdminshipChangedStory";
        };
        TeamMembership: {
            supertypes: "TeamMembership" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TTeamItemAssociation">;
            subtypes: "TeamMembership";
            concreteSubtypes: "TeamMembership";
            registryName: "TeamMembership";
        };
        TeamPortfolioMembership: {
            supertypes: "TeamPortfolioMembership" | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "TeamPortfolioMembership";
            concreteSubtypes: "TeamPortfolioMembership";
            registryName: "TeamPortfolioMembership";
        };
        TeamProjectMembership: {
            supertypes: "TeamProjectMembership" | Supertypes<ObjectHierarchyModel, "AbstractPartyProjectMembership">;
            subtypes: "TeamProjectMembership";
            concreteSubtypes: "TeamProjectMembership";
            registryName: "TeamProjectMembership";
        };
        TeamProjectMembershipRecipe: {
            supertypes: "TeamProjectMembershipRecipe" | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "TeamProjectMembershipRecipe";
            concreteSubtypes: "TeamProjectMembershipRecipe";
            registryName: "TeamProjectMembershipRecipe";
        };
        TeamProjectPin: {
            supertypes: "TeamProjectPin" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TeamProjectPin";
            concreteSubtypes: "TeamProjectPin";
            registryName: "TeamProjectPin";
        };
        TeamScore: {
            supertypes: "TeamScore" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TeamScore";
            concreteSubtypes: "TeamScore";
            registryName: "TeamScore";
        };
        TeamShareLink: {
            supertypes: "TeamShareLink" | Supertypes<ObjectHierarchyModel, "ShareLink">;
            subtypes: "TeamShareLink";
            concreteSubtypes: "TeamShareLink";
            registryName: "TeamShareLink";
        };
        TemplateRole: {
            supertypes: "TemplateRole" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TemplateRole";
            concreteSubtypes: "TemplateRole";
            registryName: "TemplateRole";
        };
        TemplateRoleAssignment: {
            supertypes: "TemplateRoleAssignment" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TemplateRoleAssignment";
            concreteSubtypes: "TemplateRoleAssignment";
            registryName: "TemplateRoleAssignment";
        };
        TemplateTaskConfiguration: {
            supertypes: "TemplateTaskConfiguration" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TemplateTaskConfiguration";
            concreteSubtypes: "TemplateTaskConfiguration";
            registryName: "TemplateTaskConfiguration";
        };
        TemplateTaskConfigurationRecipe: {
            supertypes: "TemplateTaskConfigurationRecipe" | Supertypes<ObjectHierarchyModel, "AbstractRecipe"> | Supertypes<ObjectHierarchyModel, "Dirtyable"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable">;
            subtypes: "TemplateTaskConfigurationRecipe";
            concreteSubtypes: "TemplateTaskConfigurationRecipe";
            registryName: "TemplateTaskConfigurationRecipe";
        };
        TemplateTaskInstantiationRecord: {
            supertypes: "TemplateTaskInstantiationRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TemplateTaskInstantiationRecord";
            concreteSubtypes: "TemplateTaskInstantiationRecord";
            registryName: "TemplateTaskInstantiationRecord";
        };
        TemplateTaskRecipe: {
            supertypes: "TemplateTaskRecipe" | Supertypes<ObjectHierarchyModel, "AsanaStateObject"> | Supertypes<ObjectHierarchyModel, "TCustomObjectTypeable"> | Supertypes<ObjectHierarchyModel, "TDynamicValueContainer"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable"> | Supertypes<ObjectHierarchyModel, "TCanHaveCustomFieldValues">;
            subtypes: "TemplateTaskRecipe";
            concreteSubtypes: "TemplateTaskRecipe";
            registryName: "TemplateTaskRecipe";
        };
        TermPersonalizationSetting: {
            supertypes: "TermPersonalizationSetting" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TermPersonalizationSetting";
            concreteSubtypes: "TermPersonalizationSetting";
            registryName: "TermPersonalizationSetting";
        };
        TextCommit: {
            supertypes: "TextCommit" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TextCommit";
            concreteSubtypes: "TextCommit";
            registryName: "TextCommit";
        };
        TextPresence: {
            supertypes: "TextPresence" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TextPresence";
            concreteSubtypes: "TextPresence";
            registryName: "TextPresence";
        };
        ThirdPartyThumbnail: {
            supertypes: "ThirdPartyThumbnail" | Supertypes<ObjectHierarchyModel, "ThumbnailObject">;
            subtypes: "ThirdPartyThumbnail";
            concreteSubtypes: "ThirdPartyThumbnail";
            registryName: "ThirdPartyThumbnail";
        };
        TimePeriod: {
            supertypes: "TimePeriod" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TimePeriod";
            concreteSubtypes: "TimePeriod";
            registryName: "TimePeriod";
        };
        TimeReviewerAssignedStory: {
            supertypes: "TimeReviewerAssignedStory" | Supertypes<ObjectHierarchyModel, "TDomainUserTimeReviewerSettingStory">;
            subtypes: "TimeReviewerAssignedStory";
            concreteSubtypes: "TimeReviewerAssignedStory";
            registryName: "TimeReviewerAssignedStory";
        };
        TimeReviewerStoryParent: {
            supertypes: "TimeReviewerStoryParent" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TDomainUserStoryParent">;
            subtypes: "TimeReviewerStoryParent";
            concreteSubtypes: "TimeReviewerStoryParent";
            registryName: "TimeReviewerStoryParent";
        };
        TimeSubmitterAssignedStory: {
            supertypes: "TimeSubmitterAssignedStory" | Supertypes<ObjectHierarchyModel, "TDomainUserTimeReviewerSettingStory">;
            subtypes: "TimeSubmitterAssignedStory";
            concreteSubtypes: "TimeSubmitterAssignedStory";
            registryName: "TimeSubmitterAssignedStory";
        };
        TimeSubmitterStoryParent: {
            supertypes: "TimeSubmitterStoryParent" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "TDomainUserStoryParent">;
            subtypes: "TimeSubmitterStoryParent";
            concreteSubtypes: "TimeSubmitterStoryParent";
            registryName: "TimeSubmitterStoryParent";
        };
        TimeTrackingAbstractStory: {
            supertypes: "TimeTrackingAbstractStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "TimeTrackingAbstractStory" | Subtypes<"TimeTrackingEntryCreatedStory"> | Subtypes<"TimeTrackingEntryDeletedStory"> | Subtypes<"TimeTrackingEntryUpdatedStory">;
            concreteSubtypes: ConcreteSubtypes<"TimeTrackingEntryCreatedStory"> | ConcreteSubtypes<"TimeTrackingEntryDeletedStory"> | ConcreteSubtypes<"TimeTrackingEntryUpdatedStory">;
            registryName: "TimeTrackingAbstractStory";
        };
        TimeTrackingActiveTimer: {
            supertypes: "TimeTrackingActiveTimer" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TimeTrackingActiveTimer";
            concreteSubtypes: "TimeTrackingActiveTimer";
            registryName: "TimeTrackingActiveTimer";
        };
        TimeTrackingEntry: {
            supertypes: "TimeTrackingEntry" | Supertypes<ObjectHierarchyModel, "TBillableAllocation">;
            subtypes: "TimeTrackingEntry";
            concreteSubtypes: "TimeTrackingEntry";
            registryName: "TimeTrackingEntry";
        };
        TimeTrackingEntryCreatedStory: {
            supertypes: "TimeTrackingEntryCreatedStory" | Supertypes<ObjectHierarchyModel, "TimeTrackingAbstractStory">;
            subtypes: "TimeTrackingEntryCreatedStory";
            concreteSubtypes: "TimeTrackingEntryCreatedStory";
            registryName: "TimeTrackingEntryCreatedStory";
        };
        TimeTrackingEntryDeletedStory: {
            supertypes: "TimeTrackingEntryDeletedStory" | Supertypes<ObjectHierarchyModel, "TimeTrackingAbstractStory">;
            subtypes: "TimeTrackingEntryDeletedStory";
            concreteSubtypes: "TimeTrackingEntryDeletedStory";
            registryName: "TimeTrackingEntryDeletedStory";
        };
        TimeTrackingEntryExportRequest: {
            supertypes: "TimeTrackingEntryExportRequest" | Supertypes<ObjectHierarchyModel, "AbstractExportRequest">;
            subtypes: "TimeTrackingEntryExportRequest";
            concreteSubtypes: "TimeTrackingEntryExportRequest";
            registryName: "TimeTrackingEntryExportRequest";
        };
        TimeTrackingEntryUpdatedStory: {
            supertypes: "TimeTrackingEntryUpdatedStory" | Supertypes<ObjectHierarchyModel, "TimeTrackingAbstractStory">;
            subtypes: "TimeTrackingEntryUpdatedStory";
            concreteSubtypes: "TimeTrackingEntryUpdatedStory";
            registryName: "TimeTrackingEntryUpdatedStory";
        };
        TimelineRow: {
            supertypes: "TimelineRow" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TimelineRow";
            concreteSubtypes: "TimelineRow";
            registryName: "TimelineRow";
        };
        TimelineRowTask: {
            supertypes: "TimelineRowTask" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TimelineRowTask";
            concreteSubtypes: "TimelineRowTask";
            registryName: "TimelineRowTask";
        };
        TimesheetApprovalStatus: {
            supertypes: "TimesheetApprovalStatus" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "ActionRequestable"> | Supertypes<ObjectHierarchyModel, "TStoryParent">;
            subtypes: "TimesheetApprovalStatus";
            concreteSubtypes: "TimesheetApprovalStatus";
            registryName: "TimesheetApprovalStatus";
        };
        TimesheetApprovalStatusChangedStory: {
            supertypes: "TimesheetApprovalStatusChangedStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "TimesheetApprovalStatusChangedStory";
            concreteSubtypes: "TimesheetApprovalStatusChangedStory";
            registryName: "TimesheetApprovalStatusChangedStory";
        };
        TimesheetApprovalStatusRequest: {
            supertypes: "TimesheetApprovalStatusRequest" | Supertypes<ObjectHierarchyModel, "ActionRequest">;
            subtypes: "TimesheetApprovalStatusRequest";
            concreteSubtypes: "TimesheetApprovalStatusRequest";
            registryName: "TimesheetApprovalStatusRequest";
        };
        TimesheetApprovalStatusRequestStory: {
            supertypes: "TimesheetApprovalStatusRequestStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "TimesheetApprovalStatusRequestStory";
            concreteSubtypes: "TimesheetApprovalStatusRequestStory";
            registryName: "TimesheetApprovalStatusRequestStory";
        };
        TimesheetApprovalStatusResponse: {
            supertypes: "TimesheetApprovalStatusResponse" | Supertypes<ObjectHierarchyModel, "ActionResponse">;
            subtypes: "TimesheetApprovalStatusResponse";
            concreteSubtypes: "TimesheetApprovalStatusResponse";
            registryName: "TimesheetApprovalStatusResponse";
        };
        TimesheetApprovalStatusResponseStory: {
            supertypes: "TimesheetApprovalStatusResponseStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "TimesheetApprovalStatusResponseStory";
            concreteSubtypes: "TimesheetApprovalStatusResponseStory";
            registryName: "TimesheetApprovalStatusResponseStory";
        };
        TimesheetDayWorkSetting: {
            supertypes: "TimesheetDayWorkSetting" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TimesheetDayWorkSetting";
            concreteSubtypes: "TimesheetDayWorkSetting";
            registryName: "TimesheetDayWorkSetting";
        };
        TimesheetSubmissionPeriod: {
            supertypes: "TimesheetSubmissionPeriod" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TimesheetSubmissionPeriod";
            concreteSubtypes: "TimesheetSubmissionPeriod";
            registryName: "TimesheetSubmissionPeriod";
        };
        TimesheetSubmissionReminderStory: {
            supertypes: "TimesheetSubmissionReminderStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "TimesheetSubmissionReminderStory";
            concreteSubtypes: "TimesheetSubmissionReminderStory";
            registryName: "TimesheetSubmissionReminderStory";
        };
        TimesheetSuggestionDismissal: {
            supertypes: "TimesheetSuggestionDismissal" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TimesheetSuggestionDismissal";
            concreteSubtypes: "TimesheetSuggestionDismissal";
            registryName: "TimesheetSuggestionDismissal";
        };
        ToggleTodayComment: {
            supertypes: "ToggleTodayComment" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "ToggleTodayComment";
            concreteSubtypes: "ToggleTodayComment";
            registryName: "ToggleTodayComment";
        };
        TombstoneReportProjectSnapshot: {
            supertypes: "TombstoneReportProjectSnapshot" | Supertypes<ObjectHierarchyModel, "AbstractReportProjectSnapshot">;
            subtypes: "TombstoneReportProjectSnapshot";
            concreteSubtypes: "TombstoneReportProjectSnapshot";
            registryName: "TombstoneReportProjectSnapshot";
        };
        TombstoneReportTaskSnapshot: {
            supertypes: "TombstoneReportTaskSnapshot" | Supertypes<ObjectHierarchyModel, "AbstractReportTaskSnapshot">;
            subtypes: "TombstoneReportTaskSnapshot";
            concreteSubtypes: "TombstoneReportTaskSnapshot";
            registryName: "TombstoneReportTaskSnapshot";
        };
        ToolProcess: {
            supertypes: "ToolProcess" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "LlmAgentMessageable">;
            subtypes: "ToolProcess";
            concreteSubtypes: "ToolProcess";
            registryName: "ToolProcess";
        };
        Transcript: {
            supertypes: "Transcript" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "Transcript";
            concreteSubtypes: "Transcript";
            registryName: "Transcript";
        };
        TrashInfo: {
            supertypes: "TrashInfo" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TrashInfo";
            concreteSubtypes: "TrashInfo";
            registryName: "TrashInfo";
        };
        TrashcanSearchQuery: {
            supertypes: "TrashcanSearchQuery" | Supertypes<ObjectHierarchyModel, "PredefinedSearchQuery">;
            subtypes: "TrashcanSearchQuery";
            concreteSubtypes: "TrashcanSearchQuery";
            registryName: "TrashcanSearchQuery";
        };
        TrashedObjectStory: {
            supertypes: "TrashedObjectStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "TrashedObjectStory";
            concreteSubtypes: "TrashedObjectStory";
            registryName: "TrashedObjectStory";
        };
        TrialInfo: {
            supertypes: "TrialInfo" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "DirectSubscriptionBaseObject">;
            subtypes: "TrialInfo";
            concreteSubtypes: "TrialInfo";
            registryName: "TrialInfo";
        };
        TrialJourney: {
            supertypes: "TrialJourney" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "TrialJourney";
            concreteSubtypes: "TrialJourney";
            registryName: "TrialJourney";
        };
        UnassignTaskAutomationAction: {
            supertypes: "UnassignTaskAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "UnassignTaskAutomationAction";
            concreteSubtypes: "UnassignTaskAutomationAction";
            registryName: "UnassignTaskAutomationAction";
        };
        UnboxingInstallationCarouselState: {
            supertypes: "UnboxingInstallationCarouselState" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "UnboxingInstallationCarouselState";
            concreteSubtypes: "UnboxingInstallationCarouselState";
            registryName: "UnboxingInstallationCarouselState";
        };
        UncompleteTaskAutomationAction: {
            supertypes: "UncompleteTaskAutomationAction" | Supertypes<ObjectHierarchyModel, "AbstractAutomationAction">;
            subtypes: "UncompleteTaskAutomationAction";
            concreteSubtypes: "UncompleteTaskAutomationAction";
            registryName: "UncompleteTaskAutomationAction";
        };
        UnconfirmedTrialAfterTrialUpgradeReminderStory: {
            supertypes: "UnconfirmedTrialAfterTrialUpgradeReminderStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "UnconfirmedTrialAfterTrialUpgradeReminderStory";
            concreteSubtypes: "UnconfirmedTrialAfterTrialUpgradeReminderStory";
            registryName: "UnconfirmedTrialAfterTrialUpgradeReminderStory";
        };
        UnconfirmedTrialEndedStory: {
            supertypes: "UnconfirmedTrialEndedStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "UnconfirmedTrialEndedStory";
            concreteSubtypes: "UnconfirmedTrialEndedStory";
            registryName: "UnconfirmedTrialEndedStory";
        };
        UnconfirmedTrialEndingReminderStory: {
            supertypes: "UnconfirmedTrialEndingReminderStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "UnconfirmedTrialEndingReminderStory";
            concreteSubtypes: "UnconfirmedTrialEndingReminderStory";
            registryName: "UnconfirmedTrialEndingReminderStory";
        };
        UnconfirmedTrialInTrialVisitWebStory: {
            supertypes: "UnconfirmedTrialInTrialVisitWebStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "UnconfirmedTrialInTrialVisitWebStory";
            concreteSubtypes: "UnconfirmedTrialInTrialVisitWebStory";
            registryName: "UnconfirmedTrialInTrialVisitWebStory";
        };
        UnconfirmedTrialWelcomeStory: {
            supertypes: "UnconfirmedTrialWelcomeStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "UnconfirmedTrialWelcomeStory";
            concreteSubtypes: "UnconfirmedTrialWelcomeStory";
            registryName: "UnconfirmedTrialWelcomeStory";
        };
        UntrashItemsRelatedToPotRemoteJobStatus: {
            supertypes: "UntrashItemsRelatedToPotRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "UntrashItemsRelatedToPotRemoteJobStatus";
            concreteSubtypes: "UntrashItemsRelatedToPotRemoteJobStatus";
            registryName: "UntrashItemsRelatedToPotRemoteJobStatus";
        };
        UntrashProjectTemplateConfigurationsInTeamRemoteJobStatus: {
            supertypes: "UntrashProjectTemplateConfigurationsInTeamRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "UntrashProjectTemplateConfigurationsInTeamRemoteJobStatus";
            concreteSubtypes: "UntrashProjectTemplateConfigurationsInTeamRemoteJobStatus";
            registryName: "UntrashProjectTemplateConfigurationsInTeamRemoteJobStatus";
        };
        UntrashProjectsInTeamRemoteJobStatus: {
            supertypes: "UntrashProjectsInTeamRemoteJobStatus" | Supertypes<ObjectHierarchyModel, "RemoteJobStatus">;
            subtypes: "UntrashProjectsInTeamRemoteJobStatus";
            concreteSubtypes: "UntrashProjectsInTeamRemoteJobStatus";
            registryName: "UntrashProjectsInTeamRemoteJobStatus";
        };
        UntrashedObjectStory: {
            supertypes: "UntrashedObjectStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "UntrashedObjectStory";
            concreteSubtypes: "UntrashedObjectStory";
            registryName: "UntrashedObjectStory";
        };
        UpstreamWorkflowImportRecord: {
            supertypes: "UpstreamWorkflowImportRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "UpstreamWorkflowImportRecord";
            concreteSubtypes: "UpstreamWorkflowImportRecord";
            registryName: "UpstreamWorkflowImportRecord";
        };
        UrlAttachment: {
            supertypes: "UrlAttachment" | Supertypes<ObjectHierarchyModel, "Attachment">;
            subtypes: "UrlAttachment";
            concreteSubtypes: "UrlAttachment";
            registryName: "UrlAttachment";
        };
        UsageRecord: {
            supertypes: "UsageRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "UsageRecord";
            concreteSubtypes: "UsageRecord";
            registryName: "UsageRecord";
        };
        UsageRecordAggregateCount: {
            supertypes: "UsageRecordAggregateCount" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "UsageRecordAggregateCount";
            concreteSubtypes: "UsageRecordAggregateCount";
            registryName: "UsageRecordAggregateCount";
        };
        UsageRecordDenormalizedThresholds: {
            supertypes: "UsageRecordDenormalizedThresholds" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "UsageRecordDenormalizedThresholds";
            concreteSubtypes: "UsageRecordDenormalizedThresholds";
            registryName: "UsageRecordDenormalizedThresholds";
        };
        User: {
            supertypes: "User" | Supertypes<ObjectHierarchyModel, "UserShardedWorldObject">;
            subtypes: "User";
            concreteSubtypes: "User";
            registryName: "User";
        };
        UserAccountSetupProperties: {
            supertypes: "UserAccountSetupProperties" | Supertypes<ObjectHierarchyModel, "UserShardedWorldObject">;
            subtypes: "UserAccountSetupProperties";
            concreteSubtypes: "UserAccountSetupProperties";
            registryName: "UserAccountSetupProperties";
        };
        UserAuthenticationProperties: {
            supertypes: "UserAuthenticationProperties" | Supertypes<ObjectHierarchyModel, "UserShardedWorldObject">;
            subtypes: "UserAuthenticationProperties";
            concreteSubtypes: "UserAuthenticationProperties";
            registryName: "UserAuthenticationProperties";
        };
        UserEducationProperties: {
            supertypes: "UserEducationProperties" | Supertypes<ObjectHierarchyModel, "UserShardedWorldObject">;
            subtypes: "UserEducationProperties";
            concreteSubtypes: "UserEducationProperties";
            registryName: "UserEducationProperties";
        };
        UserLifecycleProperties: {
            supertypes: "UserLifecycleProperties" | Supertypes<ObjectHierarchyModel, "UserShardedWorldObject">;
            subtypes: "UserLifecycleProperties";
            concreteSubtypes: "UserLifecycleProperties";
            registryName: "UserLifecycleProperties";
        };
        UserLoginDeviceToken: {
            supertypes: "UserLoginDeviceToken" | Supertypes<ObjectHierarchyModel, "UserShardedWorldObject">;
            subtypes: "UserLoginDeviceToken";
            concreteSubtypes: "UserLoginDeviceToken";
            registryName: "UserLoginDeviceToken";
        };
        UserLoginIp: {
            supertypes: "UserLoginIp" | Supertypes<ObjectHierarchyModel, "UserShardedWorldObject">;
            subtypes: "UserLoginIp";
            concreteSubtypes: "UserLoginIp";
            registryName: "UserLoginIp";
        };
        UserPrivateProperties: {
            supertypes: "UserPrivateProperties" | Supertypes<ObjectHierarchyModel, "UserShardedWorldObject">;
            subtypes: "UserPrivateProperties";
            concreteSubtypes: "UserPrivateProperties";
            registryName: "UserPrivateProperties";
        };
        UserSmartStartProperties: {
            supertypes: "UserSmartStartProperties" | Supertypes<ObjectHierarchyModel, "UserShardedWorldObject">;
            subtypes: "UserSmartStartProperties";
            concreteSubtypes: "UserSmartStartProperties";
            registryName: "UserSmartStartProperties";
        };
        UserTaskListColumn: {
            supertypes: "UserTaskListColumn" | Supertypes<ObjectHierarchyModel, "Column">;
            subtypes: "UserTaskListColumn";
            concreteSubtypes: "UserTaskListColumn";
            registryName: "UserTaskListColumn";
        };
        UserTaskListColumnTask: {
            supertypes: "UserTaskListColumnTask" | Supertypes<ObjectHierarchyModel, "ColumnTask">;
            subtypes: "UserTaskListColumnTask";
            concreteSubtypes: "UserTaskListColumnTask";
            registryName: "UserTaskListColumnTask";
        };
        UserTaskListMembership: {
            supertypes: "UserTaskListMembership" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "UserTaskListMembership";
            concreteSubtypes: "UserTaskListMembership";
            registryName: "UserTaskListMembership";
        };
        UserTaskListShareStory: {
            supertypes: "UserTaskListShareStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "UserTaskListShareStory";
            concreteSubtypes: "UserTaskListShareStory";
            registryName: "UserTaskListShareStory";
        };
        UserTotpMfaProperties: {
            supertypes: "UserTotpMfaProperties" | Supertypes<ObjectHierarchyModel, "UserShardedWorldObject">;
            subtypes: "UserTotpMfaProperties";
            concreteSubtypes: "UserTotpMfaProperties";
            registryName: "UserTotpMfaProperties";
        };
        VcsResourceAttachment: {
            supertypes: "VcsResourceAttachment" | Supertypes<ObjectHierarchyModel, "Attachment">;
            subtypes: "VcsResourceAttachment";
            concreteSubtypes: "VcsResourceAttachment";
            registryName: "VcsResourceAttachment";
        };
        VcsResourceLinkedStory: {
            supertypes: "VcsResourceLinkedStory" | Supertypes<ObjectHierarchyModel, "RenderedInFeedStory">;
            subtypes: "VcsResourceLinkedStory";
            concreteSubtypes: "VcsResourceLinkedStory";
            registryName: "VcsResourceLinkedStory";
        };
        VcsResourceParticipant: {
            supertypes: "VcsResourceParticipant" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "VcsResourceParticipant";
            concreteSubtypes: "VcsResourceParticipant";
            registryName: "VcsResourceParticipant";
        };
        VcsResourceParticipantAddedStory: {
            supertypes: "VcsResourceParticipantAddedStory" | Supertypes<ObjectHierarchyModel, "NonRenderedInFeedStory">;
            subtypes: "VcsResourceParticipantAddedStory";
            concreteSubtypes: "VcsResourceParticipantAddedStory";
            registryName: "VcsResourceParticipantAddedStory";
        };
        VerifiedAddEmailDomainEmail: {
            supertypes: "VerifiedAddEmailDomainEmail" | Supertypes<ObjectHierarchyModel, "UserShardedWorldObject">;
            subtypes: "VerifiedAddEmailDomainEmail";
            concreteSubtypes: "VerifiedAddEmailDomainEmail";
            registryName: "VerifiedAddEmailDomainEmail";
        };
        VerifiedEmail: {
            supertypes: "VerifiedEmail" | Supertypes<ObjectHierarchyModel, "UserShardedWorldObject">;
            subtypes: "VerifiedEmail";
            concreteSubtypes: "VerifiedEmail";
            registryName: "VerifiedEmail";
        };
        VimeoAttachment: {
            supertypes: "VimeoAttachment" | Supertypes<ObjectHierarchyModel, "Attachment">;
            subtypes: "VimeoAttachment";
            concreteSubtypes: "VimeoAttachment";
            registryName: "VimeoAttachment";
        };
        WaitingOnTaskCompletedStory: {
            supertypes: "WaitingOnTaskCompletedStory" | Supertypes<ObjectHierarchyModel, "TaskDependencyStory">;
            subtypes: "WaitingOnTaskCompletedStory";
            concreteSubtypes: "WaitingOnTaskCompletedStory";
            registryName: "WaitingOnTaskCompletedStory";
        };
        WaitingOnTaskDueDateChangedStory: {
            supertypes: "WaitingOnTaskDueDateChangedStory" | Supertypes<ObjectHierarchyModel, "TaskDependencyStory">;
            subtypes: "WaitingOnTaskDueDateChangedStory";
            concreteSubtypes: "WaitingOnTaskDueDateChangedStory";
            registryName: "WaitingOnTaskDueDateChangedStory";
        };
        WaitingOnTaskUncompletedStory: {
            supertypes: "WaitingOnTaskUncompletedStory" | Supertypes<ObjectHierarchyModel, "TaskDependencyStory">;
            subtypes: "WaitingOnTaskUncompletedStory";
            concreteSubtypes: "WaitingOnTaskUncompletedStory";
            registryName: "WaitingOnTaskUncompletedStory";
        };
        Webhook: {
            supertypes: "Webhook" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "Webhook";
            concreteSubtypes: "Webhook";
            registryName: "Webhook";
        };
        WebhookFilter: {
            supertypes: "WebhookFilter" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "WebhookFilter";
            concreteSubtypes: "WebhookFilter";
            registryName: "WebhookFilter";
        };
        WorkGraphRelativeDueDateAutomationTrigger: {
            supertypes: "WorkGraphRelativeDueDateAutomationTrigger" | Supertypes<ObjectHierarchyModel, "AutomationRelativeDateTriggerable"> | Supertypes<ObjectHierarchyModel, "AbstractAutomationTrigger">;
            subtypes: "WorkGraphRelativeDueDateAutomationTrigger";
            concreteSubtypes: "WorkGraphRelativeDueDateAutomationTrigger";
            registryName: "WorkGraphRelativeDueDateAutomationTrigger";
        };
        WorkflowKitConfiguration: {
            supertypes: "WorkflowKitConfiguration" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "Shareable"> | Supertypes<ObjectHierarchyModel, "AppliableProcess"> | Supertypes<ObjectHierarchyModel, "AsanaCreatable"> | Supertypes<ObjectHierarchyModel, "TFavoriteable">;
            subtypes: "WorkflowKitConfiguration";
            concreteSubtypes: "WorkflowKitConfiguration";
            registryName: "WorkflowKitConfiguration";
        };
        WorkflowKitConfigurationMembership: {
            supertypes: "WorkflowKitConfigurationMembership" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject"> | Supertypes<ObjectHierarchyModel, "ShareableMembership">;
            subtypes: "WorkflowKitConfigurationMembership";
            concreteSubtypes: "WorkflowKitConfigurationMembership";
            registryName: "WorkflowKitConfigurationMembership";
        };
        WorkflowKitInstallation: {
            supertypes: "WorkflowKitInstallation" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "WorkflowKitInstallation";
            concreteSubtypes: "WorkflowKitInstallation";
            registryName: "WorkflowKitInstallation";
        };
        WorkflowKitPropagationRecord: {
            supertypes: "WorkflowKitPropagationRecord" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "WorkflowKitPropagationRecord";
            concreteSubtypes: "WorkflowKitPropagationRecord";
            registryName: "WorkflowKitPropagationRecord";
        };
        WorkflowSuggestion: {
            supertypes: "WorkflowSuggestion" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "WorkflowSuggestion";
            concreteSubtypes: "WorkflowSuggestion";
            registryName: "WorkflowSuggestion";
        };
        WorkflowTag: {
            supertypes: "WorkflowTag" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "WorkflowTag";
            concreteSubtypes: "WorkflowTag";
            registryName: "WorkflowTag";
        };
        WorkloadCapacityAssociation: {
            supertypes: "WorkloadCapacityAssociation" | Supertypes<ObjectHierarchyModel, "TWorkloadAssociation">;
            subtypes: "WorkloadCapacityAssociation";
            concreteSubtypes: "WorkloadCapacityAssociation";
            registryName: "WorkloadCapacityAssociation";
        };
        WorkloadCapacityWorkOwnerAssociation: {
            supertypes: "WorkloadCapacityWorkOwnerAssociation" | Supertypes<ObjectHierarchyModel, "DomainPropertyShardedWorldObject">;
            subtypes: "WorkloadCapacityWorkOwnerAssociation";
            concreteSubtypes: "WorkloadCapacityWorkOwnerAssociation";
            registryName: "WorkloadCapacityWorkOwnerAssociation";
        };
        WorkloadGroupAssociation: {
            supertypes: "WorkloadGroupAssociation" | Supertypes<ObjectHierarchyModel, "TWorkloadAssociation">;
            subtypes: "WorkloadGroupAssociation";
            concreteSubtypes: "WorkloadGroupAssociation";
            registryName: "WorkloadGroupAssociation";
        };
        WorkloadGroupContainerAssociation: {
            supertypes: "WorkloadGroupContainerAssociation" | Supertypes<ObjectHierarchyModel, "TWorkloadAssociation">;
            subtypes: "WorkloadGroupContainerAssociation";
            concreteSubtypes: "WorkloadGroupContainerAssociation";
            registryName: "WorkloadGroupContainerAssociation";
        };
        AccountSummary: {
            supertypes: "AccountSummary";
            subtypes: "AccountSummary";
            concreteSubtypes: "AccountSummary";
        };
        ActiveProject: {
            supertypes: "ActiveProject";
            subtypes: "ActiveProject";
            concreteSubtypes: "ActiveProject";
        };
        AdminInsightsData: {
            supertypes: "AdminInsightsData";
            subtypes: "AdminInsightsData";
            concreteSubtypes: "AdminInsightsData";
        };
        AgentExecutionApprovalRequestMessage: {
            supertypes: "AgentExecutionApprovalRequestMessage";
            subtypes: "AgentExecutionApprovalRequestMessage";
            concreteSubtypes: "AgentExecutionApprovalRequestMessage";
        };
        AiTeammateExecutionActivityFeedAction: {
            supertypes: "AiTeammateExecutionActivityFeedAction";
            subtypes: "AiTeammateExecutionActivityFeedAction";
            concreteSubtypes: "AiTeammateExecutionActivityFeedAction";
        };
        AiTeammateExecutionActivityFeedNotificationTrigger: {
            supertypes: "AiTeammateExecutionActivityFeedNotificationTrigger";
            subtypes: "AiTeammateExecutionActivityFeedNotificationTrigger";
            concreteSubtypes: "AiTeammateExecutionActivityFeedNotificationTrigger";
        };
        AiTeammateExecutionActivityFeedThought: {
            supertypes: "AiTeammateExecutionActivityFeedThought";
            subtypes: "AiTeammateExecutionActivityFeedThought";
            concreteSubtypes: "AiTeammateExecutionActivityFeedThought";
        };
        AiTeammateMemberMetrics: {
            supertypes: "AiTeammateMemberMetrics";
            subtypes: "AiTeammateMemberMetrics";
            concreteSubtypes: "AiTeammateMemberMetrics";
        };
        AiTeammateWidgetApiApp: {
            supertypes: "AiTeammateWidgetApiApp";
            subtypes: "AiTeammateWidgetApiApp";
            concreteSubtypes: "AiTeammateWidgetApiApp";
        };
        AiUsageDetailsData: {
            supertypes: "AiUsageDetailsData";
            subtypes: "AiUsageDetailsData";
            concreteSubtypes: "AiUsageDetailsData";
        };
        AiWorkflowsConsumptionDataByDivision: {
            supertypes: "AiWorkflowsConsumptionDataByDivision";
            subtypes: "AiWorkflowsConsumptionDataByDivision";
            concreteSubtypes: "AiWorkflowsConsumptionDataByDivision";
        };
        AiWorkflowsConsumptionDataPerUser: {
            supertypes: "AiWorkflowsConsumptionDataPerUser";
            subtypes: "AiWorkflowsConsumptionDataPerUser";
            concreteSubtypes: "AiWorkflowsConsumptionDataPerUser";
        };
        AiWorkflowsConsumptionDataPerWorkflow: {
            supertypes: "AiWorkflowsConsumptionDataPerWorkflow";
            subtypes: "AiWorkflowsConsumptionDataPerWorkflow";
            concreteSubtypes: "AiWorkflowsConsumptionDataPerWorkflow";
        };
        AncestorGoalsAndPortfolios: {
            supertypes: "AncestorGoalsAndPortfolios";
            subtypes: "AncestorGoalsAndPortfolios";
            concreteSubtypes: "AncestorGoalsAndPortfolios";
        };
        ApiAppAuthorizationResetCacheAvailabilityInfo: {
            supertypes: "ApiAppAuthorizationResetCacheAvailabilityInfo";
            subtypes: "ApiAppAuthorizationResetCacheAvailabilityInfo";
            concreteSubtypes: "ApiAppAuthorizationResetCacheAvailabilityInfo";
        };
        App: {
            supertypes: "App";
            subtypes: "App";
            concreteSubtypes: "App";
        };
        AppApprovalRequestComputed: {
            supertypes: "AppApprovalRequestComputed";
            subtypes: "AppApprovalRequestComputed";
            concreteSubtypes: "AppApprovalRequestComputed";
        };
        AppAuthModalMetadata: {
            supertypes: "AppAuthModalMetadata";
            subtypes: "AppAuthModalMetadata";
            concreteSubtypes: "AppAuthModalMetadata";
        };
        AppCapabilities: {
            supertypes: "AppCapabilities";
            subtypes: "AppCapabilities";
            concreteSubtypes: "AppCapabilities";
        };
        AppFeature: {
            supertypes: "AppFeature";
            subtypes: "AppFeature";
            concreteSubtypes: "AppFeature";
        };
        AppGalleryCategoryComputed: {
            supertypes: "AppGalleryCategoryComputed";
            subtypes: "AppGalleryCategoryComputed";
            concreteSubtypes: "AppGalleryCategoryComputed";
        };
        AppIcon: {
            supertypes: "AppIcon";
            subtypes: "AppIcon";
            concreteSubtypes: "AppIcon";
        };
        AppImage: {
            supertypes: "AppImage";
            subtypes: "AppImage";
            concreteSubtypes: "AppImage";
        };
        ApproximateRecipientCount: {
            supertypes: "ApproximateRecipientCount";
            subtypes: "ApproximateRecipientCount";
            concreteSubtypes: "ApproximateRecipientCount";
        };
        AsanaAcademyCourseInfo: {
            supertypes: "AsanaAcademyCourseInfo";
            subtypes: "AsanaAcademyCourseInfo";
            concreteSubtypes: "AsanaAcademyCourseInfo";
        };
        AsanaDevMonteCarloEstimation: {
            supertypes: "AsanaDevMonteCarloEstimation";
            subtypes: "AsanaDevMonteCarloEstimation";
            concreteSubtypes: "AsanaDevMonteCarloEstimation";
        };
        AsanaDevMonteCarloEstimations: {
            supertypes: "AsanaDevMonteCarloEstimations";
            subtypes: "AsanaDevMonteCarloEstimations";
            concreteSubtypes: "AsanaDevMonteCarloEstimations";
        };
        AsanaDevPercentileEntry: {
            supertypes: "AsanaDevPercentileEntry";
            subtypes: "AsanaDevPercentileEntry";
            concreteSubtypes: "AsanaDevPercentileEntry";
        };
        AsanaDevStageDuration: {
            supertypes: "AsanaDevStageDuration";
            subtypes: "AsanaDevStageDuration";
            concreteSubtypes: "AsanaDevStageDuration";
        };
        AsanaDevStagePercentileDistribution: {
            supertypes: "AsanaDevStagePercentileDistribution";
            subtypes: "AsanaDevStagePercentileDistribution";
            concreteSubtypes: "AsanaDevStagePercentileDistribution";
        };
        AssociatedDomainId: {
            supertypes: "AssociatedDomainId";
            subtypes: "AssociatedDomainId";
            concreteSubtypes: "AssociatedDomainId";
        };
        AutomationActionAppCapability: {
            supertypes: "AutomationActionAppCapability";
            subtypes: "AutomationActionAppCapability";
            concreteSubtypes: "AutomationActionAppCapability";
        };
        AutomationActivityHistoryItem: {
            supertypes: "AutomationActivityHistoryItem";
            subtypes: "AutomationActivityHistoryItem";
            concreteSubtypes: "AutomationActivityHistoryItem";
        };
        AutomationAppCapability: {
            supertypes: "AutomationAppCapability";
            subtypes: "AutomationAppCapability";
            concreteSubtypes: "AutomationAppCapability";
        };
        AutomationStepAiUsageData: {
            supertypes: "AutomationStepAiUsageData";
            subtypes: "AutomationStepAiUsageData";
            concreteSubtypes: "AutomationStepAiUsageData";
        };
        AutomationTriggerAppCapability: {
            supertypes: "AutomationTriggerAppCapability";
            subtypes: "AutomationTriggerAppCapability";
            concreteSubtypes: "AutomationTriggerAppCapability";
        };
        AutomationUsageDetailsData: {
            supertypes: "AutomationUsageDetailsData";
            subtypes: "AutomationUsageDetailsData";
            concreteSubtypes: "AutomationUsageDetailsData";
        };
        AutomationValidationError: {
            supertypes: "AutomationValidationError";
            subtypes: "AutomationValidationError";
            concreteSubtypes: "AutomationValidationError";
        };
        BillingData: {
            supertypes: "BillingData";
            subtypes: "BillingData";
            concreteSubtypes: "BillingData";
        };
        BillingOwnerGroup: {
            supertypes: "BillingOwnerGroup";
            subtypes: "BillingOwnerGroup";
            concreteSubtypes: "BillingOwnerGroup";
        };
        BillingSnapshotOfferRedemption: {
            supertypes: "BillingSnapshotOfferRedemption";
            subtypes: "BillingSnapshotOfferRedemption";
            concreteSubtypes: "BillingSnapshotOfferRedemption";
        };
        BoardGroupStabilizationInfo: {
            supertypes: "BoardGroupStabilizationInfo";
            subtypes: "BoardGroupStabilizationInfo";
            concreteSubtypes: "BoardGroupStabilizationInfo";
        };
        BroadcastConfigurableCategoryDescription: {
            supertypes: "BroadcastConfigurableCategoryDescription";
            subtypes: "BroadcastConfigurableCategoryDescription";
            concreteSubtypes: "BroadcastConfigurableCategoryDescription";
        };
        CalendarDay: {
            supertypes: "CalendarDay";
            subtypes: "CalendarDay";
            concreteSubtypes: "CalendarDay";
        };
        ChartAggregationErrorWithFallback: {
            supertypes: "ChartAggregationErrorWithFallback";
            subtypes: "ChartAggregationErrorWithFallback";
            concreteSubtypes: "ChartAggregationErrorWithFallback";
        };
        ChartAggregationErrorWithoutFallback: {
            supertypes: "ChartAggregationErrorWithoutFallback";
            subtypes: "ChartAggregationErrorWithoutFallback";
            concreteSubtypes: "ChartAggregationErrorWithoutFallback";
        };
        ChartAggregationSuccess: {
            supertypes: "ChartAggregationSuccess";
            subtypes: "ChartAggregationSuccess";
            concreteSubtypes: "ChartAggregationSuccess";
        };
        CollectedAdministrativeGroups: {
            supertypes: "CollectedAdministrativeGroups";
            subtypes: "CollectedAdministrativeGroups";
            concreteSubtypes: "CollectedAdministrativeGroups";
        };
        CollectedAdministrativeSettings: {
            supertypes: "CollectedAdministrativeSettings";
            subtypes: "CollectedAdministrativeSettings";
            concreteSubtypes: "CollectedAdministrativeSettings";
        };
        ColumnTasksForBoardMobileResult: {
            supertypes: "ColumnTasksForBoardMobileResult";
            subtypes: "ColumnTasksForBoardMobileResult";
            concreteSubtypes: "ColumnTasksForBoardMobileResult";
        };
        ColumnTasksForGridMobileResult: {
            supertypes: "ColumnTasksForGridMobileResult";
            subtypes: "ColumnTasksForGridMobileResult";
            concreteSubtypes: "ColumnTasksForGridMobileResult";
        };
        ColumnTimeRange: {
            supertypes: "ColumnTimeRange";
            subtypes: "ColumnTimeRange";
            concreteSubtypes: "ColumnTimeRange";
        };
        ComputedAppCategory: {
            supertypes: "ComputedAppCategory";
            subtypes: "ComputedAppCategory";
            concreteSubtypes: "ComputedAppCategory";
        };
        ComputedCreator: {
            supertypes: "ComputedCreator";
            subtypes: "ComputedCreator";
            concreteSubtypes: "ComputedCreator";
        };
        ComputedDateValue: {
            supertypes: "ComputedDateValue";
            subtypes: "ComputedDateValue";
            concreteSubtypes: "ComputedDateValue";
        };
        ComputedEnumValue: {
            supertypes: "ComputedEnumValue";
            subtypes: "ComputedEnumValue";
            concreteSubtypes: "ComputedEnumValue";
        };
        ComputedFieldValueBox: {
            supertypes: "ComputedFieldValueBox";
            subtypes: "ComputedFieldValueBox";
            concreteSubtypes: "ComputedFieldValueBox";
        };
        ComputedGridItem: {
            supertypes: "ComputedGridItem";
            subtypes: "ComputedGridItem";
            concreteSubtypes: "ComputedGridItem";
        };
        ComputedLandingTarget: {
            supertypes: "ComputedLandingTarget";
            subtypes: "ComputedLandingTarget";
            concreteSubtypes: "ComputedLandingTarget";
        };
        ComputedMembership: {
            supertypes: "ComputedMembership";
            subtypes: "ComputedMembership";
            concreteSubtypes: "ComputedMembership";
        };
        ComputedMultiEnumValue: {
            supertypes: "ComputedMultiEnumValue";
            subtypes: "ComputedMultiEnumValue";
            concreteSubtypes: "ComputedMultiEnumValue";
        };
        ComputedNumberValue: {
            supertypes: "ComputedNumberValue";
            subtypes: "ComputedNumberValue";
            concreteSubtypes: "ComputedNumberValue";
        };
        ComputedPeopleValue: {
            supertypes: "ComputedPeopleValue";
            subtypes: "ComputedPeopleValue";
            concreteSubtypes: "ComputedPeopleValue";
        };
        ComputedReferenceValue: {
            supertypes: "ComputedReferenceValue";
            subtypes: "ComputedReferenceValue";
            concreteSubtypes: "ComputedReferenceValue";
        };
        ComputedShareableInheritance: {
            supertypes: "ComputedShareableInheritance";
            subtypes: "ComputedShareableInheritance";
            concreteSubtypes: "ComputedShareableInheritance";
        };
        ComputedTextValue: {
            supertypes: "ComputedTextValue";
            subtypes: "ComputedTextValue";
            concreteSubtypes: "ComputedTextValue";
        };
        ComputedWorkObject: {
            supertypes: "ComputedWorkObject";
            subtypes: "ComputedWorkObject";
            concreteSubtypes: "ComputedWorkObject";
        };
        ContainerWithManualTriggerAutomationSteps: {
            supertypes: "ContainerWithManualTriggerAutomationSteps";
            subtypes: "ContainerWithManualTriggerAutomationSteps";
            concreteSubtypes: "ContainerWithManualTriggerAutomationSteps";
        };
        ConversationInaccessibleRecipientsInfo: {
            supertypes: "ConversationInaccessibleRecipientsInfo";
            subtypes: "ConversationInaccessibleRecipientsInfo";
            concreteSubtypes: "ConversationInaccessibleRecipientsInfo";
        };
        ConvertEnumToReferenceConversionFraction: {
            supertypes: "ConvertEnumToReferenceConversionFraction";
            subtypes: "ConvertEnumToReferenceConversionFraction";
            concreteSubtypes: "ConvertEnumToReferenceConversionFraction";
        };
        CostCenterData: {
            supertypes: "CostCenterData";
            subtypes: "CostCenterData";
            concreteSubtypes: "CostCenterData";
        };
        CreateResourceAppCapability: {
            supertypes: "CreateResourceAppCapability";
            subtypes: "CreateResourceAppCapability";
            concreteSubtypes: "CreateResourceAppCapability";
        };
        CreditCardPaymentMethod: {
            supertypes: "CreditCardPaymentMethod";
            subtypes: "CreditCardPaymentMethod";
            concreteSubtypes: "CreditCardPaymentMethod";
        };
        CueServerConfig: {
            supertypes: "CueServerConfig";
            subtypes: "CueServerConfig";
            concreteSubtypes: "CueServerConfig";
        };
        CustomAnnouncementProperties: {
            supertypes: "CustomAnnouncementProperties";
            subtypes: "CustomAnnouncementProperties";
            concreteSubtypes: "CustomAnnouncementProperties";
        };
        CustomFieldInheritance: {
            supertypes: "CustomFieldInheritance";
            subtypes: "CustomFieldInheritance";
            concreteSubtypes: "CustomFieldInheritance";
        };
        CustomPasswordRequirements: {
            supertypes: "CustomPasswordRequirements";
            subtypes: "CustomPasswordRequirements";
            concreteSubtypes: "CustomPasswordRequirements";
        };
        CustomPropertyAbstractProtoUsageMetadata: {
            supertypes: "CustomPropertyAbstractProtoUsageMetadata";
            subtypes: "CustomPropertyAbstractProtoUsageMetadata";
            concreteSubtypes: "CustomPropertyAbstractProtoUsageMetadata";
        };
        CustomPropertyRollupTypeaheadItem: {
            supertypes: "CustomPropertyRollupTypeaheadItem";
            subtypes: "CustomPropertyRollupTypeaheadItem";
            concreteSubtypes: "CustomPropertyRollupTypeaheadItem";
        };
        CustomTypeResource: {
            supertypes: "CustomTypeResource";
            subtypes: "CustomTypeResource";
            concreteSubtypes: "CustomTypeResource";
        };
        CustomTypeStatusOptionResource: {
            supertypes: "CustomTypeStatusOptionResource";
            subtypes: "CustomTypeStatusOptionResource";
            concreteSubtypes: "CustomTypeStatusOptionResource";
        };
        CustomizedLearningHub: {
            supertypes: "CustomizedLearningHub";
            subtypes: "CustomizedLearningHub";
            concreteSubtypes: "CustomizedLearningHub";
        };
        CustomizedLearningHubLink: {
            supertypes: "CustomizedLearningHubLink";
            subtypes: "CustomizedLearningHubLink";
            concreteSubtypes: "CustomizedLearningHubLink";
        };
        CustomizedLearningHubTopic: {
            supertypes: "CustomizedLearningHubTopic";
            subtypes: "CustomizedLearningHubTopic";
            concreteSubtypes: "CustomizedLearningHubTopic";
        };
        CustomizedLearningHubVideo: {
            supertypes: "CustomizedLearningHubVideo";
            subtypes: "CustomizedLearningHubVideo";
            concreteSubtypes: "CustomizedLearningHubVideo";
        };
        CustomizedResourceHub: {
            supertypes: "CustomizedResourceHub";
            subtypes: "CustomizedResourceHub";
            concreteSubtypes: "CustomizedResourceHub";
        };
        DataBoundaryMetadata: {
            supertypes: "DataBoundaryMetadata";
            subtypes: "DataBoundaryMetadata";
            concreteSubtypes: "DataBoundaryMetadata";
        };
        DataSyncAppCapability: {
            supertypes: "DataSyncAppCapability";
            subtypes: "DataSyncAppCapability";
            concreteSubtypes: "DataSyncAppCapability";
        };
        DefaultNotificationSettingsDisabledForAnyDomainUser: {
            supertypes: "DefaultNotificationSettingsDisabledForAnyDomainUser";
            subtypes: "DefaultNotificationSettingsDisabledForAnyDomainUser";
            concreteSubtypes: "DefaultNotificationSettingsDisabledForAnyDomainUser";
        };
        DevelopmentStatus: {
            supertypes: "DevelopmentStatus";
            subtypes: "DevelopmentStatus";
            concreteSubtypes: "DevelopmentStatus";
        };
        DirectSubscription: {
            supertypes: "DirectSubscription";
            subtypes: "DirectSubscription";
            concreteSubtypes: "DirectSubscription";
        };
        DismissibleKey: {
            supertypes: "DismissibleKey";
            subtypes: "DismissibleKey";
            concreteSubtypes: "DismissibleKey";
        };
        DivisionAdminConsoleTeam: {
            supertypes: "DivisionAdminConsoleTeam";
            subtypes: "DivisionAdminConsoleTeam";
            concreteSubtypes: "DivisionAdminConsoleTeam";
        };
        DivisionAdminInsightsData: {
            supertypes: "DivisionAdminInsightsData";
            subtypes: "DivisionAdminInsightsData";
            concreteSubtypes: "DivisionAdminInsightsData";
        };
        DivisionCountSummary: {
            supertypes: "DivisionCountSummary";
            subtypes: "DivisionCountSummary";
            concreteSubtypes: "DivisionCountSummary";
        };
        DomainDeletionStateProperties: {
            supertypes: "DomainDeletionStateProperties";
            subtypes: "DomainDeletionStateProperties";
            concreteSubtypes: "DomainDeletionStateProperties";
        };
        DomainGoalsComputed: {
            supertypes: "DomainGoalsComputed";
            subtypes: "DomainGoalsComputed";
            concreteSubtypes: "DomainGoalsComputed";
        };
        DomainTrialInformationForAle: {
            supertypes: "DomainTrialInformationForAle";
            subtypes: "DomainTrialInformationForAle";
            concreteSubtypes: "DomainTrialInformationForAle";
        };
        DomainUserPremiumInfo: {
            supertypes: "DomainUserPremiumInfo";
            subtypes: "DomainUserPremiumInfo";
            concreteSubtypes: "DomainUserPremiumInfo";
        };
        EarlyAccessStatus: {
            supertypes: "EarlyAccessStatus";
            subtypes: "EarlyAccessStatus";
            concreteSubtypes: "EarlyAccessStatus";
        };
        EffectiveAdministrativeSettings: {
            supertypes: "EffectiveAdministrativeSettings";
            subtypes: "EffectiveAdministrativeSettings";
            concreteSubtypes: "EffectiveAdministrativeSettings";
        };
        EffectiveBroadcastConfigurableSettings: {
            supertypes: "EffectiveBroadcastConfigurableSettings";
            subtypes: "EffectiveBroadcastConfigurableSettings";
            concreteSubtypes: "EffectiveBroadcastConfigurableSettings";
        };
        EffectiveBroadcastConfigurableSingleSetting: {
            supertypes: "EffectiveBroadcastConfigurableSingleSetting";
            subtypes: "EffectiveBroadcastConfigurableSingleSetting";
            concreteSubtypes: "EffectiveBroadcastConfigurableSingleSetting";
        };
        EnrollmentRecordVersion: {
            supertypes: "EnrollmentRecordVersion";
            subtypes: "EnrollmentRecordVersion";
            concreteSubtypes: "EnrollmentRecordVersion";
        };
        ExactRecipientCount: {
            supertypes: "ExactRecipientCount";
            subtypes: "ExactRecipientCount";
            concreteSubtypes: "ExactRecipientCount";
        };
        ExternalProjectAutomationMembershipInfo: {
            supertypes: "ExternalProjectAutomationMembershipInfo";
            subtypes: "ExternalProjectAutomationMembershipInfo";
            concreteSubtypes: "ExternalProjectAutomationMembershipInfo";
        };
        FeatureAvailabilityInfo: {
            supertypes: "FeatureAvailabilityInfo";
            subtypes: "FeatureAvailabilityInfo";
            concreteSubtypes: "FeatureAvailabilityInfo";
        };
        FeatureAvailabilityInfoState: {
            supertypes: "FeatureAvailabilityInfoState";
            subtypes: "FeatureAvailabilityInfoState";
            concreteSubtypes: "FeatureAvailabilityInfoState";
        };
        FeatureUpsellInfo: {
            supertypes: "FeatureUpsellInfo";
            subtypes: "FeatureUpsellInfo";
            concreteSubtypes: "FeatureUpsellInfo";
        };
        FeatureUsageState: {
            supertypes: "FeatureUsageState";
            subtypes: "FeatureUsageState";
            concreteSubtypes: "FeatureUsageState";
        };
        FileProviderUsableStatus: {
            supertypes: "FileProviderUsableStatus";
            subtypes: "FileProviderUsableStatus";
            concreteSubtypes: "FileProviderUsableStatus";
        };
        FormulaProtoAncestors: {
            supertypes: "FormulaProtoAncestors";
            subtypes: "FormulaProtoAncestors";
            concreteSubtypes: "FormulaProtoAncestors";
        };
        FormulaProtoDescendants: {
            supertypes: "FormulaProtoDescendants";
            subtypes: "FormulaProtoDescendants";
            concreteSubtypes: "FormulaProtoDescendants";
        };
        HiddenAdminConsoleAutomationStep: {
            supertypes: "HiddenAdminConsoleAutomationStep";
            subtypes: "HiddenAdminConsoleAutomationStep";
            concreteSubtypes: "HiddenAdminConsoleAutomationStep";
        };
        HiddenAdminConsolePortfolio: {
            supertypes: "HiddenAdminConsolePortfolio";
            subtypes: "HiddenAdminConsolePortfolio";
            concreteSubtypes: "HiddenAdminConsolePortfolio";
        };
        HiddenAdminConsoleTeam: {
            supertypes: "HiddenAdminConsoleTeam";
            subtypes: "HiddenAdminConsoleTeam";
            concreteSubtypes: "HiddenAdminConsoleTeam";
        };
        HiddenAiWorkflowsConsumptionDataPerWorkflow: {
            supertypes: "HiddenAiWorkflowsConsumptionDataPerWorkflow";
            subtypes: "HiddenAiWorkflowsConsumptionDataPerWorkflow";
            concreteSubtypes: "HiddenAiWorkflowsConsumptionDataPerWorkflow";
        };
        InProductCue: {
            supertypes: "InProductCue";
            subtypes: "InProductCue";
            concreteSubtypes: "InProductCue";
        };
        InboxThread: {
            supertypes: "InboxThread";
            subtypes: "InboxThread";
            concreteSubtypes: "InboxThread";
        };
        InboxWidget: {
            supertypes: "InboxWidget";
            subtypes: "InboxWidget";
            concreteSubtypes: "InboxWidget";
        };
        InboxWidgetFacepileCard: {
            supertypes: "InboxWidgetFacepileCard";
            subtypes: "InboxWidgetFacepileCard";
            concreteSubtypes: "InboxWidgetFacepileCard";
        };
        LicenseAvailabilityInfo: {
            supertypes: "LicenseAvailabilityInfo";
            subtypes: "LicenseAvailabilityInfo";
            concreteSubtypes: "LicenseAvailabilityInfo";
        };
        LunaDbTestComputedObject: {
            supertypes: "LunaDbTestComputedObject";
            subtypes: "LunaDbTestComputedObject";
            concreteSubtypes: "LunaDbTestComputedObject";
        };
        MaintenanceProperties: {
            supertypes: "MaintenanceProperties";
            subtypes: "MaintenanceProperties";
            concreteSubtypes: "MaintenanceProperties";
        };
        ManualPaymentMethod: {
            supertypes: "ManualPaymentMethod";
            subtypes: "ManualPaymentMethod";
            concreteSubtypes: "ManualPaymentMethod";
        };
        ManualTriggerAutomationStep: {
            supertypes: "ManualTriggerAutomationStep";
            subtypes: "ManualTriggerAutomationStep";
            concreteSubtypes: "ManualTriggerAutomationStep";
        };
        MobileInboxResult: {
            supertypes: "MobileInboxResult";
            subtypes: "MobileInboxResult";
            concreteSubtypes: "MobileInboxResult";
        };
        MobileNavigationLocation: {
            supertypes: "MobileNavigationLocation";
            subtypes: "MobileNavigationLocation";
            concreteSubtypes: "MobileNavigationLocation";
        };
        MobileNeedsYourAttentionRecommendation: {
            supertypes: "MobileNeedsYourAttentionRecommendation";
            subtypes: "MobileNeedsYourAttentionRecommendation";
            concreteSubtypes: "MobileNeedsYourAttentionRecommendation";
        };
        MobileUnpackedOtherPot: {
            supertypes: "MobileUnpackedOtherPot";
            subtypes: "MobileUnpackedOtherPot";
            concreteSubtypes: "MobileUnpackedOtherPot";
        };
        MoreThanNRecipientCount: {
            supertypes: "MoreThanNRecipientCount";
            subtypes: "MoreThanNRecipientCount";
            concreteSubtypes: "MoreThanNRecipientCount";
        };
        NestedLlmStories: {
            supertypes: "NestedLlmStories";
            subtypes: "NestedLlmStories";
            concreteSubtypes: "NestedLlmStories";
        };
        NestedStoryGroup: {
            supertypes: "NestedStoryGroup";
            subtypes: "NestedStoryGroup";
            concreteSubtypes: "NestedStoryGroup";
        };
        NonWorkingWeekDay: {
            supertypes: "NonWorkingWeekDay";
            subtypes: "NonWorkingWeekDay";
            concreteSubtypes: "NonWorkingWeekDay";
        };
        NotificationSetting: {
            supertypes: "NotificationSetting";
            subtypes: "NotificationSetting";
            concreteSubtypes: "NotificationSetting";
        };
        NotificationSettingsChannel: {
            supertypes: "NotificationSettingsChannel";
            subtypes: "NotificationSettingsChannel";
            concreteSubtypes: "NotificationSettingsChannel";
        };
        NotificationSettingsGroup: {
            supertypes: "NotificationSettingsGroup";
            subtypes: "NotificationSettingsGroup";
            concreteSubtypes: "NotificationSettingsGroup";
        };
        NotificationTemplateListItem: {
            supertypes: "NotificationTemplateListItem";
            subtypes: "NotificationTemplateListItem";
            concreteSubtypes: "NotificationTemplateListItem";
        };
        NotificationThreadViewedState: {
            supertypes: "NotificationThreadViewedState";
            subtypes: "NotificationThreadViewedState";
            concreteSubtypes: "NotificationThreadViewedState";
        };
        NumConnectedApps: {
            supertypes: "NumConnectedApps";
            subtypes: "NumConnectedApps";
            concreteSubtypes: "NumConnectedApps";
        };
        OptimalFeatureBillingAccount: {
            supertypes: "OptimalFeatureBillingAccount";
            subtypes: "OptimalFeatureBillingAccount";
            concreteSubtypes: "OptimalFeatureBillingAccount";
        };
        PageloadUserData: {
            supertypes: "PageloadUserData";
            subtypes: "PageloadUserData";
            concreteSubtypes: "PageloadUserData";
        };
        PaginatedComputedObject: {
            supertypes: "PaginatedComputedObject";
            subtypes: "PaginatedComputedObject";
            concreteSubtypes: "PaginatedComputedObject";
        };
        PartyLicenseData: {
            supertypes: "PartyLicenseData";
            subtypes: "PartyLicenseData";
            concreteSubtypes: "PartyLicenseData";
        };
        PausedAiTeammateExecutionInfo: {
            supertypes: "PausedAiTeammateExecutionInfo";
            subtypes: "PausedAiTeammateExecutionInfo";
            concreteSubtypes: "PausedAiTeammateExecutionInfo";
        };
        PaypalPaymentMethod: {
            supertypes: "PaypalPaymentMethod";
            subtypes: "PaypalPaymentMethod";
            concreteSubtypes: "PaypalPaymentMethod";
        };
        PortfolioProjectStatusTypeCounts: {
            supertypes: "PortfolioProjectStatusTypeCounts";
            subtypes: "PortfolioProjectStatusTypeCounts";
            concreteSubtypes: "PortfolioProjectStatusTypeCounts";
        };
        PortfolioRecommendations: {
            supertypes: "PortfolioRecommendations";
            subtypes: "PortfolioRecommendations";
            concreteSubtypes: "PortfolioRecommendations";
        };
        PortfolioUsageDetailsData: {
            supertypes: "PortfolioUsageDetailsData";
            subtypes: "PortfolioUsageDetailsData";
            concreteSubtypes: "PortfolioUsageDetailsData";
        };
        PotWithManualTriggerAutomationSteps: {
            supertypes: "PotWithManualTriggerAutomationSteps";
            subtypes: "PotWithManualTriggerAutomationSteps";
            concreteSubtypes: "PotWithManualTriggerAutomationSteps";
        };
        PrivateCustomPropertyAbstractProto: {
            supertypes: "PrivateCustomPropertyAbstractProto";
            subtypes: "PrivateCustomPropertyAbstractProto";
            concreteSubtypes: "PrivateCustomPropertyAbstractProto";
        };
        PrivateItem: {
            supertypes: "PrivateItem";
            subtypes: "PrivateItem";
            concreteSubtypes: "PrivateItem";
        };
        PrivateItemRequestAccess: {
            supertypes: "PrivateItemRequestAccess";
            subtypes: "PrivateItemRequestAccess";
            concreteSubtypes: "PrivateItemRequestAccess";
        };
        PrivateShareableInheritance: {
            supertypes: "PrivateShareableInheritance";
            subtypes: "PrivateShareableInheritance";
            concreteSubtypes: "PrivateShareableInheritance";
        };
        PrivateTeam: {
            supertypes: "PrivateTeam";
            subtypes: "PrivateTeam";
            concreteSubtypes: "PrivateTeam";
        };
        ProductCatalogPlanDetails: {
            supertypes: "ProductCatalogPlanDetails";
            subtypes: "ProductCatalogPlanDetails";
            concreteSubtypes: "ProductCatalogPlanDetails";
        };
        ProductOfferingLicenseSeatCount: {
            supertypes: "ProductOfferingLicenseSeatCount";
            subtypes: "ProductOfferingLicenseSeatCount";
            concreteSubtypes: "ProductOfferingLicenseSeatCount";
        };
        ProjectRecommendations: {
            supertypes: "ProjectRecommendations";
            subtypes: "ProjectRecommendations";
            concreteSubtypes: "ProjectRecommendations";
        };
        ProjectRecommendationsResult: {
            supertypes: "ProjectRecommendationsResult";
            subtypes: "ProjectRecommendationsResult";
            concreteSubtypes: "ProjectRecommendationsResult";
        };
        PropagatedResource: {
            supertypes: "PropagatedResource";
            subtypes: "PropagatedResource";
            concreteSubtypes: "PropagatedResource";
        };
        ProtoConfiguration: {
            supertypes: "ProtoConfiguration";
            subtypes: "ProtoConfiguration";
            concreteSubtypes: "ProtoConfiguration";
        };
        PublicThread: {
            supertypes: "PublicThread";
            subtypes: "PublicThread";
            concreteSubtypes: "PublicThread";
        };
        PublishMetadata: {
            supertypes: "PublishMetadata";
            subtypes: "PublishMetadata";
            concreteSubtypes: "PublishMetadata";
        };
        PushNotificationChannelSettings: {
            supertypes: "PushNotificationChannelSettings";
            subtypes: "PushNotificationChannelSettings";
            concreteSubtypes: "PushNotificationChannelSettings";
        };
        RateFeatureUsageInfo: {
            supertypes: "RateFeatureUsageInfo";
            subtypes: "RateFeatureUsageInfo";
            concreteSubtypes: "RateFeatureUsageInfo";
        };
        RbacPermissionResult: {
            supertypes: "RbacPermissionResult";
            subtypes: "RbacPermissionResult";
            concreteSubtypes: "RbacPermissionResult";
        };
        ReactionsPerEmoji: {
            supertypes: "ReactionsPerEmoji";
            subtypes: "ReactionsPerEmoji";
            concreteSubtypes: "ReactionsPerEmoji";
        };
        RelatedItemResult: {
            supertypes: "RelatedItemResult";
            subtypes: "RelatedItemResult";
            concreteSubtypes: "RelatedItemResult";
        };
        ReleaseComputedObject: {
            supertypes: "ReleaseComputedObject";
            subtypes: "ReleaseComputedObject";
            concreteSubtypes: "ReleaseComputedObject";
        };
        ResourceSearchAppCapability: {
            supertypes: "ResourceSearchAppCapability";
            subtypes: "ResourceSearchAppCapability";
            concreteSubtypes: "ResourceSearchAppCapability";
        };
        ResourceWidgetAppCapability: {
            supertypes: "ResourceWidgetAppCapability";
            subtypes: "ResourceWidgetAppCapability";
            concreteSubtypes: "ResourceWidgetAppCapability";
        };
        RetrialStatus: {
            supertypes: "RetrialStatus";
            subtypes: "RetrialStatus";
            concreteSubtypes: "RetrialStatus";
        };
        RoleResult: {
            supertypes: "RoleResult";
            subtypes: "RoleResult";
            concreteSubtypes: "RoleResult";
        };
        S3AttachmentThumbnail: {
            supertypes: "S3AttachmentThumbnail";
            subtypes: "S3AttachmentThumbnail";
            concreteSubtypes: "S3AttachmentThumbnail";
        };
        SearchRelevanceData: {
            supertypes: "SearchRelevanceData";
            subtypes: "SearchRelevanceData";
            concreteSubtypes: "SearchRelevanceData";
        };
        SearchResultObject: {
            supertypes: "SearchResultObject";
            subtypes: "SearchResultObject";
            concreteSubtypes: "SearchResultObject";
        };
        SepaPaymentMethod: {
            supertypes: "SepaPaymentMethod";
            subtypes: "SepaPaymentMethod";
            concreteSubtypes: "SepaPaymentMethod";
        };
        SidebarMoreTeamsComputedObject: {
            supertypes: "SidebarMoreTeamsComputedObject";
            subtypes: "SidebarMoreTeamsComputedObject";
            concreteSubtypes: "SidebarMoreTeamsComputedObject";
        };
        SlackChannelProjectNotificationsSettings: {
            supertypes: "SlackChannelProjectNotificationsSettings";
            subtypes: "SlackChannelProjectNotificationsSettings";
            concreteSubtypes: "SlackChannelProjectNotificationsSettings";
        };
        Sticker: {
            supertypes: "Sticker";
            subtypes: "Sticker";
            concreteSubtypes: "Sticker";
        };
        StoryClientRenderedContentForWebFeed: {
            supertypes: "StoryClientRenderedContentForWebFeed";
            subtypes: "StoryClientRenderedContentForWebFeed";
            concreteSubtypes: "StoryClientRenderedContentForWebFeed";
        };
        StoryClientRenderedContentForWebInbox: {
            supertypes: "StoryClientRenderedContentForWebInbox";
            subtypes: "StoryClientRenderedContentForWebInbox";
            concreteSubtypes: "StoryClientRenderedContentForWebInbox";
        };
        StoryContentInterpolationAsanaObjectLinkValue: {
            supertypes: "StoryContentInterpolationAsanaObjectLinkValue";
            subtypes: "StoryContentInterpolationAsanaObjectLinkValue";
            concreteSubtypes: "StoryContentInterpolationAsanaObjectLinkValue";
        };
        StoryContentInterpolationAutomationRecordValue: {
            supertypes: "StoryContentInterpolationAutomationRecordValue";
            subtypes: "StoryContentInterpolationAutomationRecordValue";
            concreteSubtypes: "StoryContentInterpolationAutomationRecordValue";
        };
        StoryContentInterpolationEnumValue: {
            supertypes: "StoryContentInterpolationEnumValue";
            subtypes: "StoryContentInterpolationEnumValue";
            concreteSubtypes: "StoryContentInterpolationEnumValue";
        };
        StoryContentInterpolationExternalLinkValue: {
            supertypes: "StoryContentInterpolationExternalLinkValue";
            subtypes: "StoryContentInterpolationExternalLinkValue";
            concreteSubtypes: "StoryContentInterpolationExternalLinkValue";
        };
        StoryContentInterpolationListValue: {
            supertypes: "StoryContentInterpolationListValue";
            subtypes: "StoryContentInterpolationListValue";
            concreteSubtypes: "StoryContentInterpolationListValue";
        };
        StoryContentInterpolationListValueItem: {
            supertypes: "StoryContentInterpolationListValueItem";
            subtypes: "StoryContentInterpolationListValueItem";
            concreteSubtypes: "StoryContentInterpolationListValueItem";
        };
        StoryContentInterpolationLlmExecutionRecordValue: {
            supertypes: "StoryContentInterpolationLlmExecutionRecordValue";
            subtypes: "StoryContentInterpolationLlmExecutionRecordValue";
            concreteSubtypes: "StoryContentInterpolationLlmExecutionRecordValue";
        };
        StoryContentInterpolationMap: {
            supertypes: "StoryContentInterpolationMap";
            subtypes: "StoryContentInterpolationMap";
            concreteSubtypes: "StoryContentInterpolationMap";
        };
        StoryContentInterpolationTextValue: {
            supertypes: "StoryContentInterpolationTextValue";
            subtypes: "StoryContentInterpolationTextValue";
            concreteSubtypes: "StoryContentInterpolationTextValue";
        };
        StoryContentInterpolationVariable: {
            supertypes: "StoryContentInterpolationVariable";
            subtypes: "StoryContentInterpolationVariable";
            concreteSubtypes: "StoryContentInterpolationVariable";
        };
        StoryMiniStoryContentForWebFeed: {
            supertypes: "StoryMiniStoryContentForWebFeed";
            subtypes: "StoryMiniStoryContentForWebFeed";
            concreteSubtypes: "StoryMiniStoryContentForWebFeed";
        };
        StoryPaginatedRecipientList: {
            supertypes: "StoryPaginatedRecipientList";
            subtypes: "StoryPaginatedRecipientList";
            concreteSubtypes: "StoryPaginatedRecipientList";
        };
        StoryPaginatedRecipientListParams: {
            supertypes: "StoryPaginatedRecipientListParams";
            subtypes: "StoryPaginatedRecipientListParams";
            concreteSubtypes: "StoryPaginatedRecipientListParams";
        };
        StoryRecipient: {
            supertypes: "StoryRecipient";
            subtypes: "StoryRecipient";
            concreteSubtypes: "StoryRecipient";
        };
        StoryStandardContentForWebInbox: {
            supertypes: "StoryStandardContentForWebInbox";
            subtypes: "StoryStandardContentForWebInbox";
            concreteSubtypes: "StoryStandardContentForWebInbox";
        };
        SubDivision: {
            supertypes: "SubDivision";
            subtypes: "SubDivision";
            concreteSubtypes: "SubDivision";
        };
        SubDivisionsSearchData: {
            supertypes: "SubDivisionsSearchData";
            subtypes: "SubDivisionsSearchData";
            concreteSubtypes: "SubDivisionsSearchData";
        };
        SubscribablePlan: {
            supertypes: "SubscribablePlan";
            subtypes: "SubscribablePlan";
            concreteSubtypes: "SubscribablePlan";
        };
        SubtasksBuiltinFieldAggregation: {
            supertypes: "SubtasksBuiltinFieldAggregation";
            subtypes: "SubtasksBuiltinFieldAggregation";
            concreteSubtypes: "SubtasksBuiltinFieldAggregation";
        };
        SubtasksCustomPropertyAggregation: {
            supertypes: "SubtasksCustomPropertyAggregation";
            subtypes: "SubtasksCustomPropertyAggregation";
            concreteSubtypes: "SubtasksCustomPropertyAggregation";
        };
        TaskBuiltinFieldEditAccess: {
            supertypes: "TaskBuiltinFieldEditAccess";
            subtypes: "TaskBuiltinFieldEditAccess";
            concreteSubtypes: "TaskBuiltinFieldEditAccess";
        };
        TaskCustomFieldEditAccess: {
            supertypes: "TaskCustomFieldEditAccess";
            subtypes: "TaskCustomFieldEditAccess";
            concreteSubtypes: "TaskCustomFieldEditAccess";
        };
        TaskDependencyGraph: {
            supertypes: "TaskDependencyGraph";
            subtypes: "TaskDependencyGraph";
            concreteSubtypes: "TaskDependencyGraph";
        };
        TaskPrivateParentId: {
            supertypes: "TaskPrivateParentId";
            subtypes: "TaskPrivateParentId";
            concreteSubtypes: "TaskPrivateParentId";
        };
        TaskSnapshot: {
            supertypes: "TaskSnapshot";
            subtypes: "TaskSnapshot";
            concreteSubtypes: "TaskSnapshot";
        };
        ThirdPartyThumbnailData: {
            supertypes: "ThirdPartyThumbnailData";
            subtypes: "ThirdPartyThumbnailData";
            concreteSubtypes: "ThirdPartyThumbnailData";
        };
        TimeRange: {
            supertypes: "TimeRange";
            subtypes: "TimeRange";
            concreteSubtypes: "TimeRange";
        };
        TimesheetAvailability: {
            supertypes: "TimesheetAvailability";
            subtypes: "TimesheetAvailability";
            concreteSubtypes: "TimesheetAvailability";
        };
        TimesheetSuggestionItem: {
            supertypes: "TimesheetSuggestionItem";
            subtypes: "TimesheetSuggestionItem";
            concreteSubtypes: "TimesheetSuggestionItem";
        };
        TimesheetSuggestionsSummary: {
            supertypes: "TimesheetSuggestionsSummary";
            subtypes: "TimesheetSuggestionsSummary";
            concreteSubtypes: "TimesheetSuggestionsSummary";
        };
        TimesheetTimeRange: {
            supertypes: "TimesheetTimeRange";
            subtypes: "TimesheetTimeRange";
            concreteSubtypes: "TimesheetTimeRange";
        };
        UnknownObject: {
            supertypes: "UnknownObject";
            subtypes: "UnknownObject";
            concreteSubtypes: "UnknownObject";
        };
        UnlicensedSneakPeekInfo: {
            supertypes: "UnlicensedSneakPeekInfo";
            subtypes: "UnlicensedSneakPeekInfo";
            concreteSubtypes: "UnlicensedSneakPeekInfo";
        };
        UpToNRecipientCount: {
            supertypes: "UpToNRecipientCount";
            subtypes: "UpToNRecipientCount";
            concreteSubtypes: "UpToNRecipientCount";
        };
        ValuePropMetadata: {
            supertypes: "ValuePropMetadata";
            subtypes: "ValuePropMetadata";
            concreteSubtypes: "ValuePropMetadata";
        };
        VimeoExpiringUrl: {
            supertypes: "VimeoExpiringUrl";
            subtypes: "VimeoExpiringUrl";
            concreteSubtypes: "VimeoExpiringUrl";
        };
        VimeoMetadata: {
            supertypes: "VimeoMetadata";
            subtypes: "VimeoMetadata";
            concreteSubtypes: "VimeoMetadata";
        };
        VimeoUser: {
            supertypes: "VimeoUser";
            subtypes: "VimeoUser";
            concreteSubtypes: "VimeoUser";
        };
        WeeklyWorkSchedule: {
            supertypes: "WeeklyWorkSchedule";
            subtypes: "WeeklyWorkSchedule";
            concreteSubtypes: "WeeklyWorkSchedule";
        };
        WorkDaySchedule: {
            supertypes: "WorkDaySchedule";
            subtypes: "WorkDaySchedule";
            concreteSubtypes: "WorkDaySchedule";
        };
        WorkloadAssignees: {
            supertypes: "WorkloadAssignees";
            subtypes: "WorkloadAssignees";
            concreteSubtypes: "WorkloadAssignees";
        };
        WorkloadComputedObject: {
            supertypes: "WorkloadComputedObject";
            subtypes: "WorkloadComputedObject";
            concreteSubtypes: "WorkloadComputedObject";
        };
        WorkloadEffortPoint: {
            supertypes: "WorkloadEffortPoint";
            subtypes: "WorkloadEffortPoint";
            concreteSubtypes: "WorkloadEffortPoint";
        };
        WorkloadGroupComputedObject: {
            supertypes: "WorkloadGroupComputedObject";
            subtypes: "WorkloadGroupComputedObject";
            concreteSubtypes: "WorkloadGroupComputedObject";
        };
        WorkloadResourcesTable: {
            supertypes: "WorkloadResourcesTable";
            subtypes: "WorkloadResourcesTable";
            concreteSubtypes: "WorkloadResourcesTable";
        };
        WorkloadResourcesTableEntry: {
            supertypes: "WorkloadResourcesTableEntry";
            subtypes: "WorkloadResourcesTableEntry";
            concreteSubtypes: "WorkloadResourcesTableEntry";
        };
        WorkloadSubgroupComputedObject: {
            supertypes: "WorkloadSubgroupComputedObject";
            subtypes: "WorkloadSubgroupComputedObject";
            concreteSubtypes: "WorkloadSubgroupComputedObject";
        };
        AdminConsoleAiWorkflowConsumptionDataPerWorkflow: {
            supertypes: never;
            subtypes: "AdminConsoleAiWorkflowConsumptionDataPerWorkflow" | Subtypes<"AiWorkflowsConsumptionDataPerWorkflow"> | Subtypes<"HiddenAiWorkflowsConsumptionDataPerWorkflow">;
            concreteSubtypes: ConcreteSubtypes<"AiWorkflowsConsumptionDataPerWorkflow"> | ConcreteSubtypes<"HiddenAiWorkflowsConsumptionDataPerWorkflow">;
        };
        AdminConsoleAutomationStep: {
            supertypes: never;
            subtypes: "AdminConsoleAutomationStep" | Subtypes<"AutomationStep"> | Subtypes<"HiddenAdminConsoleAutomationStep">;
            concreteSubtypes: ConcreteSubtypes<"AutomationStep"> | ConcreteSubtypes<"HiddenAdminConsoleAutomationStep">;
        };
        AdminConsolePortfolio: {
            supertypes: never;
            subtypes: "AdminConsolePortfolio" | Subtypes<"Portfolio"> | Subtypes<"HiddenAdminConsolePortfolio">;
            concreteSubtypes: ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"HiddenAdminConsolePortfolio">;
        };
        AdminConsoleTeam: {
            supertypes: never;
            subtypes: "AdminConsoleTeam" | Subtypes<"Team"> | Subtypes<"HiddenAdminConsoleTeam">;
            concreteSubtypes: ConcreteSubtypes<"Team"> | ConcreteSubtypes<"HiddenAdminConsoleTeam">;
        };
        AdminConsoleAdminableGroup: {
            supertypes: never;
            subtypes: "AdminConsoleAdminableGroup" | Subtypes<"Domain"> | Subtypes<"Division">;
            concreteSubtypes: ConcreteSubtypes<"Domain"> | ConcreteSubtypes<"Division">;
        };
        AdministeredObject: {
            supertypes: never;
            subtypes: "AdministeredObject" | Subtypes<"Pot">;
            concreteSubtypes: ConcreteSubtypes<"Pot">;
        };
        AppliedProcessRecordUnion: {
            supertypes: never;
            subtypes: "AppliedProcessRecordUnion" | Subtypes<"WorkflowKitInstallation"> | Subtypes<"CustomPropertyFieldSetting"> | Subtypes<"Pot">;
            concreteSubtypes: ConcreteSubtypes<"WorkflowKitInstallation"> | ConcreteSubtypes<"CustomPropertyFieldSetting"> | ConcreteSubtypes<"Pot">;
        };
        AgentLike: {
            supertypes: never;
            subtypes: "AgentLike" | Subtypes<"AutomationStep"> | Subtypes<"AiTeammate">;
            concreteSubtypes: ConcreteSubtypes<"AutomationStep"> | ConcreteSubtypes<"AiTeammate">;
        };
        AiTeammateExecutionActivityFeedEntry: {
            supertypes: never;
            subtypes: "AiTeammateExecutionActivityFeedEntry" | Subtypes<"AiTeammateExecutionActivityFeedAction"> | Subtypes<"AiTeammateExecutionActivityFeedThought"> | Subtypes<"AiTeammateExecutionActivityFeedNotificationTrigger">;
            concreteSubtypes: ConcreteSubtypes<"AiTeammateExecutionActivityFeedAction"> | ConcreteSubtypes<"AiTeammateExecutionActivityFeedThought"> | ConcreteSubtypes<"AiTeammateExecutionActivityFeedNotificationTrigger">;
        };
        AutomationConfigurationObject: {
            supertypes: never;
            subtypes: "AutomationConfigurationObject" | Subtypes<"AbstractAutomationTrigger"> | Subtypes<"AbstractAutomationCondition">;
            concreteSubtypes: ConcreteSubtypes<"AbstractAutomationTrigger"> | ConcreteSubtypes<"AbstractAutomationCondition">;
        };
        FrontierLlmAgentProcess: {
            supertypes: never;
            subtypes: "FrontierLlmAgentProcess" | Subtypes<"FrontierLlmAgent"> | Subtypes<"DomainUser"> | Subtypes<"FrontierLlmAgentToolProcess">;
            concreteSubtypes: ConcreteSubtypes<"FrontierLlmAgent"> | ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"FrontierLlmAgentToolProcess">;
        };
        FrontierLlmAgentLike: {
            supertypes: never;
            subtypes: "FrontierLlmAgentLike" | Subtypes<"FrontierLlmAgent"> | Subtypes<"DomainUser">;
            concreteSubtypes: ConcreteSubtypes<"FrontierLlmAgent"> | ConcreteSubtypes<"DomainUser">;
        };
        FrontierLlmKnowledgeCreator: {
            supertypes: never;
            subtypes: "FrontierLlmKnowledgeCreator" | Subtypes<"DomainUser"> | Subtypes<"LlmExecutionRecord">;
            concreteSubtypes: ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"LlmExecutionRecord">;
        };
        FrontierLlmKnowledgeSourcable: {
            supertypes: never;
            subtypes: "FrontierLlmKnowledgeSourcable" | Subtypes<"FrontierLlmKnowledge"> | Subtypes<"Domain"> | Subtypes<"DomainUser"> | Subtypes<"Goal"> | Subtypes<"LlmExecutionRecord"> | Subtypes<"Portfolio"> | Subtypes<"Pot"> | Subtypes<"Task">;
            concreteSubtypes: ConcreteSubtypes<"FrontierLlmKnowledge"> | ConcreteSubtypes<"Domain"> | ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"Goal"> | ConcreteSubtypes<"LlmExecutionRecord"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"Task">;
        };
        KnowledgeEntrySourcable: {
            supertypes: never;
            subtypes: "KnowledgeEntrySourcable" | Subtypes<"KnowledgeEntry"> | Subtypes<"Task"> | Subtypes<"LlmExecutionRecord">;
            concreteSubtypes: ConcreteSubtypes<"KnowledgeEntry"> | ConcreteSubtypes<"Task"> | ConcreteSubtypes<"LlmExecutionRecord">;
        };
        KnowledgeScopable: {
            supertypes: never;
            subtypes: "KnowledgeScopable" | Subtypes<"DomainUser"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"Team">;
        };
        AppActionErrorRecord: {
            supertypes: never;
            subtypes: "AppActionErrorRecord" | Subtypes<"AppHandledAutomationActionRecord"> | Subtypes<"AppHandledAutomationActionDuplicationErrorRecord">;
            concreteSubtypes: ConcreteSubtypes<"AppHandledAutomationActionRecord"> | ConcreteSubtypes<"AppHandledAutomationActionDuplicationErrorRecord">;
        };
        AppComponentAttachment: {
            supertypes: never;
            subtypes: "AppComponentAttachment" | Subtypes<"UrlAttachment"> | Subtypes<"GdriveAttachment">;
            concreteSubtypes: ConcreteSubtypes<"UrlAttachment"> | ConcreteSubtypes<"GdriveAttachment">;
        };
        AppliableProcessContainer: {
            supertypes: never;
            subtypes: "AppliableProcessContainer" | Subtypes<"Pot"> | Subtypes<"Portfolio"> | Subtypes<"ProjectRecipe"> | Subtypes<"ProjectTemplateConfiguration">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"ProjectRecipe"> | ConcreteSubtypes<"ProjectTemplateConfiguration">;
        };
        AuditLogActor: {
            supertypes: never;
            subtypes: "AuditLogActor" | Subtypes<"DomainUser">;
            concreteSubtypes: ConcreteSubtypes<"DomainUser">;
        };
        AuditLogResource: {
            supertypes: never;
            subtypes: "AuditLogResource" | Subtypes<"AdvancedSearchQuery"> | Subtypes<"AiTeammate"> | Subtypes<"Asset"> | Subtypes<"BillingInfo"> | Subtypes<"Conversation"> | Subtypes<"CustomAnnouncement"> | Subtypes<"CustomDomainOnboardingFlow"> | Subtypes<"CustomPropertyAbstractProto"> | Subtypes<"CustomObjectType"> | Subtypes<"CustomRecordType"> | Subtypes<"Division"> | Subtypes<"Domain"> | Subtypes<"DomainUser"> | Subtypes<"DomainUserAutojoinRequest"> | Subtypes<"DomainUserInviteRequest"> | Subtypes<"ExternalEmailDomain"> | Subtypes<"FormConfiguration"> | Subtypes<"Goal"> | Subtypes<"GoalTemplateConfiguration"> | Subtypes<"OrgAssociatedEmailDomain"> | Subtypes<"Portfolio"> | Subtypes<"Pot"> | Subtypes<"ProjectTemplateConfiguration"> | Subtypes<"Story"> | Subtypes<"Task"> | Subtypes<"Team"> | Subtypes<"TemplateTaskConfiguration"> | Subtypes<"WorkflowKitConfiguration"> | Subtypes<"WorkflowKitInstallation"> | Subtypes<"DomainDashboard"> | Subtypes<"DomainWorkload"> | Subtypes<"RbacRole"> | Subtypes<"TimesheetApprovalStatus"> | Subtypes<"Note"> | Subtypes<"RecordItem"> | Subtypes<"StatusUpdateTemplateConfiguration">;
            concreteSubtypes: ConcreteSubtypes<"AdvancedSearchQuery"> | ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"Asset"> | ConcreteSubtypes<"BillingInfo"> | ConcreteSubtypes<"Conversation"> | ConcreteSubtypes<"CustomAnnouncement"> | ConcreteSubtypes<"CustomDomainOnboardingFlow"> | ConcreteSubtypes<"CustomPropertyAbstractProto"> | ConcreteSubtypes<"CustomObjectType"> | ConcreteSubtypes<"CustomRecordType"> | ConcreteSubtypes<"Division"> | ConcreteSubtypes<"Domain"> | ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"DomainUserAutojoinRequest"> | ConcreteSubtypes<"DomainUserInviteRequest"> | ConcreteSubtypes<"ExternalEmailDomain"> | ConcreteSubtypes<"FormConfiguration"> | ConcreteSubtypes<"Goal"> | ConcreteSubtypes<"GoalTemplateConfiguration"> | ConcreteSubtypes<"OrgAssociatedEmailDomain"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"ProjectTemplateConfiguration"> | ConcreteSubtypes<"Story"> | ConcreteSubtypes<"Task"> | ConcreteSubtypes<"Team"> | ConcreteSubtypes<"TemplateTaskConfiguration"> | ConcreteSubtypes<"WorkflowKitConfiguration"> | ConcreteSubtypes<"WorkflowKitInstallation"> | ConcreteSubtypes<"DomainDashboard"> | ConcreteSubtypes<"DomainWorkload"> | ConcreteSubtypes<"RbacRole"> | ConcreteSubtypes<"TimesheetApprovalStatus"> | ConcreteSubtypes<"Note"> | ConcreteSubtypes<"RecordItem"> | ConcreteSubtypes<"StatusUpdateTemplateConfiguration">;
        };
        AutomationContainerUnion: {
            supertypes: never;
            subtypes: "AutomationContainerUnion" | Subtypes<"CustomRecordType"> | Subtypes<"Pot"> | Subtypes<"ProjectRecipe"> | Subtypes<"Portfolio">;
            concreteSubtypes: ConcreteSubtypes<"CustomRecordType"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"ProjectRecipe"> | ConcreteSubtypes<"Portfolio">;
        };
        AutomationActionContainer: {
            supertypes: never;
            subtypes: "AutomationActionContainer" | Subtypes<"AutomationStep"> | Subtypes<"AutomationIfBranch"> | Subtypes<"ForEachFlowControlAutomationAction"> | Subtypes<"LlmGuidanceAutomationAction"> | Subtypes<"AutomationStepVersion">;
            concreteSubtypes: ConcreteSubtypes<"AutomationStep"> | ConcreteSubtypes<"AutomationIfBranch"> | ConcreteSubtypes<"ForEachFlowControlAutomationAction"> | ConcreteSubtypes<"LlmGuidanceAutomationAction"> | ConcreteSubtypes<"AutomationStepVersion">;
        };
        AutomationConditionContainer: {
            supertypes: never;
            subtypes: "AutomationConditionContainer" | Subtypes<"AbstractAutomationTrigger"> | Subtypes<"AutomationIfBranch">;
            concreteSubtypes: ConcreteSubtypes<"AbstractAutomationTrigger"> | ConcreteSubtypes<"AutomationIfBranch">;
        };
        BacklinkStoryMentioningObject: {
            supertypes: never;
            subtypes: "BacklinkStoryMentioningObject" | Subtypes<"CommentStory"> | Subtypes<"Conversation"> | Subtypes<"Goal"> | Subtypes<"Task"> | Subtypes<"Note">;
            concreteSubtypes: ConcreteSubtypes<"CommentStory"> | ConcreteSubtypes<"Conversation"> | ConcreteSubtypes<"Goal"> | ConcreteSubtypes<"Task"> | ConcreteSubtypes<"Note">;
        };
        BillableGroup: {
            supertypes: never;
            subtypes: "BillableGroup" | Subtypes<"Domain"> | Subtypes<"Division"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"Domain"> | ConcreteSubtypes<"Division"> | ConcreteSubtypes<"Team">;
        };
        BilledProcessConfiguration: {
            supertypes: never;
            subtypes: "BilledProcessConfiguration" | Subtypes<"LoggedOutViewLink"> | Subtypes<"FormConfiguration"> | Subtypes<"AutomationStep">;
            concreteSubtypes: ConcreteSubtypes<"LoggedOutViewLink"> | ConcreteSubtypes<"FormConfiguration"> | ConcreteSubtypes<"AutomationStep">;
        };
        BillingDataPaymentMethod: {
            supertypes: never;
            subtypes: "BillingDataPaymentMethod" | Subtypes<"ManualPaymentMethod"> | Subtypes<"PaypalPaymentMethod"> | Subtypes<"CreditCardPaymentMethod"> | Subtypes<"SepaPaymentMethod">;
            concreteSubtypes: ConcreteSubtypes<"ManualPaymentMethod"> | ConcreteSubtypes<"PaypalPaymentMethod"> | ConcreteSubtypes<"CreditCardPaymentMethod"> | ConcreteSubtypes<"SepaPaymentMethod">;
        };
        BroadcastConfigurableRecipient: {
            supertypes: never;
            subtypes: "BroadcastConfigurableRecipient" | Subtypes<"DomainUser"> | Subtypes<"Team"> | Subtypes<"AiTeammate"> | Subtypes<"UnknownObject">;
            concreteSubtypes: ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"Team"> | ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"UnknownObject">;
        };
        BuiltinProjectFieldSettingLike: {
            supertypes: never;
            subtypes: "BuiltinProjectFieldSettingLike" | Subtypes<"BuiltinProjectFieldSetting"> | Subtypes<"BuiltinProjectFieldSettingRecipe">;
            concreteSubtypes: ConcreteSubtypes<"BuiltinProjectFieldSetting"> | ConcreteSubtypes<"BuiltinProjectFieldSettingRecipe">;
        };
        ChartAggregationResult: {
            supertypes: never;
            subtypes: "ChartAggregationResult" | Subtypes<"ChartAggregationSuccess"> | Subtypes<"ChartAggregationErrorWithFallback"> | Subtypes<"ChartAggregationErrorWithoutFallback">;
            concreteSubtypes: ConcreteSubtypes<"ChartAggregationSuccess"> | ConcreteSubtypes<"ChartAggregationErrorWithFallback"> | ConcreteSubtypes<"ChartAggregationErrorWithoutFallback">;
        };
        ChartGroup: {
            supertypes: never;
            subtypes: "ChartGroup" | Subtypes<"Column"> | Subtypes<"CustomPropertyEnumOption"> | Subtypes<"DomainUser"> | Subtypes<"GlobalTimeTrackingCategory"> | Subtypes<"Portfolio"> | Subtypes<"Pot"> | Subtypes<"Team"> | Subtypes<"TimePeriod"> | Subtypes<"Placeholder"> | Subtypes<"AiTeammate">;
            concreteSubtypes: ConcreteSubtypes<"Column"> | ConcreteSubtypes<"CustomPropertyEnumOption"> | ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"GlobalTimeTrackingCategory"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"Team"> | ConcreteSubtypes<"TimePeriod"> | ConcreteSubtypes<"Placeholder"> | ConcreteSubtypes<"AiTeammate">;
        };
        ColumnLike: {
            supertypes: never;
            subtypes: "ColumnLike" | Subtypes<"Column"> | Subtypes<"ColumnRecipe">;
            concreteSubtypes: ConcreteSubtypes<"Column"> | ConcreteSubtypes<"ColumnRecipe">;
        };
        ColumnLikeOrDynamicValue: {
            supertypes: never;
            subtypes: "ColumnLikeOrDynamicValue" | Subtypes<"Column"> | Subtypes<"ColumnRecipe"> | Subtypes<"DynamicValue">;
            concreteSubtypes: ConcreteSubtypes<"Column"> | ConcreteSubtypes<"ColumnRecipe"> | ConcreteSubtypes<"DynamicValue">;
        };
        ColumnLikeTaskLike: {
            supertypes: never;
            subtypes: "ColumnLikeTaskLike" | Subtypes<"ColumnTask"> | Subtypes<"ColumnJoinTaskRecipe"> | Subtypes<"ColumnRecipeJoinTaskRecipe">;
            concreteSubtypes: ConcreteSubtypes<"ColumnTask"> | ConcreteSubtypes<"ColumnJoinTaskRecipe"> | ConcreteSubtypes<"ColumnRecipeJoinTaskRecipe">;
        };
        ColumnOrDynamicValue: {
            supertypes: never;
            subtypes: "ColumnOrDynamicValue" | Subtypes<"Column"> | Subtypes<"DynamicValue">;
            concreteSubtypes: ConcreteSubtypes<"Column"> | ConcreteSubtypes<"DynamicValue">;
        };
        ColumnTaskLike: {
            supertypes: never;
            subtypes: "ColumnTaskLike" | Subtypes<"ColumnTask"> | Subtypes<"ColumnJoinTaskRecipe">;
            concreteSubtypes: ConcreteSubtypes<"ColumnTask"> | ConcreteSubtypes<"ColumnJoinTaskRecipe">;
        };
        Creator: {
            supertypes: never;
            subtypes: "Creator" | Subtypes<"DomainUser"> | Subtypes<"AiTeammate"> | Subtypes<"AutomationRecord"> | Subtypes<"AppInstallation"> | Subtypes<"FormSubmitter">;
            concreteSubtypes: ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"AiTeammate"> | ConcreteSubtypes<"AutomationRecord"> | ConcreteSubtypes<"AppInstallation"> | ConcreteSubtypes<"FormSubmitter">;
        };
        CurrentActor: {
            supertypes: never;
            subtypes: "CurrentActor" | Subtypes<"DomainUser"> | Subtypes<"LoggedOutProjectViewLink">;
            concreteSubtypes: ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"LoggedOutProjectViewLink">;
        };
        CustomPropertyEnumOptionProto: {
            supertypes: never;
            subtypes: "CustomPropertyEnumOptionProto" | Subtypes<"CustomPropertyEnumProto"> | Subtypes<"CustomPropertyMultiEnumProto">;
            concreteSubtypes: ConcreteSubtypes<"CustomPropertyEnumProto"> | ConcreteSubtypes<"CustomPropertyMultiEnumProto">;
        };
        CustomPropertyFilterableProto: {
            supertypes: never;
            subtypes: "CustomPropertyFilterableProto" | Subtypes<"CustomPropertyEnumProto"> | Subtypes<"CustomPropertyMultiEnumProto"> | Subtypes<"CustomPropertyDateProto"> | Subtypes<"CustomPropertyPeopleProto">;
            concreteSubtypes: ConcreteSubtypes<"CustomPropertyEnumProto"> | ConcreteSubtypes<"CustomPropertyMultiEnumProto"> | ConcreteSubtypes<"CustomPropertyDateProto"> | ConcreteSubtypes<"CustomPropertyPeopleProto">;
        };
        CustomPropertyProjectSettingLike: {
            supertypes: never;
            subtypes: "CustomPropertyProjectSettingLike" | Subtypes<"CustomPropertyProjectSetting"> | Subtypes<"CustomPropertyProjectSettingRecipe">;
            concreteSubtypes: ConcreteSubtypes<"CustomPropertyProjectSetting"> | ConcreteSubtypes<"CustomPropertyProjectSettingRecipe">;
        };
        DomainUserOrDynamicValue: {
            supertypes: never;
            subtypes: "DomainUserOrDynamicValue" | Subtypes<"DomainUser"> | Subtypes<"DynamicValue">;
            concreteSubtypes: ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"DynamicValue">;
        };
        CustomPropertyEnumOptionOrDynamicValue: {
            supertypes: never;
            subtypes: "CustomPropertyEnumOptionOrDynamicValue" | Subtypes<"CustomPropertyEnumOption"> | Subtypes<"DynamicValue">;
            concreteSubtypes: ConcreteSubtypes<"CustomPropertyEnumOption"> | ConcreteSubtypes<"DynamicValue">;
        };
        ConversationEmailable: {
            supertypes: never;
            subtypes: "ConversationEmailable" | Subtypes<"Pot"> | Subtypes<"Portfolio"> | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Team">;
        };
        Endorsable: {
            supertypes: never;
            subtypes: "Endorsable" | Subtypes<"Team">;
            concreteSubtypes: ConcreteSubtypes<"Team">;
        };
        EntitlementSource: {
            supertypes: never;
            subtypes: "EntitlementSource" | Subtypes<"PaidSubscription"> | Subtypes<"TrialInfo">;
            concreteSubtypes: ConcreteSubtypes<"PaidSubscription"> | ConcreteSubtypes<"TrialInfo">;
        };
        ExecutableAutomationContainer: {
            supertypes: never;
            subtypes: "ExecutableAutomationContainer" | Subtypes<"Pot">;
            concreteSubtypes: ConcreteSubtypes<"Pot">;
        };
        Filterable: {
            supertypes: never;
            subtypes: "Filterable" | Subtypes<"Pot"> | Subtypes<"Portfolio"> | Subtypes<"Task">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Task">;
        };
        FollowableItem: {
            supertypes: never;
            subtypes: "FollowableItem" | Subtypes<"Task"> | Subtypes<"TemplateTaskRecipe"> | Subtypes<"Conversation"> | Subtypes<"Goal"> | Subtypes<"RecordItem">;
            concreteSubtypes: ConcreteSubtypes<"Task"> | ConcreteSubtypes<"TemplateTaskRecipe"> | ConcreteSubtypes<"Conversation"> | ConcreteSubtypes<"Goal"> | ConcreteSubtypes<"RecordItem">;
        };
        JoinableItem: {
            supertypes: never;
            subtypes: "JoinableItem" | Subtypes<"Pot"> | Subtypes<"Task"> | Subtypes<"Conversation"> | Subtypes<"Goal">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"Task"> | ConcreteSubtypes<"Conversation"> | ConcreteSubtypes<"Goal">;
        };
        FormConfigurationLike: {
            supertypes: never;
            subtypes: "FormConfigurationLike" | Subtypes<"FormConfiguration"> | Subtypes<"FormConfigurationRecipe">;
            concreteSubtypes: ConcreteSubtypes<"FormConfiguration"> | ConcreteSubtypes<"FormConfigurationRecipe">;
        };
        ComputedGridSourceItem: {
            supertypes: never;
            subtypes: "ComputedGridSourceItem" | Subtypes<"ColumnTask">;
            concreteSubtypes: ConcreteSubtypes<"ColumnTask">;
        };
        GridItem: {
            supertypes: never;
            subtypes: "GridItem" | Subtypes<"Pot"> | Subtypes<"Portfolio"> | Subtypes<"Goal"> | Subtypes<"Task"> | Subtypes<"TemplateTaskRecipe"> | Subtypes<"TTeamItem"> | Subtypes<"RecordItem">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Goal"> | ConcreteSubtypes<"Task"> | ConcreteSubtypes<"TemplateTaskRecipe"> | ConcreteSubtypes<"TTeamItem"> | ConcreteSubtypes<"RecordItem">;
        };
        HttpRequestAutomationTriggerEndpointContainer: {
            supertypes: never;
            subtypes: "HttpRequestAutomationTriggerEndpointContainer" | Subtypes<"Pot">;
            concreteSubtypes: ConcreteSubtypes<"Pot">;
        };
        InboxWidgetCard: {
            supertypes: never;
            subtypes: "InboxWidgetCard" | Subtypes<"InboxWidgetFacepileCard">;
            concreteSubtypes: ConcreteSubtypes<"InboxWidgetFacepileCard">;
        };
        Instantiatable: {
            supertypes: never;
            subtypes: "Instantiatable" | Subtypes<"ProjectMembershipRecipe"> | Subtypes<"TemplateTaskRecipe"> | Subtypes<"ColumnJoinTaskRecipe"> | Subtypes<"TaskDependencyRecipe">;
            concreteSubtypes: ConcreteSubtypes<"ProjectMembershipRecipe"> | ConcreteSubtypes<"TemplateTaskRecipe"> | ConcreteSubtypes<"ColumnJoinTaskRecipe"> | ConcreteSubtypes<"TaskDependencyRecipe">;
        };
        ItemFieldSetting: {
            supertypes: never;
            subtypes: "ItemFieldSetting" | Subtypes<"AbstractPortfolioFieldSetting"> | Subtypes<"AbstractProjectFieldSetting"> | Subtypes<"CustomFieldTypeOrTeamSetting">;
            concreteSubtypes: ConcreteSubtypes<"AbstractPortfolioFieldSetting"> | ConcreteSubtypes<"AbstractProjectFieldSetting"> | ConcreteSubtypes<"CustomFieldTypeOrTeamSetting">;
        };
        KitInstallationCreationSource: {
            supertypes: never;
            subtypes: "KitInstallationCreationSource" | Subtypes<"Pot"> | Subtypes<"ProjectTemplateConfiguration"> | Subtypes<"Portfolio">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"ProjectTemplateConfiguration"> | ConcreteSubtypes<"Portfolio">;
        };
        KitInstallationTarget: {
            supertypes: never;
            subtypes: "KitInstallationTarget" | Subtypes<"Pot"> | Subtypes<"ProjectTemplateConfiguration">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"ProjectTemplateConfiguration">;
        };
        KitPublishedObject: {
            supertypes: never;
            subtypes: "KitPublishedObject" | Subtypes<"CustomPropertyAbstractProto"> | Subtypes<"CustomPropertyEnumOption">;
            concreteSubtypes: ConcreteSubtypes<"CustomPropertyAbstractProto"> | ConcreteSubtypes<"CustomPropertyEnumOption">;
        };
        KitWorkflowItem: {
            supertypes: never;
            subtypes: "KitWorkflowItem" | Subtypes<"AutomationStep"> | Subtypes<"BuiltinProjectFieldSetting"> | Subtypes<"CustomPropertyProjectSetting"> | Subtypes<"Column"> | Subtypes<"TemplateTaskConfiguration"> | Subtypes<"CustomPropertyAbstractProto"> | Subtypes<"CustomPropertyEnumOption"> | Subtypes<"ColumnRecipe"> | Subtypes<"BuiltinProjectFieldSettingRecipe"> | Subtypes<"CustomPropertyProjectSettingRecipe"> | Subtypes<"TemplateTaskConfigurationRecipe"> | Subtypes<"FormConfiguration"> | Subtypes<"FormConfigurationRecipe"> | Subtypes<"ObjectAbstractView"> | Subtypes<"RecurringWorkScheduleSegment"> | Subtypes<"CustomObjectTypeContainerSetting">;
            concreteSubtypes: ConcreteSubtypes<"AutomationStep"> | ConcreteSubtypes<"BuiltinProjectFieldSetting"> | ConcreteSubtypes<"CustomPropertyProjectSetting"> | ConcreteSubtypes<"Column"> | ConcreteSubtypes<"TemplateTaskConfiguration"> | ConcreteSubtypes<"CustomPropertyAbstractProto"> | ConcreteSubtypes<"CustomPropertyEnumOption"> | ConcreteSubtypes<"ColumnRecipe"> | ConcreteSubtypes<"BuiltinProjectFieldSettingRecipe"> | ConcreteSubtypes<"CustomPropertyProjectSettingRecipe"> | ConcreteSubtypes<"TemplateTaskConfigurationRecipe"> | ConcreteSubtypes<"FormConfiguration"> | ConcreteSubtypes<"FormConfigurationRecipe"> | ConcreteSubtypes<"ObjectAbstractView"> | ConcreteSubtypes<"RecurringWorkScheduleSegment"> | ConcreteSubtypes<"CustomObjectTypeContainerSetting">;
        };
        LlmAgentThreadContext: {
            supertypes: never;
            subtypes: "LlmAgentThreadContext" | Subtypes<"Pot"> | Subtypes<"Portfolio"> | Subtypes<"Goal"> | Subtypes<"Domain">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Goal"> | ConcreteSubtypes<"Domain">;
        };
        LlmAskQuestionContainer: {
            supertypes: never;
            subtypes: "LlmAskQuestionContainer" | Subtypes<"Pot"> | Subtypes<"Portfolio"> | Subtypes<"Domain"> | Subtypes<"LlmAskQuestion">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Domain"> | ConcreteSubtypes<"LlmAskQuestion">;
        };
        LlmComposeStatusUpdateExecutionContainer: {
            supertypes: never;
            subtypes: "LlmComposeStatusUpdateExecutionContainer" | Subtypes<"Goal"> | Subtypes<"Portfolio"> | Subtypes<"Pot">;
            concreteSubtypes: ConcreteSubtypes<"Goal"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Pot">;
        };
        LlmCustomPropertiesRecommendationContainer: {
            supertypes: never;
            subtypes: "LlmCustomPropertiesRecommendationContainer" | Subtypes<"Pot">;
            concreteSubtypes: ConcreteSubtypes<"Pot">;
        };
        LlmActivityDigestContainer: {
            supertypes: never;
            subtypes: "LlmActivityDigestContainer" | Subtypes<"Pot"> | Subtypes<"Portfolio">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"Portfolio">;
        };
        LlmInboxSummaryContainer: {
            supertypes: never;
            subtypes: "LlmInboxSummaryContainer" | Subtypes<"Inbox"> | Subtypes<"ObjectActivityView">;
            concreteSubtypes: ConcreteSubtypes<"Inbox"> | ConcreteSubtypes<"ObjectActivityView">;
        };
        LlmWorkImportContainer: {
            supertypes: never;
            subtypes: "LlmWorkImportContainer" | Subtypes<"Pot"> | Subtypes<"Domain">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"Domain">;
        };
        OccLandingTarget: {
            supertypes: never;
            subtypes: "OccLandingTarget" | Subtypes<"Team"> | Subtypes<"Pot">;
            concreteSubtypes: ConcreteSubtypes<"Team"> | ConcreteSubtypes<"Pot">;
        };
        PartyForComputedMembership: {
            supertypes: never;
            subtypes: "PartyForComputedMembership" | Subtypes<"Team"> | Subtypes<"DomainUser"> | Subtypes<"PrivateTeam"> | Subtypes<"AiTeammate">;
            concreteSubtypes: ConcreteSubtypes<"Team"> | ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"PrivateTeam"> | ConcreteSubtypes<"AiTeammate">;
        };
        PortfolioItem: {
            supertypes: never;
            subtypes: "PortfolioItem" | Subtypes<"Pot"> | Subtypes<"Portfolio">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"Portfolio">;
        };
        PotOrDynamicValue: {
            supertypes: never;
            subtypes: "PotOrDynamicValue" | Subtypes<"Pot"> | Subtypes<"DynamicValue">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"DynamicValue">;
        };
        PotOrPortfolio: {
            supertypes: never;
            subtypes: "PotOrPortfolio" | Subtypes<"Pot"> | Subtypes<"Portfolio">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"Portfolio">;
        };
        ProjectLike: {
            supertypes: never;
            subtypes: "ProjectLike" | Subtypes<"Pot"> | Subtypes<"ProjectRecipe">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"ProjectRecipe">;
        };
        ProjectMembershipLike: {
            supertypes: never;
            subtypes: "ProjectMembershipLike" | Subtypes<"ProjectMembership"> | Subtypes<"ProjectTemplateConfigurationMembership"> | Subtypes<"ProjectMembershipRecipe">;
            concreteSubtypes: ConcreteSubtypes<"ProjectMembership"> | ConcreteSubtypes<"ProjectTemplateConfigurationMembership"> | ConcreteSubtypes<"ProjectMembershipRecipe">;
        };
        ProjectMembershipLikeContainer: {
            supertypes: never;
            subtypes: "ProjectMembershipLikeContainer" | Subtypes<"Pot"> | Subtypes<"ProjectTemplateConfiguration"> | Subtypes<"ProjectRecipe">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"ProjectTemplateConfiguration"> | ConcreteSubtypes<"ProjectRecipe">;
        };
        RecipientCount: {
            supertypes: never;
            subtypes: "RecipientCount" | Subtypes<"ExactRecipientCount"> | Subtypes<"ApproximateRecipientCount"> | Subtypes<"MoreThanNRecipientCount"> | Subtypes<"UpToNRecipientCount">;
            concreteSubtypes: ConcreteSubtypes<"ExactRecipientCount"> | ConcreteSubtypes<"ApproximateRecipientCount"> | ConcreteSubtypes<"MoreThanNRecipientCount"> | ConcreteSubtypes<"UpToNRecipientCount">;
        };
        ReportablePropertyChangeEventActor: {
            supertypes: never;
            subtypes: "ReportablePropertyChangeEventActor" | Subtypes<"DomainUser"> | Subtypes<"AutomationRecord">;
            concreteSubtypes: ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"AutomationRecord">;
        };
        ReportablePropertyChangeEventParentObject: {
            supertypes: never;
            subtypes: "ReportablePropertyChangeEventParentObject" | Subtypes<"Task">;
            concreteSubtypes: ConcreteSubtypes<"Task">;
        };
        RightPaneItem: {
            supertypes: never;
            subtypes: "RightPaneItem" | Subtypes<"Goal"> | Subtypes<"Pot"> | Subtypes<"Portfolio"> | Subtypes<"AiTeammate">;
            concreteSubtypes: ConcreteSubtypes<"Goal"> | ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"AiTeammate">;
        };
        RollupContainer: {
            supertypes: never;
            subtypes: "RollupContainer" | Subtypes<"Task"> | Subtypes<"Pot">;
            concreteSubtypes: ConcreteSubtypes<"Task"> | ConcreteSubtypes<"Pot">;
        };
        StatusUpdateable: {
            supertypes: never;
            subtypes: "StatusUpdateable" | Subtypes<"Pot"> | Subtypes<"Portfolio"> | Subtypes<"Goal">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Goal">;
        };
        StoryContentInterpolationValue: {
            supertypes: never;
            subtypes: "StoryContentInterpolationValue" | Subtypes<"StoryContentInterpolationAsanaObjectLinkValue"> | Subtypes<"StoryContentInterpolationAutomationRecordValue"> | Subtypes<"StoryContentInterpolationExternalLinkValue"> | Subtypes<"StoryContentInterpolationLlmExecutionRecordValue"> | Subtypes<"StoryContentInterpolationTextValue"> | Subtypes<"StoryContentInterpolationEnumValue"> | Subtypes<"StoryContentInterpolationListValue">;
            concreteSubtypes: ConcreteSubtypes<"StoryContentInterpolationAsanaObjectLinkValue"> | ConcreteSubtypes<"StoryContentInterpolationAutomationRecordValue"> | ConcreteSubtypes<"StoryContentInterpolationExternalLinkValue"> | ConcreteSubtypes<"StoryContentInterpolationLlmExecutionRecordValue"> | ConcreteSubtypes<"StoryContentInterpolationTextValue"> | ConcreteSubtypes<"StoryContentInterpolationEnumValue"> | ConcreteSubtypes<"StoryContentInterpolationListValue">;
        };
        StoryContentInterpolationListValueItemType: {
            supertypes: never;
            subtypes: "StoryContentInterpolationListValueItemType" | Subtypes<"StoryContentInterpolationAsanaObjectLinkValue"> | Subtypes<"StoryContentInterpolationAutomationRecordValue"> | Subtypes<"StoryContentInterpolationExternalLinkValue"> | Subtypes<"StoryContentInterpolationLlmExecutionRecordValue"> | Subtypes<"StoryContentInterpolationTextValue"> | Subtypes<"StoryContentInterpolationEnumValue">;
            concreteSubtypes: ConcreteSubtypes<"StoryContentInterpolationAsanaObjectLinkValue"> | ConcreteSubtypes<"StoryContentInterpolationAutomationRecordValue"> | ConcreteSubtypes<"StoryContentInterpolationExternalLinkValue"> | ConcreteSubtypes<"StoryContentInterpolationLlmExecutionRecordValue"> | ConcreteSubtypes<"StoryContentInterpolationTextValue"> | ConcreteSubtypes<"StoryContentInterpolationEnumValue">;
        };
        StoryContentForWebFeed: {
            supertypes: never;
            subtypes: "StoryContentForWebFeed" | Subtypes<"StoryMiniStoryContentForWebFeed"> | Subtypes<"StoryClientRenderedContentForWebFeed">;
            concreteSubtypes: ConcreteSubtypes<"StoryMiniStoryContentForWebFeed"> | ConcreteSubtypes<"StoryClientRenderedContentForWebFeed">;
        };
        StoryContentForWebInbox: {
            supertypes: never;
            subtypes: "StoryContentForWebInbox" | Subtypes<"StoryStandardContentForWebInbox"> | Subtypes<"StoryClientRenderedContentForWebInbox">;
            concreteSubtypes: ConcreteSubtypes<"StoryStandardContentForWebInbox"> | ConcreteSubtypes<"StoryClientRenderedContentForWebInbox">;
        };
        StoryFeedTopLevelItem: {
            supertypes: never;
            subtypes: "StoryFeedTopLevelItem" | Subtypes<"RenderedInFeedStory"> | Subtypes<"NestedStoryGroup">;
            concreteSubtypes: ConcreteSubtypes<"RenderedInFeedStory"> | ConcreteSubtypes<"NestedStoryGroup">;
        };
        Suggestible: {
            supertypes: never;
            subtypes: "Suggestible" | Subtypes<"Pot">;
            concreteSubtypes: ConcreteSubtypes<"Pot">;
        };
        TargetForComputedMembership: {
            supertypes: never;
            subtypes: "TargetForComputedMembership" | Subtypes<"Pot"> | Subtypes<"Goal"> | Subtypes<"Portfolio">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"Goal"> | ConcreteSubtypes<"Portfolio">;
        };
        TaskDependencyLike: {
            supertypes: never;
            subtypes: "TaskDependencyLike" | Subtypes<"TaskDependency"> | Subtypes<"TaskDependencyRecipe">;
            concreteSubtypes: ConcreteSubtypes<"TaskDependency"> | ConcreteSubtypes<"TaskDependencyRecipe">;
        };
        TaskLike: {
            supertypes: never;
            subtypes: "TaskLike" | Subtypes<"Task"> | Subtypes<"TemplateTaskRecipe">;
            concreteSubtypes: ConcreteSubtypes<"Task"> | ConcreteSubtypes<"TemplateTaskRecipe">;
        };
        TemplateAssignee: {
            supertypes: never;
            subtypes: "TemplateAssignee" | Subtypes<"DomainUser"> | Subtypes<"TemplateRole"> | Subtypes<"DynamicValue"> | Subtypes<"AiTeammate">;
            concreteSubtypes: ConcreteSubtypes<"DomainUser"> | ConcreteSubtypes<"TemplateRole"> | ConcreteSubtypes<"DynamicValue"> | ConcreteSubtypes<"AiTeammate">;
        };
        TemplateTaskConfigurationLike: {
            supertypes: never;
            subtypes: "TemplateTaskConfigurationLike" | Subtypes<"TemplateTaskConfiguration"> | Subtypes<"TemplateTaskConfigurationRecipe">;
            concreteSubtypes: ConcreteSubtypes<"TemplateTaskConfiguration"> | ConcreteSubtypes<"TemplateTaskConfigurationRecipe">;
        };
        TopNavigationTarget: {
            supertypes: never;
            subtypes: "TopNavigationTarget" | Subtypes<"Pot"> | Subtypes<"Portfolio">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"Portfolio">;
        };
        UsageContextObject: {
            supertypes: never;
            subtypes: "UsageContextObject" | Subtypes<"AutomationRecord"> | Subtypes<"AiTeammateExecution"> | Subtypes<"Portfolio"> | Subtypes<"LlmExecutionRecord">;
            concreteSubtypes: ConcreteSubtypes<"AutomationRecord"> | ConcreteSubtypes<"AiTeammateExecution"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"LlmExecutionRecord">;
        };
        CommentableObjects: {
            supertypes: never;
            subtypes: "CommentableObjects" | Subtypes<"Task"> | Subtypes<"Conversation"> | Subtypes<"Goal"> | Subtypes<"RecordItem">;
            concreteSubtypes: ConcreteSubtypes<"Task"> | ConcreteSubtypes<"Conversation"> | ConcreteSubtypes<"Goal"> | ConcreteSubtypes<"RecordItem">;
        };
        CustomizableContainer: {
            supertypes: never;
            subtypes: "CustomizableContainer" | Subtypes<"Pot"> | Subtypes<"Portfolio"> | Subtypes<"Goal"> | Subtypes<"ProjectRecipe">;
            concreteSubtypes: ConcreteSubtypes<"Pot"> | ConcreteSubtypes<"Portfolio"> | ConcreteSubtypes<"Goal"> | ConcreteSubtypes<"ProjectRecipe">;
        };
        ReferenceableOrUnknownObject: {
            supertypes: never;
            subtypes: "ReferenceableOrUnknownObject" | Subtypes<"TReferenceable"> | Subtypes<"UnknownObject">;
            concreteSubtypes: ConcreteSubtypes<"TReferenceable"> | ConcreteSubtypes<"UnknownObject">;
        };
        ComputedFieldValue: {
            supertypes: never;
            subtypes: "ComputedFieldValue" | Subtypes<"ComputedDateValue"> | Subtypes<"ComputedEnumValue"> | Subtypes<"ComputedMultiEnumValue"> | Subtypes<"ComputedNumberValue"> | Subtypes<"ComputedPeopleValue"> | Subtypes<"ComputedReferenceValue"> | Subtypes<"ComputedTextValue">;
            concreteSubtypes: ConcreteSubtypes<"ComputedDateValue"> | ConcreteSubtypes<"ComputedEnumValue"> | ConcreteSubtypes<"ComputedMultiEnumValue"> | ConcreteSubtypes<"ComputedNumberValue"> | ConcreteSubtypes<"ComputedPeopleValue"> | ConcreteSubtypes<"ComputedReferenceValue"> | ConcreteSubtypes<"ComputedTextValue">;
        };
    };
    DbObjectKeys: "StateObject" | "WorldObject" | "DomainShardedWorldObject" | "DomainPropertyShardedWorldObject" | "TAutomationActivityHistoryItemBaseObject" | "TAutomationConfigurationObject" | "AsanaCreatable" | "AbstractAutomationAction" | "TS3Contentable" | "AbstractAutomationActionRecord" | "AbstractAutomationCondition" | "AbstractAutomationTrigger" | "AbstractBroadcastSubscription" | "AbstractCombinationalAutomationTrigger" | "AbstractRecipe" | "TCanHaveCustomFieldSettings" | "CustomFieldCollection" | "PartyLicenseContextObjectGroupable" | "ActionRequestable" | "TPageHeaderable" | "TShareableInheritanceSource" | "THasNotes" | "Shareable" | "TScpResource" | "TAvatarCustomizable" | "TIconCustomizable" | "MultiViewable" | "TFavoriteable" | "TAutomationMembershipTarget" | "AbstractCustomType" | "AbstractDomainQAppSettings" | "AbstractDomainUserNotificationSettingValue" | "AbstractDynamicValue" | "UserShardedWorldObject" | "AbstractEmailVerificationWorkflow" | "AbstractExportRequest" | "GenericExternalUserConnection" | "AbstractExternalUser" | "AbstractFieldSetting" | "AbstractFormField" | "AbstractFormFieldBranch" | "AbstractMembershipRole" | "ShareableMembership" | "AbstractPartyProjectMembership" | "AbstractPortfolioFieldSetting" | "AbstractProjectFieldSetting" | "Dirtyable" | "AbstractProjectFieldSettingRecipe" | "AbstractReportProjectSnapshot" | "AbstractReportTaskSnapshot" | "AbstractRollup" | "AbstractSamlAttributeCondition" | "AbstractSamlAttributeLogicalCondition" | "AbstractSamlAttributeOperatorCondition" | "AbstractSamlAttributeRule" | "AbstractTargetMetric" | "AccountCountDenormalizations" | "AccountPartyLicenseDenormalizations" | "TStoryParent" | "ActionRequest" | "ActionRequester" | "ActionResponse" | "ActionablePaymentTransaction" | "AppCreatable" | "THasCreator" | "THasLegacyCreator" | "TCommentable" | "AsanaStateObject" | "Heartable" | "TReactable" | "Story" | "RenderedInFeedStory" | "AddAttachmentStory" | "NonRenderedInFeedStory" | "AddCollaboratorsToProjectRecommendationStory" | "AddCommentStoryAutomationAction" | "TCustomPropertyAutomationConfigurationObject" | "TTemporaryCustomPropertyAutomationObjectForProto" | "AddCustomPropertyTimerEventAutomationAction" | "AddEmailDomainEmailVerificationWorkflow" | "AddEmailDomainRequestRecord" | "AddEmailVerificationWorkflow" | "AddFollowersAutomationAction" | "AddItemToPortfolioAutomationAction" | "AddMembersToItemAutomationAction" | "AddTaskToPotAutomationAction" | "AddTemplateSubtasksAutomationAction" | "TTemporaryCustomPropertyAutomationObjectForEnumProto" | "AddToCustomPropertyMultiEnumAutomationAction" | "AddToCustomPropertyPeopleAutomationAction" | "AddedFollowerComment" | "AddedFollowerGroupComment" | "AdminConsoleViewSettings" | "AdministrativeGroupSettings" | "SearchQuery" | "PredefinedSearchQuery" | "AdvancedSearchQuery" | "AgentExecutionApprovalRequest" | "AgentExecutionApprovalRequestApprovedStory" | "AgentExecutionApprovalRequestStory" | "AgentExecutionApprovalResponse" | "AiComplianceConstraint" | "AiStudioBuilderAccessReceivedStory" | "AiStudioDomainUserEnablementHack" | "AiStudioLicenseHack" | "AiStudioRateLimitedInboxThread" | "AiStudioTemporaryCreditLimitGrant" | "TShareableMember" | "TAssignee" | "TUserLike" | "TColorCustomizable" | "TAutomationAssignable" | "TBroadcastRecipient" | "TBroadcastLeafRecipient" | "TBroadcastSubscribingRecipient" | "AiTeammateMemoryAssociable" | "AttachmentTargetable" | "TAgentLike" | "TTeamItem" | "TCanHaveCustomFieldValues" | "TAllocationResource" | "TWorkloadGroupOrGroupContainer" | "WorkloadGroupable" | "TCreator" | "TJoinTeamRequester" | "AiTeammate" | "AiTeammateAddedToProjectStory" | "TLlmAgentThread" | "TAiTeammateExecutionTarget" | "TAiTeammatePersistedApprovalScope" | "AiTeammateChatThread" | "TAiTeammateTriggerEvent" | "AiTeammateChatTriggerEvent" | "AiTeammateCustomObjectTypeMembership" | "AiTeammateDomainDashboardMembership" | "TAgentExecutionRecord" | "AiTeammateExecution" | "AiTeammateExecutionBlockedStory" | "AiTeammateMemory" | "AiTeammateMemoryAssociation" | "AiTeammateMemoryCreatedStory" | "AiTeammateNoteMembership" | "AiTeammateNotificationTriggerEvent" | "AiTeammatePersistedApproval" | "AiTeammatePortfolioMembership" | "AiTeammateProjectMembership" | "AiTeammateScheduledTriggerEvent" | "AiTeammateTaskMembership" | "TAiTeammateSaga" | "AiTeammateTaskSaga" | "TTeamItemAssociation" | "AiTeammateTeamMembership" | "AiTeammateTriggerConfigurable" | "AllCombinationalAutomationTrigger" | "AllTasksSearchQuery" | "AllWaitingOnTasksCompletedStory" | "TimelineViewable" | "Allocation" | "Annotation" | "AnyCombinationalAutomationTrigger" | "MasterShardedWorldObject" | "ApiApp" | "ApiAppAuthorization" | "ApiAppAuthorizationAutomationMembership" | "ApiAppUserExternalField" | "ApiAppUserExternalBlob" | "AppActivation" | "AppApprovalRequest" | "AppAutomationActionConfiguration" | "AppAutomationTriggerConfiguration" | "AppCommentUpdateStory" | "AppConnection" | "AppConnectionVertical" | "AppDataSyncConfiguration" | "AppGalleryCategory" | "AppHandledAutomationAction" | "AppHandledAutomationActionDuplicationErrorRecord" | "AppHandledAutomationActionRecord" | "AppHandledAutomationTrigger" | "AppInsightsExportRequest" | "AppInstallation" | "AppMessageStory" | "AppProjectActivation" | "AppSettings" | "AppShare" | "AppUsageMetrics" | "AppliableProcess" | "ApprovalStatusAutomationCondition" | "TaskCompletedComment" | "ApprovalStatusChangeStory" | "ApprovalStatusSetAutomationTrigger" | "TAutomationTriggerBase" | "ApprovalTaskMetadata" | "RemoteJobStatus" | "ApproveAllConnectedAppsRemoteJobStatus" | "AppsSuggestion" | "ArchiveItemAutomationAction" | "ArchivedTrialInfo" | "AsanaAcademyCourseCompletionStory" | "AsanaFormField" | "AsanaStateObjectDeletedComment" | "ThumbnailObject" | "TCuratedContentTarget" | "TAsanaAiAccessGrantable" | "TResource" | "Asset" | "AssetAddedAutomationTrigger" | "AssetDuplicationRecord" | "AssignTaskAutomationAction" | "AssigneeSuggestionForObject" | "AssociatedSandboxDomain" | "AtMentionedStory" | "Attachment" | "AttachmentExportRequest" | "StoryHeartedStory" | "AttachmentHeartedStory" | "AuditLogEvent" | "AuditLogExportRequest" | "UnguessableLink" | "AuthenticatableUnguessableLink" | "Registration" | "Signup" | "AuthenticatedMemberSignup" | "AuthenticatedS3DownloadLink" | "Authentication" | "AutojoinRequestUser" | "AutomatedDomainDeletionState" | "GoalMetric" | "AutomaticGoalMetric" | "AutomationActionRecord" | "AutomationActionStateChangeRecord" | "AutomationConditionsAndBranchingMigrationRecord" | "AutomationContainer" | "AutomationExecutionScope" | "AutomationHttpRequestHeader" | "TGuidanceCompilationTarget" | "TAutomationActionContainer" | "AutomationIfBranch" | "AutomationMembership" | "PartyLicenseAddedByGroupable" | "TAutomationStepHistoryItem" | "AutomationRecord" | "AutomationRelativeDateTriggerable" | "TDynamicValueContainer" | "TTaskCollaborator" | "AutomationStep" | "AutomationStepAutomaticOwnershipTransferStory" | "AutomationStepAutomaticOwnershipTransferStoryParent" | "AutomationStepCreditRateLimitedStory" | "AutomationStepEditedStory" | "AutomationStepRecipe" | "AutomationStepSystemRateLimitedStory" | "AutomationStepVersion" | "AutomationSuggestion" | "AutomationSuggestionUserState" | "AutomationTraceRecord" | "AwardedBadge" | "BacklinkStory" | "Badge" | "BillingAccountBilledProcessConfiguration" | "BillingInfo" | "BillingOfferRedemption" | "BillingPause" | "BillingSnapshot" | "BooleanDomainUserNotificationSettingValue" | "Bot" | "BotAuthorization" | "BotToken" | "BoxAttachment" | "Breadcrumbable" | "BroadcastConfigurableNotificationSettings" | "BroadcastUnconditionalSubscription" | "PushSubscription" | "BrowserPushSubscription" | "BuiltinPortfolioFieldSetting" | "BuiltinProjectFieldSetting" | "BuiltinProjectFieldSettingRecipe" | "BuiltinPropertyRollup" | "BuiltinPropertyRollupPortfolioFieldSetting" | "BulkAddCustomPropertyToProjectsInPortfolioRemoteJobStatus" | "BulkAddFollowersRemoteJobStatus" | "BulkAutomationRecord" | "BulkMultiActionRemoteJobStatus" | "Widget" | "Chart" | "ChartEmbed" | "ChartRecipe" | "TChartEmbeddable" | "ChartSnapshot" | "ChunkEmbedding" | "ChunkyString" | "CleanupNotificationThreadRemoteJobStatus" | "ClearCustomPropertyDateAutomationAction" | "ClearCustomPropertyMultiEnumAutomationAction" | "ClearCustomPropertyNumberAutomationAction" | "ClearCustomPropertyPeopleAutomationAction" | "ClearCustomPropertyTextAutomationAction" | "ClearItemOwnerAutomationAction" | "ClonedObjectRecord" | "CloningMigrationRecord" | "Column" | "ReportablePropertyChangeEvent" | "ColumnChangeEvent" | "ColumnJoinTaskRecipe" | "ColumnMigrationRecord" | "ColumnRecipe" | "ColumnRecipeJoinTaskRecipe" | "ColumnTask" | "ColumnTaskDraft" | "ColumnTaskExistsAutomationCondition" | "ColumnTaskExistsAutomationConditionJoinColumnLike" | "ColumnTaskSetAutomationTrigger" | "CombinationalAutomationCondition" | "RichTextable" | "TextEditable" | "CommentData" | "DeprecatedTextable" | "CommentDraft" | "CommentEnvelope" | "CommentHeartedStory" | "DomainUserPrivateAbstractLink" | "DomainUserAbstractAmpEmailLink" | "CommentOnObjectEmailLink" | "CommentStory" | "CommentStoryAddedAutomationTrigger" | "CompleteItemAutomationAction" | "CompleteObjectEmailLink" | "CompleteTaskAutomationAction" | "CompletedTaskSearchQuery" | "CompletionChangeEvent" | "CompletionHeartedStory" | "ConditionEvaluatedStory" | "TDivisionAllocation" | "ConsumptionAllocation" | "ConsumptionAllocationTrigger" | "ConsumptionAllotment" | "Contact" | "SystemTrashable" | "Recoverable" | "TEmailThreadable" | "Conversation" | "ConversationAddedStory" | "ConversationCreatedStory" | "ConversationDraft" | "ItemHeartedStory" | "ConversationHeartedStory" | "ConvertEnumToReferenceCustomFieldRemoteJobStatus" | "ConvertPortfolioToTemplateRemoteJobStatus" | "ConvertPotComment" | "ConvertProjectToTemplateRemoteJobStatus" | "ConvertTaskToProjectAutomationAction" | "ConvertTaskToProjectRemoteJobStatus" | "ConvertTaskToTemplateRemoteJobStatus" | "ConvertTaskViaProjectTemplateAutomationAction" | "ConvertedRecipeRecord" | "CostCenter" | "CreateStatusReminderAutomationAction" | "CreateTaskAndSyncAutomationAction" | "CreateTaskAndSyncMapping" | "CreateTaskAutomationAction" | "CreatedAsAnnotationStory" | "CueState" | "TCuratedContentEditable" | "CuratedContent" | "CuratedContentSection" | "CustomAnnouncement" | "CustomBranding" | "CustomDomainOnboardingFlow" | "CustomFieldDirectObject" | "CustomPropertyFieldSetting" | "TCustomFieldDirectSetting" | "CustomFieldGoalSetting" | "CustomFieldReferenceAutomationAction" | "CustomFieldReferenceAutomationCondition" | "CustomFieldReferenceAutomationTrigger" | "CustomFieldStatusUpdateDirectSetting" | "TCustomFieldCollectionSetting" | "CustomFieldTypeOrTeamSetting" | "CustomIcon" | "CustomObjectType" | "CustomObjectTypeContainerSetting" | "CustomObjectTypeMembership" | "CustomOnboardingFlowDefaultTeamConfig" | "CustomOnboardingFlowOnboardingProjectConfig" | "CustomOnboardingFlowWelcomeMessage" | "CustomPropertyAbstractFormField" | "CustomPropertyAbstractProto" | "CustomPropertyAbstractValue" | "CustomPropertyAbstractValueChangedStory" | "CustomPropertyDateAutomationCondition" | "CustomPropertyDateChangedAutomationTrigger" | "CustomPropertyDynamicValue" | "CustomPropertyDateDynamicValue" | "CustomPropertyDateProto" | "CustomPropertyDateValue" | "CustomPropertyDateValueChangedStory" | "TCustomPropertyEnumAutomationCondition" | "CustomPropertyEnumAutomationCondition" | "CustomPropertyEnumDynamicValue" | "CustomPropertyEnumFormField" | "CustomPropertyEnumFormFieldBranch" | "TCustomPropertyEnumOptionOrDynamicValue" | "CustomPropertyEnumOption" | "CustomPropertyEnumOptionRecipe" | "CustomPropertyEnumProto" | "TCustomPropertyEnumSetAutomationTrigger" | "CustomPropertyEnumSetAutomationTrigger" | "CustomPropertyEnumValue" | "CustomPropertyEnumValueChangedStory" | "CustomPropertyMultiEnumClearAutomationCondition" | "CustomPropertyMultiEnumClearedAutomationTrigger" | "CustomPropertyMultiEnumDynamicValue" | "CustomPropertyMultiEnumProto" | "CustomPropertyMultiEnumSetAutomationCondition" | "CustomPropertyMultiEnumSetAutomationTrigger" | "CustomPropertyMultiEnumValue" | "CustomPropertyMultiEnumValueChangedStory" | "CustomPropertyNumberChangedAutomationTrigger" | "CustomPropertyNumberDynamicValue" | "CustomPropertyNumberFormField" | "CustomPropertyNumberProto" | "CustomPropertyNumberValue" | "CustomPropertyNumberValueChangedStory" | "CustomPropertyPeopleClearAutomationCondition" | "CustomPropertyPeopleClearedAutomationTrigger" | "CustomPropertyPeopleDynamicValue" | "CustomPropertyPeopleProto" | "CustomPropertyPeopleSetAutomationCondition" | "CustomPropertyPeopleSetAutomationTrigger" | "CustomPropertyPeopleValue" | "CustomPropertyPeopleValueChangedStory" | "CustomPropertyPortfolioSetting" | "CustomPropertyProjectSetting" | "CustomPropertyProjectSettingRecipe" | "CustomPropertyProtoDuplicationRecord" | "CustomPropertyProtoMembership" | "CustomPropertyProtoRecipe" | "CustomPropertyProtoSubmission" | "CustomPropertyRecord" | "CustomPropertyReferenceDynamicValue" | "CustomPropertyReferenceItem" | "CustomPropertyReferenceProto" | "CustomPropertyReferenceValue" | "CustomPropertyReferenceValueChangedStory" | "CustomPropertyRollup" | "CustomPropertyRollupPortfolioFieldSetting" | "CustomPropertyTextChangedAutomationTrigger" | "CustomPropertyTextDynamicValue" | "CustomPropertyTextFormField" | "CustomPropertyTextProto" | "CustomPropertyTextValue" | "CustomPropertyTextValueChangedStory" | "TWorkSchedulable" | "CustomPropertyTimerEvent" | "CustomPropertyTimerEventStory" | "CustomRecordType" | "CustomStatusAutomationCondition" | "CustomStatusSetAutomationTrigger" | "CustomerSuccessManagerRelationship" | "CwmPrototypeCalendarSyncConfig" | "DailySummaryStory" | "Dashboard" | "DashboardDataForProject" | "DashboardDocument" | "DashboardEmbed" | "DashboardItem" | "DashboardSettingsForDomainUser" | "TDataPolicy" | "DataPolicy" | "DataPolicyAdministrativeSettings" | "DataPolicyRelationship" | "DataRetentionPolicyTrashingSettings" | "DedicatedCsmRelationship" | "TDefaultTaskTypeable" | "DefaultTaskTypeRecipe" | "DenormalizedPushSubscription" | "DenormalizedBrowserPushSubscription" | "DenormalizedDesktopPushSubscription" | "DenormalizedMobilePushSubscription" | "DenormalizedMobileAndroidPushSubscription" | "DenormalizedMobileIosPushSubscription" | "DenormalizedVerifiedEmail" | "DesktopPushNotification" | "DesktopPushSubscription" | "DirectSubscriptionBaseObject" | "Discussion" | "DismissalState" | "DistributedJobRecord" | "TAdministrativeScope" | "TSharingDataPolicyAllowListable" | "TAdminConsoleAdminableGroup" | "Division" | "DivisionCountDenormalizations" | "DivisionInsights" | "DivisionInsightsUserOriented" | "DivisionMembersViews" | "DivisionMembership" | "DivisionMembershipRole" | "DivisionRelationship" | "DivisionTeam" | "Document" | "StringPropertyChangedStory" | "DocumentRichTextChangedStory" | "Party" | "Domain" | "DomainActivity" | "DomainAdministrativeSettings" | "DomainChannelSettings" | "DomainCountDenormalizations" | "TNameable" | "TPlanObject" | "DomainDashboard" | "DomainDashboardMembership" | "DomainDashboardOwnerSetStory" | "DomainDashboardShareStory" | "DomainDeletionState" | "DomainEmailSuppression" | "DomainExportRequest" | "DomainExternalUserConfig" | "DomainFlagSetting" | "DomainHipaaAgreement" | "DomainInsights" | "DomainInvite" | "DomainInviteNotAcceptedYetStory" | "DomainMigrationRecord" | "DomainMission" | "DomainMissionStringPropertyChangedStory" | "DomainMissionDescriptionChangedStory" | "DomainMissionTitleChangedStory" | "DomainProjectScore" | "DomainQAppSettings" | "DomainSamlConfig" | "DomainSelfHostedQAppSettings" | "DomainSettingsTreatment" | "DomainState" | "DomainTeamScore" | "TDomainUserOrDynamicValue" | "TAdministrativeSubject" | "TSetupHelperTarget" | "TDataPolicyAudience" | "TLlmCreationRecommendationTarget" | "DomainUser" | "DomainUserAbstractTemplateActivity" | "DomainUserActionsOnObjectAmpEmailLink" | "DomainUserActivity" | "DomainUserAiTeammateMembership" | "DomainUserApiAppAllAiTeammatesAuthorization" | "DomainUserAppSettings" | "DomainUserAsanaCreatedTemplateActivity" | "DomainUserAuthenticationProperties" | "DomainUserAutojoinRequest" | "DomainUserAutojoinResponse" | "DomainUserChangeNotificationCategorySettingLink" | "DomainUserDnsVerification" | "DomainUserDomainDashboardActivity" | "DomainUserDomainWorkloadActivity" | "DomainUserFlagSetting" | "DomainUserFollowItemLink" | "DomainUserFormActivity" | "TAsanaAiAccessToAttachmentsGrantable" | "DomainUserGdriveAppSettings" | "DomainUserGoalActivity" | "DomainUserGoalsViewSettings" | "DomainUserGoalsViews" | "DomainUserGoogleCalendarAppSettings" | "DomainUserHomeWidget" | "DomainUserHomeAiChatWidget" | "DomainUserHomeCommentsMentioningMeWidget" | "DomainUserHomeDraftsWidget" | "DomainUserHomeFormsWidget" | "DomainUserHomeGettingStartedWidget" | "DomainUserHomeGoalsWidget" | "DomainUserHomeHackableWidget" | "DomainUserHomeLearningWidget" | "DomainUserHomeMyTasksWidget" | "DomainUserHomeNotepadWidget" | "DomainUserHomePeopleWidget" | "DomainUserHomePortfoliosWidget" | "DomainUserHomeProjectsWidget" | "DomainUserHomeStatusUpdatesWidget" | "DomainUserHomeTasksAssignedToOthersWidget" | "DomainUserInviteRequest" | "DomainUserInviteRequestShareable" | "DomainUserInviteResponse" | "DomainUserLifecycleProperties" | "DomainUserLocation" | "DomainUserMcpAppSettings" | "DomainUserMsTeamsAppSettings" | "DomainUserNotificationProperties" | "DomainUserNotificationSettings" | "DomainUserObjectDevViewSettings" | "DomainUserPersonalizationProperties" | "DomainUserPhoneNumber" | "DomainUserPortfolioActivity" | "DomainUserPrivateAdvancedSearchQuerySpreadsheetExportLink" | "DomainUserPrivateCalendarLink" | "DomainUserPrivatePortfolioSpreadsheetExportLink" | "DomainUserPrivateProjectSpreadsheetExportLink" | "DomainUserPrivateViewSettings" | "DomainUserPrivilegedAccessPeriod" | "DomainUserPrivilegedAccessProperties" | "DomainUserProductUsageData" | "DomainUserProfileInfo" | "DomainUserProfilePhotoLink" | "DomainUserProjectActivity" | "DomainUserProjectTemplateActivity" | "DomainUserProjectTemplateConfigurationActivity" | "DomainUserReferralInfo" | "DomainUserRelationship" | "DomainUserSecondaryProperties" | "DomainUserSlackIntegrationSettings" | "DomainUserTimeReviewerSetting" | "DomainUserTimeTrackingEntryCategoryActivity" | "DomainUserTimesheetsSettings" | "DomainUserTimesheetsViews" | "DomainUserTrayIoMetadata" | "DomainUserUnfollowItemLink" | "DomainUserWorkflowKitConfigurationActivity" | "WorkloadScopeable" | "DomainWorkload" | "DomainWorkloadMembership" | "DomainWorkloadShareStory" | "DpepTaskRecommendation" | "DraftSmartStatusAutomationAction" | "DropboxAttachment" | "DummyRemoteJobStatus" | "DuplicateAppliableProcessRemoteJobStatus" | "DuplicateMergedFromStory" | "DuplicateMergedIntoStory" | "DuplicateObjectDashboardViewRemoteJobStatus" | "DuplicateObjectRemoteJobStatus" | "DuplicateTemplateObjectRemoteJobStatus" | "DuplicateUnMergedFromStory" | "DuplicateUnMergedIntoStory" | "TWorkflowParameter" | "TReferenceableOrDynamicValue" | "DynamicValue" | "ElsePlaceholderAutomationCondition" | "EmailDomain" | "EmailDomainConfiguration" | "EmailDomainDnsVerification" | "EmailHandle" | "EmailOptOutOfPreclaimLink" | "Embedding" | "EmbeddingRequest" | "EmployeeInsights" | "Endorsement" | "EnrollmentRecord" | "Entitlement" | "EnumValueChangeEvent" | "TBillableAllocation" | "EstimatedTimeAllocation" | "ExportRequest" | "ExportRequestRemoteJobStatus" | "ExternalEmailDomain" | "ExternalOauthToken" | "ExternalVimeoTeam" | "FallReleaseRecommendationStory" | "FeatureGroupAggregateCount" | "FeatureGroupDenormalizedThresholds" | "FeatureOverride" | "FindReplaceRemoteJobStatus" | "FlagSetting" | "FocusPlan" | "FocusPlanTask" | "FollowerAddedAutomationCondition" | "FollowerAddedAutomationTrigger" | "ForEachFlowControlAutomationAction" | "TIntakeSource" | "FormConfiguration" | "FormConfigurationRecipe" | "FormFieldAttachmentQuestion" | "FormFieldDateQuestion" | "FormFieldEmailQuestion" | "FormFieldEnumBranch" | "FormFieldEnumOption" | "FormFieldEnumQuestion" | "FormFieldHeading" | "FormFieldLongTextQuestion" | "FormFieldNameQuestion" | "FormFieldNumberQuestion" | "FormFieldShortTextQuestion" | "FormSubmission" | "FormSubmissionCommunicationStory" | "FormSubmissionIncomingCommunicationStory" | "FormSubmissionOutgoingCommunicationStory" | "FormSubmitter" | "FreezeState" | "FrontierLlmAgent" | "FrontierLlmAgentConnection" | "FrontierLlmAgentMessageDraft" | "FrontierLlmAgentSignal" | "FrontierLlmAgentTool" | "FrontierLlmAgentToolProcess" | "FrontierLlmEpisode" | "FrontierLlmEpisodeStep" | "FrontierLlmKnowledge" | "FrontierLlmKnowledgeSource" | "GdriveAttachment" | "GenericAutomationCondition" | "GenericLlmResult" | "GenericOauth2Token" | "GenericRemoteJobStatus" | "GettingStartedCard" | "GithubAppConnection" | "TVcsLinkable" | "VcsBranch" | "GithubBranch" | "GithubCommentStoryMapping" | "GithubIntegrationSpaceSettings" | "VcsPullRequest" | "GithubPullRequest" | "VcsRepository" | "GithubRepository" | "GithubUser" | "GithubUserProfile" | "GiveAdminAccessToDeactivatedUsersTasksRemoteJobStatus" | "GlobalIndexRecord" | "GlobalTimeTrackingCategory" | "TGoal" | "TReferenceable" | "TBroadcaster" | "TConfigurableBroadcaster" | "Goal" | "GoalDefaultViewerRoleChangedStory" | "GoalStringPropertyChangedStory" | "GoalDescriptionChangedStory" | "GoalDueDateChangedStory" | "GoalRelationship" | "GoalGoalRelationship" | "GoalHeartedStory" | "GoalMemberAddedStory" | "GoalMembership" | "GoalMembershipRecipe" | "GoalMetricChangedStory" | "GoalMetricSnapshot" | "GoalMetricValueChangedStory" | "GoalNameChangedStory" | "GoalOwnerRemovedStory" | "GoalOwnerSetStory" | "GoalPrivacyChangedStory" | "GoalRelationshipStory" | "GoalProgressContributionWeightChangedStory" | "GoalRecipe" | "GoalRelationshipAddedStory" | "GoalRelationshipRemovedStory" | "GoalStatusChangedStory" | "GoalTeamChangedStory" | "GoalTeamViewSetting" | "GoalTemplateConfiguration" | "GoalTimePeriodChangedStory" | "GoalTimingChangedStory" | "GoalTypeChangedStory" | "GoalWidget" | "GoalWorkRelationship" | "GoalsExportRequest" | "GoogleChatSubscription" | "HasAssetAutomationCondition" | "HasCommentStoryAutomationCondition" | "Heart" | "HttpRequestAutomationTrigger" | "HttpRequestAutomationTriggerEndpoint" | "IfElseFlowControlAutomationAction" | "ImportRemoteJobStatus" | "ImportableProjectUnguessableLink" | "Inbox" | "InboxOnboardingAutomationStory" | "InboxOnboardingIntegrationsStory" | "InboxStartStateStory" | "IncomingEmailRecord" | "IncrementalWorkOutput" | "InlineDiscussion" | "InstantiatePortfolioTemplateConfigurationRemoteJobStatus" | "InstantiateProjectTemplateConfigurationRemoteJobStatus" | "InstantiateTemplateTaskRemoteJobStatus" | "IntakeAppProjectMembership" | "IntegrationGoalMetric" | "InviteAcceptedStory" | "IpAddressRange" | "IpAllowlistSettings" | "ItPrototypeAssigneeSlackNotificationAutomationAction" | "ItPrototypeChat" | "ItPrototypeDomainSettings" | "ItPrototypeLastCommentActionAutomationAction" | "ItPrototypeOnTicketStatusChangedAutomationAction" | "ItPrototypeSendTicketCommentToSlackThreadAutomationAction" | "ItPrototypeSlackCreateTicketAutomationAction" | "ItPrototypeSlackEmojiReactionAutomationAction" | "ItPrototypeSlackThreadReplyAutomationAction" | "ItPrototypeTicketProperties" | "ItemAddedToPortfolioAutomationTrigger" | "ItemArchivedAutomationTrigger" | "ItemDueDateChangedAutomationTrigger" | "ItemDueDateSetAutomationCondition" | "TDomainUserComparisonCondition" | "ItemOwnerAutomationCondition" | "ItemOwnerChangedAutomationTrigger" | "ItemRemovedFromPortfolioAutomationTrigger" | "ItemStatusAddedAutomationTrigger" | "ItemStatusAutomationCondition" | "JoinTeamRequest" | "JoinTeamRequestStatusStory" | "KnowledgeEntry" | "KnowledgeSource" | "LicenseControl" | "LicenseRequest" | "LicenseRequestResponse" | "LikeObjectAmpEmailLink" | "LinkPreview" | "ListSnapshot" | "ListSnapshotEntry" | "ListSnapshotProjectEntry" | "ListSnapshotTaskEntry" | "LlmActivityDigest" | "LlmActivityDigestGeneratedStory" | "LlmActivityDigestOptIn" | "LlmAgentAutomationMemory" | "LlmAgentExecution" | "LlmAgentMessage" | "LlmAgentMessageDraft" | "LlmAgentMessageable" | "LlmAgentThread" | "LlmAgentThreadCreatedObject" | "LlmAskQuestion" | "LlmAutomationCondition" | "LlmComposeStatusUpdateExecution" | "LlmCustomPropertiesRecommendation" | "LlmExecutionFeedback" | "LlmExecutionRecord" | "LlmFillInCustomPropertyValuesExecution" | "LlmGoalRecommendation" | "LlmGuidanceAutomationAction" | "LlmGuidanceAutomationActionRecord" | "LlmInboxSummary" | "LlmNeedsYourAttentionRecommendationCache" | "LlmNeedsYourAttentionRecommendationEntry" | "LlmNoteRecommendation" | "LlmProjectCreationRecommendation" | "LlmRefusalStory" | "LlmSubtasksRecommendation" | "LlmSuggestedResponses" | "LlmTeamDescription" | "LlmTestDataExportRequest" | "LlmThought" | "LlmWorkImport" | "LoadObjectAmpEmailLink" | "LoggedOutViewLink" | "LoggedOutProjectViewLink" | "ShareLink" | "ProjectShareLink" | "LoggedOutViewProjectShareLink" | "Login" | "MockMasterScopedWorldObject" | "LunaDbTestStateObject" | "LunaDbTestStateObjectSub" | "MachineLearningDomainSettings" | "MachineLearningProductFeature" | "MakeHttpRequestAutomationAction" | "ManagerPlusPortfolioPromotionStory" | "ManualAutomationTrigger" | "ManualChartBenchmark" | "MarkTaskAsApprovalAutomationAction" | "MentionedCommentReminderStory" | "MergeAccountsEmailVerificationWorkflow" | "MergeAccountsRemoteJobStatus" | "MobilePushSubscription" | "MobileAndroidPushSubscription" | "MobileIosPushSubscription" | "MobileNux" | "MockRdtAutomationTrigger" | "MockSelfScopedWorldObject" | "MockUserScopedWorldObject" | "MoveItemToPortfolioAutomationAction" | "MoveTaskToColumnAutomationAction" | "MoveTaskToPotAutomationAction" | "MsTeamsChannel" | "TAsanaAuthorizedExternalUser" | "MsTeamsUser" | "MultiDbAllObjectsDistributedJobRecord" | "MyTasksColumnMigrationRecord" | "TDiscussionParent" | "Note" | "NoteMembership" | "TShareableInheritance" | "NoteRelationship" | "NoteTitleChangedStory" | "Notification" | "NotificationThread" | "NotificationThreadStar" | "NumericRollup" | "ThirdPartyAuthConfig" | "Oauth2CodeFlowConfig" | "OauthAppAuthorization" | "OauthAppExternalField" | "OauthAppExternalBlob" | "OauthAppExternalId" | "OauthAppSecrets" | "OauthToken" | "ObjectAbstractView" | "ObjectActivityView" | "ObjectArchiveView" | "ObjectBoardView" | "ObjectBookmarksView" | "ObjectBudget" | "ObjectCalendarView" | "ObjectDashboardView" | "ObjectDevView" | "ObjectDuplicationRecord" | "ObjectEmbedView" | "ObjectFilesView" | "ObjectGanttView" | "ObjectGridView" | "ObjectImportRecord" | "ObjectKnowledgeBaseView" | "ObjectMembersView" | "ObjectMessagesView" | "ObjectNoteView" | "ObjectOverviewView" | "ObjectProgressView" | "ReactionAddedStory" | "ObjectReactionAddedStory" | "ObjectTimelineView" | "ObjectTimesheetView" | "ObjectTimesheetsByPeopleView" | "ObjectTreeView" | "ObjectWorkflowView" | "ObjectWorkloadView" | "OneOnOneProjectMembership" | "OnedriveAttachment" | "OooEntry" | "TMetric" | "OpenSearchMetric" | "OrgAssociatedEmailDomain" | "OttoActionVerificationLink" | "OverdueTaskReminderForAssigneeStory" | "OverdueTasksReminderStory" | "PaidSubscription" | "PartitionAnalysisRequest" | "PartitionClassificationRecord" | "PartyLicense" | "PasswordRequirements" | "PaymentMethod" | "PendingAdminRequest" | "PeopleWidgetSavedUser" | "PersistentSourceJoinSharedPublishedObject" | "PersonalCommentReminderStory" | "Placeholder" | "PlaceholderTeamSetting" | "SmartSummarizable" | "WorkloadContainerGroupable" | "TAutomationTarget" | "TPrivateItemCollection" | "TSmartReportable" | "TCustomObjectTypeable" | "TStatusUpdateTemplateSettingContainer" | "TDataPolicyApplicable" | "Portfolio" | "PortfolioAutomationMembership" | "PortfolioDashboard" | "PortfolioExportRequest" | "PortfolioItemAddedToPortfolioStory" | "PortfolioItemRelativeDueDateAutomationTrigger" | "PortfolioItemRelativeStartDateAutomationTrigger" | "PortfolioItemSetting" | "PortfolioMembership" | "PortfolioOwnerRemovedStory" | "PortfolioOwnerSetStory" | "PortfolioPortfolioSetting" | "TPortfolioLike" | "PortfolioRecipe" | "PortfolioShareStory" | "TTemplateConfiguration" | "PortfolioTemplateConfiguration" | "TCustomObjectTypeContainer" | "TImageCustomizable" | "TAllocationWorkObject" | "TBudgetable" | "TLlmAgentThreadCreatable" | "THasResources" | "TSetupHelperContainer" | "Pot" | "PotExportRequest" | "PotIsSubtractive" | "PrecedentTasksCompletedAutomationCondition" | "PrecedentTasksCompletedAutomationTrigger" | "PreviousCommentVersion" | "PreviousConversationVersion" | "TEventOrReference" | "PrimaryEvent" | "PrimaryEventData" | "PrimitiveValue" | "PriorityChangeComment" | "ProductCatalogPlan" | "ProjectAllocation" | "ProjectAutomationMembership" | "ProjectBaselineTime" | "ProjectBrief" | "ProjectBudget" | "ProjectBudgetAlertSetting" | "ProjectBudgetAlertStory" | "ProjectBudgetCreatedStory" | "ProjectBudgetDeletedStory" | "ProjectBudgetUpdatedStory" | "ProjectBurnupData" | "ProjectDashboard" | "ProjectDashboardRecipe" | "ProjectDueDateChangedStory" | "ProjectEmailConfiguration" | "ProjectEmailSubmission" | "ProjectMembership" | "ProjectMembershipRecipe" | "ProjectNestedTask" | "ProjectOwnerRemoveStory" | "ProjectOwnerSetStory" | "ProjectPortfolioSetting" | "ProjectRecipe" | "ProjectRecipePortfolioSetting" | "ProjectRecommendationStory" | "ProjectScore" | "ProjectShareStory" | "ProjectTemplate" | "ProjectTemplateConfiguration" | "ProjectTemplateConfigurationAutomationMembership" | "ProjectTemplateConfigurationMembership" | "ProjectUpdateDraft" | "ProjectUpdateStory" | "PublicDomainInsights" | "PublishWorkflowKitRemoteJobStatus" | "RbacRole" | "RbacRoleAssignment" | "RdtEtaTracker" | "Reaction" | "ReactivateDomainUserRemoteJobStatus" | "RecipeInstantiationRecord" | "RecordItem" | "RecordItemCreatedInDatabaseAutomationTrigger" | "RecordItemNameChangedStory" | "RecurlySubscription" | "RecurringWorkScheduleSegment" | "TTimeSegmentable" | "RecurringWorkSegment" | "ReferencedEvent" | "RelativeCustomPropertyDateValueAutomationTrigger" | "RelativeDueDateAutomationTrigger" | "RelativeStartDateAutomationTrigger" | "RemoveEmailDomainRequestRecord" | "RemoveFollowersAutomationAction" | "RemoveItemFromPortfolioAutomationAction" | "RemoveMembersFromItemAutomationAction" | "RemoveTaskDatesAutomationAction" | "RemoveTaskFromProjectAutomationAction" | "ReportBlock" | "ReportChartBlock" | "ReportProjectSnapshot" | "ReportProjectsBlock" | "ReportSection" | "ReportTaskProjectSnapshotRelationship" | "ReportTaskSnapshot" | "ReportTasksBlock" | "ReportTextBlock" | "ReportingExportRequest" | "ReportingExportRequestRemoteJobStatus" | "RequestAccessRecord" | "RequestAccessRemoteJobStatus" | "RequestShareableAccess" | "RequestShareableAccessResponse" | "RequestShareableAccessResponseStory" | "RequestShareableAccessStory" | "RequestShareableAccessUnguessableLink" | "TCuratedContentParent" | "ResourceHub" | "ResourceHubContent" | "ResourceObjectRate" | "ResourceProjectRate" | "ResourceProjectRateAddedStory" | "ResourceProjectRateDeletedStory" | "ResourceProjectRateStoryParent" | "ResourceProjectRateUpdatedStory" | "RichPreview" | "RoleCountDenormalizations" | "RunCustomScriptAutomationAction" | "RunCustomScriptAutomationActionRecord" | "RunLlmAgentAutomationAction" | "RunLlmAgentAutomationActionRecord" | "S3Attachment" | "SamlAttributeMatchesCondition" | "SamlAttributeOrCondition" | "SamlAutojoinControlRule" | "SamlConfig" | "SamlGroupMappingRule" | "SandboxProperties" | "SaveProjectAsWorkflowKitRemoteJobStatus" | "ScheduledAutomationTrigger" | "ScopedAdministrativeSettings" | "ServiceAccountInfo" | "SetCustomPropertyDateAutomationAction" | "TSetCustomPropertyEnumAutomationAction" | "SetCustomPropertyEnumAutomationAction" | "SetCustomPropertyMultiEnumAutomationAction" | "SetCustomPropertyNumberAutomationAction" | "SetCustomPropertyPeopleAutomationAction" | "SetCustomPropertyTextAutomationAction" | "SetCustomStatusAutomationAction" | "SetDueDateOfObjectEmailLink" | "SetItemOwnerAutomationAction" | "SetTaskDatesAutomationAction" | "SetTaskDescriptionAutomationAction" | "SetTaskTitleAutomationAction" | "SetTaskTypeAutomationAction" | "SetupHelper" | "ShardMigrationRecord" | "ShardedClientInstance" | "ShareLinkUseStory" | "ShareableFormLink" | "ShareableSharedStory" | "SharingDataPolicySettings" | "SingleDomainFeatureRollout" | "SlackBotToken" | "SlackChannel" | "SlackUser" | "SmartReport" | "SmartReportConfiguration" | "SmartReportGeneratedStory" | "SoldToContact" | "StatusReportHeaderItem" | "StatusReportHeaderParentObjectCustomProperty" | "StatusReportHeaderParentObjectDates" | "StatusReportHeaderParentObjectExternalChannels" | "StatusReportHeaderParentObjectName" | "StatusReportHeaderParentObjectOwner" | "StatusReportHeaderParentObjectProgress" | "StatusReportHeaderParentObjectTimePeriod" | "TStatusUpdate" | "StatusUpdateConversation" | "StatusUpdateConversationAddedStory" | "StatusUpdateRecipe" | "StatusUpdateTemplateConfiguration" | "StatusUpdateTemplateConfigurationMembership" | "StatusUpdateTemplateSetting" | "StickerCreatedStory" | "StoryBookmark" | "StoryReactionAddedStory" | "StringDynamicValue" | "StubAdministrativeScope" | "SubscriptionMigration" | "SuggestionMetric" | "TAiTeammateSagaTarget" | "TDomainUserStoryParent" | "TDomainUserTimeReviewerSettingStory" | "TEventParent" | "TFeatureOverridable" | "TLlmExecutionRecordContainer" | "TWorkloadAssociation" | "TargetMetric" | "Task" | "TaskListStory" | "TaskAddedToListComment" | "TaskAddedToPotAutomationTrigger" | "TaskAddedViaFormAutomationTrigger" | "TaskAssignedAutomationCondition" | "TaskAssignedAutomationTrigger" | "TaskAssignedComment" | "TaskAssignedReminderStory" | "TaskDependencyStory" | "TaskBlockingThisAddedStory" | "TaskBlockingThisRemovedStory" | "TaskColumnChangeStory" | "TaskCompletedAutomationCondition" | "TaskCompletedAutomationTrigger" | "TaskCompletionAutomationCondition" | "TaskCompletionAutomationTrigger" | "TaskCreatedEvent" | "TaskCreatedFromAutomationStory" | "TaskCreatedFromConversationStory" | "TaskCreatedFromTemplateStory" | "TaskCreatedViaFormAutomationCondition" | "TaskPropertyChangedStory" | "TaskCustomPropertyChangedStory" | "TaskDateChangedAutomationTrigger" | "TaskDateSetAutomationCondition" | "TaskDependency" | "TaskDependencyRecipe" | "TaskDescriptionChangedAutomationTrigger" | "Undoable" | "TaskDescriptionChangedStory" | "TaskDraft" | "TaskDueDateChangedStory" | "TaskDueTimeApproachingStory" | "TaskDuplicatedFromStory" | "TaskDuplicationRecord" | "TaskHeartedStory" | "TaskInProjectAutomationCondition" | "TaskMembership" | "TaskNameChangedAutomationTrigger" | "TaskNameChangedStory" | "TaskOverdueAssignerReminderStory" | "TaskOverdueStory" | "TaskPrivacyChangedStory" | "TaskPromotedToTodayStory" | "TaskRecipeGroup" | "TaskRecipeGroupAutomationActionAdapter" | "TaskRemovedFromListComment" | "TaskStartDateAutomationCondition" | "TaskStartDateChangedAutomationTrigger" | "TaskStartTimeApproachingStory" | "TaskStartingTodayStory" | "TaskTriggeredAutomationStory" | "TaskTypeAutomationCondition" | "TaskTypeChangedAutomationTrigger" | "TaskTypeChangedStory" | "TaskUnassignedComment" | "TaskUncompletedComment" | "TaskVcsResourceLink" | "TaskWaitingOnThisAddedStory" | "TaskWaitingOnThisRemovedStory" | "TaskWithAttachmentInPotQuery" | "TasksForTeamSearchQuery" | "TaxIds" | "Team" | "TeamAdministrativeSettings" | "TeamAiTeammateMembership" | "TeamConversationsSearchQuery" | "TeamCountDenormalizations" | "TeamCustomPropertyProtoMembership" | "TeamDashboard" | "TeamDataSource" | "TeamDomainDashboardMembership" | "TeamMemberAddedStory" | "TeamMemberAdminshipChangedStory" | "TeamMembership" | "TeamPortfolioMembership" | "TeamProjectMembership" | "TeamProjectMembershipRecipe" | "TeamProjectPin" | "TeamScore" | "TeamShareLink" | "TemplateRole" | "TemplateRoleAssignment" | "TemplateTaskConfiguration" | "TemplateTaskConfigurationRecipe" | "TemplateTaskInstantiationRecord" | "TemplateTaskRecipe" | "TermPersonalizationSetting" | "TextCommit" | "TextPresence" | "ThirdPartyThumbnail" | "TimePeriod" | "TimeReviewerAssignedStory" | "TimeReviewerStoryParent" | "TimeSubmitterAssignedStory" | "TimeSubmitterStoryParent" | "TimeTrackingAbstractStory" | "TimeTrackingActiveTimer" | "TimeTrackingEntry" | "TimeTrackingEntryCreatedStory" | "TimeTrackingEntryDeletedStory" | "TimeTrackingEntryExportRequest" | "TimeTrackingEntryUpdatedStory" | "TimelineRow" | "TimelineRowTask" | "TimesheetApprovalStatus" | "TimesheetApprovalStatusChangedStory" | "TimesheetApprovalStatusRequest" | "TimesheetApprovalStatusRequestStory" | "TimesheetApprovalStatusResponse" | "TimesheetApprovalStatusResponseStory" | "TimesheetDayWorkSetting" | "TimesheetSubmissionPeriod" | "TimesheetSubmissionReminderStory" | "TimesheetSuggestionDismissal" | "ToggleTodayComment" | "TombstoneReportProjectSnapshot" | "TombstoneReportTaskSnapshot" | "ToolProcess" | "Transcript" | "TrashInfo" | "TrashcanSearchQuery" | "TrashedObjectStory" | "TrialInfo" | "TrialJourney" | "UnassignTaskAutomationAction" | "UnboxingInstallationCarouselState" | "UncompleteTaskAutomationAction" | "UnconfirmedTrialAfterTrialUpgradeReminderStory" | "UnconfirmedTrialEndedStory" | "UnconfirmedTrialEndingReminderStory" | "UnconfirmedTrialInTrialVisitWebStory" | "UnconfirmedTrialWelcomeStory" | "UntrashItemsRelatedToPotRemoteJobStatus" | "UntrashProjectTemplateConfigurationsInTeamRemoteJobStatus" | "UntrashProjectsInTeamRemoteJobStatus" | "UntrashedObjectStory" | "UpstreamWorkflowImportRecord" | "UrlAttachment" | "UsageRecord" | "UsageRecordAggregateCount" | "UsageRecordDenormalizedThresholds" | "User" | "UserAccountSetupProperties" | "UserAuthenticationProperties" | "UserEducationProperties" | "UserLifecycleProperties" | "UserLoginDeviceToken" | "UserLoginIp" | "UserPrivateProperties" | "UserSmartStartProperties" | "UserTaskListColumn" | "UserTaskListColumnTask" | "UserTaskListMembership" | "UserTaskListShareStory" | "UserTotpMfaProperties" | "VcsResourceAttachment" | "VcsResourceLinkedStory" | "VcsResourceParticipant" | "VcsResourceParticipantAddedStory" | "VerifiedAddEmailDomainEmail" | "VerifiedEmail" | "VimeoAttachment" | "WaitingOnTaskCompletedStory" | "WaitingOnTaskDueDateChangedStory" | "WaitingOnTaskUncompletedStory" | "Webhook" | "WebhookFilter" | "WorkGraphRelativeDueDateAutomationTrigger" | "WorkflowKitConfiguration" | "WorkflowKitConfigurationMembership" | "WorkflowKitInstallation" | "WorkflowKitPropagationRecord" | "WorkflowSuggestion" | "WorkflowTag" | "WorkloadCapacityAssociation" | "WorkloadCapacityWorkOwnerAssociation" | "WorkloadGroupAssociation" | "WorkloadGroupContainerAssociation";
    ComputedObjectKeys: "AccountSummary" | "ActiveProject" | "AdminInsightsData" | "AgentExecutionApprovalRequestMessage" | "AiTeammateExecutionActivityFeedAction" | "AiTeammateExecutionActivityFeedNotificationTrigger" | "AiTeammateExecutionActivityFeedThought" | "AiTeammateMemberMetrics" | "AiTeammateWidgetApiApp" | "AiUsageDetailsData" | "AiWorkflowsConsumptionDataByDivision" | "AiWorkflowsConsumptionDataPerUser" | "AiWorkflowsConsumptionDataPerWorkflow" | "AncestorGoalsAndPortfolios" | "ApiAppAuthorizationResetCacheAvailabilityInfo" | "App" | "AppApprovalRequestComputed" | "AppAuthModalMetadata" | "AppCapabilities" | "AppFeature" | "AppGalleryCategoryComputed" | "AppIcon" | "AppImage" | "ApproximateRecipientCount" | "AsanaAcademyCourseInfo" | "AsanaDevMonteCarloEstimation" | "AsanaDevMonteCarloEstimations" | "AsanaDevPercentileEntry" | "AsanaDevStageDuration" | "AsanaDevStagePercentileDistribution" | "AssociatedDomainId" | "AutomationActionAppCapability" | "AutomationActivityHistoryItem" | "AutomationAppCapability" | "AutomationStepAiUsageData" | "AutomationTriggerAppCapability" | "AutomationUsageDetailsData" | "AutomationValidationError" | "BillingData" | "BillingOwnerGroup" | "BillingSnapshotOfferRedemption" | "BoardGroupStabilizationInfo" | "BroadcastConfigurableCategoryDescription" | "CalendarDay" | "ChartAggregationErrorWithFallback" | "ChartAggregationErrorWithoutFallback" | "ChartAggregationSuccess" | "CollectedAdministrativeGroups" | "CollectedAdministrativeSettings" | "ColumnTasksForBoardMobileResult" | "ColumnTasksForGridMobileResult" | "ColumnTimeRange" | "ComputedAppCategory" | "ComputedCreator" | "ComputedDateValue" | "ComputedEnumValue" | "ComputedFieldValueBox" | "ComputedGridItem" | "ComputedLandingTarget" | "ComputedMembership" | "ComputedMultiEnumValue" | "ComputedNumberValue" | "ComputedPeopleValue" | "ComputedReferenceValue" | "ComputedShareableInheritance" | "ComputedTextValue" | "ComputedWorkObject" | "ContainerWithManualTriggerAutomationSteps" | "ConversationInaccessibleRecipientsInfo" | "ConvertEnumToReferenceConversionFraction" | "CostCenterData" | "CreateResourceAppCapability" | "CreditCardPaymentMethod" | "CueServerConfig" | "CustomAnnouncementProperties" | "CustomFieldInheritance" | "CustomPasswordRequirements" | "CustomPropertyAbstractProtoUsageMetadata" | "CustomPropertyRollupTypeaheadItem" | "CustomTypeResource" | "CustomTypeStatusOptionResource" | "CustomizedLearningHub" | "CustomizedLearningHubLink" | "CustomizedLearningHubTopic" | "CustomizedLearningHubVideo" | "CustomizedResourceHub" | "DataBoundaryMetadata" | "DataSyncAppCapability" | "DefaultNotificationSettingsDisabledForAnyDomainUser" | "DevelopmentStatus" | "DirectSubscription" | "DismissibleKey" | "DivisionAdminConsoleTeam" | "DivisionAdminInsightsData" | "DivisionCountSummary" | "DomainDeletionStateProperties" | "DomainGoalsComputed" | "DomainTrialInformationForAle" | "DomainUserPremiumInfo" | "EarlyAccessStatus" | "EffectiveAdministrativeSettings" | "EffectiveBroadcastConfigurableSettings" | "EffectiveBroadcastConfigurableSingleSetting" | "EnrollmentRecordVersion" | "ExactRecipientCount" | "ExternalProjectAutomationMembershipInfo" | "FeatureAvailabilityInfo" | "FeatureAvailabilityInfoState" | "FeatureUpsellInfo" | "FeatureUsageState" | "FileProviderUsableStatus" | "FormulaProtoAncestors" | "FormulaProtoDescendants" | "HiddenAdminConsoleAutomationStep" | "HiddenAdminConsolePortfolio" | "HiddenAdminConsoleTeam" | "HiddenAiWorkflowsConsumptionDataPerWorkflow" | "InProductCue" | "InboxThread" | "InboxWidget" | "InboxWidgetFacepileCard" | "LicenseAvailabilityInfo" | "LunaDbTestComputedObject" | "MaintenanceProperties" | "ManualPaymentMethod" | "ManualTriggerAutomationStep" | "MobileInboxResult" | "MobileNavigationLocation" | "MobileNeedsYourAttentionRecommendation" | "MobileUnpackedOtherPot" | "MoreThanNRecipientCount" | "NestedLlmStories" | "NestedStoryGroup" | "NonWorkingWeekDay" | "NotificationSetting" | "NotificationSettingsChannel" | "NotificationSettingsGroup" | "NotificationTemplateListItem" | "NotificationThreadViewedState" | "NumConnectedApps" | "OptimalFeatureBillingAccount" | "PageloadUserData" | "PaginatedComputedObject" | "PartyLicenseData" | "PausedAiTeammateExecutionInfo" | "PaypalPaymentMethod" | "PortfolioProjectStatusTypeCounts" | "PortfolioRecommendations" | "PortfolioUsageDetailsData" | "PotWithManualTriggerAutomationSteps" | "PrivateCustomPropertyAbstractProto" | "PrivateItem" | "PrivateItemRequestAccess" | "PrivateShareableInheritance" | "PrivateTeam" | "ProductCatalogPlanDetails" | "ProductOfferingLicenseSeatCount" | "ProjectRecommendations" | "ProjectRecommendationsResult" | "PropagatedResource" | "ProtoConfiguration" | "PublicThread" | "PublishMetadata" | "PushNotificationChannelSettings" | "RateFeatureUsageInfo" | "RbacPermissionResult" | "ReactionsPerEmoji" | "RelatedItemResult" | "ReleaseComputedObject" | "ResourceSearchAppCapability" | "ResourceWidgetAppCapability" | "RetrialStatus" | "RoleResult" | "S3AttachmentThumbnail" | "SearchRelevanceData" | "SearchResultObject" | "SepaPaymentMethod" | "SidebarMoreTeamsComputedObject" | "SlackChannelProjectNotificationsSettings" | "Sticker" | "StoryClientRenderedContentForWebFeed" | "StoryClientRenderedContentForWebInbox" | "StoryContentInterpolationAsanaObjectLinkValue" | "StoryContentInterpolationAutomationRecordValue" | "StoryContentInterpolationEnumValue" | "StoryContentInterpolationExternalLinkValue" | "StoryContentInterpolationListValue" | "StoryContentInterpolationListValueItem" | "StoryContentInterpolationLlmExecutionRecordValue" | "StoryContentInterpolationMap" | "StoryContentInterpolationTextValue" | "StoryContentInterpolationVariable" | "StoryMiniStoryContentForWebFeed" | "StoryPaginatedRecipientList" | "StoryPaginatedRecipientListParams" | "StoryRecipient" | "StoryStandardContentForWebInbox" | "SubDivision" | "SubDivisionsSearchData" | "SubscribablePlan" | "SubtasksBuiltinFieldAggregation" | "SubtasksCustomPropertyAggregation" | "TaskBuiltinFieldEditAccess" | "TaskCustomFieldEditAccess" | "TaskDependencyGraph" | "TaskPrivateParentId" | "TaskSnapshot" | "ThirdPartyThumbnailData" | "TimeRange" | "TimesheetAvailability" | "TimesheetSuggestionItem" | "TimesheetSuggestionsSummary" | "TimesheetTimeRange" | "UnknownObject" | "UnlicensedSneakPeekInfo" | "UpToNRecipientCount" | "ValuePropMetadata" | "VimeoExpiringUrl" | "VimeoMetadata" | "VimeoUser" | "WeeklyWorkSchedule" | "WorkDaySchedule" | "WorkloadAssignees" | "WorkloadComputedObject" | "WorkloadEffortPoint" | "WorkloadGroupComputedObject" | "WorkloadResourcesTable" | "WorkloadResourcesTableEntry" | "WorkloadSubgroupComputedObject";
    UnionKeys: "AdminConsoleAiWorkflowConsumptionDataPerWorkflow" | "AdminConsoleAutomationStep" | "AdminConsolePortfolio" | "AdminConsoleTeam" | "AdminConsoleAdminableGroup" | "AdministeredObject" | "AppliedProcessRecordUnion" | "AgentLike" | "AiTeammateExecutionActivityFeedEntry" | "AutomationConfigurationObject" | "FrontierLlmAgentProcess" | "FrontierLlmAgentLike" | "FrontierLlmKnowledgeCreator" | "FrontierLlmKnowledgeSourcable" | "KnowledgeEntrySourcable" | "KnowledgeScopable" | "AppActionErrorRecord" | "AppComponentAttachment" | "AppliableProcessContainer" | "AuditLogActor" | "AuditLogResource" | "AutomationContainerUnion" | "AutomationActionContainer" | "AutomationConditionContainer" | "BacklinkStoryMentioningObject" | "BillableGroup" | "BilledProcessConfiguration" | "BillingDataPaymentMethod" | "BroadcastConfigurableRecipient" | "BuiltinProjectFieldSettingLike" | "ChartAggregationResult" | "ChartGroup" | "ColumnLike" | "ColumnLikeOrDynamicValue" | "ColumnLikeTaskLike" | "ColumnOrDynamicValue" | "ColumnTaskLike" | "Creator" | "CurrentActor" | "CustomPropertyEnumOptionProto" | "CustomPropertyFilterableProto" | "CustomPropertyProjectSettingLike" | "DomainUserOrDynamicValue" | "CustomPropertyEnumOptionOrDynamicValue" | "ConversationEmailable" | "Endorsable" | "EntitlementSource" | "ExecutableAutomationContainer" | "Filterable" | "FollowableItem" | "JoinableItem" | "FormConfigurationLike" | "ComputedGridSourceItem" | "GridItem" | "HttpRequestAutomationTriggerEndpointContainer" | "InboxWidgetCard" | "Instantiatable" | "ItemFieldSetting" | "KitInstallationCreationSource" | "KitInstallationTarget" | "KitPublishedObject" | "KitWorkflowItem" | "LlmAgentThreadContext" | "LlmAskQuestionContainer" | "LlmComposeStatusUpdateExecutionContainer" | "LlmCustomPropertiesRecommendationContainer" | "LlmActivityDigestContainer" | "LlmInboxSummaryContainer" | "LlmWorkImportContainer" | "OccLandingTarget" | "PartyForComputedMembership" | "PortfolioItem" | "PotOrDynamicValue" | "PotOrPortfolio" | "ProjectLike" | "ProjectMembershipLike" | "ProjectMembershipLikeContainer" | "RecipientCount" | "ReportablePropertyChangeEventActor" | "ReportablePropertyChangeEventParentObject" | "RightPaneItem" | "RollupContainer" | "StatusUpdateable" | "StoryContentInterpolationValue" | "StoryContentInterpolationListValueItemType" | "StoryContentForWebFeed" | "StoryContentForWebInbox" | "StoryFeedTopLevelItem" | "Suggestible" | "TargetForComputedMembership" | "TaskDependencyLike" | "TaskLike" | "TemplateAssignee" | "TemplateTaskConfigurationLike" | "TopNavigationTarget" | "UsageContextObject" | "CommentableObjects" | "CustomizableContainer" | "ReferenceableOrUnknownObject" | "ComputedFieldValue";
};
export type DbObjectType = ObjectHierarchyModel["DbObjectKeys"];
export type ComputedObjectType = ObjectHierarchyModel["ComputedObjectKeys"];
export type ObjectType = DbObjectType | ComputedObjectType;
export type Type = keyof ObjectHierarchyModel["Types"];
export type Subtypes<T extends Type> = GenericSubtypes<ObjectHierarchyModel, T>;
export type ConcreteSubtypes<T extends Type> = GenericConcreteSubtypes<ObjectHierarchyModel, T>;
export type RegistryName<T extends Type> = GenericRegistryName<ObjectHierarchyModel, T>;
export type ObjectId<ObjType extends Type> = ObjectIdGeneric.T<ObjectHierarchyModel, ObjType>;
