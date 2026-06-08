import type { INodeProperties } from 'n8n-workflow';

export const servicePrincipalsByAppIdDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principals By App Id"
					]
				}
			},
			"options": [
				{
					"name": "Applications Get Service Principals Id By App Id",
					"value": "Applications Get Service Principals Id By App Id",
					"action": "Applications Get Service Principals Id By App Id",
					"description": "Gets an object id for a given application id from the current tenant.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/servicePrincipalsByAppId/{{$parameter[\"applicationID\"]}}/objectId"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /{tenantID}/servicePrincipalsByAppId/{applicationID}/objectId",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principals By App Id"
					],
					"operation": [
						"Applications Get Service Principals Id By App Id"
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
						"Service Principals By App Id"
					],
					"operation": [
						"Applications Get Service Principals Id By App Id"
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
						"Service Principals By App Id"
					],
					"operation": [
						"Applications Get Service Principals Id By App Id"
					]
				}
			}
		},
		{
			"displayName": "Application ID",
			"name": "applicationID",
			"required": true,
			"description": "The application ID.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Service Principals By App Id"
					],
					"operation": [
						"Applications Get Service Principals Id By App Id"
					]
				}
			}
		},
];
