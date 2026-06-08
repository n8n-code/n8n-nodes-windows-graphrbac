import type { INodeProperties } from 'n8n-workflow';

export const oAuth2PermissionGrantDeleteDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"O Auth 2 Permission Grant Delete"
					]
				}
			},
			"options": [
				{
					"name": "O Auth 2 Permission Grant Delete",
					"value": "O Auth 2 Permission Grant Delete",
					"action": "O Auth 2 Permission Grant Delete",
					"description": "Delete a OAuth2 permission grant for the relevant resource Ids of an app.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/{{$parameter[\"tenantID\"]}}/oauth2PermissionGrants/{{$parameter[\"objectId\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /{tenantID}/oauth2PermissionGrants/{objectId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"O Auth 2 Permission Grant Delete"
					],
					"operation": [
						"O Auth 2 Permission Grant Delete"
					]
				}
			}
		},
		{
			"displayName": "Object Id",
			"name": "objectId",
			"required": true,
			"description": "The object ID of a permission grant.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"O Auth 2 Permission Grant Delete"
					],
					"operation": [
						"O Auth 2 Permission Grant Delete"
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
						"O Auth 2 Permission Grant Delete"
					],
					"operation": [
						"O Auth 2 Permission Grant Delete"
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
						"O Auth 2 Permission Grant Delete"
					],
					"operation": [
						"O Auth 2 Permission Grant Delete"
					]
				}
			}
		},
];
