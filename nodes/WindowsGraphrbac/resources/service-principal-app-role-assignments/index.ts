import type { INodeProperties } from 'n8n-workflow';

export const servicePrincipalAppRoleAssignmentsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal App Role Assignments"
					]
				}
			},
			"options": [
				{
					"name": "Service Principals List App Role Assignments",
					"value": "Service Principals List App Role Assignments",
					"action": "Applications that the service principal is assigned to.",
					"description": "Applications that the service principal is assigned to.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/servicePrincipals/{{$parameter[\"objectId\"]}}/appRoleAssignments"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /{tenantID}/servicePrincipals/{objectId}/appRoleAssignments",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal App Role Assignments"
					],
					"operation": [
						"Service Principals List App Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Object Id",
			"name": "objectId",
			"required": true,
			"description": "The object ID of the service principal for which to get owners.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal App Role Assignments"
					],
					"operation": [
						"Service Principals List App Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Api Version",
			"name": "api-version",
			"required": true,
			"description": "Client API version.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "api-version",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal App Role Assignments"
					],
					"operation": [
						"Service Principals List App Role Assignments"
					]
				}
			}
		},
		{
			"displayName": "Tenant ID",
			"name": "tenantID",
			"required": true,
			"description": "The tenant ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal App Role Assignments"
					],
					"operation": [
						"Service Principals List App Role Assignments"
					]
				}
			}
		},
];
