import type { ExperimentConfig } from "asana/shared/experiments/experiment_config";
export interface ClusterConfigData {
    [index: string]: any;
    hasProdData: boolean;
}
interface AsgConfig {
    count(): number;
    minSize(): number;
    maxSize(): number;
}
interface DataModelClientConfigData {
    useIdMapUsingTokens: number;
}
interface DomainPartitioningPerDatabaseOverride {
    default(): DomainPartitioningConfiguration;
    [domain_id: string]: () => Partial<DomainPartitioningConfiguration>;
}
export interface DomainPartitioningConfiguration {
    classificationConcurrency(): number;
    classificationConcurrentRangeBatchSize(): number;
    classificationPollIntervalSeconds(): number;
    classificationGlobalObjectsRangeBatchSize(): number;
    cloningPollIntervalSeconds(): number;
    trashSourceDataConcurrency(): number;
}
interface ClusterAutoscalerData {
    scaleDownUtilizationThreshold(): number;
    scaleDownUnneededTime(): string;
}
interface SearchTierInfo {
    loadBalancer(): {
        host(): string;
        port(): number;
    };
    shouldSign?: () => boolean;
    state(): string;
}
export interface IndexOverrideConfiguration {
    numberOfReplicas(): number | null;
}
export interface RawSearchTierConfig {
    load_balancer: {
        host: string;
        port: number;
    };
    state: string;
    ekm_domain_id?: number;
    asanaOnly?: boolean;
    primary?: boolean;
    has_embeddings?: boolean;
    double_read_ratio?: number;
    no_shard_routing_by_domain_id?: boolean;
    tier_fallback_index_override?: IndexOverrideConfiguration;
    index_specific_override?: Record<string, IndexOverrideConfiguration>;
}
interface FunctionizedDatabase {
    host(): string;
    port(): number;
    dbName(): string;
    identifier(): string;
    label?: () => string;
    shardTypes(): string[];
    allowNewShards(): boolean;
    proxyHost?(): string | null;
    useProxyForLunaServer?(): boolean | null;
    useProxyForLunaServerPercentage?(): number | null;
    isAurora?(): boolean;
}
interface RedisClusterInfo {
    read_cluster: string;
    read_clusters: string[];
    write_clusters: string[];
    clustered_mode?: boolean;
}
interface TrashInactiveTasksDomainOverrides {
    domain(): number;
    enabled?(): boolean;
    trashingEnabled?(): boolean;
    userVisibleModificationTimeThresholdMs?(): number;
    trashingRateLimiter?(): {
        maxRequests(): number;
    };
    useLowRiskCriteria?(): boolean;
    notifyUpcomingInactiveTasksEnabled?(): boolean;
}
type UnfunctionizedTrashInactiveTasksDomainOverrides = {
    domain: number;
    enabled?: boolean;
    trashingEnabled?: boolean;
    userVisibleModificationTimeThresholdMs?: number;
    trashingRateLimiter?: {
        maxRequests: number;
    };
    useLowRiskCriteria?: boolean;
    notifyUpcomingInactiveTasksEnabled?: boolean;
};
interface TrashInactivePotsDomainOverrides {
    domain(): number;
    enabled?(): boolean;
    trashingEnabled?(): boolean;
    userVisibleModificationTimeThresholdMs?(): number;
    trashingRateLimiter?(): {
        maxRequests(): number;
    };
    shouldTrashInactiveProjectsWithFollowers?(): boolean;
    shouldTrashPotWithConversation?(): boolean;
    notifyUpcomingInactivePotsEnabled?(): boolean;
    includeExtraStats?(): boolean;
}
type UnfunctionizedTrashInactiveProjectsDomainOverrides = {
    domain: number;
    enabled?: boolean;
    trashingEnabled?: boolean;
    userVisibleModificationTimeThresholdMs?: number;
    trashingRateLimiter?: {
        maxRequests: number;
    };
    shouldTrashInactiveProjectsWithFollowers?: boolean;
    shouldTrashPotWithConversation?: boolean;
    notifyUpcomingInactivePotsEnabled?: boolean;
    includeExtraStats?: boolean;
};
type InactiveDataRetentionDomainConfigs = {
    domain(): number;
    sendReportingEmails?(): boolean;
    fallbackLocale?(): string;
    additionalReportingEmails?(): string[];
};
type UnfunctionizedInactiveDataRetentionDomainConfigs = {
    domain: number;
    sendReportingEmails?: boolean;
    fallbackLocale?: string;
    additionalReportingEmails?: string[];
};
export interface DdeMaterializedDynamoDBConfig {
    tableName(): string;
    connectionTimeout(): number;
    clientExecutionTimeout(): number;
    requestTimeout(): number;
    socketTimeout(): number;
    maxErrorRetries(): number;
    useDynamoDbFraction(): number;
    bypassDynamoDbForTopics(): readonly string[];
}
export interface MlModelServiceSagemakerConfig {
    connectionTimeout(): number;
    apiCallTimeout(): number;
    apiCallAttemptTimeout(): number;
    socketTimeout(): number;
    maxErrorRetries(): number;
    useMlModelServiceFraction(): number;
}
interface SmartDigests {
    numTasksPerFeedItem(): number;
    numTasksToSendToLlm(): number;
    cooldownTime(): number;
    shortCooldownTime(): number;
}
export interface IncomingEmailsSpfEnforcementConfig {
    permitMisalignment(): boolean;
    permitFailResult(): boolean;
    permitSoftfailResult(): boolean;
    permitPermerrorResult(): boolean;
    permitTemperrorResult(): boolean;
    permitMissingResult(): boolean;
    permitUnrecognizedResult(): boolean;
}
export type BackoffForIncrementalWorkClusterConfig = BackoffForIncrementalWorkClusterConfig.NoRetries | BackoffForIncrementalWorkClusterConfig.ExponentialBackoffWithJitter | BackoffForIncrementalWorkClusterConfig.ExponentialBackoff | BackoffForIncrementalWorkClusterConfig.ConstantBackoff;
export namespace BackoffForIncrementalWorkClusterConfig {
    export interface NoRetries {
        type(): "no_retries";
    }
    export interface ExponentialBackoffWithJitter {
        type(): "exponential_backoff_with_jitter";
        baseBackoffMs(): number;
        maxBackoffMs(): number;
        multiplier(): number;
        maxNumberOfAttempts(): number;
        warningThreshold?(): number;
    }
    export interface ExponentialBackoff {
        type(): "exponential_backoff";
        baseBackoffMs(): number;
        maxBackoffMs(): number;
        multiplier(): number;
        maxNumberOfAttempts(): number;
        warningThreshold?(): number;
    }
    export interface ConstantBackoff {
        type(): "constant_backoff";
        backoffMs(): number;
        maxNumberOfAttempts(): number;
        warningThreshold?(): number;
    }
}
type OptionalReturnType<T> = T extends (...args: any[]) => infer R ? R : never;
export type FunctionizedWithOptArgs<T> = {
    readonly [K in keyof T]: T[K] extends () => infer R ? [
        R
    ] extends [
        string | number | boolean | null | undefined | any[]
    ] ? () => Readonly<R> : <OK extends keyof R, Args extends [
    ] | [
        OK
    ] | [
        OK,
        OptionalReturnType<R[OK]> | null
    ]>(...args: Args) => Args extends [
        OK
    ] | [
        OK,
        OptionalReturnType<R[OK]> | null
    ] ? R[Args[0]] extends (...args: any[]) => any ? Args[1] extends null ? FunctionizedWithOptArgs<ReturnType<R[Args[0]]>> | null : FunctionizedWithOptArgs<ReturnType<R[Args[0]]>> : never : FunctionizedWithOptArgs<R> : T[K];
};
export type FunctionizedClusterConfigData = FunctionizedWithOptArgs<FunctionizedClusterConfigDataNoOpt>;
export type CellGroupIdentifier = string;
export type LunaServerClusterConfig = FunctionizedWithOptArgs<ReturnType<FunctionizedClusterConfigDataNoOpt["lunaServer"]>>;
export type LunaServerTracingConfig = FunctionizedWithOptArgs<ReturnType<ReturnType<FunctionizedClusterConfigDataNoOpt["lunaServer"]>["tracingConfig"]>>;
export type GlobalTracingConfig = FunctionizedWithOptArgs<ReturnType<FunctionizedClusterConfigDataNoOpt["tracingConfig"]>>;
type EmptyObject = Record<string, never>;
export interface CellState {
    promotionalStage: string;
    cellGroupIdentifier: string;
    isExperiment: boolean;
    shape: string;
    dataRegion: string;
}
export interface FunctionizedClusterConfigDataNoOpt {
    cellConfig(): {
        _cellConfigOverrides(): Record<CellGroupIdentifier, {
            db?: {
                cellDomainDatabases: {
                    active: string[];
                    passive: string[];
                };
                memberDatabases?: Record<string, {
                    authoritative: boolean;
                    origin: number;
                    serving: boolean;
                }>;
            };
        }>;
        _cellState(): CellState[];
    };
    accessControlBypassTrackingV2(): {
        metricsDenyCategoriesRegex(): string;
        baseSamplingRate(): number;
        nullActorSamplingRate(): number;
        _samplingRateForCategory(): Record<string, number>;
        _airpedalSamplingRateForCause(): Record<string, number>;
    };
    cluster(): string;
    hasProdData(): boolean;
    lastRevision(): string;
    nodeSigabrtHandlerDumpState(): boolean;
    userOperations(): {
        shouldSkipDomainFlagTokenCountCheck(): boolean;
    };
    nodeDebuggingSyncsWaiting(): boolean;
    taskDeletion(): {
        dryRunS3AttachmentDeletion(): boolean;
        disableMarkedForDeletionCountQuery(): boolean;
        s3DeletionLogFraction(): number;
        legalHoldDomainUsersByShard(): Record<string, () => {}>;
        legalHoldTaskIdsByShard(): Record<string, () => {}>;
    };
    dataModel(): {
        projectionBundleStateCheckerRequestTimeoutS(): number;
    };
    lunadbTools(): {
        shouldRouteRequestsBasedOnPromotionalStage: false;
    };
    lunaServer(): {
        unknownOnInvalidReference(): boolean;
        disableLogEventAddingPremiumInfoForDomains(): number[];
        disableLogEventWritePermissionsMetadataForDomains(): number[];
        blockBlockedlistedReleasesForLunaDBBatch(): boolean;
        logWorkStoreEnabledDomains(): number[];
        logWorkStoreEnabledJobs(): string[];
        enableFiberElimination(): boolean;
        manyPermissionsThreshold(): number;
        createFirstStoryAsyncFraction(): number;
        asyncSideEffects(): {
            _disabledByName(): Record<string, boolean>;
        };
        bulkActions(): {
            incrementalJobMaxRetries(): number;
            maxConcurrentBulkActionsPerDu(): number;
            maxAttemptsForLimit(): number;
            incrementalJobActionBatchSize(): {
                default(): number;
                _byActionType(): Record<string, number>;
            };
            asyncNumIncompleteSubtasksUpdate(): boolean;
        };
        fiberJobPool(): {
            softWorkerLimit(): number;
            incrementalWorkers(): number;
            hardWorkerLimit(): number;
            panicIfSuspectedStarvation(): boolean;
            saturatedPanicThresholdMs(): number;
            forEachPriority(): number | null;
            processObjectIdsPriority(): number | null;
            sleepTimeoutMs(): number;
        };
        dataLoader(): {
            redisLoader(): {
                maxConcurrency(): number;
            };
            datastoreLoader(): {
                maxConcurrency(): number;
            };
            queryLoader(): {
                maxConcurrency(): number;
            };
            redisWriter(): {
                maxConcurrency(): number;
            };
            shardIdLoader(): {
                maxConcurrency(): number;
            };
            redisApiLoader(): {
                maxConcurrency(): number;
            };
            searchDataLoader(): {
                maxConcurrency(): number;
            };
            kvstoreLoader(): {
                maxConcurrency(): number;
            };
        };
        fiberElimination(): {
            isEnabled(): boolean;
            samplingRatio(): number;
            enabledSqlWritesDbs(): string[];
            logExecutionContext(): boolean;
            executionContextSamplingRatio(): number;
            gatedRollouts(): {
                disableProductTunneling(): {
                    isEnabled(): boolean;
                    samplingRatio(): number;
                    onlyFiberEliminationHosts(): boolean;
                    enablePerRequest(): boolean;
                    minimumRelease(): string;
                };
                sleepInJobPool(): {
                    isEnabled(): boolean;
                    samplingRatio(): number;
                    onlyFiberEliminationHosts(): boolean;
                    enablePerRequest(): boolean;
                    minimumRelease(): string;
                };
                stackTraceCollector(): {
                    isEnabled(): boolean;
                    samplingRatio(): number;
                    onlyFiberEliminationHosts(): boolean;
                    enablePerRequest(): boolean;
                    minimumRelease(): string;
                };
                syncExperimentsService(): {
                    isEnabled(): boolean;
                    samplingRatio(): number;
                    onlyFiberEliminationHosts(): boolean;
                    enablePerRequest(): boolean;
                    minimumRelease(): string;
                };
            };
            comparisons(): Record<string, () => number>;
            webservers(): {
                enabled(): boolean;
                asgConfig(): AsgConfig;
                active(): {
                    replicasPerEnv(): Record<string, () => number>;
                };
                latest(): {
                    replicasPerEnv(): Record<string, () => number>;
                };
            };
            enableSequencingGraphBuilder(): boolean;
            fiberEliminationSequencingHostRatio(): number;
            fiberEliminationSequencingSamplingRatio(): number;
        };
        patchbed(): {
            webservers(): {
                enabled(): boolean;
                repositoryNameInECR(): string;
                asgConfig(): AsgConfig;
                active(): {
                    replicasPerEnv(): Record<string, () => number>;
                };
                latest(): {
                    replicasPerEnv(): Record<string, () => number>;
                };
            };
        };
        tracingConfig(): {
            tracingRatio(): number;
            useNoopTracer(): boolean;
            endpointBlocklist(): string[];
            remoteJobBlocklist(): string[];
            elasticSearchBlocklist(): string[];
            endpointsWithTracingResponseHeaders(): string[];
            enableTracingFutures(): boolean;
            defaultBlocklist(): string[];
            serviceTracingRatios(): Record<string, () => number>;
            dbTransactionTraceSamplingRatio(): number;
            loadScvTraceSamplingRatio(): number;
            redisLoaderSamplingRatio(): number;
            redisConnectionSamplingRatio(): number;
            redisExecSamplingRatio(): number;
            onBeforeCommit(): {
                enabledGlobally(): boolean;
                samplingRatioByType(): Record<string, () => number>;
            };
            enableTracingCallbacks(): boolean;
            addJobTracingRatio(): number;
            reconcileStateTracingRatio(): number;
        };
        syncPromises(): {
            enabled(): boolean;
        };
        panicOnPreviousTransactionFailedFraction(): number;
        panicOnUndefinedCurrentJobPercent(): number;
        compareUnorderedImplicitListRanksQueryFraction(): number;
        compareUnorderedImplicitListRanksQueryMaxRetries(): number;
        useUnorderedImplicitListRanksQueryFraction(): number;
        forceUseUnorderedImplicitListRanksQueryListNames(): string[];
        checkNewLocalObjectIdsForInProcessQueriesFraction(): number;
        queryBuilderCastToBinary(): {
            potDomainPots(): boolean;
        };
        doubleCheckProcessOnlyQueriesFraction(): number;
        redisObjectCacheWriteShardVersion(): number;
        redisObjectCacheCheckShardVersion(): number;
        redisObjectCacheMissIfNoShardVersionField(): number;
        redisObjectCacheMissIfShardVersionMismatch(): number;
        redisObjectRecordInfoOnshardVersionMismatch(): number;
        combinedRequestStructuredLog(): boolean;
        granularMetricDomainIds(): number[];
        useInProcessKvstoreCache(): boolean;
        typeScriptScvs: () => {
            compareTypescriptScvs(): boolean;
            compareTypescriptScvsBlocklist(): string[];
            logInCompareToScv(): boolean;
            loggingSampleRate(): number;
            shouldUseInferredShardIdPercentage?: () => number;
            defaultComparisonRate(): number;
            scvNameToComparisonRate(): Record<string, () => number>;
            scvNameToHostPercentage(): Record<string, () => number>;
            scvNameToCallPercentage(): Record<string, () => number>;
        };
        enableDataNotReachableUnknown(): boolean;
        readConfigFromCCFraction(): number;
        _config(): Record<string, any>;
        enableGcReporting(): boolean;
        gcReportingSamplingRatio(): number;
        latencyMetrics(): {
            mutations(): number;
            scvs(): number;
            statelessApi(): number;
            addDomainIdTagInDatadogAllowlist(): string[];
            ac(): number;
        };
        mutations(): {
            preferController(): string[];
            showPerfCounters(): boolean;
            perfCountersThresholdMs(): number;
            recordLunaDbBatchTimesThreshold(): number;
            logWarningOnNullContextProbability(): number;
        };
        contentionManagement(): {
            defaultLockWithoutReleaseTimeoutMillis(): number;
            turnOnPotModificationWriteLock(): boolean;
            writeTaskUserVisibleModificationTimeThrottlingEnabled(): boolean;
            writeTaskUserVisibleModificationTimeWindowMs(): number;
            writeTaskUserVisibleModificationTimeThrottlingProjectIds(): number[];
            writeTaskUserVisibleModificationTimeThrottlingShardIds(): number[];
            shardsToUseIfGreaterClauseForUserVisibleModificationTime(): number[];
            shardsToUseSecondPrecisionForTaskUvmt(): number[];
        };
        maxAbortListenersPerSignal(): number;
        logMasterShardQueriesProbability(): number;
        logUserShardQueriesProbability(): number;
        logUserShardLoadedObjectsProbability(): number;
        debug(): {
            testRunnerFrameReport(): {
                topCount(): number;
                maxBreadth(): number;
                maxDepth(): number;
            };
        };
        useGracefulKeyCollisionHandling(): number;
        rbac(): {
            skipInvalidationOnEdit(): boolean;
        };
    };
    _customerInfraSettings(): Record<string, {
        primaryKeyId: string;
        backupKeyId: string;
        asanaManagedCustomerAccountId?: string;
        attachmentBucket?: string;
        searchTier?: string;
        doubleReadSearchTier?: string;
        embeddingTier?: string;
        ekmStatus?: {};
        snapshotS3Bucket?: string;
    }>;
    customerInfraSettings(): Record<string, () => {
        primaryKeyId(): string;
        backupKeyId(): string;
        asanaManagedCustomerAccountId?: () => string;
        attachmentBucket?: () => string;
        searchTier?: () => string;
        doubleReadSearchTier?: () => string;
        embeddingTier?: () => string;
        ekmStatus?: () => {};
        snapshotS3Bucket?: () => string;
    }>;
    enterpriseKeyManagement(): {
        disabledDomains(): number[];
    };
    multiOrgDeployment(): {
        logInfoInIsValidAuthenticatedMember(): number;
        syncSamlAutojoinPoliciesOnModSetup(): boolean;
    };
    asanaServices(): {
        url(): string;
        cellIngressUrl(): string;
        useAsanaServicesForPLSDomains(): boolean;
        useAsanaServicesForRMS(): boolean;
        writeEnabled(): boolean;
        shouldNotifyOwnersOnClientErrors(): boolean;
        shouldUseFallbackOnFailure(): boolean;
        createExternalDnsResources(): boolean;
        warnOnCrossDomainRead(): boolean;
        warnOnMissingCurrentShardId(): boolean;
        directIcdsLoadFraction(): number;
        warnForPersonalInformationIsVisibleInvalidDomainHint(): boolean;
        isDomainUserFlagWriteEnabled(): boolean;
        useUserOperationsServiceEndpoints(): boolean;
        ipaHttpRouterCellToCellRouting(): boolean;
        defaultRpcDeadlineSeconds(): number;
        retryPolicy(): {
            _enabled(): {
                default: boolean;
            };
            enabled(): {
                default(): boolean;
            };
            _maxAttempts(): {
                default: number;
                RevenueServiceClass: number;
            };
            maxAttempts(): {
                default(): number;
                RevenueServiceClass(): number;
            };
            pool(): {
                _maxCapacity(): {
                    default: number;
                };
                _replenishesPerCapacityUnit(): {
                    default: number;
                };
                maxCapacity(): {
                    default(): number;
                };
                replenishesPerCapacityUnit(): {
                    default(): number;
                };
            };
            backOff(): {
                _baseBackOffMs(): {
                    default: number;
                };
                _multiplier(): {
                    default: number;
                };
                _maxBackOffMs(): {
                    default: number;
                };
                baseBackOffMs(): {
                    default(): number;
                };
                multiplier(): {
                    default(): number;
                };
                maxBackOffMs(): {
                    default(): number;
                };
            };
        };
        clientsShouldRespectThrottling(): boolean;
        _readAfterWriteValidation(): {
            default: boolean;
        };
        readAfterWriteValidation(): {
            default(): boolean;
        };
        maxTries(): {
            default(): number;
            RevenueServiceClass(): number;
        };
        _timeoutMs(): {
            default: number;
            RedisInvalidationService: number;
            IdAllocationService: number;
            ObjectMetadataStoreService: number;
            DataModelService: number;
            ProfileStoreService: number;
            RevenueServiceClass: number;
            LazyLoadService: number;
        };
        timeoutMs(): {
            default(): number;
            RedisInvalidationService(): number;
            IdAllocationService(): number;
            ObjectMetadataStoreService(): number;
            DataModelService(): number;
            ProfileStoreService(): number;
            RevenueServiceClass(): number;
            LazyLoadService(): number;
        };
        clientThrottling(): {
            enabled(): boolean;
        };
        noUserLogEventLoadFraction(): number;
        redisInvalidationService(): {
            loadFraction(): number;
            exitLimboLoadFraction(): number;
            enterLimboLoadFraction(): number;
            publishTopicsLoadFraction(): number;
            publishTopicsLoadFraction2(): number;
            cacheQueriesLoadFraction(): number;
            skipRemoteInvalidationsForClusters(): string[];
            skipRemoteInvalidationsMap(): Record<string, () => string[]>;
            shouldUseFallbackOnFailure(): boolean;
            propagationEnabledFraction(): number;
            validatePublishTopics(): boolean;
            forceRpcForLocalCache(): number;
        };
        remoteJobsService(): {
            loadFraction(): number;
        };
        idAllocationService(): {
            loadFraction(): number;
            crossAccountLambdaProxyConfig(): {
                enabled(): boolean;
                arn(): string;
                region(): string;
            };
        };
        dataModelService(): {
            loadFraction(): number;
            totalConcurrencyLimit(): number;
            idMapUpdateBatchSize(): number;
        };
        dbHealthService(): {
            loadFraction(): number;
        };
        databaseManagementService(): {
            loadFraction(): number;
        };
        dbConfig(): {
            cacheSizes(): {
                shardDatabaseMap(): number;
                shardedObjectLoader(): number;
            };
            dbConnectionSettings(): {
                numConnectionsPerDb(): number;
                queryTimeoutS(): number;
                socketTimeoutMs(): number;
            };
            dbThrottlerConfig(): {
                enabled(): boolean;
                maxQueueSize(): number;
                overloadedStateHigh(): {
                    becomesOverloadedWhen(): number;
                    overloadedQuota(): number;
                    stopBeingOverloadedWhen(): number;
                };
                overloadedStateLow(): {
                    becomesOverloadedWhen(): number;
                    overloadedQuota(): number;
                    stopBeingOverloadedWhen(): number;
                };
                probePeriodMs(): number;
                probeQuerySize(): number;
                throttler(): {
                    period(): number;
                    quota(): number;
                    unit(): string;
                };
                windowSize(): number;
                zkPathPrefix(): string;
            };
            connectionTimeoutMs(): number;
            mysqlClientConnectionTimeoutMs(): number;
        };
        distributedJobsService(): {
            enabled(): boolean;
        };
        kvStoreService(): {
            loadFraction(): number;
            rollout(): {
                writeToMySQL(): boolean;
                readFromMySQL(): boolean;
                performDoubleReadComparisons(): boolean;
                readFromDynamoDBEnabledPercentage(): number;
                writeToDynamoDBEnabledPercentage(): number;
            };
            maxConnectionAgeMinutes(): null;
            dynamoDB(): {
                tableName(): string;
                connectionTimeout(): number;
                clientExecutionTimeout(): number;
                requestTimeout(): number;
                socketTimeout(): number;
                maxErrorRetries(): number;
            };
        };
        lunaDb(): {
            useProfileServiceForDomainsFraction(): number;
        };
        useKvStoreSkipShardIdsList(): boolean;
        kvStoreSkipShardIdsListTimeout(): number;
        profileStoreService(): {
            shardIdToClusterCacheSkipShardIds(): number[];
        };
        servers(): {
            coreServicesServer(): {
                dataModelClientConfig(): DataModelClientConfigData;
            };
        };
        objectMetadataStoreService(): {
            loadFraction(): number;
            dynamoDBReadBatchSize(): number;
            dynamoDBWriteBatchSize(): number;
            dynamoDBOkvstoreObjectTableName(): string;
            createObjectInfoRequestBatchSize(): number;
            objectInfoRequestBatchSize(): number;
            objectInfoRequestDefaultSleepTime(): number;
            shardDetailsRequestBatchSize(): number;
            shardDetailsRequestDefaultSleepTime(): number;
            createObjectInfoRequestDefaultSleepTime(): number;
            logCreateObjectInfoMainFraction(): number;
            dynamoDBClientConfig(): {
                connectionTimeout(): number;
                clientExecutionTimeout(): number;
                requestTimeout(): number;
                socketTimeout(): number;
                maxErrorRetries(): number;
            };
            objectInfoRequestSizeLimit(): number;
            createObjectInfoRequestSizeLimit(): number;
            testRemoveTypeIdLoader(): boolean;
            testAlwaysWriteback(): boolean;
            serviceEndpoint(): string;
        };
        clusterGrpcService(): {
            forceGrpcLoadFraction(): number;
            returnCachedResultsFraction(): number;
            runBatchRequestWithPromisesLoadFraction(): number;
        };
        envoyHealth(): {
            backoffPeriodMs(): number;
            maxTries(): number;
            timeoutMs(): number;
        };
        internalParterships(): {
            listRemoteJobs(): {
                redactData(): {
                    defaultShouldRedact(): boolean;
                    jobNamesNeverRedact(): string[];
                    jobNamesAlwaysRedact(): string[];
                };
            };
        };
    };
    externalDns(): {
        defaultDnsTTL(): number;
        logLevel(): string;
        interval(): string;
    };
    checkCurrentShardIdInUrlObjectParsing(): boolean;
    pageload(): {
        _clusterLunaDbEndpoints(): Record<string, string>;
        clusterLunaDbEndpoints(): Record<string, () => string>;
        _clusterWebserverEndpoints(): Record<string, string>;
        clusterWebserverEndpoints(): Record<string, () => string>;
        excludedTrafficGroups(): any[];
        highLatencyThresholdMs(): number;
        excludedTrafficGroupsPerCluster(): {};
        deprecateIE11(): boolean;
        tracingConfig(): {
            tracingRatio(): number;
            useNoopTracer(): boolean;
        };
        shouldCompareNuxRequestDomainId(): boolean;
        dataModelClientConfig(): DataModelClientConfigData;
        overrideShardReliabilityRatio(): number;
        indexedDbVersion(): string;
        pageloadServiceDeprecation(): {
            lunaServerRedirectsActive(): boolean;
            lunaServerRedirectsProvisional(): boolean;
            lunaServerStartingDomainActive(): boolean;
        };
        sourceLocaleFromDomainUser(): boolean;
        writePageloadExperimentsCookie(): boolean;
        maxLocaleRedirectHops(): number;
        maxDomainRedirectHops(): number;
    };
    attachments(): {
        _s3BucketForCluster(): Record<string, string>;
        s3BucketForCluster(): Record<string, () => string>;
        _s3RegionForBucket(): Record<string, string>;
        s3RegionForBucket(): Record<string, () => string>;
        extractBucketRegionFromBucket(): boolean;
        shouldForceDownloadOnEdge(): boolean;
        awsSdkS3ForcePathStyle(): boolean;
        isAntivirusScanForceEnabled(): boolean;
    };
    revenueService(): {
        loadFraction(): number;
        timeoutMsLow(): number;
        timeoutMsMedium(): number;
        timeoutMsHigh(): number;
        timeoutMsUltraHigh(): number;
        zuoraWebhookConcurrentRequestLimitPerPod(): number;
        useIncentivesPlatform1Dot1(): boolean;
        useIncentivesPlatform1Dot2(): boolean;
        useRedisCache(): boolean;
        getAccountCachingConfig(): {
            ttlMs(): number;
            waitThresholdMs(): number;
            timeBetweenRetriesMs(): number;
        };
        zuoraApiCachingConfig(): {
            ttlMs(): number;
            waitThresholdMs(): number;
            timeBetweenRetriesMs(): number;
        };
        triggerBillingVerificationTests(): boolean;
        billingVerificationTimeFilterMs(): number;
        processZuoraSyncAsynchronously(): boolean;
        revenueProcessorShouldNoOp(): boolean;
        revenueProxyEndpoint(): string;
        revenueProxyResourceName(): string;
        revenueServiceShouldScheduleOrders(): boolean;
        revenueServiceShouldBlockEffectiveOrderDeletion(): boolean;
        revenueServiceShouldCallComplianceApi(): boolean;
        revenueServiceShouldAlwaysCallComplianceApiForBillingAccounts(): string[];
        shouldUploadToFedramp(): boolean;
        shouldUseLambdaBackedServiceClient(): boolean;
        productCatalogS3ExportPath(): string;
    };
    revenue(): {
        productCatalog(): {
            enableS3Download(): boolean;
            s3Bucket(): string;
            s3FileVersion(): string | null;
        };
    };
    redis(): {
        version(): number;
        globalVersion(): number;
        globalVersionOldHitRate(): number;
        minBackupNodes(): number;
        maxFailovers(): number;
        maxConnectionAttempts(): number;
        synchronousConnect(): boolean;
        eventsToMonitor(): string[];
        extraHitRateFactor(): number;
        timeoutMs(): number;
        timeoutWithForeignCallbackMs(): number;
        maxBatchSize(): number;
        _nodes(): Record<string, any>;
        nodes(): Record<string, () => any>;
        _clusters(): Record<string, string[]>;
        clusters(): Record<string, () => string[]>;
        _memorydbNodes(): Record<string, {
            db: number;
            host: string;
            is_cluster: boolean;
            port: number;
        }>;
        memorydbNodes(): Record<string, () => {
            db(): number;
            host(): string;
            isCluster(): boolean;
            port(): number;
        }>;
        _memorydbClusters(): Record<string, string[]>;
        memorydbClusters(): Record<string, () => string[]>;
        _defaultClusters(): RedisClusterInfo;
        defaultClusters(): {
            readCluster?: () => string;
        };
        _datastoreClusters(): Record<string, RedisClusterInfo>;
        datastoreClusters(): {};
        useKubeEndpointClientsInLunaServer(): boolean;
        _specialClusters(): Record<string, RedisClusterInfo>;
        specialClusters(): {};
        _specialNamespaceClusters(): Record<string, RedisClusterInfo>;
        specialNamespaceClusters(): {};
        _specialShards(): Record<string, {}>;
        specialShards(): Record<string, () => {}>;
        backupNodes(): [
        ];
        disconnectDelayMs(): number;
        allowedFailures(): number;
        allowedFailuresNewNode(): number;
        logLimboDepthAfterEnterLimboRatio(): number;
        enterLimboRetry(): {
            loadRatio(): number;
            delayMs(): number;
            numTries(): number;
        };
        idAllocatorLockTimeInSeconds(): number;
        idAllocatorKeyRangeSize(): number;
        idAllocatorSharded(): boolean;
        idAllocatorExponentialBackoffBaseSleepMs(): number;
        idAllocatorExponentialBackoffRatio(): number;
        idAllocatorExponentialBackoffMaxSleepMs(): number;
        useApiServiceFraction(): number;
        bypassApiService(): boolean;
        failApiService(): boolean;
        acceptApiServiceRequests(): boolean;
        apiServiceMaxTries(): number;
        apiServiceTimeoutMs(): number;
        enableOperationMetrics(): boolean;
        enableOperationMetricsInTransaction(): boolean;
        enableOperationMetricsInPipeline(): boolean;
        enableConnectionMetrics(): boolean;
        clustersThatShouldNotFailover(): [
        ];
        readAndWriteSomewhereOMSDuplicationFraction(): number;
        treatDatastoreReadErrorsAsMiss(): boolean;
        enableRateLimitForCallbackErrorStructuredLogging(): boolean;
        _keysToLogByNamespace(): Record<string, any>;
        _keysToLogByShardId(): Record<string, any>;
        keysToLogByNamespace(): Record<string, () => any>;
        keysToLogByShardId(): Record<string, () => any>;
        logClusterChoiceDecision(): boolean;
        useShardIdHashTagsForClusteredMode(): boolean;
        kubeEndpoints(): Record<string, () => any>;
        _kubeEndpointClients(): string[];
        kubeEndpointClients(): string[];
        _elasticacheClustersToFailover(): string[];
        elasticacheClustersToFailover(): string[];
        enableAutoPipelining(): boolean;
        _kubeClient(): {
            version: number;
            maxRetries: number;
            maxJitterMs: number;
            backoffFactorMs: number;
            refreshIntervalMs: number;
            refreshProactiveIntervalMs: number;
            maxIntervalSinceRefreshMs: number;
            maxRefreshWaitMs: number;
            initialLoadAttempts: number;
            failWhenUnableToInitialLoad: boolean;
            failWhenConfigTooOld: boolean;
            continuallyRefresh: boolean;
            lunaServerLoadFraction: number;
            keepaliveIntervalMs: number;
            keepaliveTimeoutMs: number;
            fetchTimeoutMs: number;
            grpcConfig: {};
            grpcInitialReconnectBackoffMs: number;
            grpcMaxReconnectBackoffMs: number;
        };
        kubeClient(): {
            version(): number;
            maxRetries(): number;
            maxJitterMs(): number;
            backoffFactorMs(): number;
            refreshIntervalMs(): number;
            refreshProactiveIntervalMs(): number;
            maxIntervalSinceRefreshMs(): number;
            maxRefreshWaitMs(): number;
            initialLoadAttempts(): number;
            failWhenUnableToInitialLoad(): boolean;
            failWhenConfigTooOld(): boolean;
            continuallyRefresh(): boolean;
            lunaServerLoadFraction(): number;
            keepaliveIntervalMs(): number;
            keepaliveTimeoutMs(): number;
            fetchTimeoutMs(): number;
            grpcConfig(): {};
            grpcInitialReconnectBackoffMs(): number;
            grpcMaxReconnectBackoffMs(): number;
        };
    };
    dataIntegrity(): {
        checkNonLocalConfigForUserDomainIds(): boolean;
    };
    deletion(): {
        skipCRSMShardsForDFSDeletion(): boolean;
        checkTransactionsHaveWritten(): boolean;
        blockedShards(): {};
        maxStageForAutomatedRollout(): number;
        iterateByObjectIdsInsteadOfTrashedAt(): boolean;
        pauseAllObjectDeletions(): boolean;
        pauseAllDfsObjectDeletions(): boolean;
        pauseAllSimpleObjectDeletions(): boolean;
        pauseAllObjectDeletionsOnlyOnDatabaseIds(): string[];
        pauseAllDFSObjectDeletionsOnlyOnDatabaseIds(): string[];
        pauseAllSimpleObjectDeletionsOnlyOnDatabaseIds(): string[];
        disabledRootObjectTypesForDeletion(): string[];
        blockedDatabaseIdsForPreviousDatabasesDeletion(): string[];
        readDeletionDefFileProperties(): boolean;
        addToPlaybookReferencesEncountered(): boolean;
        updatePlaybookReferencesEncounteredInKV(): boolean;
        disableOMSDeletionRemoteJob(): boolean;
        loadObjectInfoFromShardTypeIndexForDbs(): string[];
        verboseDeletionPlaybookHelperLogging(): boolean;
        verboseDfsJobLoggingWorkItemTypes(): string[];
        blockedPlaybookEntries(): string[];
        minFrequencyToAdvanceRolloutByStage(): Record<string, () => number>;
        minBakingPeriodDays(): number;
        autoRolloutBakingPeriodDays(): number;
        batchSizeForObjectDeletionTransactions(): number;
        exhaustiveIndexTableDeletionEnabled(): boolean;
        logToScalyrInDeletionCountsJobs(): boolean;
        logToScalyrForUntrashing(): boolean;
        skipCRSMShardsForDeleteObjectsCJ(): boolean;
        skipShardMigrationsInDeletionForDatabases(): string[];
        shouldEmitTrashOrUntrashMetrics(): boolean;
        shouldEmitPermanentlyTrashedMetrics(): boolean;
        emitObjectTypeMetricTagAllowList(): string[];
        knownIgnorableNeighborTypes(): string[];
        shardIdsForMetricTagging(): number[];
        stageTwoDomains(): number[];
        consolidateMarkAndHandleReferencesStages(): string[];
        overrideImmutabilityByDefault(): boolean;
        deletionPlaybookOverrides(): {
            _incomingReferences(): Record<string, Record<string, any>>;
            _outgoingReferences(): Record<string, Record<string, any>>;
            incomingReferences(): Record<string, () => Record<string, () => any>>;
            outgoingReferences(): Record<string, () => Record<string, () => any>>;
        };
        migrationConfigs(): {};
        emitWarningForIncomingReferencesBlockingSimpleDeletion(): boolean;
        trashObjects(): {
            delayBetweenTransactionsMs(): number;
            workItemsPerMinute(): number;
        };
        snapshotDeletion(): {
            pauseAllObjectSnapshotDeletions(): boolean;
            snapshotRetentionPeriodDays(): number;
            databaseIdAllowList(): [
            ];
            databaseIdBlockList(): [
            ];
            truncateCallWaitTimeSeconds(): number;
        };
        inactiveDataDeletion(): {
            domainConfigs(): InactiveDataRetentionDomainConfigs[];
            _domainConfigs(): UnfunctionizedInactiveDataRetentionDomainConfigs[];
            trashInactiveTasks(): {
                enabledDomainsOverrides(): TrashInactiveTasksDomainOverrides[];
                _enabledDomainsOverrides(): UnfunctionizedTrashInactiveTasksDomainOverrides[];
                enabled(): boolean;
                enabledForAllDomains(): boolean;
                trashingEnabled(): boolean;
                useLowRiskCriteria(): boolean;
                userVisibleModificationTimeThresholdMs(): number;
                trashingRateLimiter(): {
                    maxRequests(): number;
                    timePeriodSec(): number;
                };
                notifyUpcomingInactiveTasksEnabled(): boolean;
            };
            trashInactiveProjects(): {
                enabledDomainsOverrides(): TrashInactivePotsDomainOverrides[];
                _enabledDomainsOverrides(): UnfunctionizedTrashInactiveProjectsDomainOverrides[];
                enabled(): boolean;
                enabledForAllDomains(): boolean;
                trashingEnabled(): boolean;
                shouldTrashInactiveProjectsWithFollowers(): boolean;
                shouldTrashPotWithConversation(): boolean;
                notifyUpcomingInactivePotsEnabled(): boolean;
                userVisibleModificationTimeThresholdMs(): number;
                trashingRateLimiter(): {
                    maxRequests(): number;
                    timePeriodSec(): number;
                };
                includeExtraStats(): boolean;
            };
            monthlyBackfillTasksJob(): {
                batchSize(): number;
                maxWorkersPerDb(): number;
                overrides(): Record<string, () => any> | null;
                _overrides(): Record<string, any> | null;
                disabledDatabases(): string[];
            };
            monthlyNotifyInactiveDataJob(): {
                batchSize(): number;
                maxWorkersPerDb(): number;
                overrides(): Record<string, () => any> | null;
                _overrides(): Record<string, any> | null;
                disabledDatabases(): string[];
            };
            monthlyDomainDataRetentionReport(): {
                batchSize(): number;
                maxWorkersPerDb(): number;
                overrides(): Record<string, () => any> | null;
                _overrides(): Record<string, any> | null;
                disabledDatabases(): string[];
            };
            logObjectIdsInNotifyJob(): boolean;
            maxNumOfObjectsToLoadForTaskNotification(): number;
        };
        automatedUserAccountDeletion(): {
            pauseAllAutomatedUserAccountDeletions(): boolean;
            pauseAutomatedUserAccountDeletionMonitoring(): boolean;
            pauseAllPostUserAccountDeletionsCleanup(): boolean;
            pauseUserDeidentificationCheckDuringUserReactivation(): boolean;
            maxRedshiftDeletionsPerRun(): number;
            disapere(): {
                enabled(): boolean;
                snsNotifyTopicArn?: () => string;
                sqsQueueName?: () => string;
                clientId?: () => string;
            };
            logUserDeidentify(): boolean;
        };
    };
    scripts(): {
        syncPagerdutyToGcal(): {
            enabled(): boolean;
            daysToSync(): number;
            gcalDelegationSubject(): string;
            gcalCalendarId(): string;
        };
    };
    auroraMigration(): {
        defaultEngineVersion(): string;
        binlogRetentionHours(): number;
        initialReplicationLagThresholdS(): number;
        replicationLagThresholdS(): number;
        catchupTimeoutS(): number;
        clusterAvailableTimeoutS(): number;
        binlogFileNumberBuffer(): number;
    };
    api(): {
        increasedPatUsageAllowlistMaxLength(): number;
        shouldOrderActiveDomainUsersOnDb(): boolean;
        domainUserReactivationApi(): {
            allowedDomainIds(): number[];
        };
        endpointTraceSamplingRatio(): Record<string, () => number>;
        darkTrafficEndpointTraceSamplingRatio(): Record<string, () => number>;
        enabledLoad(): number;
        enabledProxyServiceLoad(): number;
        enableStrictPATExpiration(): boolean;
        useRemoteJobToTrashAAAsForDomainUserDeactivation(): boolean;
        public(): {
            bannedIps(): string[];
            scopedBans(): {
                appId?: () => number;
                userId?: () => number;
                domainId?: () => number;
            }[];
        };
        casbOauthEnabledDomains(): string[];
        dbOrderedTeamsEnabledDomains(): string[];
        bypassLSApiAuthentication(): boolean;
        enableGsFrameworkEnforcement(): boolean;
        enableGsKillSwitch(): boolean;
        enableGsStaticTraversal(): boolean;
        mcpAppIdAllowlist(): number[];
        mcpResourceAllowlist(): string[];
        appLoggingNameForAppId(): Record<number, () => string>;
        gsScopesToKill(): string[];
        gsReactOauthEnabledAppIds(): number[];
        gsReactOauthEnabledForAppsWithGranularScopes(): boolean;
        bypassLSAuthorizationValidation(): boolean;
        enableSasBreakGlassBehavior(): boolean;
        dsaEnableUserAppMutationCredentials(): boolean;
        dsaAlwaysIncludeTrashedAppsInAaaLoads(): boolean;
        markApiActivityForDu(): boolean;
        projectionExecutorConfig(): {
            enabledProbability(): number;
            concurrencyLimit(): number;
        };
        redisCluster(): {
            instances(): {
                host: string;
                port: number;
            }[];
        };
        darkclient(): {
            stabilityLoad(): number;
            correctnessLoad(): number;
            correctnessNumStableTries(): number;
            fakeLocaleHeaderProbability(): number;
            doDiff: boolean;
            weightForRoute(): {};
        };
        internal(): {
            enabled(): boolean;
        };
        external(): {
            enabled(): boolean;
        };
        events(): {
            enabled(): boolean;
            publishTimeoutMs(): number;
            cursorExpireSeconds(): number;
            maxConsumersPerResource(): number;
            distributorMaxRetries(): number;
            distributorMaxEventAgeMs(): number;
            domainPublishProbability(): number;
            eventEmitterScopedBans(): {
                userId: number;
                domainUserId: number;
            }[];
            apiEventQueueSizeCap(): number;
            apiEventTTLInSeconds(): number;
            bufferAndWriteEventsToRedisCloseToTxnCommitFraction(): number;
            shardsToBufferAndWriteEventsToRedisFor(): number[];
            recreateExpiredRedisCursorKeys(): boolean;
            skipEventQueueIfEmptyProbability(): number;
            maxNumWorkerRetries(): number;
            cleanUpStaleCursors(): boolean;
        };
        webhooks(): {
            enabled(): boolean;
            premiumOnly(): boolean;
            heartbeatIntervalHours(): number;
            initialBackoffMs(): number;
            backoffFactor(): number;
            deleteAfterFailingHours(): number;
            cleanUpUndeliverableCursors(): boolean;
            perUserPerAppLimit(): number;
            domainSpecificPerUserPerAppLimit(): Record<string, () => number>;
            logWebhookEventsNotDistributedBecauseAccessControl(): number[];
        };
        workspaceWebhooks(): {
            perUserPerAppLimit(): number;
        };
        appGalleryCategoryIdentifiers(): string[];
        rateLimits(): {
            throttle(): {
                premium(): number;
                free(): number;
            };
            defaults(): {
                premium(): {
                    def(): {
                        h(): number;
                        m(): number;
                    };
                    ev(): {
                        h(): number;
                        m(): number;
                    };
                    mId(): {
                        h(): number;
                        m(): number;
                    };
                    createAppStory(): {
                        h(): number;
                        m(): number;
                    };
                    ocr(): {
                        h(): number;
                        m(): number;
                    };
                    search(): {
                        h(): number;
                        m(): number;
                    };
                    taskCounts(): {
                        h(): number;
                        m(): number;
                    };
                };
                free(): {
                    def(): {
                        h(): number;
                        m(): number;
                    };
                    ev(): {
                        h(): number;
                        m(): number;
                    };
                    createAppStory(): {
                        h(): number;
                        m(): number;
                    };
                    mId(): {
                        h(): number;
                        m(): number;
                    };
                    ocr(): {
                        h(): number;
                        m(): number;
                    };
                    search(): {
                        h(): number;
                        m(): number;
                    };
                    taskCounts(): {
                        h(): number;
                        m(): number;
                    };
                };
            };
            concurrent(): {
                allowedReadRequests(): number;
                allowedWriteRequests(): number;
            };
            integrations(): {
                tray(): {
                    maxRequests(): number;
                    timePeriodSec(): number;
                    numWindows(): number;
                };
                apiWebhookEvent(): {
                    perMinute(): number;
                };
            };
        };
        linkLunaServerTraces(): boolean;
        showCustomFieldModelDescription(): boolean;
        tokenCountCostLimiter(): {
            enabledProbability(): number;
            limit(): number;
        };
        changes(): {
            name(): string;
            defaultsToActive(): boolean;
            isFlexible(): boolean;
        }[];
        search(): {
            perMinuteLimit(): number;
            enabledLoad(): number;
        };
        lastAccessedTimeUpdater(): {
            updateIntervalMillis(): number;
            jitterIntervalMillis(): number;
            enableWriteLock(): boolean;
            writeLockTimeoutMillis(): number;
            maxRetries(): number;
            connectionTimeoutMillis(): number;
            readTimeoutMillis(): number;
        };
        blockedMutationRoutes(): string[];
        tracingConfig(): {
            darkTrafficTracingRatio(): number;
            useNoopTracer(): boolean;
        };
        mobileRouteFailuresToLogToSentry(): {
            route: string;
            endTimeMs: number;
        }[];
        eventsMigration(): {
            allDisabled(): boolean;
            domainsInMigration(): number[];
        };
        lunaDbNodeTargetLoad(): number;
        dataModelClientConfig(): DataModelClientConfigData;
        cellProxyingEnabled(): boolean;
        allowBetaCellProxying(): boolean;
        serviceAccountTreatedAsAdmin(): boolean;
        disableViewOnlyAPIWriteAccessFraction(): number;
        domainSelectionAppIds(): number[];
        domainSelectionHandleDisabledDomainsForAllUsers(): boolean;
        domainSelectionHandleDisabledDomainsForSelectedUsers(): number[];
        enableIntegrationsOAuthEndpoints(): boolean;
    };
    rolesApi(): {
        logRoleEvaluationResult(): number;
    };
    licensing(): {
        usageFrameworkOpensearchComparisonDeltaThreshold(): number;
        usageFrameworkOpensearchComparisonMaxIterations(): number;
        usageFrameworkOpensearchComparisonMaxIterationsSingleTarget(): number;
        usageFrameworkOpensearchComparisonSamplingRate(): number;
        usageFrameworkOpensearchComparisonBoundSizeMs(): number;
    };
    taskWritePermissionLevelScv(): {
        optimizationIsEnabled(): boolean;
    };
    scribed(): {
        host(): string;
        port(): number;
    };
    kinesis(): {
        host(): string;
        port(): number;
    };
    diagnostics(): {
        logOkvstoreWrites(): boolean;
        warnOnMissingOkvstoreObjectRecord(): boolean;
        missOnEmptyCacheReads(): number;
        percentRequestCountersToLog(): number;
        logPerfEvents(): boolean;
        sanitizePerfEvents(): boolean;
        slowQueryLogThresholdMs(): number;
        percentOfDbQueriesToLog(): number;
        percentOfDbQueriesToProfile(): number;
        percentOfLargeCustomersDbQueriesToProfile(): number;
        percentOfDbQueriesToProfileOverrides(): {
            regexp(): string;
            probability(): number;
        }[];
        globalStatusVariablesProfiling(): {
            redisLockSamplingRate(): number;
            maxConcurrentTransactions(): number;
            querySamplingRate(): number;
        };
        queryWarningsUseQueryNameContextPercent(): number;
        shouldProfileObjectsCloner(): boolean;
        databasesExcludedFromDbQueryProfiling(): string[];
        percentOfChangedAddressesToLog(): number;
        fractionOfDbConnectionsToLog(): number;
        percentOfSyncsToLogObjectLoadReasons(): number;
        dbQueryLoggingStatusCounters(): string[];
        syncTimeWarnMs(): number;
        logLocalMcacheDiffProbability(): number;
        scalarPropertiesEmptyCheckFraction(): number;
        logAtmModifications(): boolean;
        percentageOfDbQueriesCheckEmptyByTable(): Record<string, () => number>;
        percentageOfDbQueriesCheckEmptyByDb(): Record<string, () => number>;
        dbQueriesEmptyCrashByDb(): Record<string, () => boolean>;
        sqlScalarsLoaderSingleObjectPerQueryByDb(): Record<string, () => boolean>;
        sqlScalarsLoaderSingleObjectPerQueryByTable(): Record<string, () => boolean>;
        sqlScalarsLoaderSingleObjectPerQueryMaxObjects(): number;
        logDatabaseInfo(): {
            logLevel(): string;
            internalQueueSize(): number;
            internalQueueWarnThreshold(): number;
            otherDatabases(): {};
            methodsRunningTimeout(): number;
        };
        liveness(): {
            enabled(): boolean;
            defaultPercentage(): number;
            idToFrequencyOfHitEvents(): Record<string, () => number>;
            idToSkipStacktrace(): Record<string, () => boolean>;
            reportToAirpedal(): {
                enabledLoad(): number;
                deprecatedFieldsToReportToAirpedal(): string[];
                deprecationGroups(): string[];
            };
        };
        domainShardIsolationWarningFraction(): number;
        userShardIsolationWarningFraction(): number;
        shardIsolationWarningAnalysisFunctions(): string[];
        shardIsolationIgnoredContexts(): string[];
        maxTransactionTimeBeforeInfoMs(): number;
        maxTransactionTimeBeforeWarningMs(): number;
        logDisconnectedTransactionContext(): boolean;
    };
    ddeMaterializedDynamoDBConfig(): DdeMaterializedDynamoDBConfig;
    mlModelServiceSagemakerConfig(): MlModelServiceSagemakerConfig;
    search(): {
        _tiers(): Record<string, RawSearchTierConfig>;
        tiers(): Record<string, () => SearchTierInfo>;
        defaultSearchService(): string;
        searchServiceOverrides(): Record<string, () => string>;
        backupsS3Bucket(): string;
        activeTier?: () => string;
        secondaryTier?: () => string;
        secondaryTierQueryRatio(): number;
        warmUpSecondary(): boolean;
        enableIndexLogging(): boolean;
        disabledIndexingDomains(): {};
        disabledIndexingDomainsByTier(): Record<string, () => string[]>;
        blacklistedIndexingIds(): {};
        throttledIndexingIdsToPeriodMs(): Record<string, () => number | null>;
        indexUpdaterJobIdsWithTier(): [
        ];
        indexLaggingDatabaseWeight(): number;
        modifiedObjectIdsTable(): string;
        modifiedObjectIdsExtendedTable(): string;
        tiersToManuallyReindex(): string[];
        pausedManualReindexingTiers(): string[];
        processSparseRangesQuickly(): boolean;
        prodActiveTier(): null;
        prodDoubleReadTier(): null;
        _roleConfigurations(): {};
        roleConfigurations(): Record<string, () => {
            activeTier(): string;
            secondaryTierQueryRatio(): number;
            secondaryTier(): string;
        }>;
        opensearchTiersToSnapshot(): [
        ];
        tiersToValidate(): [
        ];
        typeaheadDelayMs(): number;
        skipPageDatabaseIds(): [
        ];
        _specialIndices(): Record<string, Record<number, string>>;
        activeTierDomainIds(): [
        ];
        allowRegularDoubleReadForDomain(): {};
        domainRouting(): {};
        domainsTop10(): [
        ];
        secondaryTierDomainIds(): [
        ];
        indexer(): {
            maxProcessBatchSize(): number;
            maxFanoutFactor(): number;
            remoteJobParallelism(): number;
            maxRemoteJobDepth(): number;
            maxIndexerLagMs(): number;
            delayStepMs(): number;
            tiersToUseEventStreamingFor(): [
            ];
            shouldPublishToStream(): boolean;
            manuallyReindexRateLimitByShard(): boolean;
            manuallyReindexObjectsMaxParallelJobsPerShard(): number;
            manuallyReindexRateLimitByDB(): boolean;
            manuallyReindexObjectsMaxParallelJobsPerDB(): number;
            rateLimitLoggingProb(): number;
            manuallyReindexBackOffJitterPercentage(): number;
            cacheSearchDocumentsProbability(): number;
            cacheKeyTTLInSeconds(): number;
            modifiedTimestampKeyTTLInSeconds(): number;
            recordModifiedTimeDiff(): boolean;
            doubleReadFromCache(): boolean;
            useCachingResultProbability(): number;
            enableCachingForAllTypes(): boolean;
            doubleReadFromDB(): boolean;
            logCacheMiss(): number;
            windowSizeByDB(): Record<string, () => number>;
            indexerRateLimiting(): {
                throttleTypeToWindowSize(): Record<string, () => number | null>;
                _throttleTypeToWindowSize(): Record<string, number>;
                throttleLimits(): Record<string, () => Record<string, () => number>>;
                _throttleLimits(): Record<string, Record<string, number>>;
                enableTaskRateLimiting(): boolean;
            };
            useReindexContactsForDUJob(): boolean;
            useReindexTeamsForDUJob(): boolean;
            stopReindexTeamsForDeactivatedUserInsideIndexer(): boolean;
            reindexTeamsBatchSize(): number;
            indexSystemTrashReason(): boolean;
            typeToSkipForDB(): Record<string, () => Record<string, () => boolean>>;
            _typeToSkipForDB(): Record<string, Record<string, boolean>>;
            indexAutomationStepEditedStoriesAndAutomationRecords(): boolean;
            indexCustomPropertyProtoSubmissions(): boolean;
            indexAllocationEffortByDay(): boolean;
            indexFormConfigurations(): boolean;
            indexAiTeammateTaskMemberships(): boolean;
            indexTaskPrivacySetting(): boolean;
            indexTaskMemberships(): boolean;
            indexCustomObjectTypes(): boolean;
            indexInheritedAccessPortfolioProperties(): boolean;
            customPropertyLoaderOrder(): string[];
            customPropertyLoaderOrderRatio(): number;
            indexDomainUserPartyLicensesByDivision(): boolean;
            useBatchedScalarPropertyReads(): boolean;
            indexAiTeammateProjectMemberships(): boolean;
            includeTrashedProjectsInProjectMembershipIds(): boolean;
            includeTrashedProjectsInGetProjectsForTasks(): boolean;
            reindexUsageRecordsForAutomationOwnerDuChange(): boolean;
            reindexUsageRecordsForAutomationOwnerDuChangeBatchSize(): number;
            indexConversationTrashedBy(): boolean;
            useKafkaIngress(): boolean;
            indexSplitSharedWithOrgTaskFields(): boolean;
        };
        kafkaConsumer(): {
            fetchWaitMaxMs(): number;
            connectTimeoutMs(): number;
            brokerAddress(): string;
        };
        validator(): {
            maxProcessBatchSize(): number;
            rjBatchSize(): number;
            defaultSamplePercentage(): number;
            rjSamplePercentage(): number;
            validateRJChanges(): boolean;
            _specialSamplePercentages(): Record<string, number>;
            specialSamplePercentages(): Record<string, () => number>;
            tiersToSkipIndexingForTesting(): string[];
            defaultIndexingSkipPercentageForTesting(): number;
            cleanUpJobMaxHScanIterations(): number;
            objectsToVerifyDataFraction(): number;
            loggingToScalyrProb(): number;
            rjValidationRetryWindowInSeconds(): number;
            defaultMaxRetries(): number;
            _disableFieldCheckTimestampMap(): Record<string, Record<string, number>>;
            disableFieldCheckTimestampMap(): Record<string, () => Record<string, () => number>>;
        };
        requestSizeCapForES(): number;
        maxChunksPerNoteText(): number;
        maxOpenSearchChunkSlotsForDeletion(): number;
        noteTextLimitSizeBytes(): number;
        cleanUpLegacyNoteDocuments(): boolean;
        potTextReadMembershipUseIndex(): boolean;
        potTextReadMembershipCompare(): boolean;
        tiersToDedupeIndexingFor(): string[];
        databaseIdsToAlwaysIndexFor(): string[];
        crashOnMissingDocumentVersion(): boolean;
        domainIdsToSkipForI32n(): [
        ];
        searchVersionMultiplier(): number;
        searchVersionShift(): number;
        indexingLagUpThreshold(): number;
        nestedPortfolioReindexingBlocklist(): number[];
        chartAggregationBlocklist(): {
            potIds(): number[];
            portfolioIds(): number[];
            teamIds(): number[];
        };
        chartAggregationBucketSize(): number;
        chartAggregationPrimaryBucketSize(): number;
        chartAggregationSecondaryBucketSize(): number;
        pastEventsForTimeInStageLimit(): number;
        timeInStageConsolidationThreshold(): number;
        teamReadTeamMembershipsWithFullMembers(): boolean;
        teamReadMemberCountByAccount(): boolean;
        enforceMaxClauseCountJS(): boolean;
        enforceMaxClauseCountScala(): boolean;
        icuTier(): null;
        icuRoleTier(): null;
        jsDoubleReadRatio(): number;
        jsDoubleReadTier(): null;
        jsDoubleReadCompareResultsRatio(): number;
        jsDoubleReadTierName(): string | null;
        scalaActiveTierVersion(): string;
        scalaDoubleReadTierVersion(): string;
        scalaDoubleReadRatio(): number;
        scalaDoubleReadTier(): null;
        skipDefaultDoubleReadsForPrimaryEkm(): boolean;
        scalaLogInfoSearchResponseRatio(): number;
        scalaLogInfoSearchRequestRatio(): number;
        scalaLogInfoSearchErrorRatio(): number;
        scalaLogSearchQueryLatencyScalyrRatio(): number;
        skipIndexingDatabaseList(): [
        ];
        logToScalyrTierList(): string[];
        logESNon200ResponseRate(): number;
        logDUContactReindexRate(): number;
        logDUTeamReindexRate(): number;
        searchExplainAndLogQueryResponseProbability(): number;
        excludeNonDomainDatabasesFromIndexing(): boolean;
        reindexProjectAfterTeamOrPrivacyChanged(): boolean;
        reindexPTCAfterTeamOrPrivacyChanged(): boolean;
        projectMembershipBatchSize(): number;
        projectMembershipsMaxResults(): number;
        teamProjectMembershipBatchSize(): number;
        taskEventBatchSize(): number;
        minLatencyToRecordIndexingQuery(): number;
        domainUserPreQuerySize(): number;
        projectPreQuerySize(): number;
        rescoreWindowSizeA(): number;
        rescoreWindowSizeB(): number;
        searchGridRescoreWindowSizeA(): number;
        searchGridRescoreWindowSizeB(): number;
        runMigrationUtilsInCells(): boolean;
        logNullKeysWarning(): boolean;
        semanticSearchResultSize(): number;
        semanticSearchOverfetchRatio(): number;
        semanticSearchLocaleBoostFactor(): number;
        elasticSearchBoost(): {
            tasksAdvancedSearchBoost(): {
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
            };
            projectsAdvancedSearchBoost(): {
                lastModifiedScale(): number;
                lastModifiedOffset(): number;
                lastModifiedDecay(): number;
                title(): number;
                currentUserIsMember(): number;
                nameLight(): number;
                nameHeavy(): number;
            };
            conversationsAdvancedSearchBoost(): {
                lastModifiedScale(): number;
                lastModifiedOffset(): number;
                lastModifiedDecay(): number;
                title(): number;
                description(): number;
                comments(): number;
                currentUserIsMember(): number;
                nameLight(): number;
                nameHeavy(): number;
            };
            portfoliosAdvancedSearchBoost(): {
                nameLight(): number;
                nameHeavy(): number;
                currentUserIsMember(): number;
            };
            goalsAdvancedSearchBoost(): {
                nameLight(): number;
                nameHeavy(): number;
                currentUserIsMember(): number;
            };
            teamsAdvancedSearchBoost(): {
                nameLight(): number;
                nameHeavy(): number;
                currentUserIsMember(): number;
            };
            notesAdvancedSearchBoost(): {
                lastModifiedScale(): number;
                lastModifiedOffset(): number;
                lastModifiedDecay(): number;
                nameLight(): number;
                nameHeavy(): number;
                currentUserIsMember(): number;
                text(): number;
            };
            tasksTypeaheadBoost(): {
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
            };
            projectsTypeaheadBoost(): {
                lastModifiedScale(): number;
                lastModifiedOffset(): number;
                lastModifiedDecay(): number;
                title(): number;
                isNotArchived(): number;
                recentProjectActivity(): number;
                isMember(): number;
            };
            conversationsTypeaheadBoost(): {
                lastModifiedScale(): number;
                lastModifiedOffset(): number;
                lastModifiedDecay(): number;
                title(): number;
                isFollower(): number;
                creationTimeScale(): number;
                creationTimeOffset(): number;
                creationTimeDecay(): number;
            };
            teamsTypeaheadBoost(): {
                lastModifiedScale(): number;
                lastModifiedOffset(): number;
                lastModifiedDecay(): number;
                hasMoreThanOneMember(): number;
                title(): number;
                isMember(): number;
                isEndorsed(): number;
            };
            usersTypeaheadBoost(): {
                lastModifiedScale(): number;
                lastModifiedOffset(): number;
                lastModifiedDecay(): number;
                title(): number;
                firstName(): number;
                isInternalUser(): number;
                isTopContact(): number;
            };
            goalsTypeaheadBoost(): {
                lastModifiedScale(): number;
                lastModifiedOffset(): number;
                lastModifiedDecay(): number;
                title(): number;
                creationTimeScale(): number;
                creationTimeOffset(): number;
                creationTimeDecay(): number;
            };
            portfoliosTypeaheadBoost(): {
                lastModifiedScale(): number;
                lastModifiedOffset(): number;
                lastModifiedDecay(): number;
                creationTimeScale(): number;
                creationTimeOffset(): number;
                creationTimeDecay(): number;
                title(): number;
                isMember(): number;
                isNotArchived(): number;
                recentPortfolioActivity(): number;
            };
            briefsTypeaheadBoost(): {
                lastModifiedScale(): number;
                lastModifiedOffset(): number;
                lastModifiedDecay(): number;
                title(): number;
            };
            projectTemplateConfigurationsTypeaheadBoost(): {
                lastModifiedScale(): number;
                lastModifiedOffset(): number;
                lastModifiedDecay(): number;
                title(): number;
            };
            customPropertyAbstractProtoTypeaheadBoost(): {
                lastModifiedScale(): number;
                lastModifiedOffset(): number;
                lastModifiedDecay(): number;
                title(): number;
            };
        };
        objectsToPeriodicallyCrawl(): [
        ];
        fixTaskCommentIndexing(): boolean;
        commentSizeLimitInBytes(): number;
        truncateCommentsBySize(): boolean;
        reorderDivisionAdminshipsQuery(): boolean;
        useIndexCustomPropertyEnumValuesQuery(): boolean;
        useIndexCustomPropertyNumberValuesQuery(): boolean;
        useStraightJoinTaskIndexerReadColumnsForObjectsQuery(): boolean;
        useBatchedRichPreviewsForCommentsQuery(): boolean;
        usePaginatedProjectMembershipsQuery(): boolean;
        useRedoShardStartTime(): boolean;
        stopCJCompletionAlertTimeSec(): number;
        populateCustomId(): boolean;
        populateCustomIdFieldProtoId(): boolean;
        indexCustomPropertyEmbeddings(): boolean;
        indexReferenceValues(): boolean;
        taskEmbeddingIndexingSearchTiers(): string[];
        _embeddingFieldTagToTierMapping(): Record<string, string>;
        _embeddingFieldMappingOverrides(): Record<string, string[]>;
        _embeddingFieldTierAllowlist(): Record<string, string[]>;
        experiments(): {
            eligibleIdS3Path(): string;
            semanticAdvancedSearchEligibleDomainFile(): string;
            semanticRagEligibleDomainFile(): string;
            enableExperimentEligibilityCheck(): boolean;
            enableExperimentEligibilityCheckInTreatment(): boolean;
        };
        writeNameTranslationsHeavy(): boolean;
        useDveForEmail(): {
            allowedDomainIds(): number[];
            always(): boolean;
        };
        useIndexByTeamProjectTemplatesQuery(): boolean;
        writePortfolioMemberTeams(): boolean;
        shouldIndexDomainUserRbacRole(): boolean;
        domainUserRbacRoleReindexRate(): number;
        esFilterAsPartOfQuery(): boolean;
        useInheritedAccessPortfolioIndexes(): boolean;
        searchQueryLogsSampleRate(): number;
        removeTrashedObjectOwnerFilterForDomainAdmin(): boolean;
        removeTrashedObjectOwnerFilterForAllUsers(): boolean;
    };
    biztech(): {
        bugsnagEnabled(): boolean;
        salesforce(): {
            login(): {
                instance(): string;
                username(): string;
            };
            host(): string;
        };
    };
    apiEvents(): {
        modifiedObjectIdsTable(): string;
        dynamoDbRequestTimeout(): number;
        dynamoDbMaxRetries(): number;
        doubleOpAllowedUserList(): [
        ];
        doubleOpAllowedDomainFractions(): {};
        doubleOpFractionPerAllUsers(): number;
        logFreezeFractionAllUsers(): number;
        shouldReturnResultsFromDynamoDbOnlyUserList(): [
        ];
        emitAddedForAtms(): number;
        dynamodbShouldLogOp(): boolean;
        logOpsTimeTaken(): number;
        opEventualConsistencyFraction(): {
            getBatchResourceConsumers(): number;
            getResourceConsumers(): number;
        };
        activatedAt(): number;
        unprocessedKeysNumRetries(): number;
        unprocessedKeysBaseBackoffMs(): number;
        useDAX(): number;
        daxEndpoints(): string[];
        creationToDeliveryTimeLogThreshold(): number;
        distributionToDeliveryTimeLogThreshold(): number;
        bannedResourceIdsForDistribution(): number[];
        beta(): {
            databaseIds(): string[];
            domainIds(): number[];
        };
    };
    apiWorkspaceEvents(): {
        databaseIds(): string[];
        domainIds(): number[];
        beta(): {
            domainIds(): number[];
        };
        cursorExpireSeconds(): number;
        distributorMaxEventAgeMs(): number;
        snapshotDomainIds(): number[];
        snapshotBackupDomainIds(): number[];
    };
    db(): {
        databaseShardIdBaseValueConstant(): number;
        databaseShardIdValueRange(): number;
        modifiedObjectIdsTables(): string[];
        modifiedObjectsExtendedFieldsToWrite(): Record<string, () => string[]>;
        skipTaggedModifiedObjects(): boolean;
        defaultRdsParameterGroupName(): null;
        useMigrationLocksProbability(): number;
        maxActiveMysqlConnectionsBeforeThrottleRemoteJobs(): number;
        maxMysqlConnectionsBeforeThrottleRemoteJobs(): number;
        maxMasterDbLoadBeforeThrottleRemoteJobs(): string;
        maxMysqlConnectionsBeforeKillRemoteJobs(): number;
        maxMasterDbLoadBeforeKillRemoteJobs(): string;
        maximumAllowedConnections(): number;
        maximumAllowedConnectionsMasterShard(): number;
        alwaysCheckMasterDbMaximumAllowedConnections(): boolean;
        alwaysCheckMasterShardMaximumAllowedConnections(): boolean;
        useDbHealthOverloadLevel(): boolean;
        readDbHealthOverloadLevel(): boolean;
        queryCostWarnDefaultMetricThreshold(): number;
        queryCostWarnMetricThresholds(): [
            string,
            number
        ][];
        queryCostLogToAxiomRatio(): number;
        excessiveMetricPageLevel(): number;
        maxConnectRetries(): number;
        reconnectRetryMaxDelayMs(): number;
        shardedDbHelperRefreshIntervalMs(): number;
        shardsWithDuplicatedDataInRedis(): readonly number[];
        readScalarsFromAllTablesFraction(): number;
        holdConnectionToMainDbDuringSyncProb(): number;
        _databases(): Record<string, {
            allow_new_shards: boolean;
            id: string;
            shard_types: string[];
            skipConnectionValidation?: boolean;
        }>;
        databases(): Record<number | string, () => FunctionizedDatabase>;
        replicas(): Record<number | string, () => FunctionizedDatabase | null>;
        skipSchemaValidationTables(): [
        ];
        shards(): {
            master(): number;
            masterShard(): number;
            idAllocator(): number;
            defaultForMasterShard(): number;
            distributedJobsDefault(): number;
            crossClusterMigrationHub(): number;
        };
        specialDatabases(): {
            masterDb(): number;
            masterShardDb(): number;
            idAllocator(): number;
            defaultForMasterShard(): number;
            distributedJobsDefault(): number;
            crossClusterMigrationHub(): number;
            commToGovMigrationCommInterimHub(): number;
            expectedMutationsTracker(): number;
            expectedMutationsTrackerDoubleWriteDb(): number;
            phoenixDbs(): number[];
            phoenixSalesDemoDbs(): number[];
            phoenixProductTestingDbs(): number[];
            nudDb(): number;
        };
        charQueriesNoBinaryCastPercentByName(): Record<string, () => number>;
        charQueriesNoBinaryCastEmitMetrics(): Record<string, () => boolean>;
        rankQueriesWithoutCastBinary(): boolean;
        rankQueriesWithoutCastBinaryPctByDb(): Record<string, () => number>;
        imodifiedObjectsLogDuplicateEntries(): boolean;
        imodifiedObjectsSkipDuplicateEntries(): boolean;
        reconnectDelayOnConnectFailurePerDBInSeconds(): Record<string, () => readonly number[]>;
        reconnectDelayOnConnectFailureInSecondsWithSharedDbsHeld(): number;
        shardMigrationSkipPotItems(): boolean;
        shardMigrationAddTableTag(): boolean;
        deleteOldRdsSnapshots(): {
            enableDeletion(): boolean;
            deletionThresholdDays(): number;
        };
        exportRdsSnapshotsToS3(): {
            isoWeekdayToExport(): number;
            exportEnabledByDb(): Record<string, () => boolean>;
            databasesToIgnore(): string[];
        };
        databaseNumbersWithDisabledShardInfoCaching(): number[];
        useSecureCredentials(): boolean;
        reservedRanges(): null;
        creationTimeoutS(): number;
        defaultAuroraClusterParameterGroupName(): string | null;
        dbIdPrefix(): string;
        handlerReadKeyQueryNamesToMonitor(): string[];
    };
    bannedUserIdMap(): Record<string, () => boolean>;
    bannedSessionIdMap(): {};
    killSessionsCreatedEarlierThanMs(): number;
    relatedItemsSearch(): {
        defaultSettings(): null;
    };
    temporaryMinimumReleaseRevisions(): {
        statelessRoutes(): [
        ];
    };
    rank(): {
        rankQueriesWithoutCastBinary(): boolean;
    };
    rasEngine(): {
        state(): string;
    };
    idAllocationAOT(): {
        minimumIdsPerNode(): number;
        idsPerBlock(): number;
        idAllocationMonitorTimeoutS(): number;
        idAllocationSleepTimeS(): number;
        client(): {
            maxIdRequestSize(): number;
            sleepTime(): number;
            newCodePathFraction(): number;
            preventUnsafeAllocation(): boolean;
            failurePercentage(): number;
            idAllocationServerRetries(): number;
            idAllocationServerInitialBackoffMs(): number;
            idAllocationServerMaxBackoffMs(): number;
            idAllocationServerBackoffMultiplier(): number;
        };
    };
    inbox(): {
        allowPercentageOfUsers(): number;
        disablePushNotifications(): boolean;
        enforceNotificationLimitOnCreationFraction(): number;
        inboxCount(): {
            maxNotificationsBeforeFiltering(): number;
        };
        inboxDot(): {
            initialFetchSize(): number;
            maxNotificationsBeforeFiltering(): number;
            numNotificationsToStabilize(): number;
            roundTripLimit(): number;
        };
        enforceNotificationLimit(): {
            maxNotificationsPastFmart(): number;
            newQueryFraction(): number;
        };
        suppressNotifications(): [
        ];
    };
    projectConversationsPage(): {
        conversationAgeLimitDaysByProject(): Record<string, () => number>;
    };
    publicFeed(): {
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
    };
    stories(): {
        consolidation(): {
            tryConsolidateStory(): {};
        };
        recommendations(): {
            addCollaboratorsToProjectStory(): {
                minProjectAgeDays(): number;
                maxProjectAgeDays(): number;
                maxProjectsToQuery(): number;
            };
        };
    };
    notifications(): {
        storyTypesBannedFromCreatingNotifications(): string[];
        synchronousCreationTimeGoalMillis(): number;
        forceNotificationCreationCheckpointInScheduledIncrementalJobAlways(): boolean;
        forceNotificationCreationCheckpointInScheduledIncrementalJobForStoryTypes(): string[];
        alwaysScheduleCreationWhen(): {
            recipientListProbeLargerThan(): number;
            creatorInMutationStartedMoreThan(): number;
        };
        parallelizeNotificationCreation(): {
            maxBatchSize(): number;
            numberOfParallelWorkItems(): number;
            thresholdToParallelize(): number;
            stopParallelizingAfterNumRecipients(): number;
            overridesByStoryType(storyType: string, defaultValue: EmptyObject): {
                maxBatchSize?(): number;
                numberOfParallelWorkItems?(): number;
                thresholdToParallelize?(): number;
                stopParallelizingAfterNumRecipients?(): number;
            };
        };
        storyTypesToCreateNotificationsWithNoAc(): string[];
        largeRecipientLists(): {
            dropAfterNumRecipients(): number;
            overridesByStoryType(storyType: string, defaultValue: EmptyObject): {
                dropAfterNumRecipients?(): number;
            };
        };
        useCheckpoint(): {
            loadScvFraction(): number;
            skipComparisonAndUseScv(): boolean;
            useScvAfterComparisonFraction(): number;
            comparisonLimit(): number;
            skipInitialProbesFraction(): number;
            probeRequestMaxSize(): number;
            overridesByStoryType(storyType: string, defaultValue: EmptyObject): {
                minimumReleaseForLoadingScv?(): string;
                loadScvEnabledFraction?(): number;
                minimumReleaseForUsingScv?(): string;
                skipComparisonAndUseScv?(): boolean;
                useScvAfterComparisonFraction?(): number;
                comparisonLimit?(): number;
                skipInitialProbesFraction?(): number;
                probeRequestMaxSize?(): number;
            };
            logRecipientDecisions(): {
                logForCreatorIds(): number[];
                logForRecipientIds(): number[];
                logForStoryTypes(): string[];
                fallbackFraction(): number;
            };
        };
        domainUserNotificationPropertiesUpdateMinimumValueStalenessMillis(): number;
        domainUserNotificationPropertiesUpdateConcurrencyLockTimeoutMillis(): number;
        shareableDomainUserMembershipLoadLimit(): number;
        useIncrementalRemoteJobsForUpdatingNotificationProperties(): boolean;
        notificationProperties(): {
            limiter(): {
                enabledFraction(): number;
                windowPeriodMs(): number;
            };
        };
        settings(): {
            backfill(): {
                bisectBatchAfterNumFailures(): number;
            };
            computed(): {
                alwaysRefreshFraction(): number;
                bisectBatchAfterNumFailures(): number;
            };
        };
        threadSizing(): {
            countNotificationsInThreadFraction(): number;
            countNotificationsInThread(): {
                atMostOncePerThreadEveryMs(): number;
            };
            cleanup(): {
                batchSizeForUntrashed(): number;
                batchSizeForAll(): number;
                targetSize(): number;
                notificationCountThreshold(): {
                    low(): number;
                    high(): number;
                };
                enabledFraction(): number;
                perDomainLimiting(): {
                    enabled(): boolean;
                    lockDomainBeforeThread(): boolean;
                    veryLargeThreadSize(): number;
                    secondChanceForVeryLargeThreadsInDomains(): number[];
                };
                onlyAllNotificationsQuery(): boolean;
                deleteClonedObjectRecordsEnabled(): boolean;
                deleteDesktopPushNotificationsEnabled(): boolean;
                deletePartitionClassificationRecordsEnabled(): boolean;
            };
        };
        banlists(): {
            inboxNotifications(): {
                domains(): number[];
                nullCreatorsInDomains(): number[];
                creatorUsersAndDomainUsers(): number[];
                recipientUsersAndDomainUsers(): number[];
                stories(): number[];
                storyParentObjects(): number[];
                taskAddedToListStoryIndirectObjects(): number[];
            };
            emailAndPush(): {
                domains(): number[];
                nullCreatorsInDomains(): number[];
                creatorUsersAndDomainUsers(): number[];
                recipientUsersAndDomainUsers(): number[];
                stories(): number[];
                storyParentObjects(): number[];
                taskAddedToListStoryIndirectObjects(): number[];
            };
            banlistExceptions(): {
                allowlistEmailTypes(): {
                    default(): string[];
                    overrideByDomain(domainId: string, defaultValue: string[]): string[];
                    overrideByCreatorUser(domainId: string, defaultValue: string[]): string[];
                    overrideByRecipientUser(domainId: string, defaultValue: string[]): string[];
                };
            };
        };
        singleParentNotificationEmailJob(): {};
        logNotificationMlscoreForDataScienceIncrementalRemoteJob(): {
            useMlRankForLogging(): {
                enabled(): boolean;
                maxAttempts(): number;
            };
        };
        batchNotificationEmailRemoteJob(): {
            maxNumberOfNotifications(): {
                loaded(): number;
                processed(): {
                    default(): number;
                    forGuests(): number;
                };
            };
            reschedules(): {
                dueToProcessingLimit(): {
                    delayMs(): number;
                };
                maxNumber(): {
                    toWarn(): number;
                    toAbort(): number;
                };
                jitterMinutes(): {
                    forRelativeToNow(): number;
                    forNextEligibleLocalTimeOfDay(): number;
                    forNextEligibleWeekdayLocalTimeOfDay(): number;
                };
            };
            dropAncientNotifications(): {
                minimumAgeMs(): number;
            };
            lock(): {
                timeoutMinutes(): number;
                shouldRetryIfLocked(): boolean;
            };
            tracing(): {
                samplingRatio(): number;
            };
            experiments(): {
                batchDtoVariantA(): {};
                batchDtoVariantB(): {
                    workdayLocalHourOfDayStart(): number;
                    workdayLocalHourOfDayEnd(): number;
                    minimumNotificationAgeForEligibilityMinutes(): number;
                };
            };
            sortNotificationByMlRank(): {
                enabled(): boolean;
                maxAttempts(): number;
            };
            useMlRankForBatching(): {
                enabled(): boolean;
                maxAttempts(): number;
            };
        };
        excludePermanentlyTrashedStoriesQueries(): boolean;
        pushNotificationRendering(): {
            disabled(): {
                all(): boolean;
                storyBacked(): boolean;
                badgeUpdate(): boolean;
                individualClearing(): boolean;
                ios(): boolean;
                android(): boolean;
                browser(): boolean;
                desktop(): boolean;
                slack(): boolean;
                msTeams(): boolean;
            };
            intentionalLagMs(): number;
            maxLagMinutes(): number;
            pushSubscriptionDenormalization(): {
                pushSubscriptionEdit(): {
                    delayMs(): number;
                };
            };
        };
    };
    communications(): {
        domainDoNotContactList(): number[];
    };
    broadcastCapable(): {
        countRecipients(): {
            maxRankLoads(): number;
            maxSamples(): number;
        };
    };
    summaryNotificationsScheduler(): {
        enabledProviders(): string[];
        additionalDryRunProviders(): string[];
        skipDomainUserIds(): number[];
        skipUserIds(): number[];
        shouldCheckThatShardIsInCurrentDb(): boolean;
        asanaAcademyCourseCompletionScheduler(): {
            runAsanaAcademySchedulerOnUsersWithActivityInLastNumDays(): number;
        };
        allowEdsFractions(): {
            realRuns(): {
                default(): number;
                perProviderOverrides(provider: string, defaultValue: number): number;
            };
            dryRuns(): {
                default(): number;
                perProviderOverrides(provider: string, defaultValue: number): number;
            };
        };
        shouldPreventLogEnrollment(): {
            default(): boolean;
            perProviderOverrides(provider: string, defaultValue: boolean): boolean;
        };
        collectiveJobSettings(): {
            maxWorkersPerDb(): number;
            _maxWorkersPerDbOverrides(): Record<`luna_${number}`, number>;
            batchSize(): number;
            timeBetweenSchedulerRunsMs(): number;
        };
        summaryEmail(): {
            dto(): {
                edsTopic(): string;
                populationA(): {
                    dtoProperty(): "first_session_hour_p10" | "first_session_hour_p25" | "first_session_hour_p50";
                    minHourOfDay(): number;
                    maxHourOfDay(): number;
                    baseAdvanceMinutes(): number;
                    maxAdditionalAdvanceMinutes(): number;
                };
            };
        };
        summaryInboxNotification(): {};
        skipDomainIds(): {
            forAllSources(): number[];
            fallReleaseRecommendationStoryDomainIdBlacklist(): number[];
        };
    };
    indexes(): {
        _disabled(): string[];
        disabled(): string[];
    };
    structuredLogging(): {
        samplingRatios(): {
            category: () => string;
            ratio: () => number;
        }[];
    };
    remoteJobs(): {
        overrides(): {
            domain(): number;
            jobName(): string;
            chunkSize(): number;
        }[];
        schedulingEnabled(): boolean;
        minDesiredReplicaCount(): number;
        maxDesiredReplicaCount(): number;
        redisReportedInvalidatorPubSubLagNamespace(): string;
        redisReportedInvalidatorPubSubLagPrefix(): string;
        shouldPublishPubSubLagToRedis(): boolean;
        shouldThrottleBasedOnPubSubLagToRedisForAllDatabases(): boolean;
        shouldThrottleBasedOnPubSubLagToRedisForSpecificDatabases(): string[];
        redisReportedInvalidatorPubSubLagThrottlingThresholdLowerBoundS(): number;
        redisReportedInvalidatorPubSubLagThrottlingThresholdUpperBoundS(): number;
        jobPriorityCutoffForPubSubThrottling(): number;
        incrementalJobs(): {
            maxRetries(): {
                default(): number;
                workflowKitsIncrementalWorkJob(): number;
                objectExportIncrementalActorRemoteJob(): number;
                trashChildrenIncrementalWorkUserRemoteJob(): number;
            };
            releaseLockWorkItems(): string[];
            transactionTimeGoal(): Record<string, () => number>;
            propertiesWrittenBudget(): Record<string, () => number>;
            _propertiesWrittenBudget(): Record<string, number>;
            newDeserializationDomainIds(): number[];
        };
        rawJobs(): {
            maxRetries(): {
                default(): number;
                asyncSideEffectsRemoteJob(): number;
            };
            _maxRetries(): {
                default: number;
            };
            allowedToRunIncrementalWork(): string[];
        };
        completedJobsTable(): {
            allowedCJsAndDjs(): string[];
            writeRatio(): number;
        };
        exportToCsvRemoteJob(): {
            maxItems(): {
                default(): number;
                portfolio(): number;
                search(): number;
            };
            maxRuntimeMinutes(): number;
        };
        workerOptions(): {
            minIdleSleepTime(): number;
            maxIdleSleepTime(): number;
        };
        _workerOptions(): {
            minIdleSleepTime: number;
            maxIdleSleepTime: number;
        };
        runOnThrottleMethod(): boolean;
        backlinkStorySynchronousCreationTimeGoalMillis(): number;
        concurrencyWithState(): {};
        structuredLoggerFraction(): number;
        jobRowAcquisitionRedisLockEnabled(): boolean;
        jobRowAcquisitionRedisLockTtlMs(): number;
        maxRunsPerWorker(): number;
        maxMemoryLeakMb(): number;
        maxWorkers(): number;
        skipPubsubOnNonOkvTransactions(): boolean;
        resourceManagement(): {
            redisAggregatedLogging(): {
                sampleMessageQueueSize(): number;
                numShardsForProdVPCMessageQueue(): number;
                bufferPeriodS(): number;
                samplingRate(): number;
                messageQueueSamplingRate(): number;
                emitToScalyr(): boolean;
                minMsForLogging(): number;
                loggingWindowSizeS(): number;
            };
            throttledScheduler(): {
                useLocalJobId(): Record<string, () => boolean>;
                useShouldThrottleGroupPercentage(): number;
                enabledJobTypesFraction(): number;
                blockListForJobs(): string[];
                forceThrottledQueueJobList(): string[];
                forceThrottledQueueByJobAndDb(): Record<string, () => Record<string, () => boolean>>;
                _forceThrottledQueueByJobAndDb(): Record<string, Record<string, boolean>>;
                turnOnByDefaultForDbs(): boolean;
                defaultRowsToMoveOver(): number;
                maxMovedRowsLimit(): number;
                maxMovedRowsLimitByJobAndDB(): Record<string, () => Record<string, () => number>>;
                _maxMovedRowsLimitByJobAndDB(): Record<string, Record<string, number>>;
                newJobRatio(): number;
                newJobRunTimeCutOffInSeconds(): number;
                jobsAndDbsToUseCustomKey(): Record<string, () => Record<string, () => boolean>>;
                _jobsAndDbsToUseCustomKey(): Record<string, Record<string, boolean>>;
                executeThrottledQueuePathPerDb(): Record<string, () => boolean>;
                _executeThrottledQueuePathPerDb(): Record<string, boolean>;
                enabledJobTypesFractionForNonDomainShardedDbs(): Record<string, () => number>;
                futureJobs(): {
                    enabledPercent(): number;
                    allowedTypes(): string[];
                    allowAllTypes(): boolean;
                    lookAheadTimeMs(): number;
                };
                highCardinalityJobList(): string[];
                minGroupReevaluationMs(): number;
                batchReadFromRedis(): boolean;
                useCellWorkerTimeCoefficient(): boolean;
                dbHealthServiceEnabled(): boolean;
                dbHealthServiceEnabledDbs(): Record<string, () => boolean>;
                dynamicThreshold(): {
                    targetCpuPercent(): number;
                    vcpuToMysqlMsCoefficient(): number;
                    applyExtraResources(): boolean;
                    applyExtraResourcesForDb(): Record<string, () => boolean>;
                };
                moveFailedJobsToThrottledQueue(): boolean;
                moveFailedJobsToThrottledQueueMinFailures(): number;
            };
            runtimeIRM(): {
                rescheduleDelayCoefficient(): number;
                defaultNoopAndDelay(): boolean;
                maxDelayCapS(): number;
                blockOnAbsoluteLimit(): boolean;
                jobsThrottledPerSecondCapDefault(): number;
                jobsThrottledCapDbOverride(): Record<string, () => number>;
                numWindowsForwardRescheduled(): number;
                noopAndDelay(): Record<string, () => boolean>;
                runTimeMaxWorkersMultiplier(): Record<string, () => number>;
            };
            allowListForJobsForNonDomainShardedDbs(): Record<string, () => string[]>;
            countersToTrack(): string[];
            throttleOnRjWorkerTime(): boolean;
            useIRMRedisCluster(): boolean;
            nonDomainShardedDBs(): string[];
            throttleByCJID(): boolean;
            throttleByCJIDOverrideByJobName(): Record<string, () => boolean | null>;
            minOverloadRatioForLogging(): number;
            delayAlertThresholdMs(): number;
            delayAlertJobOverride(): Record<string, () => number>;
            throttlingExemptList(): string[];
            maxWorkersOverride(): Record<string, () => number>;
            consumptionRateThresholdsPerS(): Record<string, () => number>;
            cellConsumptionRateThresholdsPerS(): Record<string, () => number>;
            maxThrottlingDelayMinutes(): number;
            disableRuntimeIRM(): boolean;
            executeRemoteJobThrottlingPath(): boolean;
            executeRemoteJobThrottlingPathPercent(): number;
            executeRemoteJobThrottlingPathPerDb(): Record<string, () => boolean>;
            executeRemoteJobThrottlingPathWrites(): boolean;
            executeRemoteJobThrottlingPathPerDbWrites(): Record<string, () => boolean>;
            executeRemoteJobThrottlingPathPerJob(): Record<string, () => boolean>;
            numWindows(): number;
            timePeriodSec(): number;
            executionGroupLookBackNumWindows(): number;
            executionGroupLookBackTimePeriodSec(): number;
            maxConsumptionThresholdPercentage(): number;
            lookBackNumWindows(): number;
            lookBackTimePeriodSec(): number;
            enableCollectiveJobThrottlingCodePath(): boolean;
            excludedCollectiveJobTypes(): string[];
            windowizeThrottling(): boolean;
            _runtimeRatioThreshold(): Record<string, number>;
            _ratioMetricsSamplingRatio(): Record<string, number>;
            enableInNonProd(): boolean;
        };
        smartScheduling(): {
            enabled(): boolean;
            maxRampSteps(): number;
            peakTrafficBehaviourEnabled(): boolean;
            peakTrafficStartHourUTC(): number;
            peakTrafficEndHourUTC(): number;
            peakTrafficMaxWorkersOverride(): number;
            peakTrafficBatchSizeOverride(): number;
            peakTrafficSchedulerIntervalMs(): number;
            applyDecisionsForCJsEnabled(): boolean;
            minutesBetweenRampSteps(): number;
            jobNamesToSkip(): string[];
            _jobNamesToSkipPerDatabase(): Record<string, string[]>;
            jobIdsIgnoringDaysOfWeekOverride(): string[];
            overrideDaysOfWeekToRunJob(): Record<string, () => {}>;
            databaseDenyListForDayOfWeekOverrides(): Record<string, () => string[]>;
            _databaseDenyListForDayOfWeekOverrides(): Record<string, string[]>;
            redisTtlSeconds(): number;
            structuredLogEnabled(): boolean;
        };
        closeDbConnectionsIdleTimeMs(): number;
        closeRedisConnectionsIdleTimeMs(): number;
        disconnectDBConnectionForDBAndJobNames(): string[];
        _disconnectDBConnectionForDBAndJobNames(): string[];
        forceGcEveryJobAfterCollectingMemoryMetrics(): boolean;
        memoryMetricsFirstJob(): number;
        selectJobRowLimit(): number;
        jobRowLimitByHealth(): {};
        jobRowLimitByHealthDbOverride(): {};
        msBetweenRepopulatingRedisQueue(): number;
        databasesToSkip(): string[];
        workStoreTooLargeWarningToCrashMultipliers(): Record<string, () => number>;
        _workStoreTooLargeWarningToCrashMultipliers(): Record<string, number>;
        workStoreCharacterWarningLength(): number;
        defaultDistributedJobShardId(): number;
        disabledJobTypes(): string[];
        blockedJobTypes(): string[];
        _blockedJobTypesByDomain(): Record<string, string[]>;
        blockedJobTypesByDomain(): Record<string, () => string[]>;
        _disabledJobIdsByDb(): Record<string, number[]>;
        disabledJobIdsByDb(): Record<string, () => number[]>;
        cleanupFailingJobs(): {
            batchSize(): number;
            failureThresholds(): {
                default(): number;
            };
            defaultCleanupEnabled(): boolean;
            cleanupFailingJobsEnabled(): boolean;
            blacklistJobs(): string[];
            deletedJobsExpirationDays(): number;
            deletedJobsMaxDeletions(): number;
            whitelistDatabases(): [
            ];
        };
        promoteTasksBatchSize(): number;
        promoteTasksLookAheadMin(): number;
        promoteTasksWorkerDryRun(): boolean;
        promoteTasksDomainIdBlacklist(): number[];
        recordEmailDurationFraction(): number;
        summaryEmailRemoteJobV2EnabledList(): [
        ];
        summaryPushNotificationRemoteJobEnabledList(): [
        ];
        logHostname(): boolean;
        summaryNotificationsUserIdBlacklist(): number[];
        summaryNotificationsDomainIdBlacklist(): number[];
        domainsForDelayedDUDenormalizations(): number[];
        allObjectsDistributedJobs(): {
            shardIdBlacklist(): number[];
            objectIdBlacklist(): [
            ];
        };
        maxJitterTimeSecondsByJobOverrides(): Record<string, () => number>;
        _maxRunTimeSecondsByJobOverrides(): Record<string, number>;
        maxRunTimeSecondsByJobOverrides(): Record<string, () => number>;
        rebalanceJobs(): {
            blockedListIds(): number[];
            incrementalChunkSize(): number;
            enableSuffixOrderingForListIds(): number[];
            enableSuffixOrderingForIndexes(): string[];
        };
        bestEffortCreationTimeoutMs(): number;
        schedulerDatabaseQueryDeadline(): number;
        remoteJobQueueRedisCluster(): string;
        jobsTable(): string;
        redisJobQueuePrefix(): string;
        schedulerSleepInTimeMilliSeconds(): number;
        schedulerActiveConnectionSleepTimeInMilliSeconds(): number;
        remoteJobDatabaseUser(): string;
        logRateLimitHitInWorkItemFraction(): number;
        reconcileRegionalStateWaitTime(): number;
        toRemoveUnusedVerboseMetadataFields(): boolean;
        updateDmmCjProgressIntervalInMinute(): number;
        checkStuckCJWorker(): boolean;
        checkStuckCJWorkerIntervalInMinute(): number;
        pendingCJWorkerAttemptLimit(): number;
        collectiveJobsMaxWorkersPerDb(): number;
        collectiveJobs(): {
            partitionSync(): {
                getGovJobsLambda(): {
                    name(): string;
                    alias(): string;
                };
                postGovJobsLambda(): {
                    name(): string;
                    alias(): string;
                };
            };
            reportingReconciler(): {
                reportingProjectId(): number;
                reportingDomainId(): number;
                remoteJobBotDomainUserId(): number;
                slackChannelsForReporting(): string[];
            };
            forceReadAllCollectiveJobs(): boolean;
            zeroDuplicateIterationsInMobjIterator(): boolean;
            maxDelayIsInfinityByDefault(): boolean;
            cjRegionalControllerDbTimeoutMs(): number;
            shouldSyncGov(): boolean;
            shouldSyncRegionalToGlobal(): boolean;
            shouldSyncCJReporting(): boolean;
            shouldAssignCJReportingTasks(): boolean;
            cjFailedJobsReportingIntervalHr(): number;
            shouldAggregateCJProgress(): boolean;
            shouldUpdateCJRegionalProgress(): boolean;
            shouldUpdateCJRegionalProgressByJobId(): string[];
            shouldScanCJFailedJob(): boolean;
            shouldUseCJIDFromJobsDataOnFindAndRecordSchedulerJobs(): boolean;
            stuckDatabaseExampleLimit(): number;
            shouldUpdateCJRegionalFailedJob(): boolean;
            shouldUpdateCJRegionalFailedJobByJobId(): string[];
            readDmmShardRedoList(): boolean;
            pendingCompleteRescheduleFactor(): number;
            stoppedByCrsmRescheduleFactor(): number;
            startAutoBisectBatchAfter(): number;
            stepAutoBisectBatchAfter(): number;
            workerConfigOverrides(workerClassName: string, defaultValue: EmptyObject): {
                startAutoBisectBatchAfter?(): number;
                stepAutoBisectBatchAfter?(): number;
            };
            useAllowListForRuntimeMetrics(): boolean;
            allowListForRuntimeMetrics(): string[];
            logDebugModifiedObjectIterator(): boolean;
            logBisectionRetryFailedItems(): boolean;
            ignoreReindexObjectsErrorOnIndexes(): string[];
            slackChannelsForReporting(): string[];
            shouldNotFetchRegionalTerminalStatesOnRegionalController(): boolean;
            dmmLogSampleRateByType(): Record<string, () => number>;
            taskValidationDmmLogSampleRate(): number;
            potValidationDmmLogSampleRate(): number;
            shouldReportMissingCJSchedulerAndWorkersToAirpedal(): boolean;
            pausedWorkerRescheduleMs(): number;
            shouldSkipCJReportingTrim(): boolean;
        };
        allWorkItemsShouldTrace(): boolean;
        remoteJobsThatShouldTraceWorkItems(): string[];
        perfEvents(): {
            enabledJobNames(): string[];
        };
        tagJobNameCategoryWhitelist(): string[];
        nicenessDeprecationRollout(): {
            enabledJobs(): string[];
            rolloutForAllJobs(): boolean;
            disabledJobs(): string[];
        };
        pausableHeavyWorkloadOverrides(): {
            nonPausableJobNames(): string[];
        };
        maxBackoffMsByJobtype(): Record<string, () => number>;
        enableTunedGcParams(): boolean;
        dmm(): {
            s3AttachmentMigrationsDefaultMaxWorkersPerDB(): number;
        };
        embedding(): {
            _embeddingCJParams(): {
                time_between_scheduler_runs_ms: number;
                job_lag: number;
                batch_size: number;
                max_workers_per_db: number;
            };
            embeddingCJParams(): {
                timeBetweenSchedulerRunsMs(): number;
                jobLagInSeconds(): number;
                batchSize(): number;
                maxWorkersPerDB(): number;
            };
            embeddingsBackfillIsPausable(): boolean;
            sendApiCall(): boolean;
        };
        assignLicenseIncrementalRemoteJob(): {
            maxRetries(): number;
            assignLicenseToLimitedAccessMembersWorkItem(): {
                chunkSize(): number;
            };
        };
        partyLicenseSyncJobLockBackoffConfig(): {
            maxAttemptsForBackgroundJob(): number;
            maxAttemptsForSupportJob(): number;
            maxAttemptsForUserJob(): number;
        };
        migratePartyLicensesIncrementalRemoteJob(): {
            maxRetries(): number;
        };
        reportRemoteJobQueueStatusTimeoutMs(): number;
        fiberEliminationScaleRatio(): number;
        forEachObjectInListPreQueryBatchAttempts(): number;
        scheduleJobsWithPreviousLatestRunTime(): boolean;
        recordQueueTransactionDelay(): boolean;
        skipLockedInLockedJobRatio(): number;
        checkBatchForCorruptedObjectsProbability(): number;
        defaultFallbackShardId(): number;
        remoteJobMaxBackoffMinutes(): number;
        collectiveJobSchedulerMaxBackoffMinutes(): number;
        collectiveJobWorkerMaxBackoffMinutes(): number;
        throttledSchedulerMaxBackoffMinutes(): number;
    };
    timeline(): {
        maxNumTasksForInitialization(): number;
        maxNumTasksCriticalPathCalculation(): number;
    };
    taskDependencies(): {
        maxNumTasksToLoad(): number;
    };
    llmSmartStatusUpdateGeneration(): {
        lockCapacity(): number;
    };
    reindexProjectsInPortfolioIncrementalRemoteJob(): {
        chunkSize(): number;
        delayBetweenWorkItemsMs(): number;
        maxParallelJobs(): Record<string, () => number>;
    };
    reindexPortfoliosInPortfolioIncrementalRemoteJob(): {
        chunkSize(): number;
        delayBetweenWorkItemsMs(): number;
        maxParallelJobs(): Record<string, () => number>;
    };
    reindexTasksInProjectIncrementalRemoteJob(): {
        chunkSize(): number;
        delayBetweenWorkItemsMs(): number;
        maxParallelJobs(): Record<string, () => number>;
    };
    reindexTemplateTaskRecipesInProjectTemplateConfigurationIncrementalRemoteJob(): {
        chunkSize(): number;
        delayBetweenWorkItemsMs(): number;
        maxParallelJobs(): Record<string, () => number>;
    };
    reindexDomainUsersWithRbacRoleIncrementalRemoteJob(): {
        chunkSize(): number;
        delayBetweenWorkItemsMs(): number;
        maxParallelJobs(): Record<string, () => number>;
    };
    reindexDomainUsersInDomainIncrementalRemoteJob(): {
        chunkSize(): number;
        delayBetweenWorkItemsMs(): number;
        maxParallelJobs(): Record<string, () => number>;
    };
    reindexTeamsInDomainIncrementalRemoteJob(): {
        chunkSize(): number;
        delayBetweenWorkItemsMs(): number;
        maxParallelJobs(): Record<string, () => number>;
    };
    reindexDivisionsInBillingDivisionIncrementalRemoteJob(): {
        chunkSize(): number;
        delayBetweenWorkItemsMs(): number;
        maxParallelJobs(): Record<string, () => number>;
    };
    reportingExportIncrementalRemoteJob(): {
        chunkSize(): number;
        maxParallelJobsPerShard(): number;
        runInParallelBatchSize(): number;
        pollIntervalSeconds(): number;
        maxNumberOfSubtasksToProcess(): number;
        maxRetries(): number;
        maxNumberOfTimeTrackingEntriesToProcess(): number;
    };
    reportingExportApi(): {
        cacheDurationSeconds(): number;
        integrationAppIds(): number[];
        domainUserIdsNotToCache(): number[];
        cacheThreshold(): number;
    };
    viewOnlyDomainMigration(): {
        chunkSize(): number;
        delayBetweenWorkItemsMs(): number;
        migrationJobPausedShardIds(): number[];
        maxRetries(): number;
        largeDomainsBlockedForLargeInvalidations(): number[];
        asanaStressTestDelayBetweenTransactions(): number;
        lockCapacity(): number;
        maxRetriesForBackoffLock(): number;
        shouldOverrideSmartScheduling(): boolean;
    };
    teamLicensesToDuplMigration(): {
        updateDuplChunkSize(): number;
        trashTeamChunkSize(): number;
        delayBetweenUpdateDuplsWorkItemsMs(): number;
        delayBetweenTrashTeamsWorkItemsMs(): number;
        migrationJobPausedShardIds(): number[];
        domainsThatMustBeManuallyProcessed(): number[];
        maxRetries(): number;
        lockCapacity(): number;
        maxRetriesForBackoffLock(): number;
        shouldOverrideSmartScheduling(): boolean;
    };
    warnNonDivisionBillableGroupFraction(): number;
    informTeamPartyInLicensingAPIFraction(): number;
    columnsMigration(): {
        maxConcurrentMigrationRemoteJobsPerDb(): number;
        maxNumTasksForMigration(): number;
        disabledDomains(): number[];
        retryDelayMs(): number;
        auditJobDelayMs(): number;
        dbWorkersMax(): number;
        dbWorkersMaxByDb(): {};
        projectWorkersMax(): number;
        schedulerDelayMs(): number;
        remoteJobProjectSizeThreshold(): number;
        delayForExistingMutationsMs(): number;
        blacklistedProjects(): [
        ];
        blacklistedDomains(): [
        ];
        maxProjectSizeForMigration(): number;
        maxRetriesBeforeReverse(): number;
        columnMigrationStateBackfilled(): boolean;
        isAddingDomainPaused(): boolean;
        tasksInCorrectColumnsCheckFrequency(): number;
        allDomainsUnscheduledMaxThreshold(): number;
        allDomainsUnscheduledMinThreshold(): number;
        onPeakStartHour(): number;
        onPeakEndHour(): number;
        shouldScheduleMultipleDomainsPerDb(): boolean;
        dbsToScheduleMultipleDomains(): [
        ];
        maxDomainId(): number;
        blacklistedProjectsFromColumnsActions(): number[];
        personalProjectsFetchLimit(): number;
        personalProjectsFetchUpperBound(): number;
        maxAttemptsToFetchProjectOnGlobalDomain(): number;
        projectSplitBatchSize(): number;
        maxTargetProjectSize(): number;
        projectIteratorMaxLimit(): number;
    };
    compatibleEmailsMigration(): {
        excludedUsers(): number[];
        excludedDomains(): number[];
        splitUserFinalization(): {
            pollingIntervalMs(): number;
            maxPollingAttempts(): number;
        };
    };
    goalRemindersDistributedJob(): {
        maxWorkers(): number;
        batchSize(): number;
        maxWorkersPerDb(): number;
        overrides(): Record<string, () => number> | null;
        _overrides(): Record<string, number> | null;
        disabledDatabases(): string[];
    };
    splitPersonalProjects(): {
        generateConnectedUsers(): {
            concurrency(): number;
        };
        uploadConnectedUsers(): {
            concurrency(): number;
        };
    };
    exportUserMasterShardedData(): {
        exportData(): {
            concurrency(): number;
        };
        uploadData(): {
            concurrency(): number;
        };
    };
    createTimePeriodsForAllDomainsDistributedJob(): {
        maxWorkers(): number;
        batchSize(): number;
    };
    automationLimits(): {
        numConcurrentLlmGuidanceExecutionPerDomainUser(): number;
        numConcurrentLlmGuidanceExecutionPerDomainUserDomainOverrides(): Record<string, () => number>;
        numConcurrentCustomScriptExecutionPerDomainUser(): number;
        numConcurrentExecutionsPerBulkAutomationExecutionForNonAiRules(): number;
        numConcurrentExecutionsPerBulkAutomationExecutionForAiRules(): number;
        numConcurrentExecutionsPerBulkAutomationExecutionForAiRulesWithCrossAppRetrieval(): number;
        shouldSkipBulkAutomationExecutionForAiRulesWithCrossAppRetrieval(): boolean;
        aiStudioCreditRateLimitsOverride(): Record<string, () => number>;
        aiStudioCreditBufferPercent(): number;
        automationMaxChainLengthLimit(): number;
        automationCheckLimitPerEvent(): number;
        automationStepLimitPer15s(): number;
        automationContainerLimitPer15s(): number;
        relativeDateTriggerSimultaneousTasksLimit(): number;
        automationRdtJobSmearingWindowMins(): number;
        automationManualJobSmearingWindowSeconds(): number;
        potIddLastTaskModificationTimeRateLimitMillis(): number;
        writePotModificationTimeRatio(): number;
        customObjectTypeModificationTimeRateLimitMillis(): number;
        lockWithoutReleaseTaskModificationTimeRatio(): number;
        writeConversationModificationTimeRatio(): number;
        concurrencyLimitMaxRetries(): number;
        triggerCheckingLatencyMsWarningThreshold(): number;
        automationConcurrencySemaphoreCapacity(): number;
        numConcurrentListActionsPerAutomationRecord(): number;
        relativeDateTrigger(): {
            disabledContainerIds(): number[];
            containerObjectLimitOverrides(): Record<string, () => number>;
        };
        multiObjectsRuleContainerSizeLimit(): number;
        multiObjectsRuleObjectsExecutionLimit(): number;
    };
    bundles(): {
        performanceImprovementsBlocklist(): number[];
    };
    rollupLimits(): {
        computeRollupLimitPerDomainPerMinute(): number;
    };
    distributedJobs(): {
        maxWorkerAttemptsUntilStuck(): number;
        allowStuckRecoveringState(): boolean;
        throttleProgressMetricForJobIds(): Record<string, () => number>;
        permittedToEmitMetrics(): string[];
        zeroDuplicateIterationsInMobjIterator(): boolean;
    };
    portfolioEmailDistributedJob(): {
        minTimeBetweenEmailsMs(): number;
    };
    aggressiveCaching(): {
        expensiveCachePercentageCap(): number;
    };
    memoryExperiments(): {
        numBuckets(): number;
        bucketSettings(): {};
    };
    metrics(): {
        aggregation(): {
            maximumSampleAgeSec(): number;
            updateLatencySec(): number;
        };
        client(): {
            alarming(): boolean;
            reportAggregateMetricsToAggregatorService(): boolean;
            updateIntervalMs(): number;
        };
    };
    queryCaching(): {
        maxQueryTtlS(): number;
        maxQueryTtlRangeS(): number;
        oldestQueryTsMs(): number;
        maxMessagesPerTopic(): number;
        validateProbability(): number;
        pubsubTopicsTtlS(): number;
        pubsubEnabled(): boolean;
        filterStatisticsLogProbability(): number;
        bypassReadQueryCachingOnCluster(): boolean;
        bypassReadQueryCachingForShardIds(): [
        ];
        bypassReadQueryRvalueCachingForShardIds(): [
        ];
        bypassReadQueryCachingOnClusterFractionShards(): number;
        alwaysBypassQueryLocalAndRedisCaching(): boolean;
        enableRedisWritebacks(): boolean;
        serverDatastoreRunQueryLogProbability(): number;
        bypassReadQueryRvalueCachingOnClusterFractionShards(): number;
        suppressLogFiberStackTraces(): boolean;
        expensiveDatadogLoggingFraction(): number;
        deprecateQueryManagerRegistration(): boolean;
        validateQueryRvalueInvalidationConsistencyProbability(): number;
        replaceQueryInvalidationConsistencyWarningWithLogWarning(): boolean;
        logWarningsWithAssertNoPeeks(): boolean;
        removeNoOpQueryRvalueDirtying(): boolean;
    };
    incomingEmailRateLimiting(): {
        defaultRates(): {
            maxPerMinuteToThrottle(): number;
            maxPerHourToThrottle(): number;
        };
        blacklistedRates(): {
            maxPerMinuteToThrottle(): number;
            maxPerHourToThrottle(): number;
        };
        whitelistedRates(): {
            maxPerMinuteToThrottle(): number;
            maxPerHourToThrottle(): number;
        };
        blacklist(): string[];
        blacklistRegexes(): string[];
        whitelist(): string[];
        knownOffenders(): string[];
    };
    security(): {
        xsrfProtection(): boolean;
        signupXsrfProtection(): boolean;
        oauthXsrfProtection(): boolean;
        blockOauthAuthorize(): boolean;
        enumerationProtection(): boolean;
        updateHostedDomainOnLogin(): boolean;
        bcryptWorkFactor(): number;
        enableCaptchas(): boolean;
        loginCaptchaScorePercent(): number;
        blockLoginsFailingRecaptcha(): boolean;
        workRequestMinimumRecaptchaScore(): number;
        loginMinimumCaptchaScore(): number;
        suspiciousUserAgents(): string[];
        suspiciousReferers(): string[];
        rateLimits(): {
            postWebLoginAbuseHistorySeconds(): number;
            postWebLoginEmailAbuseHistorySeconds(): number;
            postWebLoginRequestsBeforeSuspiciousIp(): number;
            postWebLoginRequestsBeforeSuspiciousEmail(): number;
            postWebLoginRequestsBeforeSuspiciousStrict(): number;
            domainSignupThrottleSeconds(): number;
            domainSignupRequestsBeforeThrottle(): number;
            domainSignupThrottleEmailSuffixes(): string[];
        };
        currentPasswordVersion(): number;
        contentSecurityPolicy(): boolean;
        contentSecurityPolicyReportOnly(): boolean;
        contentSecurityPolicyReportOnlyOverrides(): {
            pageload(): string | null;
            webapp(): string | null;
        };
        contentSecurityPolicyReportOnlyPublishRatios(): Record<string, () => number>;
        excludeUnsafeEvalProb(): number;
        disallowedSecretUrlUsage(): {
            icalUserIds(): number[];
        };
        installCrowdstrikeAgent(): boolean;
        installCrowdstrikeAgentFraction(): number;
        installCmdAgent(): boolean;
        cookieSameSite(): number;
        minimumLoginAge(): number;
        githubSecretScanningRevokeToken(): boolean;
        passwordBanlistNamespace(): string;
        zxcvbnScoreCutoff(): number;
        zxcvbnMaxLength(): number;
        canBypassPasswordRequirements(): boolean;
    };
    reloadSettings(): {
        checkSessionAgePeriodMs(): number;
        autoReloadSettings(): {
            sessionAgeThresholdMs(): number;
            userInactiveThresholdMs(): number;
            jitterRangeMs(): number;
        };
        suggestReloadToastSettings(): {
            sessionAgeThresholdMs(): number;
        };
    };
    clientEventLogging(): {
        maxErrorCount(): number;
        maxBatchSize(): number;
        batchDebounceMs(): number;
        _enabledConfig(): {
            destination: "stateless_only" | "mutation_only";
        } | {
            destination: "double_write";
            doubleWriteFraction: number;
        };
    };
    jankSampling(): {
        defaultSamplingRate(): number;
        domainOverrides(): Record<string, () => number>;
        userOverrides(): Record<string, () => number>;
        _actionOverrides(): Record<string, number>;
        _subActionOverrides(): Record<string, number>;
    };
    checkProductLimitSampling(): {
        defaultSamplingConfig(): Record<number, () => number>;
        _defaultSamplingConfig(): Record<number, number>;
        productLimitOverrides(): Record<string, () => Record<number, () => number>>;
        _productLimitOverrides(): Record<string, Record<number, number>>;
    };
    experiments(): {
        generateBurnupData(): number;
        commentOnExperimentResultsStoreTask(): number;
        summaryEmailSearchDarkLoadTestFraction(): number;
        taskAssignmentWarningFraction(): number;
        enableDatadogRum(): number;
        speculativeEnrollmentEventRate(): number;
        speculativeEnrollmentEventServerRate(): number;
        speculativeEnrollmentLunaDbRolloutFraction(): number;
        getExperimentAppDataTracingSampleRate(): number;
        remoteJobLogEnrollmentMetricSampleRate(): number;
    };
    _experimentConfigOverrides(): ExperimentConfig[];
    runEcoMigration(): boolean;
    email(): {
        bannedIncomingEmailResponseRegexes(): string[];
        maxIncomingLagMin(): number;
        maxIncomingLagMinSoft(): number;
        specialFromDomains(): Record<number, () => string>;
        blacklistedAsanaEmailAddresses(): string[];
        duplicatesPrevention(): {
            enabledFraction(): number;
            enabledFractionJobNameOverrides(jobName: string, defaultValue: number): number;
            crashAfterEmailSent(): {
                enabledFraction(): number;
                enabledFractionJobNameOverrides(jobName: string, defaultValue: number): number;
            };
        };
        incoming(): {
            forwardingConfirmation(): {
                headerFromAddressWhitelistRegex(): string;
                envelopeFromAddressWhitelistRegex(): string;
            };
            senderValidation(): {
                spamVerdictEnforcementFraction(): number;
                spfEnforcement(): IncomingEmailsSpfEnforcementConfig;
            };
            sesS3Bucket(): string;
            sesS3Region(): string;
            experiments(): {
                puppyfoodingDevEmails(): string[];
                threadingKillSwitch(): boolean;
            };
            rateLimiting(): {
                numWindows(): number;
                maxPerMinuteToThrottle(): number;
                maxPerHourToThrottle(): number;
                blacklist(): {
                    maxPerMinuteToThrottle(): number;
                    maxPerHourToThrottle(): number;
                    emailAddresses(): string[];
                    emailAddressRegexes(): string[];
                };
                whitelist(): {
                    maxPerMinuteToThrottle(): number;
                    maxPerHourToThrottle(): number;
                    emailAddresses(): string[];
                    emailAddressRegexes(): string[];
                };
            };
            costLimiting(): {
                contextPrefix(): string;
                perEnvironmentLimits(): {
                    numObjectsLoadedThreshold(): number;
                };
            };
            genericLocaleResponseEmail(): {
                subjectLocale(): string;
                paragraphLocales(): string[];
            };
        };
        guardrailing(): {
            maxNumTimestamps(): number;
        };
        unifyEmailRemoteJobsEnabledFallback(): {
            globalFallbackFraction(): number;
        };
        partialUnifiedEmailSchedulingConversions(): {};
        scheduleAdHocEmailRemoteJobEmailTypeBlocklist(): string[];
        scheduleAdHocEmailRemoteJobEmailTypeBlocklistPerDomainOverrides(): Record<string, () => string[]>;
        scheduleAdHocEmailRemoteJobEmailTypeBlocklistPerDomainUserRecipientOverrides(): Record<string, () => string[]>;
        emailSendTimeout(): number;
        emailSendMaxAttempts(): number;
        emailSendHttpConnectionTimeoutMs(): number;
        emailSendHttpRequestTimeoutMs(): number;
        emailDisableKeepAlive(): boolean;
        maxAttemptsBeforeErrorsConsideredPersistent(): number;
        sesBounces(): {
            shouldScrubSubject(): boolean;
            shouldScrubSender(): boolean;
            shouldScrubRecipients(): boolean;
        };
        shouldFetchVisitationFromFeatureStoreFraction(): number;
        shouldSendPreClaimNotificationEmails(): boolean;
        shouldSendPreClaimNotificationEmailsPerStoryTypeOverrides(): Record<string, () => boolean>;
        shouldSendPreClaimNotificationEmailsPerDomainOverrides(): Record<string, () => boolean>;
        shouldSendStoryWithoutUserWorkContentEmails(): boolean;
        emailAddressBanlist(): {
            default(): {
                emailAddresses(): string[];
                emailAddressRegexes(): string[];
            };
            largeSize(): {
                emailAddresses(): string[];
                emailAddressRegexes(): string[];
            };
            largeSizeThreshold(): number;
        };
        optOutOfPreclaim(): {
            emailContentGeneration(): {
                unguessableLinkExpiry(): {
                    shouldExpire(): boolean;
                    expiryTimeDays(): number;
                };
                shouldGenerateLinkForEmailWithNoAssociatedUser(): boolean;
                shouldGenerateLinkForEmailWithAssociatedPreClaimUser(): boolean;
                shouldInferDomainIdFromShardId(): boolean;
                allowedEmailTypes(): string[];
                includeAbuseLink(): boolean;
            };
            emailSendTimeOptOutChecks(): {
                enableReadFromDynamoDbFraction(): {
                    otto(): number;
                    scheduleAdHocEmailWorkItem(): number;
                    singleParentNotificationActorRemoteJob(): number;
                    batchNotificationActorRemoteJob(): number;
                    summaryEmailRemoteJobV2(): number;
                    emailSettingsLinkController(): number;
                };
                isEmailWithNoAssociatedUserConsideredAsPreclaimEmail(): boolean;
                allowedEmailTypes(): string[];
            };
        };
        outboundEmailContentGeneration(): {
            emailTemplateDataAdapter(): {
                storiesData(): {
                    queryLimit(): number;
                    loadLimit(): number;
                };
            };
            tracingConfig(): {
                samplingRatio(): {
                    default(): number;
                    byEmailType(emailTypeName: string, defaultValue: number): number;
                };
            };
        };
        loggingController(): {
            nonEmailLocations(): string[];
        };
        eldenRingIncident(): {
            blockPhoneNumberInDomainInviteEmails(): {
                dryRunEnabled(): boolean;
                enabled(): boolean;
                allowlistDomains(): number[];
                phoneNumberRegex(): string;
            };
            blockPhoneNumberInProjectShareEmails(): {
                dryRunEnabled(): boolean;
                enabled(): boolean;
                allowlistDomains(): number[];
                phoneNumberRegex(): string;
            };
            blockCurrencySymbolInDomainInviteEmails(): {
                dryRunEnabled(): boolean;
                enabled(): boolean;
                allowlistDomains(): number[];
                currencySymbolRegex(): string;
            };
            blockInviterNameWithNumbersInDomainInviteEmails(): {
                dryRunEnabled(): boolean;
                enabled(): boolean;
                allowlistDomains(): number[];
                includeDomainName(): boolean;
                includeTeamName(): boolean;
                includeInviteCreatorName(): boolean;
                minNumberOfNumbers(): number;
            };
            blockDomainInviteEmails(): {
                dryRunEnabled(): boolean;
                enabled(): boolean;
                allowlistDomains(): number[];
                inviteCreationFromDomainCreationMaxDelayMs(): number;
                domainNameRegex(): string;
                teamNameMinLength(): number;
                creatorNameMinLength(): number;
                mustBeDomainCreator(): boolean;
                mustBeWorkspace(): boolean;
                inviteCreatorNameMinLength(): number;
            };
            textTruncationMaxLengths(): {
                domainInviteEmail(): {
                    domainName(): number;
                    teamName(): number;
                    inviterName(): number;
                };
                teamInviteEmail(): {
                    teamName(): number;
                    inviterName(): number;
                };
                projectInviteEmail(): {
                    projectName(): number;
                    inviterName(): number;
                };
            };
        };
        emailIdentityVerification(): {
            maxPollingCount(): number;
            pollingIntervalMs(): number;
            maxEmailDomainConfigurationsPerOrg(): number;
        };
        ses(): {
            protectedIdentities(): string[];
        };
    };
    taskPromotion(): {
        batchSize(): number;
        lookAheadMinutes(): number;
        workerDryRun(): boolean;
    };
    domainExporter(): {
        objectIdsQuerySize(): number;
        maxConcurrency(): number;
        tasksPerThread(): number;
        maxNumOfJobsPerDomain(): number;
        shardTypeIndexResultsRangeSize(): number;
        batchSize(): number;
        dynamicBatchSizeConfig(): {
            defaultBatchSize(): number;
            shouldDecreaseBatchSizeOnRetry(): boolean;
            attemptsThresholdForBatchSizeDecrease(): number;
            batchSizeDecrementOnRetry(): number;
            minimumAcceptableBatchSize(): number;
        };
        batchSizeDecrementOnRetry(): number;
        shouldDecreaseBatchSizeOnRetry(): boolean;
        maxConcurrencyPerDomainOverrides(): Record<string, () => number | null>;
    };
    csvExporter(): {
        s3Bucket(): string;
        s3BucketRegion(): string;
        dataResidencyCompliantS3Bucket(): string;
        dataResidencyCompliantS3BucketRegion(): string;
    };
    projectTasksExport(): {
        mergeExcelFilesChunkSize(): number;
    };
    ipaCsvExporter(): {
        dataResidencyCompliantS3Bucket(): string;
        dataResidencyCompliantS3BucketRegion(): string;
    };
    csvImporter: () => {
        s3Bucket(): string;
        s3Region(): string;
        taskLimit(): number;
    };
    upstreamWorkflows: () => {
        s3Bucket(): string;
        s3Region(): string;
    };
    tinyPilot: () => {
        episodeStepLimit(): number;
    };
    smartDigests(): SmartDigests;
    smartFields: () => {
        createCustomFieldsMaxSimilarityChecks(): number;
    };
    languageModel: () => {
        streamingThrottleMs(): number;
        executionS3Region(): string;
        executionLoggingS3Bucket(): string;
        executionFeedbackS3Bucket(): string;
        logAttachmentTranslationS3AttachmentsToS3(): boolean;
        logAttachmentTranslationCloudAttachmentsToS3(): boolean;
        attachmentTranslationFileSizeLimitMB(): number;
        testExecutionS3Region(): string;
        testExecutionsS3Bucket(): string;
        bedrockRegion(): string;
        useExecutionRecordInCacheKey(): boolean;
        enableOpenAi(): boolean;
        enableAnthropic(): boolean;
        enableAwsBedrock(): boolean;
        enableGoogle(): boolean;
        featureBanList(): string[];
        userIdBanList(): number[];
        shouldUseDynamoConcurrencyCounter(): boolean;
        bulkExecutions(): {
            maxConcurrentExecutionsPerRun(): number;
        };
        crossAccountBedrockConfigs(): {
            enrolledDomains(): {
                enabled(): boolean;
                roleArn(): string;
                sessionSuffix(): string;
                durationSeconds(): number;
                domainIds(): number[];
                domainDescription(): string;
                availableModels?(): string[];
                fallbackModels?(): Record<string, () => string>;
            }[];
        };
        anthropicAutomaticPromptCachingHitRateThreshhold(): number;
        enabledAnthropicBetaFeatures(): string[];
        requireFedrampLlm(): boolean;
        restrictLlmExecutionData(): boolean;
        rateLimit: () => {
            validateTokenLimit(): boolean;
            cost(): {
                dollarsPerUserPerTimePeriod(): number;
                dollarsPerContainerPerTimePeriod?(): number;
                timePeriodSeconds(): number;
            };
            concurrency(): {
                maxConcurrentExecutionsPerTimePeriod(): number;
                maxConcurrentExecutionsPerContainerPerTimePeriod?(): number;
                maxConcurrentExecutionsPerUserForContainersPerTimePeriod?(): number;
                maxConcurrentExecutionsPerDomainPerTimePeriod?(): number;
                maxConcurrentAiTeammateExecutionsPerUser?(): number;
                timePeriodSeconds(): number;
            };
            tokensPerModel(): Record<string, () => {
                numTokensPerUserPerTimePeriod(): number;
                numTokensPerContainerPerTimePeriod?(): number;
                timePeriodSeconds(): number;
            }>;
        };
        embeddings: () => {
            embeddingCompressionQuality(): number;
            querySize(): number;
            topKResults(): number;
            generalSearchTier: () => {
                host(): string;
                port(): number;
                signRequest(): boolean;
            };
            experimentalEmbeddingClusterUrl(): string;
            crossEncoderSagemakerEndpointName(): string;
            neuralSparseDocumentSagemakerEndpointName(): string;
            neuralSparseTokenizerSagemakerEndpointName(): string;
            denseEmbeddingCohereSagemakerEndpointNames(): string[];
            maxAdditionalTokensForTruncation(): number;
            cohereMultilingualV4: () => {
                documentCharLimit(): number;
                requestBatchLimit(): number;
                requestCharLimit(): number;
                chunking(): {
                    titleOnlyMinTokenCount(): number;
                    titleOnlyMaxTokenCount(): number;
                    titleMaxTokenCountWithNonEmptyDescription(): number;
                    maxChunks(): number;
                    maxTokenCountPerChunk(): number;
                };
            };
            neuralSparseDocumentSagemakerBatchSize(): number;
            neuralSparseTokenizerOpenSearchModelId(): string;
            blockNewWritesForAllEmbeddingsForDomains(): number[];
            enableNewWritesForCustomFieldEmbeddings(): boolean;
            enableNewWritesForCustomFieldEmbeddingsForDomains(): number[];
            enableNewWritesForTaskEmbeddings(): boolean;
            enableNewWritesForTaskEmbeddingsForDomains(): number[];
            enableNewWritesForTaskDenseEmbeddings(): boolean;
            enableNewWritesForTaskDenseEmbeddingsForDomains(): number[];
            enableNewWritesForTaskCohereV4Embeddings(): boolean;
            enableNewWritesForTaskCohereV4EmbeddingsForDomains(): number[];
            enableNewWritesForTaskChunksCohereV4Embeddings(): boolean;
            enableNewWritesForTaskChunksCohereV4EmbeddingsForDomains(): number[];
            enableNewWritesForPotEmbeddings(): boolean;
            enableNewWritesForPotEmbeddingsForDomains(): number[];
            enableNewWritesForPortfolioEmbeddings(): boolean;
            enableNewWritesForPortfolioEmbeddingsForDomains(): number[];
            enableNewWritesForGoalEmbeddings(): boolean;
            enableNewWritesForGoalEmbeddingsForDomains(): number[];
            enableNewWritesForConversationEmbeddings(): boolean;
            enableNewWritesForConversationEmbeddingsForDomains(): number[];
            automaticBackfillsForEnabledEmbeddingToggle: () => {
                timeBetweenSchedulerRunsMs(): number;
                batchSize(): number;
            };
            embeddingStrategiesToForceRecompute(): string[];
            embeddingsToForceRecompute(): number[];
            logDenseEmbeddingIdUsingOldFormat(): boolean;
            useCreateOrUpdateForEmbeddingCreate(): boolean;
            populateEmbeddingConcurrencyControl(): boolean;
        };
        addPronounsToDomainUserLink(): boolean;
        pricingDiscounts: () => {
            openai(): number;
            anthropic(): number;
        };
        smartChatStaticContextWindowLimits(): {
            userPromptPercentage(): number;
            messageHistoryPercentage(): number;
            dataPercentage(): number;
            crossAppDataPercentage(): number;
        };
        smartChatMaxAttachmentContentTokens(): number;
        smartChatP2PMaxAttachmentContentTokens(): number;
        smartChatMaxImageAttachments(): number;
        cohereRerankResultSize(): number;
        providerConfigs(): {
            unsupported(): {
                headerAllowlist(): string[];
            };
            openAiConfig(): {
                headerAllowlist(): string[];
            };
            anthropicConfig(): {
                headerAllowlist(): string[];
            };
            asanaConfig(): {
                headerAllowlist(): string[];
            };
            awsbedrockConfig(): {
                headerAllowlist(): string[];
            };
            googleConfig(): {
                headerAllowlist(): string[];
            };
        };
        knowledgeBaseFilterSize(): number;
        chunkTimeoutMs(): number;
        chunkTimeoutDetectionMs(): number;
        chunkTimeoutMaxRetries(): number;
        chunkTimeoutEnabledFeatures(): string[];
        chunkTimeoutFeatureOverrides(): Record<string, () => {
            chunkTimeoutMs?: () => number;
            chunkTimeoutMaxRetries?: () => number;
        }>;
        chunkTimeoutGracePeriodMs(): number;
        chunkTimeoutSimulationHangAtChunkIndex(): number;
        chunkTimeoutSimulationHangDurationMs(): number;
        forceBedrockRouting(): boolean;
        bedrockFallbackKillswitch: () => boolean;
        crossAccountBedrockOpenAiCheckKillswitch: () => boolean;
        readTool: () => {
            maxReferencesPerCf(): number;
            maxEnrichedRefsPerTrigger(): number;
        };
        maxAnthropicRetriesBeforeFallback(): number;
        featureBedrockPercentages(): Record<string, () => number>;
        featureBedrockEligibleModels(): string[];
        feedbackAnalysisCategories?: () => Record<string, string[]>;
        onlineEvaluators?: () => Record<string, () => {
            samplingRate?: () => {
                sand?: () => number;
                beta?: () => number;
                prod?: () => number;
            };
            isProductionApproved?: () => boolean;
        }>;
    };
    customAmis(): {
        managedAutoscalingGroups(): [
        ];
    };
    attachmentExport(): {
        batchSize(): number;
        targetArchiveSize(): number;
        maxConcurrency(): number;
        tasksPerThread(): number;
        maxNumOfJobsPerDomain(): number;
        shardTypeIndexResultsRangeSize(): number;
    };
    objectExport(): {
        maxConcurrency(): number;
        batchSize(): number;
        dynamicBatchSizeConfig(): {
            defaultBatchSize(): number;
            shouldDecreaseBatchSizeOnRetry(): boolean;
            attemptsThresholdForBatchSizeDecrease(): number;
            batchSizeDecrementOnRetry(): number;
            minimumAcceptableBatchSize(): number;
        };
        searchBatchSize(): number;
        searchIncrementsConcurrency(): number;
        maxNumOfJobsPerDomain(): number;
        maxNumOfJobsPerDomainOverrides(): Record<string, () => number | null>;
        concatenationConcurrency(): number;
        targetUncompressedPartSize(): number;
        maxNumOfAttempts(): number;
        searchLagThresholdMs(): number;
        searchLagBufferMs(): number;
        shardTypeIndexResultsRangeSize(): number;
        taskStoriesLimit(): number;
        teamMembersLimit(): number;
        customPropertiesLimit(): number;
        workItemTimeGoalMs(): number;
        runWorkItemSequentialFraction(): number;
        runWorkItemSequentialEnabledDomains(): number[];
        multipartUploadManagesOwnTransactions(): boolean;
        useAbbreviatedS3Keys(): boolean;
        incrementalSerializationForObjectExports(): {
            objectParallelBatchSize(): number;
            objectParallelPollIntervalSeconds(): number;
            listPropertySerializationBatchSize(): number;
        };
    };
    exports(): {
        s3Region(): string;
        s3Bucket(): string;
        targetUncompressedBatchSize(): number;
        targetUncompressedUploadPartSize(): number;
        minMultipartUploadPartSize(): Record<string, () => number | null>;
        auditLogExport(): {
            maxNumOfJobsPerDomain(): number;
            maxConcurrency(): number;
            parallelizationBatchSize(): number;
            incrementBatchSize(): number;
        };
        enableEkmExports(): boolean;
    };
    commercialToGovMigration(): {
        s3Region(): string;
        s3Bucket(): string;
        s3GovWriteBucket(): string;
        s3GovWriteRegion(): string;
        crossRegionShardMigrationPosterDuId(): number;
        fixOkvstoreReferenceChunkSizeKb(): number;
        createUsersFromS3ObjectChunkSizeKb(): number;
        createVerifiedEmailsFromS3ObjectChunkSizeKb(): number;
    };
    auditLog(): {
        allowedEventTypesForLoggingContextIdentifiers(): string[];
    };
    nginx(): {
        restartProbability(): number;
        noNginxSsl(): boolean;
    };
    apiTesting(): {
        enabled(): boolean;
        apiKey(): null;
        ipWhitelist(): [
        ];
    };
    mobile(): {
        enabledLoad(): number;
        userNotificationsBlacklist(): number[];
        domainNotificationsBlacklist(): number[];
        allowForceUpgradeResponses(): boolean;
        clientBetaBannerDisableList(): [
        ];
        logUserAgentParseMismatchProbability(): number;
        enableAcceptExternalLoginCredentials(): boolean;
        externalAuthWhitelistSamlLogin(): [
        ];
        mobileIosBundleIdentifier(): string;
        mobileOcrUserBlacklist(): [
        ];
        enableSoftDeprecationAnnouncements(): boolean;
        deprecatedVersions(): {
            softDeprecatedClientVersionThresholdAndroid(): string;
            softDeprecatedClientVersionThresholdIos(): string;
            hardDeprecatedClientVersionThresholdAndroid(): string;
            hardDeprecatedClientVersionThresholdIos(): string;
            blockedClientVersionsAndroid(): [
            ];
            blockedClientVersionsIos(): [
            ];
        };
        supportedOsVersions(): {
            minimumSupportedOsVersionAndroid(): string;
            minimumSupportedOsVersionIos(): string;
        };
        postMobileLoginSetupMinUserCreationTime(): number | null;
        pagination(): {
            exponential(): {
                initialSize(): number;
                base(): number;
                maximumSize(): number;
            };
            linear(): {
                defaultSize(): number;
                maximumSize(): number;
            };
        };
        mobileWebSignupUsesICDS(): boolean;
        mobileWebReactRolloutFractions(): {
            registerPage(): number;
            splashPage(): number;
        };
        enableMagicEmailLoginControllerRefactor(): boolean;
        enableScheduleCoreActionsOnboardingPushNotifications(): boolean;
        enableScheduleUnlockDesktopPushNotificationJobs(): boolean;
        enableScheduleTaskAtRiskPushNotificationJobs(): boolean;
        enableScheduleTaskReplySuggestionPushNotificationJobs(): boolean;
        enableScheduleUnconfirmedTrialPushNotificationJobs(): boolean;
        enableSegmentationTeamRoleStep(): boolean;
        enableLoginReminderEmail(): boolean;
        enableEncryptedUserIdOnEmailDeepLinks(): boolean;
        allowForceUpgradeOnMobileSignup(): boolean;
    };
    desktop(): {
        deprecatedVersions(): {
            softDeprecatedClientVersion(): string;
            hardDeprecatedClientVersion(): string;
            softDeprecatedMacOsVersion(): string;
            hardDeprecatedMacOsVersion(): string;
            lowestAllowedMacOsVersion(): string;
            softDeprecatedWindowsOsVersion(): string;
            hardDeprecatedWindowsOsVersion(): string;
            lowestAllowedWindowsVersion(): string;
            upcomingDeprecationTimestampUtcMidnight(): number;
            upcomingOsDeprecationTimestampUtcMidnight(): number;
        };
        allowedUrlRegexesForNewWindows(): string[];
        disallowedUrlRegexesForNewWindows(): string[];
        deniedIntegrationAuthUrlRegexes(): string[];
        allowedEmbedUrlRegexes(): string[];
    };
    aiPlugin(): {
        s3(): {
            useJsonFromS3(): boolean;
            region(): string;
            bucket(): string;
            key(): string;
        };
        descriptionForHuman(): string;
        descriptionForModel(): string;
        logoUrl(): string;
        openaiVerificationToken(): string;
    };
    aiTeammates(): {
        allowAutomationsTriggeringAiTeammates(): boolean;
        allowAiTeammatesToSelfSchedule(): boolean;
        banlists(): {
            domains(): readonly number[];
            triggeringUsersAndDomainUsers(): readonly number[];
            aiTeammates(): readonly number[];
        };
    };
    integrations(): {
        databaseHost(): string;
        databasePort(): number;
        dataSync(): {
            maxFieldMappings(): number;
        };
        webhookTimeoutMs(): number;
        ical(): {
            searchTimeoutOverrideMs(): number;
        };
        gdrive(): {
            polling(): {
                pollForLeastRecentlyProcessedWebhookFilesToo(): boolean;
                activityCutoffDays(): number;
                numWorkers(): number;
                tier1ThresholdMs(): number;
                tier2ThresholdMs(): number;
                tier1LockDurationMs(): number;
                tier2LockDurationMs(): number;
                defaultLockDurationMs(): number;
                maxLockDurationMs(): number;
                initialRetryLockDurationMs(): number;
                roundLockExpirationTimeTo(): number;
                idlePollIntervalMs(): number;
                numRowsToPoll(): number;
                maxRetryAttemptsForActivityTimestamp(): number;
            };
            webhooks(): {
                shouldCreateWebhooks(): boolean;
            };
        };
        gmailSync(): {
            threadSubscriptionMigrationPercentage(): number;
            maxThreadsToMigrate(): number;
        };
        outlookCalendar(): {
            bulkExport(): {
                maxExportedTasks(): number;
                chunkSize(): number;
                lockCapacity(): number;
            };
        };
        slack(): {
            notificationsOverrides(): {
                readSettingsFromIntDb(): boolean;
            };
        };
        jira(): {
            dataSync(): {
                enableDataTypeSupport(): boolean;
                enableDataSyncRule(): boolean;
                maxFieldMappings(): number;
                initialSyncLimit(): number;
                initialSyncDelayBetweenTasksMs(): number;
            };
            dataSyncQueue(): {
                syncQueueWorkerCount(): number;
                workerLockDurationMs(): number;
                initialSyncDelayMs(): number;
                baseRetrySeconds(): number;
                tooManyRequestsRetrySeconds(): number;
                maxNumRetries(): number;
            };
            issueImport(): {
                workerCount(): number;
                maxIssueImportCount(): number;
                increasedIssueImportCount(): number;
                trueRunIntervalDelayMs(): number;
                falseRunIntervalDelayMs(): number;
                workerLockDurationMs(): number;
                baseRetrySeconds(): number;
                tooManyRequestsRetrySeconds(): number;
                maxNumRetries(): number;
            };
            webhook(): {
                lockDurationMs(): number;
                maxNumOfSprints(): number;
                maxResultPerPageForBoardSprints(): number;
                maxTotalNumberOfPagesForBoardSprints(): number;
            };
            webhookEventQueue(): {
                workerCount(): number;
                trueRunIntervalDelayMs(): number;
                falseRunIntervalDelayMs(): number;
                runJitterMs(): number;
                retryDelayMs(): number;
                maxNumRetries(): number;
                workerLockDurationMs(): number;
            };
            automationAction(): {
                delayMs(): number;
            };
        };
        msTeams(): {
            tenantId(): string;
            enableLocalAppPushNotifications(): boolean;
            enableFedrampProdAppPushNotifications(): boolean;
            teamsPassthroughBotUrl(): string;
        };
        salesforce(): {
            caching(): {
                getUserInfoCacheTTLInSeconds(): number;
                getObjectTypesCacheTTLInSeconds(): number;
                describeObjectCacheTTLInSeconds(): number;
            };
            initialSync(): {
                maxSyncSize(): number;
                maxRequests(): number;
                requestsTimePeriodSec(): number;
            };
            optAsanaDomainFromDeletingTokenOn401(): boolean;
        };
        googleCalendar(): {
            caching(): {
                listCalendarsCacheTTLInSeconds(): number;
            };
        };
        tray(): {
            userTokenCacheKeyTTLInSeconds(): number;
            authenticationCacheKeyTTLInSeconds(): number;
            useCachedAuthentications(): boolean;
            connectivityRetryAttemptsMs(): number[];
        };
        triggers(): {
            retries(): {
                maxNumRetries(): number;
                baseRetryDelayMs(): number;
                maxRetryDelayMs(): number;
                retryMultiplier(): number;
            };
        };
        createTaskAndSyncAction(): {
            numTasksToSyncWarnThreshold(): number;
            numTasksToSyncErrorThreshold(): number;
        };
        githubApp(): {
            kvStoreSchemaName(): string;
        };
        hubspot(): {
            enableJournalsPoller(): boolean;
            writeJournalOffset(): boolean;
            usePublicUrlForTriggerRequests(): boolean;
        };
    };
    asyncVideoIntegration(): {
        thumbnailFetch(): {
            maxAttempts(): number;
            retryBackOff(): {
                baseBackOffMs(): number;
                multiplier(): number;
                maxBackOffMs(): number;
            };
        };
        transcription(): {
            audioExtraction(): {
                vimeo(): {
                    directApiCall(): {
                        timeout(): number;
                    };
                    lambdaName(): string;
                };
                bucket(): string;
                maxWaitTimeMs(): number;
                waitBackOff(): {
                    baseBackOffMs(): number;
                    multiplier(): number;
                    maxBackOffMs(): number;
                };
                maxAttempts(): number;
                retryBackOff(): {
                    baseBackOffMs(): number;
                    multiplier(): number;
                    maxBackOffMs(): number;
                };
                maxStartExtractRetryTimeMs(): 3600000;
                startExtractRetryBackOff(): {
                    baseBackOffMs(): number;
                    multiplier(): number;
                    maxBackOffMs(): number;
                };
                silenceDetection(): {
                    enabled(): boolean;
                    requiredMaxVolumeDb(): number;
                };
            };
            transcribeFromAudio(): {
                transcribeServiceLambda(): string;
                customVocabularyName(): null;
                maxAttempts(): number;
                maxWaitTimeMs(): number;
                waitBackOff(): {
                    baseBackOffMs(): number;
                    multiplier(): number;
                    maxBackOffMs(): number;
                };
            };
            delayBeforeCleanup(): 10800000;
        };
    };
    auth(): {
        samlCsrfProtection(): boolean;
        samlDisableInsecureHmacPercent(): number;
        samlProtoHack(): boolean;
        autoDetectLogin(): boolean;
        googleSso(): {
            useGauth2(): boolean;
            authLibrary(): "auth_1" | "auth_2" | "identity_services";
        };
        suspiciouslyShortSessionMonitoringEnabled(): boolean;
        suspiciouslyShortSessionThresholdMs(): number;
        authenticatedViewClaimBypassDomainWhitelist(): number[];
        authenticatedViewClaimBypassEnabled(): boolean;
    };
    overrideRunOnceToRunOnSpecificMachines(): [
    ];
    compressedAssetProbability(): number;
    announcements(): [
    ];
    maintenances(): [
    ];
    loadingMessages(): [
    ];
    alerts(): {
        sqsQueueAlerts(): string;
        sqsQueueAwsNotifications(): string;
        s3BucketAlerts(): string;
        defaultProjectId(): null;
        emailToProjectId(): {};
        allowedLagS(): number;
        throttleLagWarnings(): boolean;
        enableEmailForwarding(): boolean;
        noisyProdAlertsSubjectBlockList(): [
        ];
    };
    ws(): {
        shouldKillStatelessProcessWithoutGcAttemptDefaultFraction(): number;
        shouldKillStatelessProcessWithoutGcAttemptFractionByHost(): {};
        maxDefaultStatelessProcessMemoryUsageMb(): number;
        maxStatelessProcessMemoryUsageMbByHost(): {};
        maxDefaultStatelessProcessMemoryUsageMbAfterGc(): number;
        maxStatelessProcessMemoryUsageMbAfterGcByHost(): {};
    };
    kubeConfigConsumers(): [
    ];
    lunaDbConfig(): {
        apiPerfEventSampleRatio(): number;
        approvedOriginDomain(): string[];
        compareScvs(): boolean;
        darkLaunch(): {
            load(): number;
            accessControlLoad(): number;
            scvLoad(): number;
            serverUrl(): string;
            disableFakeTaskSubscriptions(): boolean;
            disableFakePotSubscriptions(): boolean;
            disableFakeSearchCacheSubscriptions(): boolean;
            redisNodes(): [
            ];
            maxSessions(): number;
            maxUnexpectedDisconnects(): number;
            origin(): string;
        };
        dbConnectionSettings(): {
            numConnectionsPerDb(): number;
            queryTimeoutS(): number;
            socketTimeoutMs(): number;
        };
        projectionRouterConfig(): {
            domainFanout(): {};
        };
        authServerConfig(): {
            dataModelClientConfig(): DataModelClientConfigData;
            cacheSizes(): {
                loginIdLoader(): number;
                objectLoader(): number;
                pubSub(): number;
                shardDatabaseMap(): number;
                shardedObjectLoader(): number;
            };
            totalConcurrencyLimit(): number;
        };
        s3Config(): {
            photosS3BucketName(): string;
        };
        scvContextPoolSize(): number;
        scvEmitDatadogMetricsProbabilityBetaOnly(): number;
        lazyScvEmitDatadogMetricsProbabilityBetaOnly(): number;
        services(): {
            search(): {
                host(): string;
                port(): number;
            };
        };
        syncPromises(): {
            enabled(): boolean;
        };
        syncServerConfig(): {
            annotateClientPerfEventsWithExperimentsPercentage(): number;
            annotateLublarEventsExperimentsPercentage(): number;
            annotateExperimentsDomainIds(): string[];
            cacheDurations(): {
                experimentResultsSeconds(): number;
            };
            cacheSizes(): {
                acEnginePredicateCache(): number;
                apiRequestProjectionLoader(): number;
                apiRequestScvLoader(): number;
                evaluationEnvironment(): number;
                globalClientProjectionLoader(): number;
                globalScvLoader(): number;
                globalServerProjectionLoader(): number;
                isVisibleByAcEnginePredicateCache(): number;
                objectLoader(): number;
                projectionLoader(): number;
                pubSub(): number;
                queryDataLoader(): number;
                queryDbLoader(): number;
                queryDbLoaderForApi(): number;
                scvLoader(): number;
                shardDatabaseMap(): number;
                shardedObjectLoader(): number;
            };
            logChartScvPerfEvents(): boolean;
            logPortfolioItemSettingsByFiltersAndSortsScvMetadata(): boolean;
            maxConnectionsPerServer(): number;
            maxIncomingConnectionsPerIpAddress(): {
                quota(): number;
            };
            maxIncomingConnectionsPerProcess(): {
                quota(): number;
            };
            maxStoredDomainThrottlers(): number;
            mutationsConfig(): {
                connectionTimeoutMs(): number;
                maxBatchSize(): number;
                minBatchWaitMs(): number;
                reflectTimeoutMs(): number;
                requestTimeoutMs(): number;
                retryPolicy(): {
                    dispatchError(): {
                        base(): number;
                        initialDelayMs(): number;
                        max(): number;
                    };
                    serverError(): {
                        base(): number;
                        initialDelayMs(): number;
                        max(): number;
                    };
                    serverOverloaded(): {
                        base(): number;
                        initialDelayMs(): number;
                        max(): number;
                    };
                    serverTimedOut(): {
                        base(): number;
                        initialDelayMs(): number;
                        max(): number;
                        maximumDelayMs(): number;
                    };
                    serverUnrecoverableError(): {
                        base(): number;
                        initialDelayMs(): number;
                        max(): number;
                    };
                };
                useBasicLunaDbBatchEndpointFraction(): number;
            };
            newConnectionsReportIntervalMs(): number;
            processSubscriptionLoadExecutor(): {
                maxInflight(): number;
                queueCapacity(): number;
            };
            processSubscriptionRefreshExecutor(): {
                maxInflight(): number;
                queueCapacity(): number;
            };
            returnStackTraceToClientOnError(): boolean;
            syncPodDraining(): {
                rateLimitMinutes(): number;
                rateLimitCount(): number;
            };
            scvs(): {
                trackAsanaUtilsUsageProbability(): number;
                scvsOptingOutOfPerSubscriptionCaching(): [
                ];
                lazilyLoadScvPercentage(): number;
                logUserModelPiivCrossUserComparisons(): boolean;
                scvNameToPercentage(): {};
            };
            searchConfig(): {
                tokenCacheSize(): number;
                index(): string;
                disableTagSearch(): boolean;
            };
            sessionSubscriptionLoadExecutor(): {
                capacity(): number;
                initialCost(): number;
                maxDebt(): number;
                ratePerSecond(): number;
            };
            sessionSubscriptionRefreshExecutor(): {
                capacity(): number;
                initialCost(): number;
                maxDebt(): number;
                ratePerSecond(): number;
            };
            subscriptionLoadCancellationTimeoutS(): number;
            subscriptionLoadTimeoutS(): number;
            dataModelClientConfig(): DataModelClientConfigData;
            domainSubscriptionRefreshExecutor(): {
                capacity(): number;
                initialCost(): number;
                maxDebt(): number;
                ratePerSecond(): number;
            };
            idleSessionTimeMs(): number;
            kinesisBatchingConfig(): {
                batchDelayMs(): number;
                maxMessageCount(): number;
                maxMessageSize(): number;
            };
            syncableLoader(): {
                loadCancellationDurationS(): number;
                slowLoadWarningDurationS(): number;
            };
            trackCpuTimeForProjectionsProbability(): number;
            typeScriptScvs(): {
                asyncScvComparisonSchedulerDeadlineMs(): number;
                automationStepValidationErrorsLogSamplePercentage(): number;
                scvNameToCallPercentage(): {};
                scvNameToComparisonConfig(): {};
                scvNameToHostPercentage(): {};
                validationErrorsComparisonAllowlist(): string[];
            };
            userSubscriptionRefreshExecutor(): {
                capacity(): number;
                initialCost(): number;
                maxDebt(): number;
                ratePerSecond(): number;
            };
            userSubscriptionLoadExecutor(): {
                capacity(): number;
                initialCost(): number;
                maxDebt(): number;
                ratePerSecond(): number;
            };
            logComputeScvAdditionalMetadataFields(): boolean;
        };
        syncableLoaderServer(): {
            cacheSizes(): {
                objectLoader(): number;
                pubSub(): number;
                shardDatabaseMap(): number;
                shardedObjectLoader(): number;
            };
            grpcMaxMessageSizeInBytes(): number;
        };
        uptimeConfig(): {
            perfMsThreshold(): number;
            pubSubLagMsThreshold(): number;
        };
        useNewScvs(): boolean;
        useSandSecrets(): boolean;
        truffleEngineLatencyModeProbability(): number;
        truffleEngineLogInterestingProbability(): number;
        truffleEngineLogFailedProbability(): number;
        truffleEngineLogUnhandledProbability(): number;
        truffleEngineEmitTraceCompilationProbability(): number;
        truffleEngineTraceCompilationProbability(): number;
        projectionServerConfig(): {
            podDraining(): {
                rateLimitMinutes(): number;
                rateLimitCount(): number;
            };
        };
        projectionDatabaseAndVersionGrpcHeaderRolloutPercentage(): number;
        projectionEmitDatadogMetricsProbabilityBetaOnly(): number;
        pubSub(): {
            lunaDbInvalidatorDiscoveryHostUsageProbability(): number;
        };
        useSharedWithOrgAccessControl(): boolean;
        useStricterAccessControlForShareStories(): boolean;
        skipAccessDeniedInSearchScvCollections(): boolean;
    };
    lunaDbClientConfig(): {
        projectionRouterConfig(): {
            domainFanout(): {};
        };
    };
    intrusion(): {
        database(): {
            host(): string;
            port(): number;
            dbName(): string;
        };
        category(): string;
        feedSource(): string;
        geoip(): {
            file(): string;
        };
        mailAlerter(): {
            cc(): [
            ];
            from(): string;
            replyTo(): string;
        };
        slackAlerter(): {
            channel(): string;
            username(): string;
        };
        monitor(): {
            maxAge(): number;
            from(): string;
            to(): string;
        };
        mobile(): {
            file(): string;
        };
    };
    networkMonitoring(): {
        database(): {
            id(): string;
            userName(): string;
            password(): string;
            host(): string;
            port(): number;
            dbName(): string;
        };
    };
    monitoring(): {
        graphite(): {
            kubeHost(): string;
            kubeReadPort(): number;
            kubeWritePort(): number;
        };
        statsd(): {
            doubleWrite(): boolean;
            kubeHost(): string;
            kubePort(): number;
        };
        datadog(): {
            pythonVersion(): string;
            pythonVersionCanaryByRole(): {};
        };
    };
    kubeApps(): {
        kubernetes(): {
            clusterAutoScaler(): {
                default(): ClusterAutoscalerData;
                overrides(): Record<string, () => ClusterAutoscalerData>;
            };
        };
    };
    webservers(): {
        kubernetes(): {
            podScheduler(): string;
        };
        headerSizeWarningThresholdBytes(): number;
        maxYieldTimeMs(): number;
        yieldCheckTimeMs(): number;
        throwOnYieldTimeExceeded(): boolean;
        maxRequestTimeMs(): number;
        requestTimeEnforceMs(): number;
        throwOnRequestTimeExceeded(): boolean;
        shouldDisconnectFromAllBackendsOnCleanup(): boolean;
        enableResponseCompression(): boolean;
        workerOptions(): {
            default(): {};
            byType(): {};
            byReleaseRevision(): {};
        };
        _workerOptions(): {
            default: {};
            byType: Record<string, any>;
            byReleaseRevision: Record<string, any>;
        };
        enableTunedGcParams(): boolean;
        reportOnMemoryUsage(): {
            enabled(): boolean;
            memoryMetricsFirstRequest(): number;
            forceGcEveryRequest(): boolean;
        };
        fiberEliminationScaleRatio(): number;
        redirectToCellRatio(): number;
        completedRequestLogSampleRatioByPath(): Record<string, () => number>;
        _completedRequestLogSampleRatioByPath(): Record<string, number>;
        bodyReadTimeoutMs(): number;
        bodyReadTimeoutOverrideByPath(): Record<string, () => boolean>;
        _bodyReadTimeoutOverrideByPath(): Record<string, boolean>;
    };
    healthServiceConfig(): {};
    host(): {
        shouldWriteToStdoutNextTick(): boolean;
    };
    i18n(): {
        i18nWhileLoggedOut(): boolean;
        i18nAllowEarlyWhileLoggedOut(): boolean;
    };
    proxy(): {
        activeLbs(): [
        ];
        haproxyRejectPaths(): [
        ];
        blockList(): [
        ];
        captchaBlockList(): [
        ];
        allowList(): [
        ];
        port3333AgentCheck(): boolean;
        wsBalanceStrategy(): string;
    };
    dataPoweredProduct(): {
        recommendedProjectFavorites(): {
            enabled(): boolean;
            enabledForAllDomains(): boolean;
            domainsToExclude(): [
            ];
        };
    };
    productFeaturesDataStream(): {
        drainPaths(): [
        ];
    };
    errorLogging(): {
        errorThrottlingRegexes(): [
        ];
        jsExecutionContextActivityTransmitRatio(): number;
    };
    deployment(): {
        checkAirpedalForKubeDeployments(): boolean;
        readAirpedalLocks(): boolean;
        writeAirpedalLocks(): boolean;
    };
    dataScienceRemoteJobs(): {
        workGraphSubtaskUpdater(): {
            enabledFraction(): number;
        };
    };
    shardMigrations(): {
        _blockedIndexNamesByTable(): Record<string, string[]>;
        blockedIndexNamesByTable(): {};
        forceIndexForFilteredJoinIndexReads(): boolean;
        syncSkipObjectIdList(): number[];
        modifiedObjectIdsTable(): string;
        modifiedObjectsReadShardId(): boolean;
    };
    migrations(): {
        completeDMMIfMigrationSourceDMMsComplete(): boolean;
        skipSearchIndexingForMaterializeFallbackValuesDMM(): boolean;
        objectsClonerUseClusterScopedKvWrites(): boolean;
        objectsClonerUseClusterScopedKvReads(): boolean;
        enableDmmCompletionKvWrites(): boolean;
    };
    _clusterSettings(): {
        primary_bastion: string;
    };
    runUpdateActiveConnectionCountInCells(): boolean;
    updateActiveConnectionCountRedisTtlSeconds(): number;
    clusterSettings(): {
        fetchServersClusters(): [
        ];
        cacheSyncClusters(): [
        ];
        nameserverHealthCheck(): boolean;
        redisFailoverCleanup(): boolean;
        monitoringSystems(): boolean;
        monitorConnections(): boolean;
        rdsBackupsDaemon(): boolean;
        redisFailover(): boolean;
        intrusionDetection(): boolean;
        dnsMonitor(): boolean;
        webhookMonitor(): boolean;
        remoteJobQueueStatus(): boolean;
        shardMigrationCheckDeleteValidity(): boolean;
        shardMigrationVerbosity(): number;
        shardMigrationLogRowTables(): string[];
        shardMigrationEligibilityThresholds(): {
            freeStorageSpaceInBytes(): number;
            readIopsCount(): number;
            writeIopsCount(): number;
            writeLatencyInSeconds(): number;
            cpuUtilizationPercent(): number;
        };
        shardMigrationSkipInvalidIndexJoins(): boolean;
        shardMigrationLogInvalidIndexJoins(): boolean;
        pingBackends(): {
            emitMetricsFraction(): number;
            databaseTestFraction(): number;
        };
        shardMigrationNumShardsToValidate(): number;
        smallShardMigrationThreshold(): number;
        useRandomShardMigrationDestinationDbForShardTypes(): string[];
        infraPushSplitZkDeploy(): boolean;
        slackNotifications(): {
            notifyFromCluster(): null;
            skipNotifyProdSubstrings(): [
            ];
        };
    };
    workRequests(): {
        rateLimits(): {
            h(): number;
            m(): number;
            loads(): {
                h(): number;
                m(): number;
            };
            submits(): {
                h(): number;
                m(): number;
                dailyDomain(): number;
                dailyDomainWarn(): number;
            };
        };
        notifications(): {
            findStory(): {
                retryConfig(): BackoffForIncrementalWorkClusterConfig;
                logFailureFraction(): number;
            };
        };
    };
    billingCheckoutController(): {
        rateLimits(): {
            h(): number;
            m(): number;
        };
    };
    revenueServiceController(): {
        rateLimits(): {
            h(): number;
            m(): number;
        };
    };
    spam(): {
        spamhausDqsUrl(): string;
        runSpamDomainChecks(): boolean;
        blacklistSpamDomains(): boolean;
        invites(): {
            rateLimitByIpAddress(): boolean;
            ipAddressRateLimits(): {
                d(): number;
            };
            maxInvitesPerDay(): number;
            maxInvitesPerDayFirstXDays(): number;
            maxInvitesPerDaySentToRu(): number;
            maxInvitesPerDaySentToQQ(): number;
            maxInvitesPerDaySentToBlocklistDomains(): number;
            maxWorkspaceInvitesPerWeek(): number;
            ruDomains(): string[];
            qqDomains(): string[];
            blocklistDomains(): string[];
        };
        domainCreatorNameDenyList(): [
        ];
        domainInviteTeamNameDenyList(): [
        ];
        recaptcha(): {
            blockBasedOnCheck(): boolean;
            minimumScore(): number;
        };
    };
    runTrashedByDuValidation(): boolean;
    blockHateGroups(): {
        crashOnEmailDomainCreate(): boolean;
        redirectRegistrationToErrorPage(): boolean;
    };
    blockDisposableEmailDomains(): boolean;
    transactionKiller(): {
        secondsBetweenRuns(): number;
        killTransactionsThreshold(): number;
        warnTransactionsThreshold(): number;
        killQueriesThreshold(): number;
        warnQueriesThreshold(): number;
        skipDbs(): [
        ];
        exemptCommittingTransactions(): boolean;
    };
    globalIndex(): {
        clusterId(): number;
        useScrubberWindow(): boolean;
        scrubberWindowMs(): number;
        suppressInternalExceptions(): boolean;
        initialBackoffMs(): number;
        backoffFactor(): number;
        howToHandleUserVeEmailRelationships2(): number;
        browserPushSubscriptionByEndpoint(): {
            enableScrubber(): boolean;
            doubleRead(): boolean;
            doubleReadMotionBlurMs(): number;
            readEnabledFraction(): number;
            writeEnabledFraction(): number;
            recordWarningOnFailedDoubleRead(): boolean;
        };
        mobilePushSubscriptionByToken(): {
            enableScrubber(): boolean;
            doubleRead(): boolean;
            doubleReadMotionBlurMs(): number;
            readEnabledFraction(): number;
            writeEnabledFraction(): number;
            recordWarningOnFailedDoubleRead(): boolean;
        };
        userByEmailaddress(): {
            enableScrubber(): boolean;
            doubleRead(): boolean;
            doubleReadMotionBlurMs(): number;
            readEnabledFraction(): number;
            writeEnabledFraction(): number;
            recordWarningOnFailedDoubleRead(): boolean;
        };
        verifiedEmailByEmailaddress(): {
            enableScrubber(): boolean;
            doubleRead(): boolean;
            doubleReadMotionBlurMs(): number;
            readEnabledFraction(): number;
            writeEnabledFraction(): number;
            recordWarningOnFailedDoubleRead(): boolean;
        };
        verifiedEmailsByEmaildomain(): {
            enableScrubber(): boolean;
            doubleRead(): boolean;
            doubleReadMotionBlurMs(): number;
            readEnabledFraction(): number;
            writeEnabledFraction(): number;
            recordWarningOnFailedDoubleRead(): boolean;
        };
    };
    hostsfilesConfig(): {
        skip(): [
        ];
    };
    logsProcessor(): {
        bufferConfig(): {
            maxBufferSizeMiB(): number;
            maxRecordsPerKey(): number;
            millisUntilFlush(): number;
        };
        deliveryConfig(): {
            s3DeliveryConfig(): {
                shouldCompress(): boolean;
                bucketNameOverride(): null;
                sourceIdentifierDestinationOverrides(): [
                ];
            };
        };
        s3BufferConfigOverrides(): [
        ];
        forwarderConfig(): {
            scalyr(): {
                bufferConfig(): {
                    maxBufferSizeMiB(): number;
                    maxRecordsPerKey(): number;
                    millisUntilFlush(): number;
                };
                blockLogs(): [
                ];
                tagToTeamConfig(): [
                ];
            };
        };
        tracingConfig(): {
            useNoopTracer(): boolean;
        };
        loggingConfig(): {
            reportLatencyMetricsSamplingRatio(): number;
            logLatenciesSamplingRatio(): number;
        };
        aleConfig(): {
            lunaServer(): {
                enabledRatio(): number;
                doubleWriteToAleCellappEventLarge(): number;
                percentageFractionSendToAleCellappStreams(): number;
                enabledHostOverride(): [
                ];
                _categoryMappings(): Record<string, string>;
                _categoryMappingsCells(): Record<string, string>;
                categoryMappings(): Record<string, () => string>;
                categoryMappingsCells(): Record<string, () => string>;
                useAlePostEnrichment(): boolean;
            };
            maxNumRecordsBufferedForCheckpoint(): number;
            maxProcessingRecordsLeftToCheckpoint(): number;
            domainTrialFieldsEnabledRatio(): number;
        };
        ttlByTagInSeconds(): {};
        dataModelClientConfig(): DataModelClientConfigData;
    };
    loggingInfrastructure(): {
        fluentdDeploymentFractions(): [
        ];
    };
    logsForwarderLambda(): {
        allowList(): [
        ];
    };
    logLatencyCalculatorLambda(): {
        allowList(): [
        ];
    };
    monetization(): {
        enableUngatedTrialsForAsanatest1DotUs(): boolean;
        useNewModuleForGeoipFraction(): number;
    };
    worldStoreClient(): {
        loaderNumChannels(): number;
        loaderRetryConfig(): {
            initialRetryDelayMs(): number;
            maxRetries(): number;
            retryBackoffMultiplier(): number;
        };
    };
    worldStore(): {
        binlogHeartbeatConfig(): {
            enabled(): boolean;
            heartbeatIntervalSeconds(): number;
        };
        loader(): {
            cacheSizes(): {
                shardDatabaseMap(): number;
                shardedObjectLoader(): number;
            };
            concurrencyLimitPerDatabase(): number;
            testNumConnectionsPerDbHostPercentage(): number;
            totalConcurrencyLimit(): number;
            overrideNumConnectionsPerDb(): number;
            maxQueryResults(): number;
            maxQueryResultsByShardAndQuery(): {
                shards(): number[];
                maxByQuery(): Record<string, () => number>;
            };
            dataModelClientConfig(): DataModelClientConfigData;
            fetchFromOmsOnMismatchProbability(): number;
        };
        loaderConnectionString(): string;
        lunaDbInvalidatorRouterEnvoyUsagePercentage(): number;
        lunaDbInvalidatorRouterUsagePercentage(): number;
        numTopicVersionCacheShardsPerDb(): number;
        invalidatorConnectionString(): string;
        invalidatorRouterConfig(): {
            totalConcurrencyLimit(): number;
        };
        invalidatorDiscoveryConfig(): {
            maxConnectionAgeMinutes(): number;
            maxConnectionAgeGraceSeconds(): number;
            healthCheckDeadlineMs(): number;
            healthCheckMaxConsecutiveFailures(): number;
            healthCheckIntervalMs(): number;
        };
        invalidatorConfig(): {
            binlogReaderKeepAliveConnectTimeout(): number;
            binlogReaderKeepAlivePingInterval(): number;
            blacklist(): {
                DistributedJobRecord(): string[];
                Domain(): string[];
                DomainInvite(): string[];
                DomainUser(): string[];
                ItemList(): string[];
                Registration(): string[];
                ShardedClientInstance(): string[];
                Signup(): string[];
                Team(): string[];
                User(): string[];
            };
            cacheInvalidatorConfig(): {
                consumersMustWaitForCheckpoint(): boolean;
                invalidateCacheEntries(): boolean;
                redisInitialConnectionRetries(): number;
                redisRetryConfig(): {
                    initialRetryDelayMs(): number;
                    maxRetries(): number;
                    retryBackoffMultiplier(): number;
                };
                resetCacheInsteadOfBackfilling(): boolean;
            };
            enableInvalidatorFlowControl(): boolean;
            eventLogInteranaSampleRatio(): number;
            eventLogSampleRatio(): number;
            ignoredDbHosts(): [
            ];
            invalidationBatchSettings(): {
                compressionAndGreedyConsumptionPercentage(): number;
            };
            invalidatorCountsByCluster(): {};
            logInvalidationsForObjects(): [
            ];
            logInvalidationsForTypes(): [
            ];
            propertyBlacklist(): [
            ];
            secondaryRefByIndexBlocklist(): {};
            sqlRoundTripTimeoutS(): number;
            trackInvalidationBytesRatio(): number;
            waitBetweenAttemptingStartupMs(): number;
            _additionalBlacklistForMismatchCheck(): Record<string, string[]>;
            additionalBlacklistForMismatchCheck(): Record<string, () => string[]>;
        };
    };
    userSharding(): {
        userDefaultShard(): number;
        logPreferredEmailSet(): number;
        logDomainUserSearchIndexingMismatch(): number;
    };
    platformUi(): {
        disabledAppIdentifiers(): string[];
    };
    tracingConfig(): {
        maxBufferedSpans(): number;
        maxReportingIntervalMillis(): number;
        useNoopTracerGlobal(): boolean;
        serviceOverrides(): {};
        spanFrameworkExportConfig(): {
            maxExportBatchSize(): number;
            maxQueueSize(): number;
            exportTimeoutMillis(): number;
            scheduledDelayMillis(): number;
        };
        debugSpanFlags(): {
            lunaserver(): {
                logEventRatio(): number;
            };
        };
        emitSamplingRateMetric(): boolean;
        useDatadogUnifiedServiceTagging(): boolean;
        sandboxUserEmail(): string;
        alwaysTraceForShardIds(): number[];
        alwaysTraceForActorIds(): {
            userId(): number;
            domainUserId(): number;
        }[];
    };
    awsLambda(): {
        convertChartToImageEnabled(): boolean;
    };
    signUp(): {
        predictedNuxFlowTypeFraction(): number;
        isSignupAcceptedLoggingEnabled(): boolean;
    };
    emailVerificationByPin(): {
        totpExpirationTimeSeconds(): number;
        rateLimits(): {
            byUser(): {
                maxRequestsPerMinute(): number;
                maxRequestsPerDay(): number;
                maxRequestsPerHour(): number;
                maxRequestsPerWeek(): number;
            };
            byIpAddress(): {
                maxRequestsPerMinute(): number;
                maxRequestsPerDay(): number;
                maxRequestsPerHour(): number;
                maxRequestsPerWeek(): number;
            };
        };
    };
    iterableLinkRedirect(): {
        rateLimits(): {
            byIpAddress(): {
                maxRequestsPerHour(): number;
            };
        };
    };
    segment(): {
        skipSegmentApiCalls(): boolean;
        useDevSegmentInstance(): boolean;
    };
    invites(): {
        expirationRelativeTime(): number;
        expirationRelativeTimeAmazon(): number;
    };
    loggedOutCookieMaxAgeSeconds(): number;
    loggedOutViews(): {
        enabled(): boolean;
        rateLimits(): {
            byIpAddress(): {
                maxRequests(): number;
                timePeriodSec(): number;
                numWindows(): number;
            };
            byDomainId(): {
                maxRequests(): number;
                timePeriodSec(): number;
                numWindows(): number;
            };
            performanceMetricsByIpAddress(): {
                maxRequests(): number;
                timePeriodSec(): number;
                numWindows(): number;
            };
        };
    };
    viewerAuthentication(): {
        domainsAllowingUnclaimedUsers(): [
        ];
    };
    phoenix(): {
        maxActiveProductTestingCopies(): number;
        cloneJobAttemptsBeforeConsideredStuck(): number;
        enableAutomatedCollisionHandlingForNewDomains?(): boolean;
    };
    domainDeployment(): {
        useNewSessionDurationEndpoint(): boolean;
        enableActivityBasedExpiryBump(): boolean;
        showSystemUseNotification(): boolean;
        isDomainCreationEnabled(): boolean;
        forceEmailDomainsToCrossPartitionOrganization(): boolean;
    };
    rolloutHelpers(): {
        skipSelfServeDomainCheckForDomains(): number[];
    };
    domainPartitioning(): {
        disableClassificationValidationOverwrite(): boolean;
        ownershipEvaluationStrategyComparisonConcurrency(): number;
        domainsToMaintainClassificationRecordsFor(): number[];
        perDatabaseOverrides(): DomainPartitioningPerDatabaseOverride;
        userMergingPollInterval(): number;
        usePassLevelParallelCloning(): boolean;
        logClassificationTimeMsThreshold(): number;
        enableBundlesAsGlobalObjects(): boolean;
        enableEagerBrokenLinksClassification(): boolean;
        enableHistoricalBrokenLinksReclassification(): boolean;
        enableHistoryAwareDataCopier(): boolean;
        enableReuseableEmptyTeamForOrphanedProjects(): boolean;
    };
    statelessLogger(): {
        rateLimits(): {
            byIpAddress(): {
                maxRequests(): number;
                timePeriodSec(): number;
                numWindows(): number;
            };
        };
    };
    inProductCues(): {
        reduceTargetingReactivity(): boolean;
        cuesToExclude(): string[];
        darkloadingCueKeys(): string[];
    };
    fluentEventLogging(): {
        fluentHost(): null;
        fluentPort(): null;
        writableWhenDraining(): boolean;
        ackEvents(): boolean;
        ackTimeout(): number;
        socketTimeout(): number;
        reconnectDelay(): number;
        reconnectBackoff(): number;
        flushInterval(): number;
        maxRetries(): number;
        retryBackoff(): number;
        retryDelay(): number;
        sendQueueFlushLength(): number;
        sendQueueNotFlushableLength(): number;
        sendQueueNotFlushableDelay(): number;
        eventMode(): "Message" | "Forward" | "PackedForward" | "CompressedPackedForward";
        disconnectOptions(): {
            waitForPending(): boolean;
            waitForPendingDelay(): number;
        };
        sendQueueSyncFlushLength(): number;
    };
    thirdPartyEgress(): {
        attachmentLoadThreshold(): number;
        vimeoLoadThreshold(): number;
        vimeoLambdaLoadThreshold(): number;
        vimeoLambdaCacheExpirationTimeSeconds(): number;
        vimeoExpiringUrlExpirationTimeSeconds(): number;
        miscLoadThreshold(): number;
        gatewayURL(): Record<string, () => string>;
        slackApiProxy(): boolean;
        googleApiProxy(): boolean;
        contentfulApiProxy(): boolean;
        clientRequestProxy(): boolean;
    };
    commentDraft(): {
        trashEmptyCommentDraftsMigration(): {
            trashOlderThanIntervalMs(): number;
        };
        reminder(): {
            minimumCharacterCount(): number;
        };
    };
    eksPooling(): {
        poolSize(): number;
    };
    attachmentAntivirusScanning(): {
        maxScanAttempt(): number;
        maxPollingCount(): number;
        pollingIntervalMs(): number;
    };
    reportablePropertyChangeEvent(): {
        shouldLogOnEventCreation(): boolean;
    };
    ekm(): {
        encryptProfilePhotosOnUpload(): boolean;
    };
    domainDeletion(): {
        delayBetweenLoopingCjIterationsSeconds(): number;
        enableDelayedDeletionPipelineUpdate(): boolean;
        percentOfFreeInactiveDomainsToProcess(): number;
        percentOfAlignHipaaDomainsToProcess(): number;
        percentOfHIPAAEnterpriseDomainsToProcess(): number;
        maxAutomatedDeletionRequests(): number;
        experimentFlags(): Record<string, () => boolean>;
        batchDeleteFromIndexTables(): boolean;
        deleteFromIndexTablesBatchSize(): number;
        enableUserDeidentification(): boolean;
        disableDeleteDomainShardedObjectsFromSearchStage(): boolean;
    };
    orgDomainSwitch(): {
        disableSelfServeOrgDomainSwitch(): boolean;
    };
    appTriggers(): {
        maxNumberOfEventsPerRequest(): number;
        runUpdateTaskActionLimit(): number;
        runUpdateTaskActionWarnThreshold(): number;
    };
    ipaasConfiguration(): {
        shouldOverrideAsanaSandToUseTraySandboxOrg(): boolean;
        shouldOverrideTrayDevOrgToUseProdOauthApp(): boolean;
        bannedDomainIds(): number[];
    };
    csvExportConfiguration(): {
        googleSheetsProjectRowLimit(): number;
        googleSheetsAdvancedSearchRowLimit(): number;
        googleSheetsPortfolioRowLimit(): number;
    };
    csvImportConfiguration(): {
        importMaxThread(): number;
        importMaxBatchSize(): number;
        importMaxRetries(): number;
        importDependencyWorkItemLimit(): number;
        importCustomPropertyValueWorkItemLimit(): number;
        concurrentImportsPerDatabase(): number;
        concurrentImportsLimitEnabled(): boolean;
        concurrentImportsPerDomain(): number;
        concurrentImportsPerDomainOverrides(): Record<string, () => number>;
    };
    csvUserImportConfiguration(): {
        importChunkSize(): number;
        deleteS3ChunkSize(): number;
    };
    timePeriods(): {
        numFutureYearsForNewDomains(): number;
        numFutureYearsForPreexistingDomains(): number;
    };
    goals(): {
        roundTripLimit(): number;
    };
    datadogScvMonitorWebhookLambda(): {
        blockedInboxGids(): string[];
        allowedMetricNames(): string[];
    };
    objectsCloner(): {
        useOptimizedRebalancing(): boolean;
        useOptimizedRunInParallelWorkItemPolling(): boolean;
        classifyDocumentObjectConcurrency(): number;
        forceAttachmentsCloningParentCheck(): boolean;
    };
    enableSamlGroupMappingRules(): boolean;
    samlGroupMappingRulesRolloutOverridingDomains(): number[];
    samlCustomClaims(): {
        enrolledDomains(): {
            domainId(): number;
            enabledFraction(): number;
            forceEnabledEmails(): string[];
            claimableGroupNames(): string[];
        }[];
    };
    teamlessProjects(): {
        logPotTeamUsages(): boolean;
    };
    asanaAcademy(): {
        loadDomainUserCourses(): boolean;
    };
    formulaCustomFields(): {
        upsertValuesForAllTasksInProjectChunkSize(): number;
        refreshTodayValuesChunkSize(): number;
    };
    deprovisionInactiveGuestCollectiveJob(): {
        maxWorkersPerDb(): number;
        timeBetweenSchedulerRunsMs(): number;
    };
    cleanupPromptToProjectCollectiveJob(): {
        maxWorkersPerDb(): number;
        timeBetweenSchedulerRunsMs(): number;
        batchSize(): number;
    };
    envoyEms(): {
        serviceBypassEmsSidecarFlags(): {};
        serviceBypassEmsSidecarFlags2Scala(): {};
        serviceBypassEmsSidecarFlags2(): {};
        serviceGrpcOptionsTypescript(): {};
        serviceEndpoints(): {};
        cellToCellEnabled(): {};
    };
    recommendedIntakeApps(): {
        appList(): number[];
    };
    accessControl(): {
        monitoring(): {
            rate(): {
                logicalExpressionCoverage(): number;
            };
        };
        comparisonSamplingRates(): Record<string, () => number>;
        comparisonSamplingRateOverride(): number | null;
        comparisonMismatchSeverity(): string;
        existsCachePreCheckSamplingRateTypescript(): number;
        lunaDbEvaluateBatchObjectLoadingProbability(): number;
    };
    inheritanceSettings(): {
        maxInheritedPortfoliosPerProject(): number;
    };
    cellBridger(): {
        envoyFilterOverridesByService(): Record<string, () => any>;
    };
    readWebLinksLambda(): {
        denyList(): string[];
        rateLimits(): {
            byUrl(): {
                maxRequests(): number;
                timePeriodSec(): number;
                numWindows(): number;
            };
        };
    };
    chartAggregationResultScv(): {
        returnFromSource(): "scala" | "typescript";
        darkLoadFraction(): number;
    };
    reactions(): {
        fixReactionSummaryWorkItemChunkSize(): number;
        maxUniqueEmojiCount(): number;
        trashReactionAddedStoryWorkItemChunkSize(): number;
    };
    costLimiter(): {
        defaultThresholds(): {
            name(): string;
            threshold(): number;
        }[];
        handlerTimeRemoteJobOverwrites(): {
            job(): string;
            threshold(): number;
        }[];
        handlerTimeWarningSamplingRate(): number;
    };
    customId(): {
        maxValueAppendedToPrefix(): number;
    };
    ipAllowlistConfig(): {
        forceDisable(): boolean;
    };
    userContentIngress(): {
        domain(): string;
        enabled(): boolean;
        enableForEkm(): boolean;
        asanaSignedBuckets(): {
            bucketName: () => string;
            urlSlug: () => string;
            cfOrigin: () => string;
        }[];
    };
    automationFlags(): {
        automationMembershipOverrideAccessControlDomainIds(): number[];
        rdtJitterFixFlowConfig(): {
            explicitDomainIds(): number[];
            percentRollout(): number;
        };
    };
    supportLinkConfiguration(): {
        supportUrl(): string;
    };
    statusUpdates(): {
        projectScoringConfig(): {
            projectModificationTimeWeight(): number;
            projectModificationTimeWindowForNormalization(): number;
            completedTasksWeight(): number;
            maxCompletedTasksForNormalization(): number;
            lastStatusUpdateTimeWindowWeight(): number;
            lastStatusUpdateTimeWindowForNormalization(): number;
            distinctAssigneesWeight(): number;
            maxDistinctAssigneesForNormalization(): number;
            distinctCollaboratorsWeight(): number;
            maxDistinctCollaboratorsForNormalization(): number;
        };
    };
    adoption(): {
        smartStartRequirePromptVerification(): boolean;
    };
}
