import type { INodeProperties } from 'n8n-workflow';

export const signedInUserDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Signed In User"
					]
				}
			},
			"options": [
				{
					"name": "Signed In User Get",
					"value": "Signed In User Get",
					"action": "Signed In User Get",
					"description": "Gets the details for the currently logged-in user.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/me"
						}
					}
				},
				{
					"name": "Signed In User List Owned Objects",
					"value": "Signed In User List Owned Objects",
					"action": "Signed In User List Owned Objects",
					"description": "Get the list of directory objects that are owned by the user.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/{{$parameter[\"tenantID\"]}}/me/ownedObjects"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /{tenantID}/me",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Signed In User"
					],
					"operation": [
						"Signed In User Get"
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
						"Signed In User"
					],
					"operation": [
						"Signed In User Get"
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
						"Signed In User"
					],
					"operation": [
						"Signed In User Get"
					]
				}
			}
		},
		{
			"displayName": "GET /{tenantID}/me/ownedObjects",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Signed In User"
					],
					"operation": [
						"Signed In User List Owned Objects"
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
						"Signed In User"
					],
					"operation": [
						"Signed In User List Owned Objects"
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
						"Signed In User"
					],
					"operation": [
						"Signed In User List Owned Objects"
					]
				}
			}
		},
];
