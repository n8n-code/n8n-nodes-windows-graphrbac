import type { INodeProperties } from 'n8n-workflow';

export const groupOwnersDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Group Owners"
					]
				}
			},
			"options": [
				{
					"name": "Groups List Owners",
					"value": "Groups List Owners",
					"action": "Directory objects that are owners of the group.",
					"description": "The owners are a set of non-admin users who are allowed to modify this object.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/groups/{{$parameter[\"objectId\"]}}/owners"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /{tenantID}/groups/{objectId}/owners",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Owners"
					],
					"operation": [
						"Groups List Owners"
					]
				}
			}
		},
		{
			"displayName": "Object Id",
			"name": "objectId",
			"required": true,
			"description": "The object ID of the group for which to get owners.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Group Owners"
					],
					"operation": [
						"Groups List Owners"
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
						"Group Owners"
					],
					"operation": [
						"Groups List Owners"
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
						"Group Owners"
					],
					"operation": [
						"Groups List Owners"
					]
				}
			}
		},
];
