export interface LunaDbClusterConfig {
    compiledAt: () => number | null;
    lastRevision: () => string | null;
    cluster(): string;
    maintenances: () => MaintenanceConfig[] | null;
    dataModel: () => DataModelConfig | null;
    db(): DbClusterConfig;
    experimentConfigOverrides(): ExperimentConfigOverride[];
    experiments(): Record<string, () => number>;
    search(): SearchClusterConfig;
    ddeMaterializedDynamoDBConfig(): DdeMaterializedDynamoDBConfig;
    relatedItemsSearch: () => RelatedItemsSearchConfig | null;
    lunaDbConfig: () => LunaDbConfig | null;
    lunaDbClientConfig(): LunaDbClientConfig;
    healthServiceConfig: () => HealthServiceConfig | null;
    languageModel: () => LanguageModelConfig;
    metrics(): MetricsConfig;
    tracingConfig(): TracingConfig;
    api(): ApiConfig;
    apiWorkspaceEvents(): ApiWorkspaceEventsConfig;
    rolesApi(): RolesApiConfig;
    licensing(): LicensingConfig;
    taskWritePermissionLevelScv(): TaskWritePermissionLevelScvConfig;
    pageload(): PageLoadConfig;
    security(): SecurityConfig;
    bannedUserIdMap(): Record<string, () => boolean>;
    mobile(): MobileConfig;
    notifications(): NotificationsConfig;
    inbox(): InboxConfig;
    publicFeed(): PublicFeedConfig;
    broadcastCapable(): BroadcastCapableConfig;
    integrations(): IntegrationsConfig;
    recommendedIntakeApps(): RecommendedIntakeAppsConfig;
    worldStore(): WorldStoreConfig;
    worldStoreClient(): WorldStoreClientConfig;
    rank(): Record<string, () => boolean>;
    asanaServices(): AsanaServicesControlsConfig;
    revenueService(): RevenueServiceConfig;
    redis(): Luna1RedisConfig;
    queryCaching(): Luna1QueryCaching;
    remoteJobs(): RemoteJobsConfig;
    asanaAcademyCourseCompletionScheduler: () => AsanaAcademyCourseCompletionSchedulerConfig;
    columnsMigration(): ColumnsMigrationConfig;
    attachments: () => AttachmentConfig | null;
    logsProcessor(): LogsProcessorConfig;
    userSharding(): UserShardingConfig;
    platformUi(): PlatformUiConfig;
    enterpriseKeyManagement(): EnterpriseKeyManagementConfig;
    inProductCues(): InProductCuesConfig;
    eventStreamService(): EventStreamDynamoDBConfig;
    csvImporter(): CsvImporterConfig;
    customerInfraSettings(): Record<string, () => DomainInfraSettings>;
    thirdPartyEgress(): ThirdPartyEgressConfig;
    errorLogging(): ErrorLogging;
    orgDomainSwitch(): OrgDomainSwitchConfig;
    ipaasConfiguration(): IpaasConfiguration;
    goals(): GoalsConfig;
    timeline(): TimelineConfig;
    taskDependencies(): TaskDependenciesConfig;
    workload(): WorkloadConfig;
    teamlessProjects(): TeamlessProjectsConfig;
    asanaAcademy(): AsanaAcademyConfig;
    revenue(): RevenueConfig;
    warnNonDivisionBillableGroupFraction(): number;
    informTeamPartyInLicensingAPIFraction(): number;
    chartAggregationResultScv(): ChartAggregationResultScvConfig;
    exports(): ExportsConfig;
    commercialToGovMigration(): CommercialToGovMigrationConfig;
    ipAllowlistConfig(): IpAllowlistConfig;
    userContentIngress(): UserContentIngress;
    reportingExportApi(): ReportingExportApiConfig;
    supportLinkConfiguration(): SupportLinkConfig;
    projectConversationsPage(): ProjectConversationsPageConfig;
    stories(): StoriesConfig;
    checkProductLimitSampling(): CheckProductLimitSamplingConfig;
}
interface AsanaAcademyCourseCompletionSchedulerConfig {
    runAsanaAcademySchedulerOnUsersWithActivityInLastNumDays(): number;
}
interface ComponentSpecificTracingConfig {
    useNoopTracer(): boolean;
}
interface ServerPerfEventSamplingConfig {
    samplingRateProbability(): number;
    unsampledUserIdAllowlist(): number[];
    unsampledDomainIdAllowlist(): number[];
}
interface PeriodThrottlerConfig {
    quota(): number;
    period(): number;
    unit(): string;
}
interface ConcurrentBatchPolicyConfig {
    batchSize(): number;
    minBatchSize(): number;
    concurrentBatches(): number;
    maxQueueingDelayMs: () => number | null;
    flushFrequencyMs: () => number | null;
}
interface FirehoseEventLogConfig {
    firehoseName(): string;
}
interface KinesisEventLogConfig {
    streamName(): string;
}
interface RetryLimiterConfig {
    dryRun(): boolean;
    maxCapacity(): number;
    replenishesPerCapacityUnit(): number;
}
interface SamplingErrorLoggerConfig {
    load(): number;
    shouldAlwaysLogNewExceptions(): boolean;
}
interface CheckProductLimitSamplingConfig {
    defaultSamplingConfig(): Record<number, () => number>;
    productLimitOverrides(): Record<string, () => Record<number, () => number>>;
}
interface EnterpriseKeyManagementConfig {
    disabledDomains(): number[];
}
interface DataModelClientConfig {
    useIdMapUsingTokens(): number;
}
interface EventStreamDynamoDBConfig {
    cursorTableName(): string;
    cursorTableReadBatchSize(): number;
}
interface CsvImporterConfig {
    taskLimit(): number;
}
interface DynamoDBClientConfig {
    connectionTimeout(): number;
    clientExecutionTimeout(): number;
    requestTimeout(): number;
    socketTimeout(): number;
    maxConcurrency(): number;
    maxErrorRetries(): number;
}
interface LunaDb {
    useProfileServiceForDomainsFraction(): number;
}
interface RedisInvalidationService {
    skipRemoteInvalidationsMap(): Record<string, () => string[]>;
    propagationEnabledFraction(): number;
}
interface TracingConfig extends ComponentSpecificTracingConfig {
    tracingRatio(): number;
    useNoopTracer(): boolean;
}
interface IdAllocationService {
    extraIdsToCache(): number;
    loadFraction(): number;
}
interface DataModelServiceConfig {
    idMapUpdateBatchSize(): number;
    totalConcurrencyLimit(): number;
}
interface DbConfig {
    dbConnectionSettings(): DbConnectionSettings;
    dbThrottlerConfig(): DbThrottlerConfig;
}
interface OMSDynamoDBClientConfig extends DynamoDBClientConfig {
    connectionTimeout(): number;
    clientExecutionTimeout(): number;
    requestTimeout(): number;
    socketTimeout(): number;
    maxConcurrency(): number;
    maxErrorRetries(): number;
}
interface KVStoreDynamoDBClientConfig {
    tableName(): string;
    connectionTimeout(): number;
    clientExecutionTimeout(): number;
    requestTimeout(): number;
    socketTimeout(): number;
    maxConcurrency(): number;
    maxErrorRetries(): number;
}
interface KVStoreServiceConfig {
    maxConnectionAgeMinutes: () => number | null;
    dynamoDB: () => KVStoreDynamoDBClientConfig | null;
}
interface ObjectMetadataStoreServiceConfig {
    initialHealthCheckNumRequestsToMakePerDynamoDbTable(): number;
    dynamoDBReadBatchSize(): number;
    dynamoDBWriteBatchSize(): number;
    dynamoDBOkvstoreObjectTableName(): string;
    dynamoDBShardsTableName(): string;
    maxConnectionAgeMinutes: () => number | null;
    dynamoDBClientConfig(): OMSDynamoDBClientConfig;
    objectInfoRequestSizeLimit(): number;
    createObjectInfoRequestSizeLimit(): number;
    validateCreateImmutableShardOrObjectRequests(): boolean;
    validateDeleteImmutableShardOrObjectRequests(): boolean;
}
interface ProfileStoreServiceConfig {
    eventLogConfig: () => FirehoseEventLogConfig | null;
    maxConnectionAgeMinutes: () => number | null;
    eventLogSampleFraction(): number;
    shardIdToClusterCacheSize(): number;
    shardIdToClusterCacheSkipShardIds(): number[];
    tracingConfig(): TracingConfig;
}
interface CoreServicesServerConfig {
    tracing(): TracingConfig;
    dataModelClientConfig(): DataModelClientConfig;
}
interface ProfileStoreServerConfig {
    tracing(): TracingConfig;
}
interface ObjectMetadataStoreServerConfig {
    tracing(): TracingConfig;
}
interface KvStoreServerConfig {
    tracing(): TracingConfig;
}
interface RedisInvalidationServerConfig {
    tracing(): TracingConfig;
}
interface SandboxServerConfig {
    tracing(): TracingConfig;
}
interface ServerConfigs {
    coreServicesServer(): CoreServicesServerConfig;
    profileStoreServer(): ProfileStoreServerConfig;
    objectMetadataStoreServer(): ObjectMetadataStoreServerConfig;
    kvStoreServer(): KvStoreServerConfig;
    sandboxServer(): SandboxServerConfig;
    redisInvalidation(): RedisInvalidationServerConfig;
}
interface AsanaServicesControlsConfig {
    shardToClusterCacheVersion(): number;
    lunaDb(): LunaDb;
    maxConnectionAgeMinutes: () => number | null;
    redisInvalidationService(): RedisInvalidationService;
    idAllocationService(): IdAllocationService;
    dataModelService(): DataModelServiceConfig;
    profileStoreService(): ProfileStoreServiceConfig;
    dbConfig(): DbConfig;
    directIcdsLoadFraction(): number;
    useAsanaServicesForRMS(): boolean;
    useAsanaServicesForPLSDomains(): boolean;
    objectMetadataStoreService(): ObjectMetadataStoreServiceConfig;
    kvStoreService(): KVStoreServiceConfig;
    samplingErrorLogger(): SamplingErrorLoggerConfig;
    retryLimiter(): RetryLimiterConfig;
    defaultRpcDeadlineSeconds(): number;
    omsDbThrottlerConfig(): NewDbThrottlerConfig;
    profilestoreDbThrottlerConfig(): NewDbThrottlerConfig;
    coreServicesDbThrottlerConfig(): NewDbThrottlerConfig;
    dbProbeConfig(): LatencyDbProbeConfig;
    servers(): ServerConfigs;
}
interface ShardConfig {
    host(): string;
    port(): number;
    db(): number;
}
interface ReadWriteClusters {
    readCluster: () => string | null;
    readClusters: () => string[] | null;
    writeClusters(): string[];
}
interface KubeClientConfig {
    version(): number;
    maxRetries(): number;
    maxJitterMs(): number;
    backoffFactorMs(): number;
    refreshIntervalMs(): number;
    maxRefreshWaitMs(): number;
}
interface Luna1RedisConfig {
    nodes(): Record<string, () => ShardConfig>;
    clusters(): Record<string, () => string[]>;
    memorydbNodes(): Record<string, () => ShardConfig>;
    memorydbClusters(): Record<string, () => string[]>;
    defaultClusters(): ReadWriteClusters;
    specialClusters(): Record<string, () => ReadWriteClusters>;
    specialNamespaceClusters(): Record<string, () => ReadWriteClusters>;
    version(): number;
    kubeEndpointClients(): string[];
    kubeClient(): KubeClientConfig;
}
interface Luna1QueryCaching {
    maxMessagesPerTopic(): number;
    bypassReadQueryCachingOnCluster(): boolean;
    bypassReadQueryRvalueCachingOnClusterFractionShards(): number;
    bypassReadQueryCachingOnClusterFractionShards(): number;
    bypassReadQueryCachingForShardIds(): number[];
    bypassReadQueryRvalueCachingForShardIds(): number[];
}
interface PubSubClusterConfig {
    maxBatchDelayMs(): number;
    v2Connectionstring: () => string | null;
    emitLagEventsEveryMs(): number;
    pubSubLagLogConfig: () => FirehoseEventLogConfig | null;
    dangerousPubSubInvalidationConfig(): DangerousPubSubInvalidationConfig;
    maxOutstandingSetSize(): number;
    invalidationQueueRetryDelayMs(): number;
    userCacheSize(): number;
    overSubscribedTopicThreshold(): number;
    useResponseVersionForSubscriptions(): boolean;
    reconnectRetryConfig(): ExponentialRetryConfig;
    getPositionRetryConfig(): ExponentialRetryConfig;
    fetchInvalidationsRetryConfig(): ExponentialRetryConfig;
    lunaDbInvalidatorDiscoveryHostUsageProbability(): number;
    invalidatorDiscoveryClientConfig(): InvalidatorDiscoveryClientConfig;
}
interface InvalidatorDiscoveryClientConfig {
    connectionstring: () => string | null;
}
interface PubSubInvalidationBatchConfig {
    dispatchAfterSize(): number;
    dispatchAfterTimeMs(): number;
    dispatchAfterOutstanding(): number;
}
interface MaxSubscribedTokenCountShardOverride {
    shardId(): number;
    threshold(): number;
}
interface DangerousPubSubInvalidationConfig {
    maxSubscribedTokenCountThreshold(): number;
    maxSubscribedTokenCountThresholdShardOverrides(): MaxSubscribedTokenCountShardOverride[];
    lowPriorityShards(): number[];
}
interface CommonMetricsConfig {
    registerGcMetrics(): boolean;
    registerGcMaxMetrics(): boolean;
    registerGcLogger(): boolean;
    registerClassLoadingMetrics(): boolean;
    registerJitCompilationMetrics(): boolean;
}
interface MetricsClientConfig {
    updateIntervalMs(): number;
}
interface MetricsConfig {
    client(): MetricsClientConfig;
}
interface DbBackendConfig {
    id(): string;
    host(): string;
    port(): number;
    dbName(): string;
    nonLocal(): boolean;
    maxActiveMysqlConnectionsBeforeThrottleRemoteJobsDbOverride: () => number | null;
    shardTypes(): string[];
    isAurora?(): boolean;
}
interface DbShardsConfig {
    master(): number;
    distributedJobsDefault(): number;
    idAllocator(): number;
    idAllocatorLunaDb: () => number | null;
}
interface SpecialDatabasesConfig {
    crossClusterMigrationHub(): number;
    commToGovMigrationCommInterimHub(): number;
    masterDb(): number;
    masterShardDb(): number;
    expectedMutationsTracker(): number;
    distributedJobsDefault(): number;
    idAllocator(): number;
    idAllocatorLunaDb: () => number | null;
}
interface DbClusterConfig {
    databaseShardIdBaseValueConstant(): number;
    databaseShardIdValueRange(): number;
    dbIdPrefix(): string;
    databases(): Record<string, () => DbBackendConfig>;
    shards(): DbShardsConfig;
    specialDatabases(): SpecialDatabasesConfig;
    modifiedObjectIdsTables(): string[];
    maxActiveMysqlConnectionsBeforeThrottleRemoteJobs(): number;
    ignoreDbConnectionLimitRemoteJobs(): boolean;
    cellDatabases(): string[];
}
interface RedisShard {
    host(): string;
    port(): number;
    database(): number;
}
interface ShardedRedisConfig {
    instances(): RedisShard[];
}
interface SearchLoadBalancerConfig {
    host(): string;
    port(): number;
}
interface SearchTierConfig {
    loadBalancer(): SearchLoadBalancerConfig;
    doubleReadRatio: () => number | null;
    ekmDomainId: () => number | null;
    primary: () => boolean | null;
    shouldSign: () => boolean | null;
    state: () => string;
    noShardRoutingByDomainId: () => boolean | null;
}
interface SearchRoleConfiguration {
    activeTier(): string;
    secondaryTier: () => string | null;
    secondaryTierQueryRatio(): number;
}
interface SearchExperimentsConfig {
    eligibleIdS3Path(): string;
    semanticAdvancedSearchEligibleDomainFile(): string;
    enableExperimentEligibilityCheck(): boolean;
    enableExperimentEligibilityCheckInTreatment(): boolean;
}
interface SearchClusterConfig {
    activeTier(): string;
    secondaryTier: () => string | null;
    secondaryTierQueryRatio(): number;
    tiers(): Record<string, () => SearchTierConfig>;
    specialIndices(): Record<string, Record<string, () => string>>;
    roleConfigurations(): Record<string, () => SearchRoleConfiguration>;
    domainRouting(): Record<string, () => string>;
    allowRegularDoubleReadForDomain(): Record<string, () => boolean>;
    chartAggregationBlocklist(): Record<string, () => number[]>;
    chartAggregationBucketSize(): number;
    chartAggregationPrimaryBucketSize(): number;
    chartAggregationSecondaryBucketSize(): number;
    nestedPortfolioReindexingBlocklist(): number[];
    advancedSearchTokenLimit(): number;
    enforceMaxClauseCountScala(): boolean;
    searchExplainAndLogQueryResponseProbability(): number;
    elasticSearchBoost(): ElasticSearchBoostConfig;
    domainUserPreQuerySize(): number;
    projectPreQuerySize(): number;
    rescoreWindowSizeA(): number;
    rescoreWindowSizeB(): number;
    searchGridRescoreWindowSizeA(): number;
    searchGridRescoreWindowSizeB(): number;
    scalaActiveTierVersion(): string;
    scalaDoubleReadTierVersion(): string;
    scalaDoubleReadTier: () => string | null;
    scalaDoubleReadRatio(): number;
    prodActiveTier(): string;
    prodDoubleReadTier: () => string | null;
    skipDefaultDoubleReadsForPrimaryEkm(): boolean;
    scalaLogInfoSearchResponseRatio(): number;
    scalaLogInfoSearchRequestRatio(): number;
    scalaLogInfoSearchErrorRatio(): number;
    scalaLogSearchQueryLatencyScalyrRatio(): number;
    scalaNewTierRoutingRatio(): number;
    shouldLogSearchRequestToSyncServer(): boolean;
    shouldLogSearchResponseToSyncServer(): boolean;
    domainsTop10(): number[];
    logNullKeysWarning(): boolean;
    embeddingFieldTagToTierMapping(): Record<string, () => string>;
    semanticSearchResultSize(): number;
    semanticSearchOverfetchRatio(): number;
    semanticSearchLocaleBoostFactor(): number;
    unifiedSearchRoutingClusters: () => string[] | null;
    useInheritedAccessPortfolioIndexes(): boolean;
    experiments(): SearchExperimentsConfig;
    removeTrashedObjectOwnerFilterForDomainAdmin(): boolean;
    removeTrashedObjectOwnerFilterForAllUsers(): boolean;
}
interface DdeMaterializedDynamoDBConfig {
    tableName(): string;
    connectionTimeout(): number;
    clientExecutionTimeout(): number;
    requestTimeout(): number;
    socketTimeout(): number;
    maxErrorRetries(): number;
    useDynamoDbFraction(): number;
    bypassDynamoDbForTopics(): readonly string[];
}
interface ElasticSearchBoostConfig {
    tasksAdvancedSearchBoost(): ElasticSearchTasksAdvancedSearchConfig;
    projectsAdvancedSearchBoost(): ElasticSearchProjectsAdvancedSearchConfig;
    conversationsAdvancedSearchBoost(): ElasticSearchConversationsAdvancedSearchConfig;
    portfoliosAdvancedSearchBoost(): ElasticSearchPortfoliosAdvancedSearchConfig;
    goalsAdvancedSearchBoost(): ElasticSearchGoalsAdvancedSearchConfig;
    teamsAdvancedSearchBoost(): ElasticSearchTeamsAdvancedSearchConfig;
    notesAdvancedSearchBoost(): ElasticSearchNotesAdvancedSearchConfig;
    tasksTypeaheadBoost(): ElasticSearchTasksTypeaheadConfig;
    projectsTypeaheadBoost(): ElasticSearchProjectsTypeaheadConfig;
    conversationsTypeaheadBoost(): ElasticSearchConversationsTypeaheadConfig;
    teamsTypeaheadBoost(): ElasticSearchTeamsTypeaheadConfig;
    usersTypeaheadBoost(): ElasticSearchUsersTypeaheadConfig;
    goalsTypeaheadBoost(): ElasticSearchGoalsTypeaheadConfig;
    portfoliosTypeaheadBoost(): ElasticSearchPortfoliosTypeaheadConfig;
    briefsTypeaheadBoost(): ElasticSearchBriefsTypeaheadConfig;
    projectTemplateConfigurationsTypeaheadBoost(): ElasticSearchProjectTemplateConfigurationsTypeaheadConfig;
    customPropertyAbstractProtoTypeaheadBoost(): ElasticSearchCustomPropertyAbstractProtoTypeaheadConfig;
}
interface LastModifiedBoostConfig {
    lastModifiedScale(): number;
    lastModifiedOffset(): number;
    lastModifiedDecay(): number;
}
interface CreationTimeBoostConfig {
    creationTimeScale(): number;
    creationTimeOffset(): number;
    creationTimeDecay(): number;
}
interface ElasticSearchTasksAdvancedSearchConfig extends LastModifiedBoostConfig {
    lastModifiedScale(): number;
    lastModifiedOffset(): number;
    lastModifiedDecay(): number;
    isCreator(): number;
    isAssignee(): number;
    isAssigner(): number;
    isCommenter(): number;
    title(): number;
    description(): number;
    comments(): number;
    customId(): number;
    currentUserIsMember(): number;
    nameLight(): number;
    nameHeavy(): number;
    descriptionLight(): number;
    descriptionHeavy(): number;
    commentsLight(): number;
    commentsHeavy(): number;
}
interface ElasticSearchProjectsAdvancedSearchConfig extends LastModifiedBoostConfig {
    lastModifiedScale(): number;
    lastModifiedOffset(): number;
    lastModifiedDecay(): number;
    title(): number;
    currentUserIsMember(): number;
    nameLight(): number;
    nameHeavy(): number;
}
interface ElasticSearchConversationsAdvancedSearchConfig extends LastModifiedBoostConfig {
    lastModifiedScale(): number;
    lastModifiedOffset(): number;
    lastModifiedDecay(): number;
    title(): number;
    description(): number;
    comments(): number;
    currentUserIsMember(): number;
    nameLight(): number;
    nameHeavy(): number;
}
interface ElasticSearchPortfoliosAdvancedSearchConfig {
    nameLight(): number;
    nameHeavy(): number;
    currentUserIsMember(): number;
}
interface ElasticSearchGoalsAdvancedSearchConfig {
    nameLight(): number;
    nameHeavy(): number;
    currentUserIsMember(): number;
}
interface ElasticSearchTeamsAdvancedSearchConfig {
    nameLight(): number;
    nameHeavy(): number;
    currentUserIsMember(): number;
}
interface ElasticSearchNotesAdvancedSearchConfig {
    lastModifiedScale(): number;
    lastModifiedOffset(): number;
    lastModifiedDecay(): number;
    nameLight(): number;
    nameHeavy(): number;
    text(): number;
    currentUserIsMember(): number;
}
interface ElasticSearchTasksTypeaheadConfig extends LastModifiedBoostConfig {
    lastModifiedScale(): number;
    lastModifiedOffset(): number;
    lastModifiedDecay(): number;
    title(): number;
    isFollower(): number;
    isCreator(): number;
    isAssignee(): number;
    isAssigner(): number;
    isCommenter(): number;
    isBoostedProject(): number;
}
interface ElasticSearchProjectsTypeaheadConfig extends LastModifiedBoostConfig {
    lastModifiedScale(): number;
    lastModifiedOffset(): number;
    lastModifiedDecay(): number;
    title(): number;
    isNotArchived(): number;
    recentProjectActivity(): number;
    isMember(): number;
}
interface FunctionScoreBoostConfig extends LastModifiedBoostConfig, CreationTimeBoostConfig {
}
interface ElasticSearchConversationsTypeaheadConfig extends FunctionScoreBoostConfig {
    lastModifiedScale(): number;
    lastModifiedOffset(): number;
    lastModifiedDecay(): number;
    title(): number;
    isFollower(): number;
    creationTimeScale(): number;
    creationTimeOffset(): number;
    creationTimeDecay(): number;
}
interface ElasticSearchTeamsTypeaheadConfig extends LastModifiedBoostConfig {
    lastModifiedScale(): number;
    lastModifiedOffset(): number;
    lastModifiedDecay(): number;
    isMember(): number;
    isEndorsed(): number;
    hasMoreThanOneMember(): number;
    title(): number;
}
interface ElasticSearchUsersTypeaheadConfig extends LastModifiedBoostConfig {
    lastModifiedScale(): number;
    lastModifiedOffset(): number;
    lastModifiedDecay(): number;
    isInternalUser(): number;
    title(): number;
    firstName(): number;
    isTopContact(): number;
}
interface ElasticSearchGoalsTypeaheadConfig extends FunctionScoreBoostConfig {
    lastModifiedScale(): number;
    lastModifiedOffset(): number;
    lastModifiedDecay(): number;
    title(): number;
    creationTimeScale(): number;
    creationTimeOffset(): number;
    creationTimeDecay(): number;
}
interface ElasticSearchPortfoliosTypeaheadConfig extends FunctionScoreBoostConfig {
    lastModifiedScale(): number;
    lastModifiedOffset(): number;
    lastModifiedDecay(): number;
    creationTimeScale(): number;
    creationTimeOffset(): number;
    creationTimeDecay(): number;
    title(): number;
    isMember(): number;
    recentPortfolioActivity(): number;
    isNotArchived(): number;
}
interface ElasticSearchBriefsTypeaheadConfig extends LastModifiedBoostConfig {
    lastModifiedScale(): number;
    lastModifiedOffset(): number;
    lastModifiedDecay(): number;
    title(): number;
}
interface ElasticSearchProjectTemplateConfigurationsTypeaheadConfig extends LastModifiedBoostConfig {
    lastModifiedScale(): number;
    lastModifiedOffset(): number;
    lastModifiedDecay(): number;
    title(): number;
}
interface ElasticSearchCustomPropertyAbstractProtoTypeaheadConfig extends LastModifiedBoostConfig {
    lastModifiedScale(): number;
    lastModifiedOffset(): number;
    lastModifiedDecay(): number;
    title(): number;
}
interface RelatedItemsSearchSettings {
    globalSettings(): {
        size(): number;
        allowedTypes(): any[];
        minimumShouldMatch(): number;
    };
    strategies(): Record<string, () => any>;
}
interface RelatedItemsSearchConfig {
    defaultSettings: () => RelatedItemsSearchSettings | null;
}
export interface MaintenanceConfig {
    name(): string;
    start: () => number | null;
    end: () => number | null;
    color: () => string | null;
    button: () => MaintenanceButton | null;
    before(): MaintenanceUiConfig;
    during(): MaintenanceUiConfig;
    databaseIds: () => string[] | null;
    domainIds: () => number[] | null;
}
interface MaintenanceButton {
    label(): string;
    url(): string;
}
interface MaintenanceUiConfig {
    headline(): string;
    body(): string[];
}
interface DataModelConfig {
    serverObjectModel: () => {
        path: string;
    } | null;
    projectionBundles(): {
        path: string;
    }[];
    useProtobufPercentage(): number;
    fileSystemProjectionMetadataFilePath: () => string | null;
    s3BucketName: string;
    s3BucketRegion: string;
    s3ObjectModelsPrefix: string;
    s3ProjectionBundlePrefix: string;
    projectionBundleStateCheckerRequestTimeoutS(): number;
}
interface CacheInvalidatorConfig {
    resetCacheInsteadOfBackfilling(): boolean;
    redisInitialConnectionRetries(): number;
    redisRetryConfig(): BackoffRetryConfig;
    redisTimeoutMs(): number;
    useNewCacheInvalidatorDbIds(): string[];
    useNewCacheInvalidatorDefault(): boolean;
}
interface IgnoredDbHost {
    host(): string;
    port(): number;
}
interface InvalidationGeneratorConfig {
    markInvalidationOutstandingAfterMillis(): number;
    markInvalidationOutstandingAfterMillisOverridesByDb(): Record<string, () => number>;
    invalidationCacheClientConfig(): InvalidationCacheClientConfig;
    establishInitialPositionTimeoutS(): number;
}
interface InvalidationCacheClientConfig {
    streamMaxLen(): number;
    updateStreamRetryConfig(): BackoffRetryConfig;
    getFreshnessRetryConfig(): BackoffRetryConfig;
}
interface InvalidationGenerationEventSampling {
    indexInvalidationSummaryEventSampleProbability(): number;
    indexInvalidationSummaryEventNumInvalidationsThreshold(): number;
    binlogSummaryEventSampleProbability(): number;
}
interface InvalidatorConfig {
    dbConnectionSettings(): DbConnectionSettings;
    ignoredDbHosts(): IgnoredDbHost[];
    disconnectMetadataReader(): boolean;
    maxDbMutationsInFlight(): number;
    maxPendingEagerInvalidationRequests(): number;
    maxConsecutiveBinlogEntriesEagerlyTraversed(): number;
    invalidationBatchSettings(): PubSubInvalidationBatchConfig;
    invalidationGenerationBlacklistedTables(): string[];
    indexesToSkip(): string[];
    blacklist(): Record<string, () => string[]>;
    additionalBlacklistForMismatchCheck(): Record<string, () => string[]>;
    propertyBlacklist(): string[];
    shardBlacklist(): number[];
    shardIndexBlacklist(): number[];
    secondaryRefByIndexBlocklist(): Record<string, () => string[]>;
    logInvalidationsForTypes(): number[];
    logInvalidationsForObjects(): number[];
    binlogReaderKeepAlivePingInterval(): number;
    binlogReaderKeepAliveConnectTimeout(): number;
    binlogReaderConnectWaitTimeMs: () => number | null;
    eventLogSampleRatio(): number;
    skipOldUpdates: () => boolean | null;
    maxIdleTimeMs: () => number | null;
    waitBetweenAttemptingStartupMs(): number;
    concurrentInvalidationWork(): number;
    secondaryInvalidationContextsPerIndexLimit(): number;
    indexInvalidationQueriesRowLimit(): number;
    binlogInvalidationsLimit(): number;
    useOnlyShardIndexInvalidations(): boolean;
    binlogDefaultPerIndexInvalidationsLimit(): number;
    binlogOverridePerIndexInvalidationsLimits(): Record<string, () => number>;
    maxCacheSize(): number;
    maxBinlogCacheWeight(): number;
    maxNumBinlogEntriesPopulatedPerTailer(): number;
    shouldCompareBinlogEntryToInvalidationResult(): boolean;
    maxInflightTailers(): number;
    maxPendingTailRequests(): number;
    tryCompletePendingRequestsEveryMs(): number;
    maxDbThrottleRetry(): number;
    dbThrottleBackoffFactor(): number;
    initialDelay(): number;
    maxRequestDelaySec(): number;
    maxTopicVersionCacheOutstandingSetSize(): number;
    cacheInvalidatorConfig(): CacheInvalidatorConfig;
    enableInvalidationFlowControl(): boolean;
    oldBinlogEntryThresholdMs(): number;
    reportHealthyOnAnyProgress(): boolean;
    sendIdleHeartbeats(): boolean;
    restartEndpointsAfterIdleForMs(): number;
    minimumIdleHeartbeatInterval(): number;
    markInvalidationOutstandingAfterMillis(): number;
    markInvalidationOutstandingAfterMillisOverridesByDb(): Record<string, () => number>;
    sqlRoundTripTimeoutS: () => number | null;
    invalidatorCountsByCluster(): Record<string, () => InvalidatorCountsByDatabase>;
    databaseFinderConfig(): DatabaseFinderConfig;
    omsFetcherCacheSize(): number;
    omsBatchConfig(): ConcurrentBatchPolicyConfig;
    totalConcurrencyLimit(): number;
    maxTailRequestRetries(): number;
    trackInvalidationBytesRatio(): number;
    executionContexts(): {
        name: string;
    }[];
    maxConnectionAgeMinutes(): number;
    invalidatorFreshnessConsumerRetryConfig(): ExponentialRetryConfig;
    maxConnectionAgeGraceSeconds(): number;
    invalidationGenerationEventSampling(): InvalidationGenerationEventSampling;
}
interface InvalidatorCountsByDatabase {
    defaultPerDb(): number;
    overridesByDb(): Record<string, () => number>;
}
interface DatabaseFinderConfig {
    preExitSleepTimeMs(): number;
    jitterTimeMs(): number;
}
interface SearchConfig {
    tokenCacheSize(): number;
    index(): string;
    disableTagSearch(): boolean;
}
interface S3Config {
    photosS3BucketName(): string;
}
interface ExponentialRetryConfig {
    max(): number;
    base(): number;
    initialDelayMs(): number;
    maximumDelayMs: () => number | null;
    jitter: () => number | null;
}
interface JiraDataSyncConfig {
    enableDataTypeSupport(): boolean;
    enableDataSyncRule(): boolean;
    maxFieldMappings(): number;
    initialSyncLimit(): number;
    initialSyncDelayBetweenTasksMs(): number;
}
interface JiraDataSyncQueueConfig {
    syncQueueWorkerCount(): number;
    workerLockDurationMs(): number;
    initialSyncDelayMs(): number;
    baseRetrySeconds(): number;
    tooManyRequestsRetrySeconds(): number;
    maxNumRetries(): number;
}
interface JiraIssueImportConfig {
    workerCount(): number;
    maxIssueImportCount(): number;
    increasedIssueImportCount(): number;
    trueRunIntervalDelayMs(): number;
    falseRunIntervalDelayMs(): number;
    workerLockDurationMs(): number;
    baseRetrySeconds(): number;
    tooManyRequestsRetrySeconds(): number;
    maxNumRetries(): number;
}
interface JiraWebhookConfig {
    lockDurationMs(): number;
    maxNumOfSprints(): number;
    maxResultPerPageForBoardSprints(): number;
    maxTotalNumberOfPagesForBoardSprints(): number;
}
interface JiraWebhookEventQueue {
    workerCount(): number;
    trueRunIntervalDelayMs(): number;
    falseRunIntervalDelayMs(): number;
    runJitterMs(): number;
    retryDelayMs(): number;
    maxNumRetries(): number;
    workerLockDurationMs(): number;
}
interface JiraAutomationActionConfig {
    delayMs(): number;
}
interface SlackDataGovConfig {
    readFromApi(): boolean;
    writeToApi(): boolean;
    returnFromApi(): boolean;
}
interface SlackNotificationOverridesConfig {
    readSettingsFromIntDb(): boolean;
}
interface GdrivePollingConfig {
    pollForLeastRecentlyProcessedWebhookFilesToo(): boolean;
    activityCutoffDays(): number;
    numWorkers(): number;
    tier1ThresholdMs: number;
    tier2ThresholdMs: number;
    tier1LockDurationMs: number;
    tier2LockDurationMs: number;
    defaultLockDurationMs(): number;
    maxLockDurationMs(): number;
    initialRetryLockDurationMs(): number;
    roundLockExpirationTimeTo(): number;
    idlePollIntervalMs(): number;
    numRowsToPoll(): number;
    maxRetryAttemptsForActivityTimestamp(): number;
}
interface GdriveWebhooksConfig {
    shouldCreateWebhooks(): boolean;
    webhookLeakIntervalMs(): number;
    webhookOverflowThreshold(): number;
}
interface GdriveConfig {
    polling(): GdrivePollingConfig;
    webhooks(): GdriveWebhooksConfig;
}
interface SlackConfig {
    dataGov(): SlackDataGovConfig;
    notificationsOverrides(): SlackNotificationOverridesConfig;
}
interface NotificationsConfig {
    proxyUri(): string | null;
}
interface JiraConfig {
    dataSync(): JiraDataSyncConfig;
    dataSyncQueue(): JiraDataSyncQueueConfig;
    issueImport(): JiraIssueImportConfig;
    webhook(): JiraWebhookConfig;
    webhookEventQueue(): JiraWebhookEventQueue;
    automationAction(): JiraAutomationActionConfig;
}
interface MsTeamsConfig {
    tenantId(): string;
}
interface GitHubAppConfig {
    kvStoreSchemaName(): string;
}
interface IntegrationsConfig {
    gdrive(): GdriveConfig;
    slack(): SlackConfig;
    jira(): JiraConfig;
    msTeams(): MsTeamsConfig;
    githubApp(): GitHubAppConfig;
}
interface OrgDomainSwitchConfig {
    disableSelfServeOrgDomainSwitch(): boolean;
}
interface IpaasConfiguration {
    shouldOverrideAsanaSandToUseTraySandboxOrg(): boolean;
    shouldOverrideTrayDevOrgToUseProdOauthApp(): boolean;
    bannedDomainIds(): number[];
}
interface MutationRetryConfig {
    serverUnrecoverableError(): ExponentialRetryConfig;
    serverTimedOut(): ExponentialRetryConfig;
    serverOverloaded(): ExponentialRetryConfig;
    serverError(): ExponentialRetryConfig;
    dispatchError(): ExponentialRetryConfig;
}
interface MutationsConfig {
    skipCertificateVerification(): boolean;
    minBatchWaitMs(): number;
    maxBatchSize(): number;
    connectionTimeoutMs(): number;
    requestTimeoutMs(): {
        default: number;
        domain: Record<string, () => number>;
    };
    reflectTimeoutMs(): number;
    retryPolicy(): MutationRetryConfig;
    maxMutationsInflightPerSession(): number;
    mutationEndpointPerfEventSampleRate(): Record<string, () => number>;
}
interface WorldStoreLoaderCachesConfig {
    shardedObjectLoader(): number;
}
interface WorldStoreLoaderTracingConfig extends ComponentSpecificTracingConfig {
    useNoopTracer(): boolean;
}
interface QueryCostMonitoringConfig {
    logConfig: () => KinesisEventLogConfig | null;
    querySamplingProbability(): number;
    pageQueryShouldTagSpan(): boolean;
    threshold(): number;
}
interface ProjectionRouterTracingConfig extends ComponentSpecificTracingConfig {
    useNoopTracer(): boolean;
}
interface InvalidationQueueConfig {
    weightReconnectThreshold(): number;
    weightDisconnectThreshold(): number;
}
interface MaxQueryResultsConfig {
    shards(): number[];
    maxByQuery(): Record<string, () => number>;
}
interface WorldStoreLoaderConfig {
    lettuceRedisSharedResourceIoThreads(): number;
    lettuceRedisSharedResourceComputationThreads(): number;
    testNumConnectionsPerDbHostPercentage(): number;
    overrideNumConnectionsPerDb(): number;
    cacheSizes(): WorldStoreLoaderCachesConfig;
    mustWaitForConnectors(): boolean;
    doubleReadPercentage(): number;
    objectMaxMismatchRetries(): number;
    queryDoubleReadPercentage(): number;
    queryMaxMismatchRetries(): number;
    maxQueryResults(): number;
    maxQueryResultsByShardAndQuery(): MaxQueryResultsConfig;
    dbQueryEventLogConfig: () => FirehoseEventLogConfig | null;
    dbQueryLogSampleRatio(): number;
    worldstoreLoaderEventLogConfig: () => FirehoseEventLogConfig | null;
    worldstoreLoaderLogSampleRatio(): number;
    totalConcurrencyLimit(): number;
    concurrencyLimitPerDatabase(): number;
    latencyInjectionByMethod(): Record<string, () => number>;
    tracingConfig(): WorldStoreLoaderTracingConfig;
    objectLoaderBatchPolicy(): ConcurrentBatchPolicyConfig;
    queryCostMonitoring(): QueryCostMonitoringConfig;
    dataModelClientConfig(): DataModelClientConfig;
    fetchFromOmsOnMismatchProbability(): number;
    serverPerfEventSamplingConfig(): ServerPerfEventSamplingConfig;
}
interface WorldStoreConfig {
    loader(): WorldStoreLoaderConfig;
    invalidationGeneratorConfig(): InvalidationGeneratorConfig;
    invalidatorConfig(): InvalidatorConfig;
    loaderConnectionstring(): string;
    dbConnectionSettings(): DbConnectionSettings;
    heartBeatMonitorDbConnectionSettings(): DbConnectionSettings;
    dbProbeDbConnectionSettings(): DbConnectionSettings;
    dbThrottlerConfig(): DbThrottlerConfig;
    binlogHeartbeatConfig(): BinlogHeartbeatConfig;
    lunaDbInvalidatorRouterUsagePercentage(): number;
    invalidatorRouterConfig(): InvalidatorRouterConfig;
    lunaDbInvalidationQueueConfig(): InvalidationQueueConfig;
    invalidatorConnectionstring(): string;
    topicVersionCacheRedisConfig: () => ShardedRedisConfig | null;
    useTopicVersionCache(): boolean;
    dataCacheRedisConfig: () => ShardedRedisConfig | null;
    topicVersionCacheRedisTimeoutMs(): number;
    dataCacheRedisTimeoutMs(): number;
    useDataCache(): boolean;
    useQueryDataCache(): boolean;
    usePageQueryDataCache(): boolean;
    numTopicVersionCacheShardsPerDb(): number;
    topicVersionCacheConfigurationZookeeperPath(): string;
    maxTopicVersionCacheConfigurationSyncAttempts(): number;
    kubeApiHealthCheckIntervalMs(): number;
    noopInvalidatorRouterConfig(): NoopInvalidatorRouter;
    invalidatorClusterSyncConfig(): InvalidatorClusterSyncConfig;
}
interface InvalidatorClusterSyncConfig {
    useInvalidatorScalingManager(): boolean;
    checkStatusIntervalMs(): number;
}
interface InvalidatorRouterConfig {
    healthCheckDeadlineMs(): number;
    healthCheckMaxConsecutiveFailures(): number;
    healthCheckIntervalMs(): number;
    totalConcurrencyLimit(): number;
}
interface NoopInvalidatorRouter {
    useNoopGetPosition(): boolean;
    useNoopGetInvalidations(): boolean;
    useNoopTail(): boolean;
}
interface BackoffRetryConfig {
    initialRetryDelayMs(): number;
    retryBackoffMultiplier(): number;
    maxRetries(): number;
}
interface WorldStoreClientConfig {
    loaderRetryConfig(): BackoffRetryConfig;
    loaderNumChannels(): number;
    loaderRequestTimeoutMs(): number;
    authority: () => string | null;
}
interface LunaDbAuthCachesConfig {
    loginIdLoader(): number;
    objectLoader(): number;
    shardedObjectLoader(): number;
    pubSub(): number;
}
interface LunaDbSyncCacheSizeConfig {
    queryDataLoader(): number;
    queryDbLoader(): number;
    projectionLoader: () => number | null;
    apiRequestProjectionLoader: () => number | null;
    acEnginePredicateCache: () => number | null;
    isVisibleByAcEnginePredicateCache: () => number | null;
    scvLoader(): number;
    apiRequestScvLoader(): number;
    objectLoader(): number;
    shardedObjectLoader(): number;
    shardDatabaseMap(): number;
    pubSub(): number;
    evaluationEnvironment(): number;
    globalClientProjectionLoader(): number;
    globalServerProjectionLoader(): number;
    globalScvLoader(): number;
    modelCache(): number;
    queryBuffer(): number;
}
interface LunaDbSyncCacheTTLConfig {
    experimentResultsSeconds(): number;
}
interface DiagnosticsConfig {
    profileUsers(): number[];
    profileAllUsers(): boolean;
    verbosePubSubEnabled(): boolean;
    enableClientForcedTracing(): boolean;
}
interface BaseDbProbeConfig {
    probePeriodMs(): number;
    windowSize(): number;
    overloadedStateLow(): DbProbeOverloadConfig;
    overloadedStateHigh(): DbProbeOverloadConfig;
    zkPathPrefix(): string;
}
interface LatencyDbProbeConfig extends BaseDbProbeConfig {
    probePeriodMs(): number;
    probeQuerySize(): number;
    windowSize(): number;
    assumedLatencyOnMissingProbe: () => number | null;
    overloadedStateLow(): DbProbeOverloadConfig;
    overloadedStateHigh(): DbProbeOverloadConfig;
    zkPathPrefix(): string;
}
interface DbProbeOverloadConfig {
    becomesOverloadedWhen(): number;
    stopBeingOverloadedWhen(): number;
}
interface DbThrottlerQuotaConfig {
    quota(): number;
}
interface DbOverloadStateConfig {
    becomesOverloadedWhen(): number;
    stopBeingOverloadedWhen(): number;
    overloadedQuota(): number;
    dbProbeOverloadConfig(): DbProbeOverloadConfig;
    dbThrottlerQuotaConfig(): DbThrottlerQuotaConfig;
}
interface NewDbThrottlerConfig {
    enabled(): boolean;
    overloadedStateLowQuota(): DbThrottlerQuotaConfig;
    overloadedStateHighQuota(): DbThrottlerQuotaConfig;
    maxQueueSize(): number;
    throttler(): PeriodThrottlerConfig;
}
interface DbThrottlerConfig {
    enabled(): boolean;
    logDbProbeResults(): boolean;
    probeQuerySize(): number;
    probePeriodMs(): number;
    windowSize(): number;
    overloadedStateLow(): DbOverloadStateConfig;
    overloadedStateHigh(): DbOverloadStateConfig;
    maxQueueSize(): number;
    throttler(): PeriodThrottlerConfig;
    zkPathPrefix(): string;
    latencyDbProbeConfig(): LatencyDbProbeConfig;
    newDbThrottlerConfig(): NewDbThrottlerConfig;
}
interface BinlogHeartbeatConfig {
    enabled(): boolean;
    heartbeatIntervalSeconds(): number;
}
interface DarkLaunchConfig {
    maxSessions(): number;
    subscriptionThrottler(): PeriodThrottlerConfig;
    maxUnexpectedDisconnects(): number;
    origin(): string;
}
interface ConnectionBlacklistConfig {
    users(): number[];
    sessions(): string[];
    dataModelVersions(): string[];
    all(): boolean;
}
interface CacheWarmerConfig {
    streamName(): string;
    clusterReadinessConfig: () => SyncReadinessConfig | null;
    isSyncPerpetualCacheWarmer(): boolean;
}
interface SyncReadinessConfig {
    replayWindowMs(): number;
    failedSessionsThreshold(): number;
    cacheWarmingDurationMs(): number;
}
interface AuthServerConfig {
    cacheSizes(): LunaDbAuthCachesConfig;
    dbConnectionSettings(): DbConnectionSettings;
    shouldLogAuthFailures(): boolean;
    totalConcurrencyLimit(): number;
    dataModelClientConfig(): DataModelClientConfig;
    subscriptionCacheConfig(): SubscriptionCacheConfig;
}
interface DbProbeConfig {
    dbConnectionSettings(): DbConnectionSettings;
}
interface ProjectionCostMonitoringConfig {
    samplingRateProbability(): number;
    projectionCostAlertThreshold(): number;
}
interface SyncSessionShardIsolationConfig {
    rejectWsConnectionsWithUnknownShard(): boolean;
    logBoundaryViolationsPercentage(): number;
    enforceUseProfileServiceLoadFractionThreshold(): number;
    assertOnCrossUserShardViolationFraction(): number;
}
interface SubscriptionCacheConfig {
    enableSubscriptionsCacheMetricsProbability(): number;
    subscriptionsCacheConcurrency: () => number | null;
}
interface SyncServerSloConfig {
    subscriptionLoadMarkUnusableAfterMs(): number;
    invalidationReloadLagMarkUnusableAfterMs(): number;
    pubsubLagMarkUnusableAfterMs(): number;
}
interface SyncServerStatusMessageConfig {
    isPubsubLaggingReportForUsers(): number[];
    isPubsubLaggingReportForUserProbability(): number;
    isPubsubLagReportAfterMs(): number;
}
interface ScopedMetricLimitsConfig {
    cachedPaginatedQueryLoadsPerProjectionLimit(): number;
}
interface SyncServerConfig {
    attachmentThirdPartyThumbnailDataBlocklistedShardIds(): number[];
    cacheSizes(): LunaDbSyncCacheSizeConfig;
    cacheDurations(): LunaDbSyncCacheTTLConfig;
    reuseInitialPageSubscriptionCache(): boolean;
    mutationsConfig(): MutationsConfig;
    maxConnectionsPerServer(): number;
    mustWaitForInvalidations(): boolean;
    tokensPerSubscriptionDisconnectThreshold(): number;
    tokensPerSubscriptionDisconnectThresholdForDomainProjection(): Record<number, () => Record<string, () => number>>;
    tokensPerSessionDisconnectThresholdForDomain(): Record<number, () => number>;
    tokensPerSessionDisconnectThreshold(): number;
    scopedMetricLimitsConfig(): ScopedMetricLimitsConfig;
    maxIncomingConnectionsPerProcess(): PeriodThrottlerConfig;
    maxIncomingConnectionsPerIpAddress(): PeriodThrottlerConfig;
    idleSessionTimeMs(): number;
    evaluationEnvironmentCacheTtlMinutes(): number;
    searchConfig(): SearchConfig;
    perfEventLogConfig: () => FirehoseEventLogConfig | null;
    logSearchQueries(): boolean;
    logChartScvPerfEvents(): boolean;
    logPortfolioItemSettingsBySortScvPerfEvents(): boolean;
    logPortfolioItemSettingsByFiltersAndSortsScvMetadata(): boolean;
    returnStackTraceToClientOnError(): boolean;
    clientRequestLogKinesis: () => string | null;
    subscriptionLoadCancellationTimeoutS(): number;
    connectionBlacklist: () => ConnectionBlacklistConfig | null;
    newConnectionsReportIntervalMs(): number;
    sessionDurationThreshold(): number;
    annotateClientPerfEventsWithExperimentsPercentage(): number;
    annotateLublarEventsExperimentsPercentage(): number;
    scvs(): ScvConfig;
    typeScriptScvs(): TypeScriptScvConfig;
    syncSessionShardIsolation(): SyncSessionShardIsolationConfig;
    syncableLoader(): SyncableLoaderOverGrpcConfig;
    projectionServiceConcurrencyLimit(): number;
    lazyLoadHealthz(): LazyLoadHealthzConfig;
    kinesisBatchingConfig(): BatchingPublisherConfig;
    authenticatedUserTimeoutMs(): number;
    authenticationRetryConfig(): BackoffRetryConfig;
    projectionTentativeShardLoggingFraction(): number;
    projectionCostMonitoringConfig(): ProjectionCostMonitoringConfig;
    dataModelClientConfig(): DataModelClientConfig;
    subscriptionCacheConfig(): SubscriptionCacheConfig;
    trackCpuTimeForProjectionsProbability(): number;
    slo(): SyncServerSloConfig;
    syncSessionActorEmitsMetricsProbability(): number;
    commonMetrics(): CommonMetricsConfig;
    serverStatusMessages(): SyncServerStatusMessageConfig;
    shouldTrackReconnectsProbability(): number;
}
interface LazyLoadHealthzConfig {
    allowedConcurrency(): number;
    unhealthyAfterMillis(): number;
}
interface BatchingPublisherConfig {
    batchDelayMs(): number;
    maxBatchDelayMs: () => number | null;
    maxMessageCount(): number;
    maxMessageSize(): number;
}
interface ScvConfig {
    lazilyLoadScvPercentage(): number;
    scvNameToPercentage(): Record<string, () => number>;
    logUserModelPiivCrossUserComparisons(): boolean;
    trackAsanaUtilsUsageProbability(): number;
    scvsOptingOutOfPerSubscriptionCaching(): string[];
    trackApiCpuUsageProbability(): number;
}
type MigrationStage = "disabled" | "dark_load" | "full_release";
interface TypeScriptExecutionConfig {
    enableTypeScriptExecution(): boolean;
    migrationStage(): MigrationStage;
    typeScriptExecutionPercentage(): number;
    overrideScvComparisonEventPercentage: () => number | null;
}
interface TypeScriptScvConfig {
    enableTypeScriptExecution(): boolean;
    scvNameToExecutionConfig(): Record<string, () => TypeScriptExecutionConfig>;
    scalaComparisonWhenReturningTypeScriptPercentage(): number;
    asyncScvComparisonSchedulerDeadlineMs(): number;
    defaultTsScvComparisonEventPercentage(): number;
    automationStepValidationErrorsLogSamplePercentage(): number;
    validationErrorsComparisonAllowlist(): string[];
    contextPool(): JavascriptScvContextPoolConfig;
    deprecationWarningRate(): number;
    addMetadataToJsLogEventsRate(): number;
}
type LoadMeasurementStrategyType = "ScvsQueued" | "ScvsAndTasksQueued";
type TaskSchedulerType = "Fifo" | "PrioritizeOldest" | "GammaOneSecondPeakSlowFall" | "GammaQuickRise" | "GammaSlowRise";
type WorkerSelectionStrategyType = "RandomWorker" | "ApproximateLeastLoadedWorker" | "LeastLoadedWorker";
type ContextPoolWatchdogType = "Disabled" | "StuckWorkerKiller";
type ContextPoolSizeType = "10" | "16" | "24" | "32" | "40" | "48" | "56" | "64" | "72" | "80" | "96" | "160" | "192";
export interface ContextPoolWeight<T> {
    name: T;
    weight: number;
}
export interface JavascriptScvContextPoolConfig {
    loadMeasurementStrategy(): ContextPoolWeight<LoadMeasurementStrategyType>[];
    workerSelectionStrategy(): ContextPoolWeight<WorkerSelectionStrategyType>[];
    taskScheduler(): ContextPoolWeight<TaskSchedulerType>[];
    contextPoolSize(): ContextPoolWeight<ContextPoolSizeType>[];
    maxProcessTasksDurationMs(): number | null;
    watchdog(): ContextPoolWeight<ContextPoolWatchdogType>[];
    watchdogCheckIntervalMs(): number | null;
    watchdogStuckThresholdMs(): number | null;
    scvTimeoutMs(): number | null;
}
interface RouterConfig {
    domainFanout(): Record<string, () => number>;
    defaultDomainFanout(): number;
}
interface UptimeConfig {
    perfMsThreshold(): number;
    pubSubLagMsThreshold(): number;
}
interface InvalidationReloadConfig {
    deferForHiddenSessionsForceOutProjectionNames(): string[];
    markSessionHiddenAfterSecs(): number;
}
interface LunaDbConfig {
    cacheWarmer: () => CacheWarmerConfig | null;
    darkLaunch(): DarkLaunchConfig;
    dbConnectionSettings(): DbConnectionSettings;
    diagnostics(): DiagnosticsConfig;
    dbThrottlerConfig(): DbThrottlerConfig;
    pubSub(): PubSubClusterConfig;
    s3Config(): S3Config;
    authServerConfig(): AuthServerConfig;
    syncServerConfig(): SyncServerConfig;
    dbProbe(): DbProbeConfig;
    clientPerfEventLogConfig: () => FirehoseEventLogConfig | null;
    clientPerfEventBeforeAsyncLogConfig: () => KinesisEventLogConfig | null;
    routerTracingConfig(): ProjectionRouterTracingConfig;
    uptimeConfig(): UptimeConfig;
    useSandSecrets(): boolean;
    approvedOriginDomain(): string[];
    syncableCompareInterval(): number;
    mutationsTracking(): boolean;
    apiPerfEventSampleRatio(): number;
    apiDebugPerfEventSampleRatioConfig(): DebugPerfEventSampleRatioConfig;
    apiThrowIfQueryReachedMaxResults(): boolean;
    queryPageSize(): number;
    scvPerfEventProbability(): number;
    scvPerfEventProbabilityForPriorityInbox(): number;
    slowComputeScvWarningDurationS(): number;
    shouldLogMalformedQueryRanks(): boolean;
    idAllocatorExtraIdsToCache(): number;
    invalidationReloadConfig(): InvalidationReloadConfig;
    syncableLoaderClientThreadPoolSizeMultiplier(): number;
    syncableLoaderServer(): SyncableLoaderServerConfig;
    shouldEmitLUBLARDurationMetricToDatadog(): boolean;
    projectionDatabaseAndVersionGrpcHeaderRolloutPercentage(): number;
    loggedOutViewEnabledDomainIds(): number[];
    scvEmitDatadogMetricsProbabilityBetaOnly(): number;
    lazyScvEmitDatadogMetricsProbability(): number;
    lazyScvAddDomainIdTagInDatadogAllowList(): number[];
    addDomainIdTagInDatadogAllowList(): number[];
    projectionEmitDatadogMetricsProbabilityBetaOnly(): number;
    scvContextPoolSize(): number;
    truffleEngineLatencyModeProbability(): number;
    truffleEngineLogInterestingProbability(): number;
    truffleEngineLogFailedProbability(): number;
    truffleEngineEmitTraceCompilationProbability(): number;
    truffleEngineLogUnhandledProbability(): number;
    truffleEngineTraceCompilationProbability(): number;
    useSharedWithOrgAccessControl(): boolean;
    useStricterAccessControlForShareStories(): boolean;
    serverPerfEventSamplingConfig(): ServerPerfEventSamplingConfig;
    skipAccessDeniedInSearchScvCollections(): boolean;
    syncPromises(): SyncPromisesConfig;
}
interface SyncPromisesConfig {
    enabled(): boolean;
}
interface SyncableLoaderOverGrpcConfig {
    slowLoadWarningDurationS(): number;
    loadCancellationDurationS(): number;
    logServerStackTrace(): boolean;
    syloTrafficMgmtConfig(): SyloTrafficMgmtConfig;
}
interface SyloTrafficMgmtConfig {
    primary(): {
        localRatio(): number;
        local(): {
            unaryRatio(): number;
        };
        remote(): {
            unaryRatio(): number;
        };
    };
    mirrored(): {
        mirrorRatio(): number;
        timeoutSeconds(): number;
        routeAction(): {
            localRatio(): number;
            local(): {
                unaryRatio(): number;
            };
            remote(): {
                unaryRatio(): number;
            };
        } | null;
    };
    subscribeRetryConfig(): {
        maxNumRetries(): number;
        initialDelayMillis(): number;
        exponentialDelayBase(): number;
        maxRetryDelaySeconds(): number;
    };
    nonSubscribeRetryConfig(): {
        maxNumRetries(): number;
        initialDelayMillis(): number;
        exponentialDelayBase(): number;
        maxRetryDelaySeconds(): number;
    };
}
interface SyncableLoaderServerConfig {
    grpcMaxMessageSizeInBytes(): number;
    tryReloadingThresholdInBytes(): number;
    largeResponseReportingThresholdInBytes(): number;
    serverStackTraceMaxLines(): number;
}
interface DebugPerfEventSampleRatioConfig {
    actorIdSamplePercentages(): Record<string, () => number>;
}
interface DbConnectionSettings {
    maxAllowedFailures(): number;
    numConnectionsPerDb(): number;
    socketTimeoutMs(): number;
    queryTimeoutS(): number;
    expireConnectionsAfterMs(): number;
    checkIsValidTimeout: () => number | null;
    aliveBypassTimeMs(): number;
    slowQueryLogThresholdMs(): number;
    randomQueryProfilingFraction(): number;
    useEnvoyForRemoteDatabasesPercentage(): number;
    usePreparedStatements(): boolean;
    prepStmtCacheSize(): number;
    prepStmtCacheSqlLimit(): number;
}
interface ApiDarkClientConfig {
    correctnessNumStableTries(): number;
    stabilityLoad(): number;
    doDiff: boolean;
    weightForRoute(): Record<string, () => number>;
}
interface ApiFrameworkUnificationConfig {
    migratingToLunaServer: Record<string, number>;
}
interface ApiThrottleConfig {
    premium(): number;
    free(): number;
}
interface ApiDefaultRateLimitConfig {
    premium(): ApiRateLimits;
    free(): ApiRateLimits;
}
interface ApiRateLimits {
    def(): ApiRateLimit;
    ev: () => ApiRateLimit | null;
    mId: () => ApiRateLimit | null;
    ocr: () => ApiRateLimit | null;
    search: () => ApiRateLimit | null;
    taskCounts: () => ApiRateLimit | null;
    createAppStory: () => ApiRateLimit | null;
}
interface ApiConcurrentRequestLimitConfig {
    allowedReadRequests(): number;
    allowedWriteRequests(): number;
}
interface ApiRateLimit {
    m(): number;
    h(): number;
}
interface ApiRateLimitConfig {
    throttle(): ApiThrottleConfig;
    defaults(): ApiDefaultRateLimitConfig;
    concurrent(): ApiConcurrentRequestLimitConfig;
}
interface BanDetail {
    appId: () => number | null;
    userId: () => number | null;
    domainId: () => number | null;
}
interface ApiPublicConfig {
    bannedIps(): string[];
    scopedBans(): BanDetail[];
}
interface ApiCostLimiterConfig {
    enabledProbability(): number;
    limit(): number;
}
interface ApiChangeConfig {
    name(): string;
    defaultsToActive(): boolean;
    isFlexible(): boolean;
}
interface ApiLastAccessedTimeUpdaterConfig {
    updateIntervalMillis(): number;
    jitterIntervalMillis(): number;
    maxRetries(): number;
    connectionTimeoutMillis(): number;
    readTimeoutMillis(): number;
}
interface ApiSearchConfig {
    perMinuteLimit(): number;
    enabledLoad(): number;
}
interface ApiConcurrentExecutorConfig {
    enabledProbability(): number;
    concurrencyLimit(): number;
}
interface ApiInternalApiMaxRetriesConfig {
    mySqlDeadlock(): number;
    mySqlKeyCollision(): number;
}
interface ApiTracingConfig extends ComponentSpecificTracingConfig {
    tracingRatio(): number;
    useNoopTracer(): boolean;
}
interface MobileApiExceptionAllowListConfig {
    route(): string;
    endTimeMs(): number;
}
interface ApiConfig {
    increasedPatUsageAllowlistMaxLength(): number;
    tokenCountCostLimiter(): ApiCostLimiterConfig;
    darkclient(): ApiDarkClientConfig;
    frameworkUnification(): ApiFrameworkUnificationConfig;
    dbOrderedTeamsEnabledDomains(): string[];
    enabledLoad(): number;
    enabledProxyServiceLoad(): number;
    public(): ApiPublicConfig;
    rateLimits(): ApiRateLimitConfig;
    redisCluster(): ShardedRedisConfig;
    showCustomFieldModelDescription(): boolean;
    useConcurrentRateLimiterProbability(): number;
    useConcurrentRequestsPerPodLimiter(): boolean;
    concurrentRequestsPerPodLimit(): number;
    lunaDbNodeTargetLoad(): number;
    changes(): ApiChangeConfig[];
    search(): ApiSearchConfig;
    lastAccessedTimeUpdater(): ApiLastAccessedTimeUpdaterConfig;
    lastAccessedTimeUpdaterSendsClusterHeader(): boolean;
    projectionExecutorConfig(): ApiConcurrentExecutorConfig;
    validateHtmlResponsesProbability(): number;
    logProfileStoreServiceFailuresProbability(): number;
    loadDomainFlagSettingsForAdHocChecksByProbability(): number;
    internalApiMaxRetries(): ApiInternalApiMaxRetriesConfig;
    tracingConfig(): ApiTracingConfig;
    linkLunaServerTraces(): boolean;
    useUserIsPremiumScvProbability(): number;
    alePerfProcessingFraction(): number;
    checkIntegrationSettings(): number;
    enableAppBlockingInDomains(): string[];
    useRemoteJobToTrashAAAsForDomainUserDeactivation(): boolean;
    mobileRouteFailuresToLogToSentry(): MobileApiExceptionAllowListConfig[];
    appGalleryCategoryIdentifiers(): string[];
    dataModelClientConfig(): DataModelClientConfig;
    exceptionOnMaxQueryLimit(): boolean;
    shouldOrderActiveDomainUsersOnDb(): boolean;
    contextMergingEnabledFraction(): number;
    loadDefaultDomainWithoutLoadingAllDomains(): boolean;
    sasScopeFilterEnabled(): boolean;
    readScopeFromAAAEnabled(): boolean;
    serviceAccountTreatedAsAdmin(): boolean;
    enableGsStaticTraversal(): boolean;
    mcpAttestation(): McpAttestationConfig;
}
interface LicensingConfig {
    usageFrameworkOpensearchComparisonDeltaThreshold(): number;
    usageFrameworkOpensearchComparisonMaxIterations(): number;
    usageFrameworkOpensearchComparisonMaxIterationsSingleTarget(): number;
    usageFrameworkOpensearchComparisonSamplingRate(): number;
    usageFrameworkOpensearchComparisonBoundSizeMs(): number;
}
interface McpKidMappingEntry {
    secretName(): string;
}
interface McpAttestationConfig {
    kidMapping(): Record<string, McpKidMappingEntry>;
    useAttestationForRequestVerification(): boolean;
    clockSkewSeconds(): number;
}
interface ApiWorkspaceEventsConfig {
    databaseIds(): string[];
    domainIds(): number[];
    beta(): {
        domainIds(): number[];
    };
    cursorExpireSeconds(): number;
    distributorMaxEventAgeMs(): number;
    snapshotDomainIds(): number[];
    snapshotBackupDomainIds(): number[];
}
interface RolesApiConfig {
    logRoleEvaluationResult(): number;
}
interface TaskWritePermissionLevelScvConfig {
    optimizationIsEnabled(): boolean;
}
interface SecurityConfig {
    contentSecurityPolicyReportOnly(): boolean;
    contentSecurityPolicy(): boolean;
}
interface ExperimentConfigOverride {
    name(): string;
    weights: () => string | null;
    alwaysShownVariant: () => string | null;
    minCreationTime: () => number | null;
    maxCreationTime: () => number | null;
    minimumReleaseRevision: () => string | null;
}
interface MobileConfig {
    enabledLoad(): number;
    clientBetaBannerDisableList(): number[];
    logUserAgentParseMismatchProbability(): number;
    mobileIosBundleIdentifier(): string;
    mobileOcrUserBlacklist(): number[];
    inboxNotificationDefaultLoadCount(): number;
    inboxPerThreadNotificationLoadCountMax(): number;
    pushNotificationSendingMaxLagMinutes(): number;
    pushNotificationSendingBannedRecipientUsersAndDomainUsers(): number[];
    pushNotificationSendingThrottlePerSecondPerConsumer(): number;
    pushNotificationSendingMaxRecordsToProcessConcurrently(): number;
    pagination(): MobilePaginationConfig;
    pushNotificationSenderSkipDuplicates(): boolean;
    pushNotificationSenderBrowserPushServiceTimeoutMs: () => number | null;
    pushNotificationSendingBrowserEnableRetryOnFailure(): boolean;
    pushNotificationSendingBrowserMaxNumRetries(): number;
    pushNotificationSendingBrowserRespectRetryAfterHeader(): boolean;
    androidSenderKinesisRecordCacheAppConfig(): PushNotificationKinesisRecordCacheAppConfig;
    webSenderKinesisRecordCacheAppConfig(): PushNotificationKinesisRecordCacheAppConfig;
    sendIosUpdateAlertForListsToBoards(): boolean;
    sendAndroidUpdateAlertForListsToBoards(): boolean;
    enableSoftDeprecationAnnouncements(): boolean;
    enableDeprecatedOperatingSystemAnnouncements(): boolean;
    deprecatedVersions(): MobileDeprecatedVersionConfig;
    supportedOsVersions(): MobileSupportedOsVersionConfig;
    reserveGlobalIdsNativeProbability(): number;
    testflightBuildNumberConfig(): TestflightBuildNumberConfig;
    uxrExperimentOverrides(): MobileUxrExperimentOverridesConfig;
    disabledCoachmarkIdentifiers(): string[];
    isAdminControlsBiometricAuthRestrictionDisabled(): boolean;
    isAdminControlsWidgetsRestrictionDisabled(): boolean;
    isAdminControlsAttachmentDownloadsRestrictionDisabled(): boolean;
    isAdminControlsScreenCaptureRestrictionDisabled(): boolean;
    isAdminControlsCopyPasteRestrictionDisabled(): boolean;
    shouldDeprecateOldVersionsForDataAdminControls(): boolean;
    isLimitedLicenseForceLogoutEnabled(): boolean;
    mobileIpFilterEnabled(): boolean;
}
interface PushNotificationKinesisRecordCacheAppConfig {
    redisGetTimeoutMs(): number;
    redisSetTimeoutMs(): number;
}
interface TestflightBuildNumberConfig {
    latestTestflightBuildNumber(): number;
    lastModifiedMs(): number;
}
interface MobileUxrExperimentOverridesConfig {
    users(): number[];
    alwaysEnabledFlags(): string[];
    alwaysDisabledFlags(): string[];
}
export interface MobileVersionFilterRange {
    lowerBound: () => string | null;
    upperBound(): string;
}
export interface StoryCreationTimeFilterRange {
    lowerBound(): number;
    upperBound(): number;
}
export interface SuppressInboxNotificationFilter {
    filterName(): string;
    storyTypes: () => string[] | null;
    threadObjectTypes: () => string[] | null;
    storyCreationTimeRanges: () => StoryCreationTimeFilterRange[] | null;
    clientTypes: () => string[] | null;
    mobileVersions: () => MobileVersionFilterRange[] | null;
}
interface InboxConfig {
    suppressNotifications(): SuppressInboxNotificationFilter[];
    inboxScv(): InboxScvConfig;
    inboxDot(): InboxDotConfig;
    inboxCount(): InboxCountConfig;
    priorityInboxMaxLookAhead(): number;
}
interface InboxScvConfig {
    detailedTraceFraction(): number;
    enableMlModelServiceForPriorityInboxDarkLoadingFraction(): number;
    openSearchConversationResultsCountForProjectFilter(): number;
    openSearchTaskResultsCountForProjectFilter(): number;
}
interface InboxDotConfig {
    maxNotificationsBeforeFiltering(): number;
    numNotificationsToStabilize(): number;
    initialFetchSize(): number;
    roundTripLimit(): number;
}
interface InboxCountConfig {
    maxNotificationsBeforeFiltering(): number;
}
interface PublicFeedConfig {
    defaults(): {
        initialPageSize(): number;
        numStoriesPerThread(): number;
    };
    storyTypeBlocklist(): string[];
    maxNumStoriesCollapsed(): number;
    blockPotDirectActivityQuery(): boolean;
    blockTasksInProjectQuery(): boolean;
    blockTasksOnceInProjectQuery(): boolean;
    blockConversationQuery(): boolean;
}
interface BroadcastCapableConfig {
    countRecipients(): {
        maxRankLoads(): number;
        maxSamples(): number;
    };
}
interface MobileDeprecatedVersionConfig {
    softDeprecatedClientVersionThresholdAndroid(): string;
    softDeprecatedClientVersionThresholdIos(): string;
    hardDeprecatedClientVersionThresholdAndroid(): string;
    hardDeprecatedClientVersionThresholdIos(): string;
    blockedClientVersionsAndroid(): string[];
    blockedClientVersionsIos(): string[];
}
interface MobileSupportedOsVersionConfig {
    minimumSupportedOsVersionAndroid(): string;
    minimumSupportedOsVersionIos(): string;
}
interface MobileExponentialPaginationConfig {
    initialSize(): number;
    base(): number;
    maximumSize(): number;
}
interface MobilePaginationConfig {
    exponential(): MobileExponentialPaginationConfig;
}
interface PageLoadTracingConfig extends ComponentSpecificTracingConfig {
    tracingRatio(): number;
    useNoopTracer(): boolean;
}
interface PageLoadCellConfig {
}
interface PageLoadConfig {
    highLatencyThresholdMs(): number;
    pageloadResponseTimeout: () => number | null;
    clusterLunaDbEndpoints(): Record<string, () => string>;
    clusterWebserverEndpoints(): Record<string, () => string>;
    excludedTrafficGroups(): string[];
    excludedTrafficGroupsPerCluster(): Record<string, () => string[]>;
    deprecateIE11(): boolean;
    tracingConfig(): PageLoadTracingConfig;
    urlStartingDomainFallbackToNewRegex(): boolean;
    shouldCompareNuxRequestDomainId(): boolean;
    kubernetesEndpointByUserId(): number[];
    dataModelClientConfig(): DataModelClientConfig;
    overrideShardReliabilityRatio(): number;
    cellConfig: () => PageLoadCellConfig | null;
    serviceWorkerReleasePollingIntervalMs(): number | null;
    serviceWorkerRegistrationIntervalMs(): number | null;
    releaseRequestShouldNoop(): boolean;
    sourceLocaleFromDomainUser(): boolean;
    maxLocaleRedirectHops(): number;
    maxDomainRedirectHops(): number;
}
interface ColumnsMigrationConfig {
    blacklistedProjectsFromColumnsActions(): number[];
}
interface RemoteJobRateLimit {
    jobName(): string;
    rate(): number;
}
interface RemoteJobsConfig {
    schedulingEnabled(): boolean;
    maxWorkers(): number;
    defaultDistributedJobShardId(): number;
    disabledJobTypes(): string[];
    disabledJobTypesByDb(): Record<string, () => string[]>;
    disabledJobIdsByDb(): Record<string, () => number[]>;
    cleanupFailingJobs(): CleanupFailingJobsConfig;
    selectJobRowLimit(): number;
    schedulerDatabaseQueryDeadline(): number;
    schedulerActiveConnectionsDeadlineMs(): number;
    remoteJobQueueRedisNamespace(): string;
    remoteJobQueueLockRedisNamespace(): string;
    jobsTable(): string;
    redisJobQueuePrefix(): string;
    redisQueueLockPrefix(): string;
    schedulerDbConnectionSettings(): DbConnectionSettings;
    schedulerSleepInTimeMilliSeconds(): number;
    databasesToSkip(): string[];
    schedulerActiveConnectionSleepTimeInMilliSeconds(): number;
    selectJobRowLimitsPerDatabase(): Record<string, () => number>;
    remoteJobQueueLockExpireAfterS(): number;
    schedulerObtainLock(): boolean;
    schedulerExplicitGc(): boolean;
    selectJobRowLimitPerSecond(): number;
    selectJobRowLimitsPerDatabasePerSecond(): Record<string, () => number>;
    remoteJobUserConnectionsUpperLimit(): number;
    remoteJobDatabaseUser(): string;
    remoteJobsTrafficGroup(): string;
    rateLimitJobs(): Record<string, () => RemoteJobRateLimit[]>;
    useCustomPodAutoscaler(): boolean;
    disableCellScheduling(): boolean;
    throttleLimitSteps(): Record<string, number>;
    throttleLimitStepsOverrides(): Record<string, Record<string, number>>;
    scheduleJobsWithPreviousLatestRunTime(): boolean;
}
interface CleanupFailingJobsConfig {
    failureThresholds(): CleanupFailingJobsFailureThresholdsConfig;
}
interface CleanupFailingJobsFailureThresholdsConfig {
    default(): number;
}
interface DbHealthConfig {
    dbConnectionSettings(): DbConnectionSettings;
}
interface HealthServiceConfig {
    dbEndpoint(): DbHealthConfig;
}
interface EmbeddingsConfig {
    denseEmbeddingCohereSagemakerEndpointNames(): string[];
}
interface OnlineEvaluatorConfig {
    samplingRate?: () => {
        sand?: () => number;
        beta?: () => number;
        prod?: () => number;
    };
    isProductionApproved?: () => boolean;
}
interface ReadToolConfig {
    maxReferencesPerCf(): number;
    maxEnrichedRefsPerTrigger(): number;
}
interface LanguageModelConfig {
    embeddings(): EmbeddingsConfig;
    attachmentTranslationFileSizeLimitMB(): number;
    onlineEvaluators?: () => Record<string, () => OnlineEvaluatorConfig>;
    readTool(): ReadToolConfig;
}
interface LunaDbClientConfig {
    projectionRouterConfig(): RouterConfig;
}
interface UserShardingConfig {
    userDefaultShard(): number;
}
interface AttachmentConfig {
    s3RegionForBucket: Record<string, () => string>;
    isAntivirusScanForceEnabled(): boolean;
}
interface BufferConfig {
    maxBufferSizeMiB(): number;
    maxRecordsPerKey(): number;
    millisUntilFlush(): number;
}
interface BufferConfigOverride {
    streamName(): string;
    bufferConfig(): BufferConfig;
}
interface LogMatcher {
    tag(): string;
    expressions: () => string[] | null;
}
interface TagToTeamMapping {
    tag(): string;
    teamName(): string;
}
interface ForwarderSettings {
    bufferConfig(): BufferConfig;
    blockLogs(): LogMatcher[];
    tagToTeamConfig(): TagToTeamMapping[];
    maxHttpRetriesOverride: () => number | null;
    maxBackoffSecondsOverride: () => number | null;
}
interface SourceIdentifierS3DestinationOverride {
    sourceIdentifier(): string;
    bucketName: () => string | null;
    region: () => string | null;
    s3Prefix: () => string | null;
}
interface S3DeliveryConfig {
    bucketNameOverride: () => string | null;
    shouldCompress(): boolean;
    sourceIdentifierDestinationOverrides(): SourceIdentifierS3DestinationOverride[];
}
interface DeliveryConfig {
    s3DeliveryConfig: S3DeliveryConfig;
}
interface TracingConfig extends ComponentSpecificTracingConfig {
    useNoopTracer(): boolean;
}
interface LoggingConfig {
    reportLatencyMetricsSamplingRatio(): number;
    logLatenciesSamplingRatio(): number;
}
interface AleAppConfig {
    shouldEnrichLogs(): boolean;
    useMessageCategoryFormat(): boolean;
    readKinesisIntervalMillis: () => number | null;
    kinesisBackPressureSleepTime: () => number | null;
}
interface GenericAleAppConfig extends AleAppConfig {
    shouldEnrichLogs(): boolean;
    useMessageCategoryFormat(): boolean;
    readKinesisIntervalMillis: () => number | null;
    kinesisBackPressureSleepTime: () => number | null;
    percentageFractionSendToAleCellappStreams: () => number | null;
    regionalEnricherCount: () => number | null;
}
interface LunaDbClientPerfEventAppConfig extends AleAppConfig {
    shouldEnrichLogs(): boolean;
    useMessageCategoryFormat(): boolean;
    readKinesisIntervalMillis: () => number | null;
    kinesisBackPressureSleepTime: () => number | null;
    percentageFractionSendToAleCellappStreams: () => number | null;
}
interface ApiPerfLogsAppConfig extends AleAppConfig {
    shouldEnrichLogs(): boolean;
    useMessageCategoryFormat(): boolean;
    readKinesisIntervalMillis: () => number | null;
    kinesisBackPressureSleepTime: () => number | null;
    percentageFractionSendToAleCellappStreams: () => number | null;
}
interface ReplLogsAppConfig extends AleAppConfig {
    shouldEnrichLogs(): boolean;
    useMessageCategoryFormat(): boolean;
    kinesisBackPressureSleepTime: () => number | null;
    regionalEnricherCount: () => number | null;
}
interface JSConsoleLogsAppConfig extends AleAppConfig {
    shouldEnrichLogs(): boolean;
    useMessageCategoryFormat(): boolean;
    kinesisBackPressureSleepTime: () => number | null;
    regionalEnricherCount: () => number | null;
}
interface UOShellLogsAppConfig extends AleAppConfig {
    shouldEnrichLogs(): boolean;
    useMessageCategoryFormat(): boolean;
    kinesisBackPressureSleepTime: () => number | null;
    regionalEnricherCount: () => number | null;
}
interface OttoLogsAppConfig extends AleAppConfig {
    shouldEnrichLogs(): boolean;
    useMessageCategoryFormat(): boolean;
    kinesisBackPressureSleepTime: () => number | null;
    regionalEnricherCount: () => number | null;
}
interface AleAppsConfig {
    lunadbClientPerfLogs(): LunaDbClientPerfEventAppConfig;
    eventLarge(): GenericAleAppConfig;
    mobileClientPerfLogs(): GenericAleAppConfig;
    replLogs(): ReplLogsAppConfig;
    jsConsoleLogs(): JSConsoleLogsAppConfig;
    uoShellLogs(): UOShellLogsAppConfig;
    ottoLogs(): OttoLogsAppConfig;
    apiPerfLogs(): ApiPerfLogsAppConfig;
}
interface AleConfig {
    maxNumRecordsBufferedForCheckpoint(): number;
    maxProcessingRecordsLeftToCheckpoint(): number;
    userEventSuppressionCacheMaxEntries(): number;
    userEventSuppressionCacheExpireAfterWriteMillis(): number;
    shouldEnrichLogs(): boolean;
    apps(): AleAppsConfig;
    computers(): AleComputersConfig;
    readKinesisIntervalMillis: () => number | null;
    dataModelClientConfig(): DataModelClientConfig;
    domainTrialFieldsEnabledRatio(): number;
    logAleDelayInEventRatio(): number;
}
interface AleComputersConfig {
    domainUserContextFieldComputer(): AleComputerConfig;
    eventLargeDomainContextFieldComputer(): AleComputerConfig;
    eventLargeUserContextFieldComputer(): AleComputerConfig;
    mobileClientPerfLogsDomainContextFieldComputer(): AleComputerConfig;
    mobileClientPerfLogsUserContextFieldComputer(): AleComputerConfig;
    uWCAuditLogsObjectContextFieldComputer(): AleComputerConfig;
    lunadbClientPerfLogsExperimentsComputer(): AleComputerConfig;
    apiPerfLogsDomainContextFieldComputer(): AleComputerConfig;
    apiPerfLogsDomainUserContextFieldComputer(): AleComputerConfig;
}
interface AleComputerConfig {
    cacheMaxEntries(): number;
    cacheExpireAfterWriteMillis(): number;
    fieldsForComparisonIfAlreadyComputed(): string[];
    mismatchedFieldsWithAlreadyComputedFieldLogFraction(): number;
    mismatchedFieldsWithAlreadyComputedFieldLogEntireEventFraction(): number;
    shouldEnrichFraction(): number;
}
interface LogsProcessorConfig {
    bufferConfig(): BufferConfig;
    deliveryConfig(): DeliveryConfig;
    forwarderConfig(): Record<string, () => ForwarderSettings>;
    s3BufferConfigOverrides: BufferConfigOverride[];
    tracingConfig(): TracingConfig;
    loggingConfig(): LoggingConfig;
    aleConfig(): AleConfig;
    ttlByTagInSeconds: () => Record<string, () => number> | null;
}
interface PlatformUiConfig {
    disabledAppIdentifiers(): string[];
}
interface RevenueServiceTracingConfig extends ComponentSpecificTracingConfig {
    tracingRatio(): number;
    useNoopTracer(): boolean;
}
interface RevenueServiceConfig {
    zuoraWebhookConcurrentRequestLimitPerPod(): number;
    useIncentivesPlatform1Dot1(): boolean;
    useIncentivesPlatform1Dot2(): boolean;
    useRedisCache(): boolean;
    createAccountCachingConfig(): {
        ttlMs: number;
    };
    createSubscriptionCachingConfig(): {
        ttlMs: number;
    };
    getAccountCachingConfig(): {
        ttlMs: number;
        waitThresholdMs: number;
        timeBetweenRetriesMs: number;
    };
    zuoraApiCachingConfig(): {
        ttlMs(): number;
        waitThresholdMs(): number;
        timeBetweenRetriesMs(): number;
    };
    triggerBillingVerificationTests(): boolean;
    billingVerificationTimeFilterMs(): number;
    revenueProcessorWorkersPerPod(): number;
    revenueProcessorMessageBufferSize(): number;
    revenueProxyEndpoint(): string;
    revenueProxyResourceName(): string;
    revenueServiceShouldScheduleOrders(): boolean;
    revenueServiceShouldBlockEffectiveOrderDeletion(): boolean;
    revenueServiceShouldCallComplianceApi(): boolean;
    revenueServiceShouldAlwaysCallComplianceApiForBillingAccounts(): string[];
    shouldUseLambdaBackedServiceClient(): boolean;
    productCatalogS3ExportPath(): string;
    tracingConfig(): RevenueServiceTracingConfig;
}
interface RevenueConfig {
    productCatalog(): ProductCatalogConfig;
}
interface ProductCatalogConfig {
    enableS3Download(): string;
    s3Bucket(): string;
    s3FileVersion(): string | null;
}
interface RecommendedIntakeAppsConfig {
    appList(): number[];
}
interface InProductCuesConfig {
    reduceTargetingReactivity: () => boolean | null;
    cuesToExclude: () => string[];
    darkloadingCueKeys: () => string[];
}
interface DomainInfraSettings {
    primaryKeyId: () => string | null;
    backupKeyId: () => string | null;
    searchTier: () => string | null;
}
interface ThirdPartyEgressConfig {
    attachmentLoadThreshold(): number;
    vimeoLoadThreshold(): number;
    vimeoLambdaLoadThreshold(): number;
    miscLoadThreshold(): number;
    vimeoExpiringUrlExpirationTimeSeconds(): number;
    gatewayURL(): Record<string, () => string>;
}
interface ErrorLogging {
    enableScalaErrorTransmissionToAirpedal(): boolean;
    disableScalaErrorTransmissionToAirpedalForDeployments(): string[];
    useScalaRecentLogHostProbability(): number;
    useScalaRecentLogCallProbability(): number;
}
interface GoalsConfig {
    roundTripLimit(): number;
}
interface TimelineConfig {
    maxNumTasksCriticalPathCalculation(): number;
}
interface TaskDependenciesConfig {
    maxNumTasksToLoad(): number;
}
interface WorkloadConfig {
    maxNumTasksForWorkOwner(): number;
    reactivityRefreshIntervalInSeconds(): number;
}
interface TeamlessProjectsConfig {
    logPotTeamUsages(): boolean;
}
interface AsanaAcademyConfig {
    loadDomainUserCourses(): boolean;
}
interface ChartAggregationResultScvConfig {
    returnFromSource(): "scala" | "typescript";
    darkLoadFraction(): number;
}
interface ExportsConfig {
    s3Bucket(): string;
    s3Region(): string;
}
interface CommercialToGovMigrationConfig {
    s3Bucket(): string;
    s3Region(): string;
    s3GovWriteBucket(): string;
    s3GovWriteRegion(): string;
    crossRegionShardMigrationPosterDuId(): number;
    fixOkvstoreReferenceChunkSizeKb(): number;
    createUsersFromS3ObjectChunkSizeKb(): number;
    createVerifiedEmailsFromS3ObjectChunkSizeKb(): number;
}
interface IpAllowlistConfig {
    forceDisable(): boolean;
}
interface AsanaSignedBuckets {
    bucketName(): string;
    urlSlug(): string;
    cfOrigin(): string;
}
interface UserContentIngress {
    domain(): string;
    enabled(): boolean;
    enableForEkm(): boolean;
    asanaSignedBuckets(): AsanaSignedBuckets[];
}
interface ReportingExportApiConfig {
    integrationAppIds(): number[];
}
interface SupportLinkConfig {
    supportUrl(): string;
}
interface AddCollaboratorsToProjectStoryConfig {
    minProjectAgeDays(): number;
    maxProjectAgeDays(): number;
    maxProjectsToQuery(): number;
}
interface ProjectConversationsPageConfig {
    conversationAgeLimitDaysByProject(): Record<string, () => number>;
}
interface StoriesRecommendationsConfig {
    addCollaboratorsToProjectStory(): AddCollaboratorsToProjectStoryConfig;
}
interface StoriesConsolidationConfig {
    tryConsolidateStory(): Record<string, () => string>;
}
interface StoriesConfig {
    consolidation(): StoriesConsolidationConfig;
    recommendations(): StoriesRecommendationsConfig;
}
