import type { INodeProperties } from 'n8n-workflow';

export const servicePrincipalAppRoleAssignedToDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal App Role Assigned To"
					]
				}
			},
			"options": [
				{
					"name": "Service Principals List App Role Assigned To",
					"value": "Service Principals List App Role Assigned To",
					"action": "Principals (users, groups, and service principals) that are assigned to this service principal.",
					"description": "Principals (users, groups, and service principals) that are assigned to this service principal.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/servicePrincipals/{{$parameter[\"objectId\"]}}/appRoleAssignedTo"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /{tenantID}/servicePrincipals/{objectId}/appRoleAssignedTo",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principal App Role Assigned To"
					],
					"operation": [
						"Service Principals List App Role Assigned To"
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
						"Service Principal App Role Assigned To"
					],
					"operation": [
						"Service Principals List App Role Assigned To"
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
						"Service Principal App Role Assigned To"
					],
					"operation": [
						"Service Principals List App Role Assigned To"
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
						"Service Principal App Role Assigned To"
					],
					"operation": [
						"Service Principals List App Role Assigned To"
					]
				}
			}
		},
];
