import type { INodeProperties } from 'n8n-workflow';

export const oAuth2PermissionGrantListDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"O Auth 2 Permission Grant List"
					]
				}
			},
			"options": [
				{
					"name": "O Auth 2 Permission Grant List",
					"value": "O Auth 2 Permission Grant List",
					"action": "O Auth 2 Permission Grant List",
					"description": "Queries OAuth2 permissions grants for the relevant SP ObjectId of an app.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/oauth2PermissionGrants"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /{tenantID}/oauth2PermissionGrants",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"O Auth 2 Permission Grant List"
					],
					"operation": [
						"O Auth 2 Permission Grant List"
					]
				}
			}
		},
		{
			"displayName": "Filter",
			"name": "%24filter",
			"description": "This is the Service Principal ObjectId associated with the app",
			"default": "clientId+eq+'61ed44c3-5a1d-4639-a215-07f25129c6c3",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "$filter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"O Auth 2 Permission Grant List"
					],
					"operation": [
						"O Auth 2 Permission Grant List"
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
						"O Auth 2 Permission Grant List"
					],
					"operation": [
						"O Auth 2 Permission Grant List"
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
						"O Auth 2 Permission Grant List"
					],
					"operation": [
						"O Auth 2 Permission Grant List"
					]
				}
			}
		},
];
