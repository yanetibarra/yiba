import type { AsanaGid } from "tools/entities/code/typescript/types";
import { EntityRegistry } from "tools/entities/code/typescript/types";
export interface Group {
    description: string;
    gid: AsanaGid;
    groupOfGroupsId?: number | undefined;
    id: number;
    name: string;
    readonly groupOfGroups: GroupOfGroups | undefined;
    readonly teams: Team[];
}
export interface GroupOfGroups {
    description: string;
    id: number;
    name: string;
    orgId: number;
    readonly org: RAndDOrg | undefined;
    readonly groups: Group[];
}
export interface PagerDutyRotation {
    description: string;
    id: number;
    inboxProjectGid?: AsanaGid | undefined;
    name: string;
    oncallTaskGid?: AsanaGid | undefined;
    pagerdutyScheduleId: string;
    slackChannelId?: string | undefined;
    slackChannelTopicTemplate?: string | undefined;
    slackGroupIds?: string[] | undefined;
    teamId?: number | undefined;
    readonly team: Team | undefined;
}
export interface ProductFeature {
    description: string;
    gid?: AsanaGid | undefined;
    id: number;
    isPlaceholder: boolean;
    name: string;
    teamId?: number | undefined;
    readonly team: Team | undefined;
}
export interface RAndDOrg {
    description: string;
    id: number;
    name: string;
    readonly groupsOfGroups: GroupOfGroups[];
}
export interface Team {
    description: string;
    gid: AsanaGid;
    groupId?: number | undefined;
    id: number;
    inboxGid?: AsanaGid | undefined;
    name: string;
    shortcode?: string | undefined;
    readonly group: Group | undefined;
    readonly pagerDutyRotations: PagerDutyRotation[];
    readonly productFeatures: ProductFeature[];
}
export const GroupRegistry: EntityRegistry<number, Group> = new EntityRegistry<number, Group>();
export const GroupOfGroupsRegistry: EntityRegistry<number, GroupOfGroups> = new EntityRegistry<number, GroupOfGroups>();
export const PagerDutyRotationRegistry: EntityRegistry<number, PagerDutyRotation> = new EntityRegistry<number, PagerDutyRotation>();
export const ProductFeatureRegistry: EntityRegistry<number, ProductFeature> = new EntityRegistry<number, ProductFeature>();
export const RAndDOrgRegistry: EntityRegistry<number, RAndDOrg> = new EntityRegistry<number, RAndDOrg>();
export const TeamRegistry: EntityRegistry<number, Team> = new EntityRegistry<number, Team>();
