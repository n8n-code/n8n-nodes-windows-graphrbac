import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { applicationDescription } from './resources/application';
import { applicationOwnersDescription } from './resources/application-owners';
import { applicationKeyCredentialsDescription } from './resources/application-key-credentials';
import { applicationPasswordCredentialsDescription } from './resources/application-password-credentials';
import { deletedApplicationsDescription } from './resources/deleted-applications';
import { domainDescription } from './resources/domain';
import { objectsDescription } from './resources/objects';
import { groupDescription } from './resources/group';
import { groupsOwnersDescription } from './resources/groups-owners';
import { groupOwnersDescription } from './resources/group-owners';
import { signedInUserDescription } from './resources/signed-in-user';
import { oAuth2PermissionGrantListDescription } from './resources/o-auth-2-permission-grant-list';
import { oAuth2PermissionGrantCreateDescription } from './resources/o-auth-2-permission-grant-create';
import { oAuth2PermissionGrantDeleteDescription } from './resources/o-auth-2-permission-grant-delete';
import { servicePrincipalDescription } from './resources/service-principal';
import { servicePrincipalOwnersDescription } from './resources/service-principal-owners';
import { servicePrincipalAppRoleAssignedToDescription } from './resources/service-principal-app-role-assigned-to';
import { servicePrincipalAppRoleAssignmentsDescription } from './resources/service-principal-app-role-assignments';
import { servicePrincipalKeyCredentialsDescription } from './resources/service-principal-key-credentials';
import { servicePrincipalPasswordCredentialsDescription } from './resources/service-principal-password-credentials';
import { servicePrincipalsByAppIdDescription } from './resources/service-principals-by-app-id';
import { userDescription } from './resources/user';

export class WindowsGraphrbac implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'windows-graphrbac',
		name: 'N8nDevWindowsGraphrbac',
		icon: { light: 'file:./windows-graphrbac.png', dark: 'file:./windows-graphrbac.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Graph RBAC Management Client',
		defaults: { name: 'windows-graphrbac' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevWindowsGraphrbacApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Application",
					"value": "Application",
					"description": ""
				},
				{
					"name": "Application Owners",
					"value": "Application Owners",
					"description": ""
				},
				{
					"name": "Application Key Credentials",
					"value": "Application Key Credentials",
					"description": ""
				},
				{
					"name": "Application Password Credentials",
					"value": "Application Password Credentials",
					"description": ""
				},
				{
					"name": "Deleted Applications",
					"value": "Deleted Applications",
					"description": ""
				},
				{
					"name": "Domain",
					"value": "Domain",
					"description": ""
				},
				{
					"name": "Objects",
					"value": "Objects",
					"description": ""
				},
				{
					"name": "Group",
					"value": "Group",
					"description": ""
				},
				{
					"name": "Groups Owners",
					"value": "Groups Owners",
					"description": ""
				},
				{
					"name": "Group Owners",
					"value": "Group Owners",
					"description": ""
				},
				{
					"name": "Signed In User",
					"value": "Signed In User",
					"description": ""
				},
				{
					"name": "O Auth 2 Permission Grant List",
					"value": "O Auth 2 Permission Grant List",
					"description": ""
				},
				{
					"name": "O Auth 2 Permission Grant Create",
					"value": "O Auth 2 Permission Grant Create",
					"description": ""
				},
				{
					"name": "O Auth 2 Permission Grant Delete",
					"value": "O Auth 2 Permission Grant Delete",
					"description": ""
				},
				{
					"name": "Service Principal",
					"value": "Service Principal",
					"description": ""
				},
				{
					"name": "Service Principal Owners",
					"value": "Service Principal Owners",
					"description": ""
				},
				{
					"name": "Service Principal App Role Assigned To",
					"value": "Service Principal App Role Assigned To",
					"description": ""
				},
				{
					"name": "Service Principal App Role Assignments",
					"value": "Service Principal App Role Assignments",
					"description": ""
				},
				{
					"name": "Service Principal Key Credentials",
					"value": "Service Principal Key Credentials",
					"description": ""
				},
				{
					"name": "Service Principal Password Credentials",
					"value": "Service Principal Password Credentials",
					"description": ""
				},
				{
					"name": "Service Principals By App Id",
					"value": "Service Principals By App Id",
					"description": ""
				},
				{
					"name": "User",
					"value": "User",
					"description": ""
				}
			],
			"default": ""
		},
		...applicationDescription,
		...applicationOwnersDescription,
		...applicationKeyCredentialsDescription,
		...applicationPasswordCredentialsDescription,
		...deletedApplicationsDescription,
		...domainDescription,
		...objectsDescription,
		...groupDescription,
		...groupsOwnersDescription,
		...groupOwnersDescription,
		...signedInUserDescription,
		...oAuth2PermissionGrantListDescription,
		...oAuth2PermissionGrantCreateDescription,
		...oAuth2PermissionGrantDeleteDescription,
		...servicePrincipalDescription,
		...servicePrincipalOwnersDescription,
		...servicePrincipalAppRoleAssignedToDescription,
		...servicePrincipalAppRoleAssignmentsDescription,
		...servicePrincipalKeyCredentialsDescription,
		...servicePrincipalPasswordCredentialsDescription,
		...servicePrincipalsByAppIdDescription,
		...userDescription
		],
	};
}
