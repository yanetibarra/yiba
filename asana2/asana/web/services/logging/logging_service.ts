import type { Subtypes } from "asana/data_model/generated/object_hierarchy_model";
import type * as ObjectId from "asana/web/datastore/object_model/object_id";
import type { LogFields } from "asana/web/logging/logging_interfaces";
import * as Immutable from "immutable";
import type { SerializableJSONObject } from "luna/web/datastore/public/server_change_request";
import { hash } from "luna/web/tsutil/hash";
import sortedJson from "luna/web/tsutil/sorted_json";
export interface IncomingLogEvent {
    name: string;
    [key: string]: any;
}
interface LoggingService extends AutomatedLoggingService {
    loggingServiceLogNonUserActionEvent(event: IncomingLogEvent): void;
    loggingServiceLogUserActionEvent(event: IncomingLogEvent): void;
    buildAndLogDefaultingToUserActionEvent(event: LunaUiEventWithActionLocation): void;
    buildAndLogUserActionEvent(event: LunaUiEventWithActionLocation): void;
    buildAndLogNonUserActionEvent(event: LunaUiEventWithActionLocation): void;
    serializableJsonFromLogEvent(event: LunaUiEvent): SerializableJSONObject;
    addLoggingToUrlOnServerForEmailAction(url: string, loggingContext: LunaUiEmailActionLoggingContext, recipientId?: ObjectId.T<"User">): string;
    trackingPixelUrlOnServer(event: LunaUiEmailEventWithActionLocation): string;
}
export interface AutomatedLoggingService {
    registerAutomatedLogger(automatedLogger: AutomatedLoggingService): void;
    runWithMetadata: <Event, T = any>(metadata: LogFields<Event>, callback: () => T) => T;
    runCustomAction: <T>(component: any, callback: () => T) => T;
    wrapInteraction: <ArgsT extends readonly any[], ResT>(interactionName: string, fn: (...args: ArgsT) => ResT) => (...args: ArgsT) => ResT;
    wrapAction: <ArgsT extends readonly any[], ResT>(actionName: string, fn: (...args: ArgsT) => ResT) => (...args: ArgsT) => ResT;
    getActionsWithLogging: <ActionsT>(actions: ActionsT) => ActionsT;
}
const lunaUiEventPropertyEquals = (prop1: LunaUiEventLogValue, prop2: LunaUiEventLogValue) => {
    if (Immutable.is(prop1, prop2)) {
        return true;
    }
    if (prop1 instanceof Array && prop2 instanceof Array && prop1.length === prop2.length) {
        for (let i = 0; i < prop1.length; i++) {
            if (!Immutable.is(prop1[i], prop2[i])) {
                return false;
            }
        }
        return true;
    }
    return false;
};
type NotAllowed = undefined;
export interface BaseLunaEvent {
    readonly appName?: string;
    readonly name?: string;
    readonly nonUserActionEvent?: boolean;
    readonly action?: string;
    readonly location?: string;
    readonly subAction?: string;
    readonly subLocation?: string;
    readonly viewMode?: string;
    readonly subaction?: NotAllowed;
    readonly sublocation?: NotAllowed;
    readonly Action?: NotAllowed;
    readonly Location?: NotAllowed;
    readonly sub_action?: NotAllowed;
    readonly sub_location?: NotAllowed;
    readonly view_mode?: NotAllowed;
    readonly notifications?: ObjectId.T<"Notification">[];
    readonly objectDeleted?: ObjectId.Any | number;
    readonly objectSelected?: ObjectId.Any | number;
    readonly stories?: ObjectId.T<"Story">[];
    readonly tasks?: ObjectId.T<"Task">[];
    readonly numTasks?: number;
    readonly dueDate?: number;
    readonly startDate?: number;
    readonly projectTemplateTaskRecipes?: ObjectId.T<"TemplateTaskRecipe">[];
    readonly numProjectTemplateTaskRecipes?: number;
    readonly anchorDateType?: string;
    readonly billableGroupType?: string;
    readonly isBillableGroupInTrial?: boolean;
    readonly isTrialFlow?: boolean;
    readonly planCode?: string | null;
    readonly tier?: string;
    readonly customPropertyType?: string;
    readonly isStatusUpdate?: boolean;
    readonly propertyType?: string;
    readonly storyType?: string;
    readonly storyTypes?: string[];
    readonly url?: string;
    readonly format?: string;
    readonly currency?: string | null;
    readonly precision?: number;
}
export type EventObjectFields = {
    currentDomain: "Domain";
    user: "User";
    asset: "Asset";
    assignee: "User";
    assigneeDu: "DomainUser";
    assigneeTeammate: "AiTeammate";
    attachment: "Attachment";
    automationRule: "AutomationStep";
    billableGroup: "Domain" | "Team" | "Division";
    clientApp: "ApiApp";
    comment: "CommentStory";
    conversation: "Conversation";
    customProperty: "CustomPropertyAbstractProto";
    customPropertyEnumOption: "CustomPropertyEnumOption";
    division: "Division";
    domain: "Domain";
    domainUser: "DomainUser";
    follower: "User";
    followerDu: "DomainUser";
    followerTeammate: "AiTeammate";
    form: "FormConfiguration";
    formRecipe: "FormConfigurationRecipe";
    goal: "Goal";
    goalMetric: "GoalMetric";
    myTasks: "Pot";
    notification: "Notification";
    parent: Subtypes<"StateObject">;
    parentGoal: "Goal";
    parentObject: Subtypes<"StateObject">;
    portfolio: "Portfolio";
    project: "Pot";
    property: "CustomPropertyAbstractProto";
    searchQueryId: "SearchQuery";
    statusUpdate: "StatusUpdateConversation";
    story: "Story";
    subGoal: "Goal";
    tag: "Pot";
    team: "Team";
    task: "Task";
    dependentTask: "Task";
    precedentTask: "Task";
    templateTaskRecipe: "TemplateTaskRecipe";
    targetConversation: "Conversation";
    targetGoal: "Goal";
    targetMyTasks: "Pot";
    otherUser: "User";
    otherDomainUser: "DomainUser";
    targetPortfolio: "Portfolio";
    targetProject: "Pot";
    targetSearchQueryId: "SearchQuery";
    targetTag: "Pot";
    targetTask: "Task";
    targetTeam: "Team";
};
type LunaUiEventObjectFields = {
    readonly [key in keyof EventObjectFields]?: ObjectId.T<EventObjectFields[key]>;
};
export interface LunaUiEvent extends BaseLunaEvent, LunaUiEventObjectFields {
    readonly [key: string]: LunaUiEventLogValue | ((event2: LunaUiEvent) => boolean) | undefined;
}
export class LunaUiEvent {
    readonly equals = function (this: object, event2: LunaUiEvent): boolean {
        const keys = Object.keys(this).filter(key => key !== "equals");
        if (keys.length !== Object.keys(event2).length - 1) {
            return false;
        }
        return keys.every(key => event2.hasOwnProperty(key) &&
            lunaUiEventPropertyEquals((this as Record<string, unknown>)[key] as LunaUiEventLogValue, event2[key] as LunaUiEventLogValue));
    };
}
export interface LunaUiEventBuilder {
    toLunaUiEvent(): LunaUiEvent;
    getMap(): Immutable.Map<string, any>;
    setAction(action: string): LunaUiEventBuilder;
    setSubAction(subAction: string): LunaUiEventBuilder;
    setLocation(location: string): LunaUiEventBuilder;
    setSubLocation(subLocation: string): LunaUiEventBuilder;
    setTask(taskId: ObjectId.T<"Task">): LunaUiEventBuilder;
    setProject(potId: ObjectId.T<"Pot">): LunaUiEventBuilder;
    setAssignee(userId: ObjectId.T<"User">): LunaUiEventBuilder;
    set(key: string, value: LunaUiEventLogValue): LunaUiEventBuilder;
    setMap(map: Record<string, LunaUiEventLogValue>): LunaUiEventBuilder;
    buildAndLogDefaultingToUserActionEvent(): void;
    equals(builder: LunaUiEventBuilder): boolean;
}
export type LunaUiEventWithActionLocation = LunaUiEvent & {
    action: string;
    location: string;
};
export type LunaUiEventWithActionLocationSubLocation = LunaUiEvent & {
    action: string;
    location: string;
    subLocation: string;
};
export type LunaUiEventWithActionSubActionLocation = LunaUiEvent & {
    action: string;
    subAction: string;
    location: string;
};
export type LunaUiEventWithActionSubActionLocationSubLocation = LunaUiEvent & {
    action: string;
    subAction: string;
    location: string;
    subLocation: string;
};
export type LunaUiEventWithAction = LunaUiEvent & {
    action: string;
};
export type LunaUiEventWithSubActionSubLocation = LunaUiEvent & {
    subAction: string;
    subLocation: string;
};
export type LunaUiEventWithSubActionLocationSubLocation = LunaUiEvent & {
    subAction: string;
    location: string;
    subLocation: string;
};
export type LunaUiEventWithSubActionLocationSubLocationViewMode = LunaUiEventWithSubActionLocationSubLocation & {
    viewMode: string;
};
export type LunaUiEventWithSubActionLocationSubLocationTask = LunaUiEventWithSubActionLocationSubLocation & {
    task: ObjectId.T<"Task">;
};
export type LunaUiEventWithSubActionLocation = LunaUiEvent & {
    subAction: string;
    location: string;
};
export type LunaUiEventWithSubAction = LunaUiEvent & {
    subAction: string;
};
export type LunaUiEventWithLocation = LunaUiEvent & {
    location: string;
};
export type LunaUiEventWithLocationSubLocation = LunaUiEvent & {
    location: string;
    subLocation: string;
};
export type LunaUiEventWithLocationSubLocationProjectUser = LunaUiEvent & {
    location: string;
    subLocation: string;
    project: ObjectId.T<"Pot">;
    user: ObjectId.T<"User">;
};
export type LunaUiEventWithLocationSubLocationViewMode = LunaUiEventWithLocationSubLocation & {
    viewMode: string;
};
export type LunaUiEventWithViewMode = LunaUiEvent & {
    viewMode: string;
};
export type LunaUiEventWithLocationViewMode = LunaUiEvent & {
    location: string;
    viewMode: string;
};
export type LunaUiEventWithActionLocationNonUserActionEvent = LunaUiEvent & {
    action: string;
    location: string;
    nonUserActionEvent: boolean;
};
export type LunaUiEventWithTeam = LunaUiEvent & {
    team: ObjectId.T<"Team">;
};
export type LunaUiEventWithLocationTeam = LunaUiEvent & {
    location: string;
    team: ObjectId.T<"Team">;
};
export type LunaUiEventWithProject = LunaUiEvent & {
    project: ObjectId.T<"Pot">;
};
export type LunaUiEventWithLocationProjectRecipe = LunaUiEventWithLocation & {
    projectRecipe: ObjectId.T<"ProjectRecipe">;
};
export type LunaUiEventWithLocationProject = LunaUiEventWithLocation & {
    project: ObjectId.T<"Pot">;
};
export type LunaUiEventWithProjectTemplate = LunaUiEvent & {
    projectTemplate: ObjectId.T<"ProjectTemplateConfiguration">;
};
export type LunaUiEventWithLocationProjectTemplate = LunaUiEventWithLocation & {
    projectTemplate: ObjectId.T<"ProjectTemplateConfiguration">;
};
export type LunaUiEventWithLocationSubLocationProjectTemplate = LunaUiEventWithLocationSubLocation & {
    projectTemplate: ObjectId.T<"ProjectTemplateConfiguration">;
};
export type LunaUiEventWithLocationProjectLike = LunaUiEventWithLocationProject | LunaUiEventWithLocationProjectRecipe;
export type LunaUiEventWithLocationProjectMembershipLikeContainer = LunaUiEventWithLocationProject | LunaUiEventWithLocationProjectTemplate | LunaUiEventWithLocationProjectRecipe;
export type LunaUiEventWithLocationProjectViewMode = LunaUiEventWithLocationProject & {
    viewMode: string;
};
export type LunaUiEventWithLocationProjectColumn = LunaUiEvent & {
    location: string;
    project: ObjectId.T<"Pot">;
    column: ObjectId.T<"Column"> | null;
    groupKey: string;
    groupType: string;
};
export type LunaUiEventWithLocationProjectColumnViewMode = LunaUiEventWithLocationProjectColumn & {
    viewMode: string;
};
export type LunaUiEventWithLocationSubLocationProjectColumn = LunaUiEvent & {
    location: string;
    subLocation: string;
    project: ObjectId.T<"Pot">;
    column: ObjectId.T<"Column"> | null;
    groupKey: string;
    groupType: string;
};
export type LunaUiEventWithLocationSubLocationProjectColumnViewMode = LunaUiEventWithLocationSubLocationProjectColumn & {
    viewMode: string;
};
export type LunaUiEventWithLocationSubLocationProject = LunaUiEventWithLocationProject & {
    subLocation: string;
};
export type LunaUiEventWithLocationSubLocationProjectRecipe = LunaUiEventWithLocationProjectRecipe & {
    subLocation: string;
};
export type LunaUiEventWithLocationSubLocationPortfolio = LunaUiEventWithLocationPortfolio & {
    subLocation: string;
};
export type LunaUiEventWithLocationSubLocationProjectLike = LunaUiEventWithLocationSubLocationProject | LunaUiEventWithLocationSubLocationProjectRecipe;
export type LunaUiEventWithLocationSubLocationProjectMembershipLikeContainer = LunaUiEventWithLocationSubLocationProject | LunaUiEventWithLocationSubLocationProjectRecipe | LunaUiEventWithLocationSubLocationProjectTemplate;
export type LunaUiEventWithLocationSubLocationAutomationContainerUnion = LunaUiEventWithLocationSubLocationProject | LunaUiEventWithLocationSubLocationProjectRecipe | LunaUiEventWithLocationSubLocationPortfolio;
export type LunaUiEventWithLocationMyTasks = LunaUiEvent & {
    location: string;
    myTasks: ObjectId.T<"Pot">;
    isMyTasks: boolean;
};
export type LunaUiEventWithLocationSubLocationProjectLikeColumnLikeViewMode = LunaUiEventWithLocationSubLocationProjectLike & {
    viewMode: string;
} & ({
    column: ObjectId.T<"Column"> | null;
} | {
    columnRecipe: ObjectId.T<"ColumnRecipe">;
});
export type LunaUiEventWithLocationMyTasksViewMode = LunaUiEventWithLocationMyTasks & {
    viewMode: string;
};
export type LunaUiEventWithLocationSubLocationMyTasks = LunaUiEvent & {
    location: string;
    subLocation: string;
    myTasks: ObjectId.T<"Pot">;
};
export type LunaUiEventWithLocationSubLocationMyTasksViewMode = LunaUiEventWithLocationSubLocationMyTasks & {
    viewMode: string;
};
export type LunaUiEventWithLocationTag = LunaUiEvent & {
    location: string;
    tag: ObjectId.T<"Pot">;
};
export type LunaUiEventWithLocationSubLocationTag = LunaUiEvent & {
    location: string;
    subLocation: string;
    tag: ObjectId.T<"Pot">;
};
export type LunaUiEventWithLocationProjectOrMyTasks = LunaUiEventWithLocationProject | LunaUiEventWithLocationMyTasks;
export type LunaUiEventWithLocationProjectOrTag = LunaUiEventWithLocationProject | LunaUiEventWithLocationTag;
export type LunaUiEventWithLocationSubLocationProjectOrTag = LunaUiEventWithLocationSubLocationProject | LunaUiEventWithLocationSubLocationTag;
export type LunaUiEventWithLocationTask = LunaUiEvent & {
    location: string;
    task: ObjectId.T<"Task">;
};
export type LunaUiEventWithLocationTasks = LunaUiEvent & {
    location: string;
    tasks: ObjectId.T<"Task">[];
    numTasks: number;
};
export type LunaUiEventWithLocationProjectTemplateTasks = LunaUiEvent & {
    location: string;
    projectTemplateTaskRecipes: ObjectId.T<"TemplateTaskRecipe">[];
    numProjectTemplateTaskRecipes: number;
};
export type LunaUiEventWithLocationTaskRecipe = LunaUiEvent & {
    location: string;
    templateTaskRecipe: ObjectId.T<"TemplateTaskRecipe">;
};
export type LunaUiEventWithLocationSubLocationTasks = LunaUiEvent & {
    location: string;
    subLocation: string;
    tasks: ObjectId.T<"Task">[];
    numTasks: number;
};
export type LunaUiEventWithLocationTaskLike = LunaUiEventWithLocationTask | LunaUiEventWithLocationTaskRecipe;
export type LunaUiEventWithLocationTaskLikes = LunaUiEventWithLocationTasks | LunaUiEventWithLocationProjectTemplateTasks;
export type LunaUiEventWithLocationAndSomeTaskField = LunaUiEventWithLocationTask | LunaUiEventWithLocationTasks;
export type LunaUiEventWithLocationSubLocationTask = LunaUiEvent & {
    location: string;
    subLocation: string;
    task: ObjectId.T<"Task">;
};
export type LunaUiEventWithLocationSubLocationTaskRecipe = LunaUiEvent & {
    location: string;
    subLocation: string;
    templateTaskRecipe: ObjectId.T<"TemplateTaskRecipe">;
};
export type LunaUiEventWithLocationSubLocationTaskLike = LunaUiEventWithLocationSubLocationTask | LunaUiEventWithLocationSubLocationTaskRecipe;
export type LunaUiEventWithLocationConversation = LunaUiEvent & {
    location: string;
    conversation: ObjectId.T<"Conversation">;
};
export type LunaUiEventWithLocationConversationDraft = LunaUiEvent & {
    location: string;
    conversationDraft: ObjectId.T<"ConversationDraft">;
};
export type LunaUiEventWithLocationPortfolio = LunaUiEvent & {
    location: string;
    portfolio: ObjectId.T<"Portfolio">;
};
export type LunaUiEventWithLocationSearch = LunaUiEvent & {
    location: string;
    searchQueryId: ObjectId.T<"SearchQuery">;
};
export type LunaUiEventWithLocationSubLocationSearch = LunaUiEvent & {
    location: string;
    subLocation: string;
    searchQueryId: ObjectId.T<"SearchQuery">;
};
export type LunaUiEventWithProperty = LunaUiEvent & {
    property: ObjectId.T<"CustomPropertyAbstractProto">;
};
export type LunaUiEventWithLocationProperty = LunaUiEvent & {
    location: string;
    property: ObjectId.T<"CustomPropertyAbstractProto">;
};
export type LunaUiEmailEventAttributes = Record<string, LunaUiEventLogValue | ((event2: LunaUiEvent) => boolean) | null | undefined>;
export type LunaUiEmailEvent = {
    location: string;
    user?: ObjectId.T<"User">;
    domain?: ObjectId.T<"Domain">;
    domainUser?: ObjectId.T<"DomainUser">;
    emailUuid: string;
} & LunaUiEmailEventAttributes;
export type LunaUiEmailEventWithActionLocation = LunaUiEventWithActionLocation & LunaUiEmailEvent & {};
export type LunaUiEmailActionLinkType = "mobile_supported_object" | "mobile_supported_action" | "default";
export type LunaUiEmailActionLoggingContext = {
    logEvent: LunaUiEmailEventWithActionLocation;
    linkType: LunaUiEmailActionLinkType;
};
export const jsonValue = (jsonObject: Record<string, LunaUiEventLogSingleValue | LunaUiEventLogArrayValue>): LunaUiEventLogJsonValue => new LunaUiEventLogJsonValue(jsonObject);
export type LunaUiEventLogInternalSingleValue = string | number | boolean | null;
export type LunaUiEventLogInternalArrayValue = (string | null)[] | (number | null)[] | (boolean | null)[];
export type LunaUiEventLogSingleValue = LunaUiEventLogInternalSingleValue | ObjectId.Any;
export type LunaUiEventLogArrayValue = LunaUiEventLogSingleValue[];
export class LunaUiEventLogJsonValue {
    readonly jsonObject: Record<string, LunaUiEventLogSingleValue | LunaUiEventLogArrayValue>;
    readonly sortedJson: string;
    constructor(jsonObject: Record<string, LunaUiEventLogSingleValue | LunaUiEventLogArrayValue>) {
        this.jsonObject = jsonObject;
        this.sortedJson = sortedJson(jsonObject)!;
    }
    equals(other: LunaUiEventLogJsonValue): boolean {
        return this.sortedJson === other.sortedJson;
    }
    hashCode(): number {
        return hash(this.sortedJson);
    }
}
export type LunaUiEventLogValue = LunaUiEventLogSingleValue | LunaUiEventLogArrayValue | LunaUiEventLogJsonValue;
export type { LoggingService as default };
